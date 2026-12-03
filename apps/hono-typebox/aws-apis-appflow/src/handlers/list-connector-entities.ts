import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listConnectorEntitiesHandler = new Hono().post(
  '/list-connector-entities',
  tbValidator(
    'header',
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
  tbValidator(
    'json',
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
  (c) => { throw new Error('Not implemented') },
)
