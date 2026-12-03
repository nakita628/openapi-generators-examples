import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const updateFlowHandler = new Hono().post(
  '/update-flow',
  describeRoute({
    operationId: 'UpdateFlow',
    description: ' Updates an existing flow. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UpdateFlowResponseSchema)) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ServiceQuotaExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ConflictException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
        },
      },
      '484': {
        description: 'ConnectorAuthenticationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConnectorAuthenticationExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ConnectorServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConnectorServerExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        flowName: Type.String({
          pattern: '[a-zA-Z0-9][\\w!@#.-]+',
          maxLength: 256,
          description:
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        }),
        description: Type.Optional(
          Type.String({
            pattern: '[\\w!@#\\-.?,\\s]*',
            maxLength: 2048,
            description: ' A description of the flow. ',
          }),
        ),
        triggerConfig: Type.Object(
          {
            triggerType: Type.Optional(
              Type.Intersect([
                TriggerTypeSchema,
                Type.Any({
                  description:
                    ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
                }),
              ]),
            ),
            triggerProperties: Type.Optional(
              Type.Intersect([
                TriggerPropertiesSchema,
                Type.Any({
                  description:
                    ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
                }),
              ]),
            ),
          },
          {
            description:
              ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
          },
        ),
        sourceFlowConfig: Type.Object(
          {
            connectorType: Type.Optional(
              Type.Intersect([
                ConnectorTypeSchema,
                Type.Any({
                  description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
                }),
              ]),
            ),
            apiVersion: Type.Optional(
              Type.Intersect([
                ApiVersionSchema,
                Type.Any({
                  description:
                    "The API version of the connector when it's used as a source in the flow.",
                }),
              ]),
            ),
            connectorProfileName: Type.Optional(
              Type.Intersect([
                ConnectorProfileNameSchema,
                Type.Any({
                  description:
                    ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
                }),
              ]),
            ),
            sourceConnectorProperties: Type.Optional(
              Type.Intersect([
                SourceConnectorPropertiesSchema,
                Type.Any({
                  description:
                    ' Specifies the information that is required to query a particular source connector. ',
                }),
              ]),
            ),
            incrementalPullConfig: Type.Optional(
              Type.Intersect([
                IncrementalPullConfigSchema,
                Type.Any({
                  description:
                    ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
                }),
              ]),
            ),
          },
          {
            description:
              ' Contains information about the configuration of the source connector used in the flow. ',
          },
        ),
        destinationFlowConfigList: Type.Array(DestinationFlowConfigSchema, {
          description:
            ' The configuration that controls how Amazon AppFlow transfers data to the destination connector. ',
        }),
        tasks: Type.Array(TaskSchema, {
          description:
            ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
        }),
        metadataCatalogConfig: Type.Optional(
          Type.Object(
            {
              glueDataCatalog: Type.Optional(
                Type.Intersect([
                  GlueDataCatalogConfigSchema,
                  Type.Any({
                    description:
                      'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
            },
          ),
        ),
        clientToken: Type.Optional(
          Type.String({
            pattern: '[ -~]+',
            minLength: 1,
            maxLength: 256,
            description:
              "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateFlow</code>. The token is active for 8 hours.</p>",
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
