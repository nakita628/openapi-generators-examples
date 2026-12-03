import { t, type UnwrapSchema } from 'elysia'
import { RuleSchema, RuleCategorySchema, RuleWithCategorySchema } from '../../components/schemas'

export const RulesModel = {
  listRulesResponse200: t.Object({
    action: t.Literal('listRules', { description: 'The id of the action' }),
    data: t.Object({ rules: t.Array(RuleSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  createRuleResponse200: t.Object({
    action: t.Literal('createRule', { description: 'The id of the action' }),
    data: t.Object({ rules: t.Array(RuleSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  CreateRuleCategoryResponse200: t.Object({
    action: t.Literal('CreateRuleCategory', { description: 'The id of the action' }),
    data: t.Object({ ruleCategories: t.Array(RuleCategorySchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  GetRuleCategoryDetailsParams: t.Object({
    ruleCategoryId: t.String({
      format: 'uuid',
      example: 'e0a311fa-f7b2-4f9e-89a9-db517b9c6b90',
      description: 'Rule category id',
    }),
  }),
  GetRuleCategoryDetailsResponse200: t.Object({
    action: t.Literal('GetRuleCategoryDetails', { description: 'The id of the action' }),
    data: t.Object({ rulesCategories: t.Array(RuleCategorySchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  UpdateRuleCategoryParams: t.Object({
    ruleCategoryId: t.String({
      format: 'uuid',
      example: 'e0a311fa-f7b2-4f9e-89a9-db517b9c6b90',
      description: 'Rule category id',
    }),
  }),
  UpdateRuleCategoryResponse200: t.Object({
    action: t.Literal('UpdateRuleCategory', { description: 'The id of the action' }),
    data: t.Object({ ruleCategories: t.Array(RuleCategorySchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  DeleteRuleCategoryParams: t.Object({
    ruleCategoryId: t.String({
      format: 'uuid',
      example: 'e0a311fa-f7b2-4f9e-89a9-db517b9c6b90',
      description: 'Rule category id',
    }),
  }),
  DeleteRuleCategoryResponse200: t.Object({
    action: t.Literal('DeleteRuleCategory', { description: 'The id of the action' }),
    data: t.Object({ groupCategories: t.Array(RuleCategorySchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  GetRuleTreeResponse200: t.Object({
    action: t.Literal('GetRuleTree', { description: 'The id of the action' }),
    data: t.Object(
      { ruleCategories: t.Object({}, { example: null, description: 'Rule tree' }) },
      {
        example: {
          categories: [
            {
              categories: [
                {
                  categories: [],
                  description: '',
                  id: 'f45ec2fd-69f4-4669-9c22-1af3abe2a107',
                  name: 'Specific dev category',
                  parent: '4306143d-eabf-4478-b7b1-1616f4aa02b5',
                  rules: [
                    {
                      directives: [],
                      displayName: 'my specific Rule',
                      enabled: true,
                      id: 'b7fda4e7-3616-4e99-89b0-8ffadaf6b0f0',
                      longDescription: '',
                      shortDescription: '',
                      system: false,
                      targets: [],
                    },
                  ],
                },
              ],
              description: '',
              id: '4306143d-eabf-4478-b7b1-1616f4aa02b5',
              name: 'Dev category',
              parent: 'rootRuleCategory',
              rules: [
                {
                  directives: [],
                  displayName: 'dev Rule',
                  enabled: true,
                  id: 'f2aa50a9-961c-4cce-a266-380cffcdce32',
                  longDescription: '',
                  shortDescription: '',
                  system: false,
                  targets: [],
                },
              ],
            },
          ],
          description: 'This is the main category of Rules',
          id: 'rootRuleCategory',
          name: 'Rules',
          parent: 'rootRuleCategory',
          rules: [
            {
              directives: [],
              displayName: 'Global security policy',
              enabled: true,
              id: '43cde273-5bb0-466f-8850-7d3fdde03253',
              longDescription: '',
              shortDescription: '',
              system: false,
              targets: [],
            },
            {
              directives: ['bff45fe2-8233-4d28-96aa-78b0390b548b'],
              displayName: 'Global configuration for all nodes',
              enabled: false,
              id: '32377fd7-02fd-43d0-aab7-28460a91347b',
              longDescription:
                'This Rule was created automatically when Rudder was installed. It can be used to target Directives to all nodes (including the Rudder root server itself), or deleted if you would rather create your own set of Rules (it will never be created again).',
              shortDescription: '',
              system: false,
              targets: [
                {
                  exclude: { or: [] },
                  include: {
                    or: [
                      'special:all',
                      'special:all_exceptPolicyServers',
                      'special:all_policyServers',
                    ],
                  },
                },
              ],
            },
          ],
        },
      },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  ruleDetailsParams: t.Object({
    ruleId: t.String({ format: 'uuid', example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  ruleDetailsResponse200: t.Object({
    action: t.Literal('ruleDetails', { description: 'The id of the action' }),
    data: t.Object({ rules: t.Array(RuleSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  updateRuleParams: t.Object({
    ruleId: t.String({ format: 'uuid', example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  updateRuleResponse200: t.Object({
    action: t.Literal('updateRule', { description: 'The id of the action' }),
    data: t.Object({ rules: t.Array(RuleWithCategorySchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  deleteRuleParams: t.Object({
    ruleId: t.String({ format: 'uuid', example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  deleteRuleResponse200: t.Object({
    action: t.Literal('deleteRule', { description: 'The id of the action' }),
    data: t.Object({ rules: t.Array(RuleSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type RulesModel = { [k in keyof typeof RulesModel]: UnwrapSchema<(typeof RulesModel)[k]> }
