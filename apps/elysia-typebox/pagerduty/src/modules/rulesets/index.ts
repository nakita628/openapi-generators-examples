import { Elysia, t } from 'elysia'
import {
  EventRuleSchema,
  EventRuleActionsCommonSchema,
  PaginationSchema,
  RulesetSchema,
} from '../../components/schemas'
import { RulesetsModel } from './model'

export const rulesets = new Elysia()
  .model({
    EventRule: EventRuleSchema,
    EventRuleActionsCommon: EventRuleActionsCommonSchema,
    Pagination: PaginationSchema,
    Ruleset: RulesetSchema,
  })
  .get('/rulesets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RulesetsModel.listRulesetsQuery,
    headers: RulesetsModel.listRulesetsHeaders,
    response: {
      200: RulesetsModel.listRulesetsResponse200,
      401: RulesetsModel.listRulesetsResponse401,
      403: RulesetsModel.listRulesetsResponse403,
      404: RulesetsModel.listRulesetsResponse404,
    },
    detail: {
      tags: ['Rulesets'],
      summary: 'List Rulesets',
      description:
        'List all Rulesets\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.read`\n',
      operationId: 'listRulesets',
    },
  })
  .post('/rulesets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RulesetsModel.createRulesetHeaders,
    body: RulesetsModel.createRulesetBody,
    response: {
      201: RulesetsModel.createRulesetResponse201,
      400: RulesetsModel.createRulesetResponse400,
      401: RulesetsModel.createRulesetResponse401,
      403: RulesetsModel.createRulesetResponse403,
      404: RulesetsModel.createRulesetResponse404,
    },
    detail: {
      tags: ['Rulesets'],
      summary: 'Create a Ruleset',
      description:
        'Create a new Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
      operationId: 'createRuleset',
    },
  })
  .get('/rulesets/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RulesetsModel.getRulesetParams,
    headers: RulesetsModel.getRulesetHeaders,
    response: {
      200: RulesetsModel.getRulesetResponse200,
      400: RulesetsModel.getRulesetResponse400,
      401: RulesetsModel.getRulesetResponse401,
      403: RulesetsModel.getRulesetResponse403,
      404: RulesetsModel.getRulesetResponse404,
    },
    detail: {
      tags: ['Rulesets'],
      summary: 'Get a Ruleset',
      description:
        'Get a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.read`\n',
      operationId: 'getRuleset',
    },
  })
  .put('/rulesets/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RulesetsModel.updateRulesetParams,
    headers: RulesetsModel.updateRulesetHeaders,
    body: RulesetsModel.updateRulesetBody,
    response: {
      200: RulesetsModel.updateRulesetResponse200,
      400: RulesetsModel.updateRulesetResponse400,
      401: RulesetsModel.updateRulesetResponse401,
      403: RulesetsModel.updateRulesetResponse403,
      404: RulesetsModel.updateRulesetResponse404,
      405: RulesetsModel.updateRulesetResponse405,
      409: RulesetsModel.updateRulesetResponse409,
    },
    detail: {
      tags: ['Rulesets'],
      summary: 'Update a Ruleset',
      description:
        'Update a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
      operationId: 'updateRuleset',
    },
  })
  .delete('/rulesets/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RulesetsModel.deleteRulesetParams,
    headers: RulesetsModel.deleteRulesetHeaders,
    response: {
      204: t.Void(),
      400: RulesetsModel.deleteRulesetResponse400,
      401: RulesetsModel.deleteRulesetResponse401,
      403: RulesetsModel.deleteRulesetResponse403,
      404: RulesetsModel.deleteRulesetResponse404,
      405: RulesetsModel.deleteRulesetResponse405,
      409: RulesetsModel.deleteRulesetResponse409,
    },
    detail: {
      tags: ['Rulesets'],
      summary: 'Delete a Ruleset',
      description:
        'Delete a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
      operationId: 'deleteRuleset',
    },
  })
  .get('/rulesets/:id/rules', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RulesetsModel.listRulesetEventRulesParams,
    query: RulesetsModel.listRulesetEventRulesQuery,
    headers: RulesetsModel.listRulesetEventRulesHeaders,
    response: {
      200: RulesetsModel.listRulesetEventRulesResponse200,
      401: RulesetsModel.listRulesetEventRulesResponse401,
      403: RulesetsModel.listRulesetEventRulesResponse403,
      404: RulesetsModel.listRulesetEventRulesResponse404,
    },
    detail: {
      tags: ['Rulesets'],
      summary: 'List Event Rules',
      description:
        "List all Event Rules on a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.read`\n",
      operationId: 'listRulesetEventRules',
    },
  })
  .post('/rulesets/:id/rules', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RulesetsModel.createRulesetEventRuleParams,
    headers: RulesetsModel.createRulesetEventRuleHeaders,
    body: RulesetsModel.createRulesetEventRuleBody,
    response: {
      201: RulesetsModel.createRulesetEventRuleResponse201,
      400: RulesetsModel.createRulesetEventRuleResponse400,
      401: RulesetsModel.createRulesetEventRuleResponse401,
      403: RulesetsModel.createRulesetEventRuleResponse403,
      404: RulesetsModel.createRulesetEventRuleResponse404,
      409: RulesetsModel.createRulesetEventRuleResponse409,
    },
    detail: {
      tags: ['Rulesets'],
      summary: 'Create an Event Rule',
      description:
        "Create a new Event Rule.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.write`\n",
      operationId: 'createRulesetEventRule',
    },
  })
  .get('/rulesets/:id/rules/:rule_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RulesetsModel.getRulesetEventRuleParams,
    headers: RulesetsModel.getRulesetEventRuleHeaders,
    response: {
      200: RulesetsModel.getRulesetEventRuleResponse200,
      400: RulesetsModel.getRulesetEventRuleResponse400,
      401: RulesetsModel.getRulesetEventRuleResponse401,
      403: RulesetsModel.getRulesetEventRuleResponse403,
      404: RulesetsModel.getRulesetEventRuleResponse404,
    },
    detail: {
      tags: ['Rulesets'],
      summary: 'Get an Event Rule',
      description:
        "Get an Event Rule.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.read`\n",
      operationId: 'getRulesetEventRule',
    },
  })
  .put('/rulesets/:id/rules/:rule_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RulesetsModel.updateRulesetEventRuleParams,
    headers: RulesetsModel.updateRulesetEventRuleHeaders,
    body: RulesetsModel.updateRulesetEventRuleBody,
    response: {
      200: RulesetsModel.updateRulesetEventRuleResponse200,
      400: RulesetsModel.updateRulesetEventRuleResponse400,
      401: RulesetsModel.updateRulesetEventRuleResponse401,
      403: RulesetsModel.updateRulesetEventRuleResponse403,
      404: RulesetsModel.updateRulesetEventRuleResponse404,
      405: RulesetsModel.updateRulesetEventRuleResponse405,
      409: RulesetsModel.updateRulesetEventRuleResponse409,
    },
    detail: {
      tags: ['Rulesets'],
      summary: 'Update an Event Rule',
      description:
        "Update an Event Rule. Note that the endpoint supports partial updates, so any number of the writable fields can be provided.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.write`\n",
      operationId: 'updateRulesetEventRule',
    },
  })
  .delete('/rulesets/:id/rules/:rule_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RulesetsModel.deleteRulesetEventRuleParams,
    headers: RulesetsModel.deleteRulesetEventRuleHeaders,
    response: {
      204: t.Void(),
      400: RulesetsModel.deleteRulesetEventRuleResponse400,
      401: RulesetsModel.deleteRulesetEventRuleResponse401,
      403: RulesetsModel.deleteRulesetEventRuleResponse403,
      404: RulesetsModel.deleteRulesetEventRuleResponse404,
      405: RulesetsModel.deleteRulesetEventRuleResponse405,
      409: RulesetsModel.deleteRulesetEventRuleResponse409,
    },
    detail: {
      tags: ['Rulesets'],
      summary: 'Delete an Event Rule',
      description:
        'Delete an Event Rule.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
      operationId: 'deleteRulesetEventRule',
    },
  })
