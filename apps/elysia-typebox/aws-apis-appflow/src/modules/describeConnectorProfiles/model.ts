import { t, type UnwrapSchema } from 'elysia'
import { ConnectorProfileNameSchema } from '../../components/schemas'

export const DescribeConnectorProfilesModel = {
  DescribeConnectorProfilesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeConnectorProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeConnectorProfilesBody: t.Object({
    connectorProfileNames: t.Optional(
      t.Array(ConnectorProfileNameSchema, {
        minItems: 0,
        maxItems: 100,
        description:
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
      }),
    ),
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
          description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
          default: undefined,
        },
      ),
    ),
    connectorLabel: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9][\\w!@#.-]+',
        maxLength: 256,
        description:
          'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '\\S+',
        maxLength: 2048,
        description: ' The pagination token for the next page of data. ',
      }),
    ),
  }),
} as const

export type DescribeConnectorProfilesModel = {
  [k in keyof typeof DescribeConnectorProfilesModel]: UnwrapSchema<
    (typeof DescribeConnectorProfilesModel)[k]
  >
}
