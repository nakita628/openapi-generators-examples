import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ConnectorProfileNameSchema,
  DescribeConnectorProfilesResponseSchema,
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

export const describeConnectorProfilesHandler = new Hono().post(
  '/describe-connector-profiles',
  describeRoute({
    operationId: 'DescribeConnectorProfiles',
    description:
      '<p> Returns a list of <code>connector-profile</code> details matching the provided <code>connector-profile</code> names and <code>connector-types</code>. Both input lists are optional, and you can use them to filter the result. </p> <p>If no names or <code>connector-types</code> are provided, returns all connector profiles in a paginated form. If there is no match, this operation returns an empty list.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DescribeConnectorProfilesResponseSchema)),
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
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
  ),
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
        connectorProfileNames: Type.Optional(
          Type.Array(ConnectorProfileNameSchema, {
            minItems: 0,
            maxItems: 100,
            description:
              ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
          }),
        ),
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
            { description: ' The type of connector, such as Salesforce, Amplitude, and so on. ' },
          ),
        ),
        connectorLabel: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9][\\w!@#.-]+',
            maxLength: 256,
            description:
              'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description:
              ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            pattern: '\\S+',
            maxLength: 2048,
            description: ' The pagination token for the next page of data. ',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
