import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ConnectorAuthenticationExceptionSchema,
  InternalServerExceptionSchema,
  TriggerTypeSchema,
  TriggerPropertiesSchema,
  ConnectorTypeSchema,
  ApiVersionSchema,
  ConnectorProfileNameSchema,
  SourceConnectorPropertiesSchema,
  IncrementalPullConfigSchema,
  DestinationFlowConfigSchema,
  TaskSchema,
  GlueDataCatalogConfigSchema,
  ResourceNotFoundExceptionSchema,
  ConnectorServerExceptionSchema,
  UpdateFlowResponseSchema,
} from '../components'

export const updateFlowHandler = new Hono().post(
  '/update-flow',
  describeRoute({
    operationId: 'UpdateFlow',
    description: ' Updates an existing flow. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateFlowResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
      '483': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '484': {
        description: 'ConnectorAuthenticationException',
        content: {
          'application/json': { schema: resolver(ConnectorAuthenticationExceptionSchema) },
        },
      },
      '485': {
        description: 'ConnectorServerException',
        content: { 'application/json': { schema: resolver(ConnectorServerExceptionSchema) } },
      },
      '486': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      flowName: z
        .string()
        .regex(/[a-zA-Z0-9][\w!@#.-]+/)
        .max(256)
        .meta({
          description:
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        }),
      description: z
        .string()
        .regex(/[\w!@#\-.?,\s]*/)
        .max(2048)
        .meta({ description: ' A description of the flow. ' })
        .exactOptional(),
      triggerConfig: z
        .object({
          triggerType: z
            .intersection(
              TriggerTypeSchema,
              z
                .any()
                .meta({
                  description:
                    ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
                }),
            )
            .exactOptional(),
          triggerProperties: z
            .intersection(
              TriggerPropertiesSchema,
              z
                .any()
                .meta({
                  description:
                    ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
        }),
      sourceFlowConfig: z
        .object({
          connectorType: z
            .intersection(
              ConnectorTypeSchema,
              z
                .any()
                .meta({
                  description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
                }),
            )
            .exactOptional(),
          apiVersion: z
            .intersection(
              ApiVersionSchema,
              z
                .any()
                .meta({
                  description:
                    "The API version of the connector when it's used as a source in the flow.",
                }),
            )
            .exactOptional(),
          connectorProfileName: z
            .intersection(
              ConnectorProfileNameSchema,
              z
                .any()
                .meta({
                  description:
                    ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
                }),
            )
            .exactOptional(),
          sourceConnectorProperties: z
            .intersection(
              SourceConnectorPropertiesSchema,
              z
                .any()
                .meta({
                  description:
                    ' Specifies the information that is required to query a particular source connector. ',
                }),
            )
            .exactOptional(),
          incrementalPullConfig: z
            .intersection(
              IncrementalPullConfigSchema,
              z
                .any()
                .meta({
                  description:
                    ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            ' Contains information about the configuration of the source connector used in the flow. ',
        }),
      destinationFlowConfigList: z
        .array(DestinationFlowConfigSchema)
        .meta({
          description:
            ' The configuration that controls how Amazon AppFlow transfers data to the destination connector. ',
        }),
      tasks: z
        .array(TaskSchema)
        .meta({
          description:
            ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
        }),
      metadataCatalogConfig: z
        .object({
          glueDataCatalog: z
            .intersection(
              GlueDataCatalogConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
        })
        .exactOptional(),
      clientToken: z
        .string()
        .regex(/[ -~]+/)
        .min(1)
        .max(256)
        .meta({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateFlow</code>. The token is active for 8 hours.</p>",
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
