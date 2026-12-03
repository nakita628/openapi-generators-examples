import { t, type UnwrapSchema } from 'elysia'

export const ListConnectorEntitiesModel = {
  ListConnectorEntitiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListConnectorEntitiesBody: t.Object({
    connectorProfileName: t.Optional(
      t.String({
        pattern: '[\\w/!@#+=.-]+',
        maxLength: 256,
        description:
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account, and is used to query the downstream connector. ',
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
    entitiesPath: t.Optional(
      t.String({
        pattern: '[\\s\\w/!@#+=,.-]*',
        maxLength: 256,
        description:
          ' This optional parameter is specific to connector implementation. Some connectors support multiple levels or categories of entities. You can find out the list of roots for such providers by sending a request without the <code>entitiesPath</code> parameter. If the connector supports entities at different roots, this initial request returns the list of roots. Otherwise, this request returns all entities supported by the provider. ',
      }),
    ),
    apiVersion: t.Optional(
      t.String({
        pattern: '\\S+',
        maxLength: 256,
        description: "The version of the API that's used by the connector.",
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'The maximum number of items that the operation returns in the response.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '\\S+',
        maxLength: 2048,
        description:
          'A token that was provided by your prior <code>ListConnectorEntities</code> operation if the response was too big for the page size. You specify this token to get the next page of results in paginated response.',
      }),
    ),
  }),
} as const

export type ListConnectorEntitiesModel = {
  [k in keyof typeof ListConnectorEntitiesModel]: UnwrapSchema<
    (typeof ListConnectorEntitiesModel)[k]
  >
}
