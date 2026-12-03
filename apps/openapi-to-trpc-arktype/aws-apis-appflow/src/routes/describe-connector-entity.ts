import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeConnectorEntityResponseSchema } from '../components'

const t = initTRPC.create()

export const describeConnectorEntityRouter = t.router({
  postDescribeConnectorEntity: t.procedure
    .input(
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
          .describe(
            ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
          ),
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
    )
    .output(DescribeConnectorEntityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
