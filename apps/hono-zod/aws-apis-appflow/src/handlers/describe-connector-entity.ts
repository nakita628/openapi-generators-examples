import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const describeConnectorEntityHandler = new Hono().post(
  '/describe-connector-entity',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      connectorEntityName: z
        .string()
        .regex(/\S+/)
        .max(1024)
        .meta({ description: ' The entity name for that connector. ' }),
      connectorType: z
        .enum([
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
        ])
        .meta({
          description:
            ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
        })
        .exactOptional(),
      connectorProfileName: z
        .string()
        .regex(/[\w\/!@#+=.-]+/)
        .max(256)
        .meta({
          description:
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        })
        .exactOptional(),
      apiVersion: z
        .string()
        .regex(/\S+/)
        .max(256)
        .meta({ description: "The version of the API that's used by the connector." })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
