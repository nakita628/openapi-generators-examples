import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('listRules').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ rules: Schema.Array(RuleSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('createRule').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ rules: Schema.Array(RuleSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Rules information',
        },
      },
      summary: 'Create a rule',
      tags: ['Rules'],
    }),
    validator('json', Schema.toStandardSchemaV1(RuleNewSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('CreateRuleCategory').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ ruleCategories: Schema.Array(RuleCategorySchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Rules category information',
        },
      },
      summary: 'Create a rule category',
      tags: ['Rules'],
    }),
    validator('json', Schema.toStandardSchemaV1(RuleCategorySchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('GetRuleCategoryDetails').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ rulesCategories: Schema.Array(RuleCategorySchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleCategoryId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Rule category id',
            jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('UpdateRuleCategory').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ ruleCategories: Schema.Array(RuleCategorySchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleCategoryId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Rule category id',
            jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RuleCategoryUpdateSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('DeleteRuleCategory').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ groupCategories: Schema.Array(RuleCategorySchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleCategoryId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Rule category id',
            jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('GetRuleTree').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      ruleCategories: Schema.Struct({}).annotate({
                        description: 'Rule tree',
                        jsonSchemaExamples: [null],
                      }),
                    }).annotate({
                      jsonSchemaExamples: [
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
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('ruleDetails').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ rules: Schema.Array(RuleSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('updateRule').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ rules: Schema.Array(RuleWithCategorySchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RuleWithCategorySchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('deleteRule').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ rules: Schema.Array(RuleSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
