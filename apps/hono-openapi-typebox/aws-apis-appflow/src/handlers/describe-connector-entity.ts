import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  ConnectorAuthenticationExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConnectorServerExceptionSchema,
  DescribeConnectorEntityResponseSchema,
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

export const describeConnectorEntityHandler = new Hono().post(
  '/describe-connector-entity',
  describeRoute({
    operationId: 'DescribeConnectorEntity',
    description:
      ' Provides details regarding the entity used with the connector, with a description of the data model for each field in that entity. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DescribeConnectorEntityResponseSchema)),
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
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ConnectorAuthenticationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConnectorAuthenticationExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ConnectorServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConnectorServerExceptionSchema)),
          },
        },
      },
      '484': {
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
        connectorEntityName: Type.String({
          pattern: '\\S+',
          maxLength: 1024,
          description: ' The entity name for that connector. ',
        }),
        connectorType: Type.Optional(
          Type.Union(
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
                ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
            },
          ),
        ),
        connectorProfileName: Type.Optional(
          Type.String({
            pattern: '[\\w/!@#+=.-]+',
            maxLength: 256,
            description:
              ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
          }),
        ),
        apiVersion: Type.Optional(
          Type.String({
            pattern: '\\S+',
            maxLength: 256,
            description: "The version of the API that's used by the connector.",
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
