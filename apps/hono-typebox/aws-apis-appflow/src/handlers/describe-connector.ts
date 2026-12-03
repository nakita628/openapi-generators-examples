import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const describeConnectorHandler = new Hono().post(
  '/describe-connector',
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
  (c) => { throw new Error('Not implemented') },
)
