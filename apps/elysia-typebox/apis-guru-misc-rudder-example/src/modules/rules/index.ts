import { Elysia } from 'elysia'
import {
  RuleSchema,
  RuleCategorySchema,
  RuleCategoryUpdateSchema,
  RuleNewSchema,
  RuleTargetSchema,
  RuleTargetsSchema,
  RuleWithCategorySchema,
} from '../../components/schemas'
import { RulesModel } from './model'

export const rules = new Elysia()
  .model({
    Rule: RuleSchema,
    RuleCategory: RuleCategorySchema,
    RuleCategoryUpdate: RuleCategoryUpdateSchema,
    RuleNew: RuleNewSchema,
    RuleTarget: RuleTargetSchema,
    RuleTargets: RuleTargetsSchema,
    RuleWithCategory: RuleWithCategorySchema,
  })
  .get('/rules', () => { throw new Error('Not implemented') }, {
    response: { 200: RulesModel.listRulesResponse200 },
    detail: {
      tags: ['Rules'],
      summary: 'List all rules',
      description: 'List all rules',
      operationId: 'listRules',
    },
  })
  .put('/rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RuleNew',
    response: { 200: RulesModel.createRuleResponse200 },
    detail: {
      tags: ['Rules'],
      summary: 'Create a rule',
      description: 'Create a new rule. You can specify a source rule to clone it.',
      operationId: 'createRule',
    },
  })
  .put('/rules/categories', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RuleCategory',
    response: { 200: RulesModel.CreateRuleCategoryResponse200 },
    detail: {
      tags: ['Rules'],
      summary: 'Create a rule category',
      description: 'Create a new rule category',
      operationId: 'CreateRuleCategory',
    },
  })
  .get('/rules/categories/:ruleCategoryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RulesModel.GetRuleCategoryDetailsParams,
    response: { 200: RulesModel.GetRuleCategoryDetailsResponse200 },
    detail: {
      tags: ['Rules'],
      summary: 'Get rule category details',
      description: 'Get detailed information about a rule category',
      operationId: 'GetRuleCategoryDetails',
    },
  })
  .post('/rules/categories/:ruleCategoryId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RulesModel.UpdateRuleCategoryParams,
    body: 'RuleCategoryUpdate',
    response: { 200: RulesModel.UpdateRuleCategoryResponse200 },
    detail: {
      tags: ['Rules'],
      summary: 'Update rule category details',
      description: 'Update detailed information about a rule category',
      operationId: 'UpdateRuleCategory',
    },
  })
  .delete('/rules/categories/:ruleCategoryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RulesModel.DeleteRuleCategoryParams,
    response: { 200: RulesModel.DeleteRuleCategoryResponse200 },
    detail: {
      tags: ['Rules'],
      summary: 'Delete group category',
      description:
        'Delete a group category. It must have no child groups and no children categories.',
      operationId: 'DeleteRuleCategory',
    },
  })
  .get('/rules/tree', () => { throw new Error('Not implemented') }, {
    response: { 200: RulesModel.GetRuleTreeResponse200 },
    detail: {
      tags: ['Rules'],
      summary: 'Get rules tree',
      description: 'Get all available rules and their categories in a tree',
      operationId: 'GetRuleTree',
    },
  })
  .get('/rules/:ruleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RulesModel.ruleDetailsParams,
    response: { 200: RulesModel.ruleDetailsResponse200 },
    detail: {
      tags: ['Rules'],
      summary: 'Get a rule details',
      description: 'Get the details of a rule',
      operationId: 'ruleDetails',
    },
  })
  .post('/rules/:ruleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RulesModel.updateRuleParams,
    body: 'RuleWithCategory',
    response: { 200: RulesModel.updateRuleResponse200 },
    detail: {
      tags: ['Rules'],
      summary: 'Update a rule details',
      description: 'Update the details of a rule',
      operationId: 'updateRule',
    },
  })
  .delete('/rules/:ruleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RulesModel.deleteRuleParams,
    response: { 200: RulesModel.deleteRuleResponse200 },
    detail: {
      tags: ['Rules'],
      summary: 'Delete a rule',
      description: 'Delete a rule.',
      operationId: 'deleteRule',
    },
  })
