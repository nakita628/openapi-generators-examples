import { t, type UnwrapSchema } from 'elysia'

export const DescribeConnectorModel = {
  DescribeConnectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeConnectorBody: t.Object({
    connectorType: t.UnionEnum(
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
          'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
        default: undefined,
      },
    ),
    connectorLabel: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9][\\w!@#.-]+',
        maxLength: 256,
        description:
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
      }),
    ),
  }),
} as const

export type DescribeConnectorModel = {
  [k in keyof typeof DescribeConnectorModel]: UnwrapSchema<(typeof DescribeConnectorModel)[k]>
}
