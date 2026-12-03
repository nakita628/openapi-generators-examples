import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.object({
                  action: v.pipe(
                    v.literal('getGlobalCompliance'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({
                    globalCompliance: v.object({
                      compliance: v.pipe(
                        v.number(),
                        v.description(
                          'Global compliance level (`-1` when no policies are defined)',
                        ),
                        v.metadata({ examples: [57] }),
                      ),
                      complianceDetails: v.optional(
                        v.partial(
                          v.object({
                            error: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [1.32] }),
                            ),
                            noReport: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [36.18] }),
                            ),
                            successAlreadyOK: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [48.68] }),
                            ),
                            successNotApplicable: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [5.92] }),
                            ),
                            successRepaired: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                            unexpectedMissingComponent: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                    v.metadata({ examples: ['success'] }),
                  ),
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
      v.object({
        precision: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '2',
          ),
          v.metadata({ examples: [0], default: 2 }),
        ),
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
                v.object({
                  action: v.pipe(
                    v.literal('getNodesCompliance'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({
                    nodes: v.array(
                      v.object({
                        compliance: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description('Rule compliance level'),
                          v.metadata({ examples: [57.43] }),
                        ),
                        complianceDetails: v.partial(
                          v.object({
                            error: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [1.32] }),
                            ),
                            noReport: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [36.18] }),
                            ),
                            successAlreadyOK: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [48.68] }),
                            ),
                            successNotApplicable: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [5.92] }),
                            ),
                            successRepaired: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                            unexpectedMissingComponent: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                          }),
                        ),
                        id: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('id of the node'),
                          v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
                        ),
                        mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
                      }),
                    ),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                    v.metadata({ examples: ['success'] }),
                  ),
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
      v.object({
        level: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ examples: [4], default: 10 }),
        ),
        precision: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '2',
          ),
          v.metadata({ examples: [0], default: 2 }),
        ),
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
                v.object({
                  action: v.pipe(
                    v.literal('getNodeCompliance'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({
                    nodes: v.array(
                      v.object({
                        compliance: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description('Rule compliance level'),
                          v.metadata({ examples: [57.43] }),
                        ),
                        complianceDetails: v.partial(
                          v.object({
                            error: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [1.32] }),
                            ),
                            noReport: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [36.18] }),
                            ),
                            successAlreadyOK: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [48.68] }),
                            ),
                            successNotApplicable: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [5.92] }),
                            ),
                            successRepaired: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                            unexpectedMissingComponent: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                          }),
                        ),
                        id: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('id of the node'),
                          v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
                        ),
                        mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
                      }),
                    ),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                    v.metadata({ examples: ['success'] }),
                  ),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        level: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ examples: [4], default: 10 }),
        ),
        precision: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '2',
          ),
          v.metadata({ examples: [0], default: 2 }),
        ),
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
                v.object({
                  action: v.pipe(
                    v.literal('getRulesCompliance'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({
                    rules: v.array(
                      v.object({
                        compliance: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description('Rule compliance level'),
                          v.metadata({ examples: [57.43] }),
                        ),
                        complianceDetails: v.partial(
                          v.object({
                            error: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [1.32] }),
                            ),
                            noReport: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [36.18] }),
                            ),
                            successAlreadyOK: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [48.68] }),
                            ),
                            successNotApplicable: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [5.92] }),
                            ),
                            successRepaired: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                            unexpectedMissingComponent: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                          }),
                        ),
                        id: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('id of the rule'),
                          v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
                        ),
                        mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
                      }),
                    ),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                    v.metadata({ examples: ['success'] }),
                  ),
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
      v.object({
        level: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ examples: [4], default: 10 }),
        ),
        precision: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '2',
          ),
          v.metadata({ examples: [0], default: 2 }),
        ),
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
                v.object({
                  action: v.pipe(
                    v.literal('getRuleCompliance'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({
                    rules: v.array(
                      v.object({
                        compliance: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description('Rule compliance level'),
                          v.metadata({ examples: [57.43] }),
                        ),
                        complianceDetails: v.partial(
                          v.object({
                            error: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [1.32] }),
                            ),
                            noReport: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [36.18] }),
                            ),
                            successAlreadyOK: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [48.68] }),
                            ),
                            successNotApplicable: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [5.92] }),
                            ),
                            successRepaired: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                            unexpectedMissingComponent: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.metadata({ examples: [2.63] }),
                            ),
                          }),
                        ),
                        id: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('id of the rule'),
                          v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
                        ),
                        mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
                      }),
                    ),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                    v.metadata({ examples: ['success'] }),
                  ),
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
    validator(
      'query',
      v.object({
        level: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ examples: [4], default: 10 }),
        ),
        precision: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '2',
          ),
          v.metadata({ examples: [0], default: 2 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
