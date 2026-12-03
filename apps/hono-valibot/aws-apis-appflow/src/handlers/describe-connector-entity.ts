import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const describeConnectorEntityHandler = new Hono().post(
  '/describe-connector-entity',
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
      connectorEntityName: v.pipe(
        v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(1024)),
        v.description(' The entity name for that connector. '),
      ),
      connectorType: v.optional(
        v.pipe(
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
            ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
          ),
        ),
      ),
      connectorProfileName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\w\/!@#+=.-]+/), v.maxCodePoints(256)),
          v.description(
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
          ),
        ),
      ),
      apiVersion: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256)),
          v.description("The version of the API that's used by the connector."),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
