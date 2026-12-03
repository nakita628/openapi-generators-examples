import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const complianceHandler = new Hono()
  .get(
    '/compliance',
    describeRoute({
      description: 'Get current global compliance of a Rudder server',
      operationId: 'getGlobalCompliance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'getGlobalCompliance'").describe('The id of the action'),
                  data: type({
                    globalCompliance: type({
                      compliance: type('number').describe(
                        'Global compliance level (`-1` when no policies are defined)',
                      ),
                      'complianceDetails?': type({
                        'error?': type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                        'noReport?': type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                        'successAlreadyOK?': type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                        'successNotApplicable?': type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                        'successRepaired?': type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                        'unexpectedMissingComponent?': type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                        'unexpectedUnknownComponent?': type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      }),
                    }),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Global compliance',
      tags: ['Compliance'],
    }),
    validator(
      'query',
      type({
        'precision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/compliance/nodes',
    describeRoute({
      description: 'Get current compliance of all the nodes of a Rudder server',
      operationId: 'getNodesCompliance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'getNodesCompliance'").describe('The id of the action'),
                  data: type({
                    nodes: type(
                      type({
                        compliance: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('Rule compliance level'),
                        complianceDetails: type({
                          'error?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'noReport?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'successAlreadyOK?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'successNotApplicable?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'successRepaired?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'unexpectedMissingComponent?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'unexpectedUnknownComponent?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                        }),
                        id: type('string.uuid').describe('id of the node'),
                        mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
                      }),
                    ).array(),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Compliance details for all nodes',
      tags: ['Compliance'],
    }),
    validator(
      'query',
      type({
        'level?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'precision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/compliance/nodes/:nodeId',
    describeRoute({
      description: 'Get current compliance of a node of a Rudder server',
      operationId: 'getNodeCompliance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'getNodeCompliance'").describe('The id of the action'),
                  data: type({
                    nodes: type(
                      type({
                        compliance: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('Rule compliance level'),
                        complianceDetails: type({
                          'error?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'noReport?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'successAlreadyOK?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'successNotApplicable?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'successRepaired?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'unexpectedMissingComponent?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'unexpectedUnknownComponent?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                        }),
                        id: type('string.uuid').describe('id of the node'),
                        mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
                      }),
                    ).array(),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Compliance details by node',
      tags: ['Compliance'],
    }),
    validator('param', type({ nodeId: 'string' })),
    validator(
      'query',
      type({
        'level?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'precision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/compliance/rules',
    describeRoute({
      description: 'Get current compliance of all the rules of a Rudder server',
      operationId: 'getRulesCompliance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'getRulesCompliance'").describe('The id of the action'),
                  data: type({
                    rules: type(
                      type({
                        compliance: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('Rule compliance level'),
                        complianceDetails: type({
                          'error?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'noReport?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'successAlreadyOK?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'successNotApplicable?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'successRepaired?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'unexpectedMissingComponent?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'unexpectedUnknownComponent?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                        }),
                        id: type('string.uuid').describe('id of the rule'),
                        mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
                      }),
                    ).array(),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Compliance details for all rules',
      tags: ['Compliance'],
    }),
    validator(
      'query',
      type({
        'level?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'precision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/compliance/rules/:ruleId',
    describeRoute({
      description: 'Get current compliance of a rule of a Rudder server',
      operationId: 'getRuleCompliance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'getRuleCompliance'").describe('The id of the action'),
                  data: type({
                    rules: type(
                      type({
                        compliance: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('Rule compliance level'),
                        complianceDetails: type({
                          'error?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'noReport?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'successAlreadyOK?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'successNotApplicable?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'successRepaired?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'unexpectedMissingComponent?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                          'unexpectedUnknownComponent?': type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                        }),
                        id: type('string.uuid').describe('id of the rule'),
                        mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
                      }),
                    ).array(),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Compliance details by rule',
      tags: ['Compliance'],
    }),
    validator('param', type({ ruleId: 'string.uuid' })),
    validator(
      'query',
      type({
        'level?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'precision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
