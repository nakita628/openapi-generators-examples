import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConnectorProfileNameSchema } from '../components'

export const describeConnectorProfilesHandler = new Hono().post(
  '/describe-connector-profiles',
  tbValidator(
    'query',
    Type.Object({
      maxResults: Type.Optional(Type.String()),
      nextToken: Type.Optional(Type.String()),
    }),
  ),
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
  (c) => { throw new Error('Not implemented') },
)
