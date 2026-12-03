import { t, type UnwrapSchema } from 'elysia'

export const DescribeConnectorEntityModel = {
  DescribeConnectorEntityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeConnectorEntityBody: t.Object({
    connectorEntityName: t.String({
      pattern: '\\S+',
      maxLength: 1024,
      description: ' The entity name for that connector. ',
    }),
    connectorType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
          default: undefined,
        },
      ),
    ),
    connectorProfileName: t.Optional(
      t.String({
        pattern: '[\\w/!@#+=.-]+',
        maxLength: 256,
        description:
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
      }),
    ),
    apiVersion: t.Optional(
      t.String({
        pattern: '\\S+',
        maxLength: 256,
        description: "The version of the API that's used by the connector.",
      }),
    ),
  }),
} as const

export type DescribeConnectorEntityModel = {
  [k in keyof typeof DescribeConnectorEntityModel]: UnwrapSchema<
    (typeof DescribeConnectorEntityModel)[k]
  >
}
