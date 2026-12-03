import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  action: z
                    .literal('getGlobalCompliance')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({
                    globalCompliance: z.object({
                      compliance: z
                        .number()
                        .meta({
                          description:
                            'Global compliance level (`-1` when no policies are defined)',
                          examples: [57],
                        }),
                      complianceDetails: z
                        .object({
                          error: z
                            .float32()
                            .meta({ examples: [1.32] })
                            .exactOptional(),
                          noReport: z
                            .float32()
                            .meta({ examples: [36.18] })
                            .exactOptional(),
                          successAlreadyOK: z
                            .float32()
                            .meta({ examples: [48.68] })
                            .exactOptional(),
                          successNotApplicable: z
                            .float32()
                            .meta({ examples: [5.92] })
                            .exactOptional(),
                          successRepaired: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                          unexpectedMissingComponent: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                          unexpectedUnknownComponent: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    }),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request', examples: ['success'] }),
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
      z.object({
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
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
                z.object({
                  action: z
                    .literal('getNodesCompliance')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({
                    nodes: z.array(
                      z.object({
                        compliance: z
                          .float32()
                          .meta({ description: 'Rule compliance level', examples: [57.43] }),
                        complianceDetails: z.object({
                          error: z
                            .float32()
                            .meta({ examples: [1.32] })
                            .exactOptional(),
                          noReport: z
                            .float32()
                            .meta({ examples: [36.18] })
                            .exactOptional(),
                          successAlreadyOK: z
                            .float32()
                            .meta({ examples: [48.68] })
                            .exactOptional(),
                          successNotApplicable: z
                            .float32()
                            .meta({ examples: [5.92] })
                            .exactOptional(),
                          successRepaired: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                          unexpectedMissingComponent: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                          unexpectedUnknownComponent: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                        }),
                        id: z
                          .uuid()
                          .meta({
                            description: 'id of the node',
                            examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                          }),
                        mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
                      }),
                    ),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request', examples: ['success'] }),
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
      z.object({
        level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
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
                z.object({
                  action: z
                    .literal('getNodeCompliance')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({
                    nodes: z.array(
                      z.object({
                        compliance: z
                          .float32()
                          .meta({ description: 'Rule compliance level', examples: [57.43] }),
                        complianceDetails: z.object({
                          error: z
                            .float32()
                            .meta({ examples: [1.32] })
                            .exactOptional(),
                          noReport: z
                            .float32()
                            .meta({ examples: [36.18] })
                            .exactOptional(),
                          successAlreadyOK: z
                            .float32()
                            .meta({ examples: [48.68] })
                            .exactOptional(),
                          successNotApplicable: z
                            .float32()
                            .meta({ examples: [5.92] })
                            .exactOptional(),
                          successRepaired: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                          unexpectedMissingComponent: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                          unexpectedUnknownComponent: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                        }),
                        id: z
                          .uuid()
                          .meta({
                            description: 'id of the node',
                            examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                          }),
                        mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
                      }),
                    ),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request', examples: ['success'] }),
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
    validator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    validator(
      'query',
      z.object({
        level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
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
                z.object({
                  action: z
                    .literal('getRulesCompliance')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({
                    rules: z.array(
                      z.object({
                        compliance: z
                          .float32()
                          .meta({ description: 'Rule compliance level', examples: [57.43] }),
                        complianceDetails: z.object({
                          error: z
                            .float32()
                            .meta({ examples: [1.32] })
                            .exactOptional(),
                          noReport: z
                            .float32()
                            .meta({ examples: [36.18] })
                            .exactOptional(),
                          successAlreadyOK: z
                            .float32()
                            .meta({ examples: [48.68] })
                            .exactOptional(),
                          successNotApplicable: z
                            .float32()
                            .meta({ examples: [5.92] })
                            .exactOptional(),
                          successRepaired: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                          unexpectedMissingComponent: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                          unexpectedUnknownComponent: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                        }),
                        id: z
                          .uuid()
                          .meta({
                            description: 'id of the rule',
                            examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                          }),
                        mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
                      }),
                    ),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request', examples: ['success'] }),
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
      z.object({
        level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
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
                z.object({
                  action: z
                    .literal('getRuleCompliance')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({
                    rules: z.array(
                      z.object({
                        compliance: z
                          .float32()
                          .meta({ description: 'Rule compliance level', examples: [57.43] }),
                        complianceDetails: z.object({
                          error: z
                            .float32()
                            .meta({ examples: [1.32] })
                            .exactOptional(),
                          noReport: z
                            .float32()
                            .meta({ examples: [36.18] })
                            .exactOptional(),
                          successAlreadyOK: z
                            .float32()
                            .meta({ examples: [48.68] })
                            .exactOptional(),
                          successNotApplicable: z
                            .float32()
                            .meta({ examples: [5.92] })
                            .exactOptional(),
                          successRepaired: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                          unexpectedMissingComponent: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                          unexpectedUnknownComponent: z
                            .float32()
                            .meta({ examples: [2.63] })
                            .exactOptional(),
                        }),
                        id: z
                          .uuid()
                          .meta({
                            description: 'id of the rule',
                            examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                          }),
                        mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
                      }),
                    ),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request', examples: ['success'] }),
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
    validator(
      'param',
      z.object({ ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    validator(
      'query',
      z.object({
        level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
