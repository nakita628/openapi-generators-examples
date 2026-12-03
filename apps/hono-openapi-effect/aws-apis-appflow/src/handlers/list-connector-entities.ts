import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  ConnectorAuthenticationExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConnectorServerExceptionSchema,
  ListConnectorEntitiesResponseSchema,
} from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(ListConnectorEntitiesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ConnectorAuthenticationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConnectorAuthenticationExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ConnectorServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConnectorServerExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        connectorProfileName: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/[\w\/!@#+=.-]+/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account, and is used to query the downstream connector. ',
          }),
        ),
        connectorType: Schema.optionalKey(
          Schema.Literals([
            'Salesforce',
            'Singular',
            'Slack',
            'Redshift',
            'S3',
            'Marketo',
            'Googleanalytics',
            'Zendesk',
            'Servicenow',
            'Datadog',
            'Trendmicro',
            'Snowflake',
            'Dynatrace',
            'Infornexus',
            'Amplitude',
            'Veeva',
            'EventBridge',
            'LookoutMetrics',
            'Upsolver',
            'Honeycode',
            'CustomerProfiles',
            'SAPOData',
            'CustomConnector',
            'Pardot',
          ]).annotate({
            description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
          }),
        ),
        entitiesPath: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/[\s\w\/!@#+=,.-]*/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              ' This optional parameter is specific to connector implementation. Some connectors support multiple levels or categories of entities. You can find out the list of roots for such providers by sending a request without the <code>entitiesPath</code> parameter. If the connector supports entities at different roots, this initial request returns the list of roots. Otherwise, this request returns all entities supported by the provider. ',
          }),
        ),
        apiVersion: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/\S+/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: "The version of the API that's used by the connector." }),
        ),
        maxResults: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).annotate({
            description: 'The maximum number of items that the operation returns in the response.',
          }),
        ),
        nextToken: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/\S+/),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              'A token that was provided by your prior <code>ListConnectorEntities</code> operation if the response was too big for the page size. You specify this token to get the next page of results in paginated response.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
