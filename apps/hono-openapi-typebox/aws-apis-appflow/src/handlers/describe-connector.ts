import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeConnectorResponseSchema,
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

export const describeConnectorHandler = new Hono().post(
  '/describe-connector',
  describeRoute({
    operationId: 'DescribeConnector',
    description:
      'Describes the given custom connector registered in your Amazon Web Services account. This API can be used for custom connectors that are registered in your account and also for Amazon authored connectors.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DescribeConnectorResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '481': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
        connectorType: Type.Union(
          [
            Type.Literal('Salesforce'),
            Type.Literal('Singular'),
            Type.Literal('Slack'),
            Type.Literal('Redshift'),
            Type.Literal('S3'),
            Type.Literal('Marketo'),
            Type.Literal('Googleanalytics'),
            Type.Literal('Zendesk'),
            Type.Literal('Servicenow'),
            Type.Literal('Datadog'),
            Type.Literal('Trendmicro'),
            Type.Literal('Snowflake'),
            Type.Literal('Dynatrace'),
            Type.Literal('Infornexus'),
            Type.Literal('Amplitude'),
            Type.Literal('Veeva'),
            Type.Literal('EventBridge'),
            Type.Literal('LookoutMetrics'),
            Type.Literal('Upsolver'),
            Type.Literal('Honeycode'),
            Type.Literal('CustomerProfiles'),
            Type.Literal('SAPOData'),
            Type.Literal('CustomConnector'),
            Type.Literal('Pardot'),
          ],
          {
            description:
              'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
          },
        ),
        connectorLabel: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9][\\w!@#.-]+',
            maxLength: 256,
            description:
              'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
