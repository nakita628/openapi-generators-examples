import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ConnectorAuthenticationExceptionSchema,
  InternalServerExceptionSchema,
  CreateFlowResponseSchema,
  TriggerTypeSchema,
  TriggerPropertiesSchema,
  ConnectorTypeSchema,
  ApiVersionSchema,
  ConnectorProfileNameSchema,
  SourceConnectorPropertiesSchema,
  IncrementalPullConfigSchema,
  DestinationFlowConfigSchema,
  TaskSchema,
  TagValueSchema,
  GlueDataCatalogConfigSchema,
  ResourceNotFoundExceptionSchema,
  ConnectorServerExceptionSchema,
} from '../components'

export const createFlowHandler = new Hono().post(
  '/create-flow',
  describeRoute({
    operationId: 'CreateFlow',
    description:
      ' Enables your application to create a new flow using Amazon AppFlow. You must create a connector profile before calling this API. Please note that the Request Syntax below shows syntax for multiple destinations, however, you can only transfer data to one item in this list at a time. Amazon AppFlow does not currently support flows to multiple destinations at once. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateFlowResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
      '484': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '485': {
        description: 'ConnectorAuthenticationException',
        content: {
          'application/json': { schema: resolver(ConnectorAuthenticationExceptionSchema) },
        },
      },
      '486': {
        description: 'ConnectorServerException',
        content: { 'application/json': { schema: resolver(ConnectorServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      flowName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
        v.description(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\w!@#\-.?,\s]*/), v.maxCodePoints(2048)),
          v.description(' A description of the flow you want to create. '),
        ),
      ),
      kmsArn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:aws:kms:.*:[0-9]+:.*/),
            v.minCodePoints(20),
            v.maxCodePoints(2048),
          ),
          v.description(
            " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
          ),
        ),
      ),
      triggerConfig: v.pipe(
        v.partial(
          v.object({
            triggerType: v.intersect([
              TriggerTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
                ),
              ),
            ]),
            triggerProperties: v.intersect([
              TriggerPropertiesSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
        ),
      ),
      sourceFlowConfig: v.pipe(
        v.partial(
          v.object({
            connectorType: v.intersect([
              ConnectorTypeSchema,
              v.pipe(
                v.any(),
                v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
              ),
            ]),
            apiVersion: v.intersect([
              ApiVersionSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The API version of the connector when it's used as a source in the flow.",
                ),
              ),
            ]),
            connectorProfileName: v.intersect([
              ConnectorProfileNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
                ),
              ),
            ]),
            sourceConnectorProperties: v.intersect([
              SourceConnectorPropertiesSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' Specifies the information that is required to query a particular source connector. ',
                ),
              ),
            ]),
            incrementalPullConfig: v.intersect([
              IncrementalPullConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          ' Contains information about the configuration of the source connector used in the flow. ',
        ),
      ),
      destinationFlowConfigList: v.pipe(
        v.array(DestinationFlowConfigSchema),
        v.description(
          ' The configuration that controls how Amazon AppFlow places data in the destination connector. ',
        ),
      ),
      tasks: v.pipe(
        v.array(TaskSchema),
        v.description(
          ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(' The tags used to organize, track, or control access for your flow. '),
        ),
      ),
      metadataCatalogConfig: v.optional(
        v.pipe(
          v.partial(
            v.object({
              glueDataCatalog: v.intersect([
                GlueDataCatalogConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
          ),
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[ -~]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateFlow</code>. The token is active for 8 hours.</p>",
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
