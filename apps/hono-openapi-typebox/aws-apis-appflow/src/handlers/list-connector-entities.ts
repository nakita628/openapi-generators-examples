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
  ListConnectorEntitiesResponseSchema,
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

export const listConnectorEntitiesHandler = new Hono().post(
  '/list-connector-entities',
  describeRoute({
    operationId: 'ListConnectorEntities',
    description:
      ' Returns the list of available connector entities supported by Amazon AppFlow. For example, you can query Salesforce for <i>Account</i> and <i>Opportunity</i> entities, or query ServiceNow for the <i>Incident</i> entity. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListConnectorEntitiesResponseSchema)),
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
        connectorProfileName: Type.Optional(
          Type.String({
            pattern: '[\\w/!@#+=.-]+',
            maxLength: 256,
            description:
              ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account, and is used to query the downstream connector. ',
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
        entitiesPath: Type.Optional(
          Type.String({
            pattern: '[\\s\\w/!@#+=,.-]*',
            maxLength: 256,
            description:
              ' This optional parameter is specific to connector implementation. Some connectors support multiple levels or categories of entities. You can find out the list of roots for such providers by sending a request without the <code>entitiesPath</code> parameter. If the connector supports entities at different roots, this initial request returns the list of roots. Otherwise, this request returns all entities supported by the provider. ',
          }),
        ),
        apiVersion: Type.Optional(
          Type.String({
            pattern: '\\S+',
            maxLength: 256,
            description: "The version of the API that's used by the connector.",
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 10000,
            description: 'The maximum number of items that the operation returns in the response.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            pattern: '\\S+',
            maxLength: 2048,
            description:
              'A token that was provided by your prior <code>ListConnectorEntities</code> operation if the response was too big for the page size. You specify this token to get the next page of results in paginated response.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
