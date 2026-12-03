import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const describeConnectorEntityHandler = new Hono().post(
  '/describe-connector-entity',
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
  (c) => { throw new Error('Not implemented') },
)
