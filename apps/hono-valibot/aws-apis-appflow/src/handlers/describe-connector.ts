import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const describeConnectorHandler = new Hono().post(
  '/describe-connector',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      connectorType: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
        ),
      ),
      connectorLabel: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
          v.description(
            'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
