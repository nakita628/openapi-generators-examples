import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RuleSchema,
  RuleCategorySchema,
  RuleCategoryUpdateSchema,
  RuleNewSchema,
  RuleWithCategorySchema,
} from '../components'

export const rulesHandler = new Hono()
  .get(
    '/rules',
    describeRoute({
      description: 'List all rules',
      operationId: 'listRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'listRules'").describe('The id of the action'),
                  data: type({ rules: type(RuleSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Rules information',
        },
      },
      summary: 'List all rules',
      tags: ['Rules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rules',
    describeRoute({
      description: 'Create a new rule. You can specify a source rule to clone it.',
      operationId: 'createRule',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'createRule'").describe('The id of the action'),
                  data: type({ rules: type(RuleSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Rules information',
        },
      },
      summary: 'Create a rule',
      tags: ['Rules'],
    }),
    validator('json', RuleNewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rules/categories',
    describeRoute({
      description: 'Create a new rule category',
      operationId: 'CreateRuleCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'CreateRuleCategory'").describe('The id of the action'),
                  data: type({ ruleCategories: type(RuleCategorySchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Rules category information',
        },
      },
      summary: 'Create a rule category',
      tags: ['Rules'],
    }),
    validator('json', RuleCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rules/categories/:ruleCategoryId',
    describeRoute({
      description: 'Get detailed information about a rule category',
      operationId: 'GetRuleCategoryDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'GetRuleCategoryDetails'").describe('The id of the action'),
                  data: type({ rulesCategories: type(RuleCategorySchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Rules category information',
        },
      },
      summary: 'Get rule category details',
      tags: ['Rules'],
    }),
    validator('param', type({ ruleCategoryId: type('string.uuid').describe('Rule category id') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/categories/:ruleCategoryId',
    describeRoute({
      description: 'Update detailed information about a rule category',
      operationId: 'UpdateRuleCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'UpdateRuleCategory'").describe('The id of the action'),
                  data: type({ ruleCategories: type(RuleCategorySchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Rules category information',
        },
      },
      summary: 'Update rule category details',
      tags: ['Rules'],
    }),
    validator('param', type({ ruleCategoryId: type('string.uuid').describe('Rule category id') })),
    validator('json', RuleCategoryUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/categories/:ruleCategoryId',
    describeRoute({
      description:
        'Delete a group category. It must have no child groups and no children categories.',
      operationId: 'DeleteRuleCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'DeleteRuleCategory'").describe('The id of the action'),
                  data: type({ groupCategories: type(RuleCategorySchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Groups category information',
        },
      },
      summary: 'Delete group category',
      tags: ['Rules'],
    }),
    validator('param', type({ ruleCategoryId: type('string.uuid').describe('Rule category id') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rules/tree',
    describeRoute({
      description: 'Get all available rules and their categories in a tree',
      operationId: 'GetRuleTree',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'GetRuleTree'").describe('The id of the action'),
                  data: type({ ruleCategories: type({}).describe('Rule tree') }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Rules information',
        },
      },
      summary: 'Get rules tree',
      tags: ['Rules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rules/:ruleId',
    describeRoute({
      description: 'Get the details of a rule',
      operationId: 'ruleDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'ruleDetails'").describe('The id of the action'),
                  data: type({ rules: type(RuleSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Rules information',
        },
      },
      summary: 'Get a rule details',
      tags: ['Rules'],
    }),
    validator('param', type({ ruleId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:ruleId',
    describeRoute({
      description: 'Update the details of a rule',
      operationId: 'updateRule',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'updateRule'").describe('The id of the action'),
                  data: type({ rules: type(RuleWithCategorySchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Rules information',
        },
      },
      summary: 'Update a rule details',
      tags: ['Rules'],
    }),
    validator('param', type({ ruleId: 'string.uuid' })),
    validator('json', RuleWithCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/:ruleId',
    describeRoute({
      description: 'Delete a rule.',
      operationId: 'deleteRule',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'deleteRule'").describe('The id of the action'),
                  data: type({ rules: type(RuleSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Rules information',
        },
      },
      summary: 'Delete a rule',
      tags: ['Rules'],
    }),
    validator('param', type({ ruleId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
