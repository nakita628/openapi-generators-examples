import { Elysia, t } from 'elysia'
import { TagSchema, TagKeySchema, TagValueSchema } from '../../components/schemas'
import { ActionPutinsightruleModel } from './model'

export const actionPutinsightrule = new Elysia()
  .model({ Tag: TagSchema, TagKey: TagKeySchema, TagValue: TagValueSchema })
  .get('/#Action=PutInsightRule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutinsightruleModel.GET_PutInsightRuleQuery,
    headers: ActionPutinsightruleModel.GET_PutInsightRuleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Contributor Insights rule. Rules evaluate log events in a CloudWatch Logs log group, enabling you to find contributor data for the log events in that log group. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html">Using Contributor Insights to Analyze High-Cardinality Data</a>.</p> <p>If you create a rule, delete it, and then re-create it with the same name, historical data from the first time the rule was created might not be available.</p>',
      operationId: 'GET_PutInsightRule',
    },
  })
  .post('/#Action=PutInsightRule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutinsightruleModel.POST_PutInsightRuleQuery,
    headers: ActionPutinsightruleModel.POST_PutInsightRuleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Contributor Insights rule. Rules evaluate log events in a CloudWatch Logs log group, enabling you to find contributor data for the log events in that log group. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html">Using Contributor Insights to Analyze High-Cardinality Data</a>.</p> <p>If you create a rule, delete it, and then re-create it with the same name, historical data from the first time the rule was created might not be available.</p>',
      operationId: 'POST_PutInsightRule',
    },
  })
