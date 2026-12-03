import { Elysia, t } from 'elysia'
import {
  AmazonResourceNameSchema,
  ManagedRuleSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TemplateNameSchema,
} from '../../components/schemas'
import { ActionPutmanagedinsightrulesModel } from './model'

export const actionPutmanagedinsightrules = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ManagedRule: ManagedRuleSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TemplateName: TemplateNameSchema,
  })
  .get('/#Action=PutManagedInsightRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutmanagedinsightrulesModel.GET_PutManagedInsightRulesQuery,
    headers: ActionPutmanagedinsightrulesModel.GET_PutManagedInsightRulesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        ' Creates a managed Contributor Insights rule for a specified Amazon Web Services resource. When you enable a managed rule, you create a Contributor Insights rule that collects data from Amazon Web Services services. You cannot edit these rules with <code>PutInsightRule</code>. The rules can be enabled, disabled, and deleted using <code>EnableInsightRules</code>, <code>DisableInsightRules</code>, and <code>DeleteInsightRules</code>. If a previously created managed rule is currently disabled, a subsequent call to this API will re-enable it. Use <code>ListManagedInsightRules</code> to describe all available rules. ',
      operationId: 'GET_PutManagedInsightRules',
    },
  })
  .post('/#Action=PutManagedInsightRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutmanagedinsightrulesModel.POST_PutManagedInsightRulesQuery,
    headers: ActionPutmanagedinsightrulesModel.POST_PutManagedInsightRulesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        ' Creates a managed Contributor Insights rule for a specified Amazon Web Services resource. When you enable a managed rule, you create a Contributor Insights rule that collects data from Amazon Web Services services. You cannot edit these rules with <code>PutInsightRule</code>. The rules can be enabled, disabled, and deleted using <code>EnableInsightRules</code>, <code>DisableInsightRules</code>, and <code>DeleteInsightRules</code>. If a previously created managed rule is currently disabled, a subsequent call to this API will re-enable it. Use <code>ListManagedInsightRules</code> to describe all available rules. ',
      operationId: 'POST_PutManagedInsightRules',
    },
  })
