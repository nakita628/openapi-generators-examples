import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const describeConnectorHandler = new Hono().post(
  '/describe-connector',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      connectorType: type
        .enumerated(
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
        )
        .describe(
          'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
        ),
      'connectorLabel?': type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
