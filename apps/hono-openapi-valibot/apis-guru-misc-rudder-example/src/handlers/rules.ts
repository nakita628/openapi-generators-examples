import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  action: v.pipe(v.literal('listRules'), v.description('The id of the action')),
                  data: v.object({ rules: v.array(RuleSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('createRule'), v.description('The id of the action')),
                  data: v.object({ rules: v.array(RuleSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('CreateRuleCategory'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ ruleCategories: v.array(RuleCategorySchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('GetRuleCategoryDetails'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ rulesCategories: v.array(RuleCategorySchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({
        ruleCategoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Rule category id'),
          v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
        ),
      }),
    ),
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
                v.object({
                  action: v.pipe(
                    v.literal('UpdateRuleCategory'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ ruleCategories: v.array(RuleCategorySchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({
        ruleCategoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Rule category id'),
          v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
        ),
      }),
    ),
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
                v.object({
                  action: v.pipe(
                    v.literal('DeleteRuleCategory'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ groupCategories: v.array(RuleCategorySchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({
        ruleCategoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Rule category id'),
          v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
        ),
      }),
    ),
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
                v.object({
                  action: v.pipe(v.literal('GetRuleTree'), v.description('The id of the action')),
                  data: v.pipe(
                    v.object({
                      ruleCategories: v.pipe(
                        v.object({}),
                        v.description('Rule tree'),
                        v.metadata({ examples: [null] }),
                      ),
                    }),
                    v.metadata({
                      examples: [
                        {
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
                      ],
                    }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('ruleDetails'), v.description('The id of the action')),
                  data: v.object({ rules: v.array(RuleSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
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
                v.object({
                  action: v.pipe(v.literal('updateRule'), v.description('The id of the action')),
                  data: v.object({ rules: v.array(RuleWithCategorySchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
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
                v.object({
                  action: v.pipe(v.literal('deleteRule'), v.description('The id of the action')),
                  data: v.object({ rules: v.array(RuleSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
