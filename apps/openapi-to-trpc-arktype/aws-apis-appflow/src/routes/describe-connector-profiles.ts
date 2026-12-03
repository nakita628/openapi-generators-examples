import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConnectorProfileNameSchema, DescribeConnectorProfilesResponseSchema } from '../components'

const t = initTRPC.create()

export const describeConnectorProfilesRouter = t.router({
  postDescribeConnectorProfiles: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'connectorProfileNames?': type(type(ConnectorProfileNameSchema).array())
          .and(type('0 <= unknown[] <= 100'))
          .describe(
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
          ),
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
          .describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
        'connectorLabel?': type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
          ),
      }),
    )
    .output(DescribeConnectorProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
