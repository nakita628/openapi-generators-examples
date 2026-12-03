import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EventRuleSchema,
  RulesetSchema,
  PaginationSchema,
  ArgumentErrorResponse,
  ConflictResponse,
  ForbiddenResponse,
  NotAllowedResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const rulesetsHandler = new Hono()
  .get(
    '/rulesets',
    describeRoute({
      tags: ['Rulesets'],
      operationId: 'listRulesets',
      description:
        'List all Rulesets\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.read`\n',
      summary: 'List Rulesets',
      responses: {
        '200': {
          description: 'A paginated array of Ruleset objects.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({ rulesets: Type.Optional(Type.Array(RulesetSchema)) }),
                  ]),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    rulesets: [
                      {
                        id: '0e84de00-9511-4380-9f4f-a7b568bb49a0',
                        name: 'MySQL Clusters',
                        type: 'global',
                        routing_keys: ['R0212P1QXGEIQE2NMTQ7L7WXD00DWHIN'],
                        self: 'https://api.pagerduty.com/rulesets/0e84de00-9511-4380-9f4f-a7b568bb49a0',
                        created_at: '2019-12-24T21:18:52Z',
                        creator: {
                          type: 'user_reference',
                          self: 'https://api.pagerduty.com/users/PABO808',
                          id: 'PABO808',
                        },
                        updated_at: '2019-12-25T14:54:23Z',
                        updater: {
                          type: 'user_reference',
                          self: 'https://api.pagerduty.com/users/PABO808',
                          id: 'PABO808',
                        },
                        team: {
                          type: 'team_reference',
                          self: 'https://api.pagerduty.com/teams/P3ZQXDF',
                          id: 'P3ZQXDF',
                        },
                      },
                    ],
                    limit: 25,
                    offset: 0,
                    more: false,
                    total: null,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rulesets',
    describeRoute({
      tags: ['Rulesets'],
      operationId: 'createRuleset',
      description:
        'Create a new Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
      summary: 'Create a Ruleset',
      responses: {
        '201': {
          description: 'The Ruleset that was created.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ ruleset: Type.Optional(RulesetSchema) })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    rulesets: {
                      id: '0e84de00-9511-4380-9f4f-a7b568bb49a0',
                      name: 'MySQL Clusters',
                      type: 'global',
                      routing_keys: ['R0212P1QXGEIQE2NMTQ7L7WXD00DWHIN'],
                      self: 'https://api.pagerduty.com/rulesets/0e84de00-9511-4380-9f4f-a7b568bb49a0',
                      created_at: '2019-12-24T21:18:52Z',
                      creator: {
                        type: 'user_reference',
                        self: 'https://api.pagerduty.com/users/PABO808',
                        id: 'PABO808',
                      },
                      updated_at: '2019-12-25T14:54:23Z',
                      updater: {
                        type: 'user_reference',
                        self: 'https://api.pagerduty.com/users/PABO808',
                        id: 'PABO808',
                      },
                      team: {
                        type: 'team_reference',
                        self: 'https://api.pagerduty.com/teams/P3ZQXDF',
                        id: 'P3ZQXDF',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ruleset: Type.Intersect([RulesetSchema, Type.Object({}, { required: ['name'] })]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rulesets/:id',
    describeRoute({
      tags: ['Rulesets'],
      operationId: 'getRuleset',
      description:
        'Get a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.read`\n',
      summary: 'Get a Ruleset',
      responses: {
        '200': {
          description: 'The Ruleset object.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ ruleset: Type.Optional(RulesetSchema) })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    ruleset: {
                      id: '0e84de00-9511-4380-9f4f-a7b568bb49a0',
                      name: 'MySQL Clusters',
                      type: 'global',
                      routing_keys: ['R0212P1QXGEIQE2NMTQ7L7WXD00DWHIN'],
                      self: 'https://api.pagerduty.com/rulesets/0e84de00-9511-4380-9f4f-a7b568bb49a0',
                      created_at: '2019-12-24T21:18:52Z',
                      creator: {
                        type: 'user_reference',
                        self: 'https://api.pagerduty.com/users/PABO808',
                        id: 'PABO808',
                      },
                      updated_at: '2019-12-25T14:54:23Z',
                      updater: {
                        type: 'user_reference',
                        self: 'https://api.pagerduty.com/users/PABO808',
                        id: 'PABO808',
                      },
                      team: {
                        type: 'team_reference',
                        self: 'https://api.pagerduty.com/teams/P3ZQXDF',
                        id: 'P3ZQXDF',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rulesets/:id',
    describeRoute({
      tags: ['Rulesets'],
      operationId: 'updateRuleset',
      description:
        'Update a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
      summary: 'Update a Ruleset',
      responses: {
        '200': {
          description: 'The Ruleset that was updated.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ ruleset: Type.Optional(RulesetSchema) })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    rulesets: {
                      id: '0e84de00-9511-4380-9f4f-a7b568bb49a0',
                      name: 'MySQL Clusters',
                      type: 'global',
                      routing_keys: ['R0212P1QXGEIQE2NMTQ7L7WXD00DWHIN'],
                      self: 'https://api.pagerduty.com/rulesets/0e84de00-9511-4380-9f4f-a7b568bb49a0',
                      created_at: '2019-12-24T21:18:52Z',
                      creator: {
                        type: 'user_reference',
                        self: 'https://api.pagerduty.com/users/PABO808',
                        id: 'PABO808',
                      },
                      updated_at: '2019-12-25T14:54:23Z',
                      updater: {
                        type: 'user_reference',
                        self: 'https://api.pagerduty.com/users/PABO808',
                        id: 'PABO808',
                      },
                      team: {
                        type: 'team_reference',
                        self: 'https://api.pagerduty.com/teams/P3ZQXDF',
                        id: 'P3ZQXDF',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ ruleset: RulesetSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rulesets/:id',
    describeRoute({
      tags: ['Rulesets'],
      operationId: 'deleteRuleset',
      description:
        'Delete a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
      summary: 'Delete a Ruleset',
      responses: {
        '204': { description: 'The Ruleset was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rulesets/:id/rules',
    describeRoute({
      tags: ['Rulesets'],
      operationId: 'listRulesetEventRules',
      description:
        "List all Event Rules on a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.read`\n",
      summary: 'List Event Rules',
      responses: {
        '200': {
          description: 'A paginated array of Event Rule objects.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({
                      rules: Type.Optional(
                        Type.Array(EventRuleSchema, {
                          description: 'The paginated list of rules of the Ruleset.',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    rules: [
                      {
                        id: '14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                        position: 0,
                        disabled: false,
                        catch_all: false,
                        self: 'https://api.pagerduty.com/rulesets/0e84de00-9511-4380-9f4f-a7b568bb49a0/rules/14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                        conditions: {
                          operator: 'and',
                          subconditions: [
                            {
                              operator: 'contains',
                              parameters: { value: 'mysql', path: 'details.host' },
                            },
                          ],
                        },
                        time_frame: {
                          active_between: { start_time: 1577880000000, end_time: 1580558400000 },
                        },
                        actions: {
                          annotate: { value: 'This incident was created by a Global Event Rule' },
                          route: { value: 'PI2KBWI' },
                          priority: { value: 'PCMUB6F' },
                          severity: { value: 'warning' },
                          extractions: [
                            {
                              target: 'dedup_key',
                              source: 'details.error_summary',
                              regex: 'Host (.*) is experiencing errors',
                            },
                          ],
                        },
                      },
                      {
                        id: '0d819a5a-b714-4bae-9333-dc73ea0daefb',
                        position: 1,
                        disabled: false,
                        catch_all: true,
                        self: 'https://api.pagerduty.com/rulesets/0e84de00-9511-4380-9f4f-a7b568bb49a0/rules/0d819a5a-b714-4bae-9333-dc73ea0daefb',
                        actions: {
                          suppress: { value: true },
                          severity: null,
                          route: null,
                          priority: null,
                          extractions: [],
                          event_action: null,
                          annotate: null,
                        },
                      },
                    ],
                    limit: 25,
                    offset: 0,
                    more: false,
                    total: null,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rulesets/:id/rules',
    describeRoute({
      tags: ['Rulesets'],
      operationId: 'createRulesetEventRule',
      description:
        "Create a new Event Rule.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.write`\n",
      summary: 'Create an Event Rule',
      responses: {
        '201': {
          description: 'The Event Rule that was created.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ rule: Type.Optional(EventRuleSchema) })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    ruleset: {
                      id: '14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                      position: 0,
                      disabled: false,
                      catch_all: false,
                      self: 'https://api.pagerduty.com/rulesets/0e84de00-9511-4380-9f4f-a7b568bb49a0/rules/14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                      conditions: {
                        operator: 'and',
                        subconditions: [
                          {
                            operator: 'contains',
                            parameters: { value: 'mysql', path: 'details.host' },
                          },
                        ],
                      },
                      time_frame: {
                        active_between: { start_time: 1577880000000, end_time: 1580558400000 },
                      },
                      actions: {
                        annotate: { value: 'This incident was created by a Global Event Rule' },
                        route: { value: 'PI2KBWI' },
                        priority: { value: 'PCMUB6F' },
                        severity: { value: 'warning' },
                        extractions: [
                          {
                            target: 'dedup_key',
                            source: 'details.error_summary',
                            regex: 'Host (.*) is experiencing errors',
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ rule: EventRuleSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rulesets/:id/rules/:rule_id',
    describeRoute({
      tags: ['Rulesets'],
      operationId: 'getRulesetEventRule',
      description:
        "Get an Event Rule.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.read`\n",
      summary: 'Get an Event Rule',
      responses: {
        '200': {
          description: 'The Event Rule object.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ rule: Type.Optional(EventRuleSchema) })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    rule: {
                      id: '14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                      position: 0,
                      disabled: false,
                      catch_all: false,
                      self: 'https://api.pagerduty.com/rulesets/0e84de00-9511-4380-9f4f-a7b568bb49a0/rules/14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                      conditions: {
                        operator: 'and',
                        subconditions: [
                          {
                            operator: 'contains',
                            parameters: { value: 'mysql', path: 'details.host' },
                          },
                        ],
                      },
                      time_frame: {
                        active_between: { start_time: 1577880000000, end_time: 1580558400000 },
                      },
                      actions: {
                        annotate: { value: 'This incident was created by a Global Event Rule' },
                        route: { value: 'PI2KBWI' },
                        priority: { value: 'PCMUB6F' },
                        severity: { value: 'warning' },
                        extractions: [
                          {
                            target: 'dedup_key',
                            template: '{{error_level}} error on host {{host}}',
                          },
                        ],
                      },
                      variables: [
                        {
                          name: 'error_level',
                          type: 'regex',
                          parameters: {
                            value: '.*error level is (\\w+)\\.',
                            path: 'payload.summary',
                          },
                        },
                        {
                          name: 'host',
                          type: 'regex',
                          parameters: { value: '(.*)-USW2', path: 'payload.host.human_name' },
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), rule_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rulesets/:id/rules/:rule_id',
    describeRoute({
      tags: ['Rulesets'],
      operationId: 'updateRulesetEventRule',
      summary: 'Update an Event Rule',
      description:
        "Update an Event Rule. Note that the endpoint supports partial updates, so any number of the writable fields can be provided.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.write`\n",
      responses: {
        '200': {
          description: 'The Event Rule that was updated.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ rule: Type.Optional(EventRuleSchema) })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    rule: {
                      id: '14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                      position: 0,
                      disabled: false,
                      catch_all: false,
                      self: 'https://api.pagerduty.com/rulesets/0e84de00-9511-4380-9f4f-a7b568bb49a0/rules/14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                      conditions: {
                        operator: 'and',
                        subconditions: [
                          {
                            operator: 'contains',
                            parameters: { value: 'mysql', path: 'details.host' },
                          },
                        ],
                      },
                      time_frame: {
                        active_between: { start_time: 1577880000000, end_time: 1580558400000 },
                      },
                      actions: {
                        annotate: { value: 'This incident was created by a Global Event Rule' },
                        route: { value: 'PI2KBWI' },
                        priority: { value: 'PCMUB6F' },
                        severity: { value: 'warning' },
                        extractions: [
                          {
                            target: 'dedup_key',
                            source: 'details.error_summary',
                            regex: 'Host (.*) is experiencing errors',
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), rule_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          rule: Type.Optional(EventRuleSchema),
          rule_id: Type.String({ description: 'The id of the Event Rule to update.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rulesets/:id/rules/:rule_id',
    describeRoute({
      tags: ['Rulesets'],
      operationId: 'deleteRulesetEventRule',
      description:
        'Delete an Event Rule.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
      summary: 'Delete an Event Rule',
      responses: {
        '204': { description: 'The Event Rule was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), rule_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
