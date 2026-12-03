import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const describeConnectorEntityHandler = new Hono().post(
  '/describe-connector-entity',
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
      connectorEntityName: type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(' The entity name for that connector. '),
      'connectorType?': type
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
        .describe(' The type of connector application, such as Salesforce, Amplitude, and so on. '),
      'connectorProfileName?': type('string')
        .and(/[\w\/!@#+=.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        ),
      'apiVersion?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The version of the API that's used by the connector."),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
