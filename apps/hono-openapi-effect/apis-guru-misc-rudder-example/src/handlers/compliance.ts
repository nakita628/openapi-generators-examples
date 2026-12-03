import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getGlobalCompliance').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      globalCompliance: Schema.Struct({
                        compliance: Schema.Number.annotate({
                          description:
                            'Global compliance level (`-1` when no policies are defined)',
                          jsonSchemaExamples: [57],
                        }),
                        complianceDetails: Schema.optionalKey(
                          Schema.Struct({
                            error: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [1.32] }),
                            ),
                            noReport: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [36.18] }),
                            ),
                            successAlreadyOK: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [48.68] }),
                            ),
                            successNotApplicable: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [5.92] }),
                            ),
                            successRepaired: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                            unexpectedMissingComponent: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                          }),
                        ),
                      }),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                      jsonSchemaExamples: ['success'],
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getNodesCompliance').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      nodes: Schema.Array(
                        Schema.Struct({
                          compliance: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({
                            description: 'Rule compliance level',
                            jsonSchemaExamples: [57.43],
                          }),
                          complianceDetails: Schema.Struct({
                            error: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [1.32] }),
                            ),
                            noReport: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [36.18] }),
                            ),
                            successAlreadyOK: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [48.68] }),
                            ),
                            successNotApplicable: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [5.92] }),
                            ),
                            successRepaired: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                            unexpectedMissingComponent: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                          }),
                          id: Schema.String.check(Schema.isUUID()).annotate({
                            description: 'id of the node',
                            jsonSchemaExamples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                          }),
                          mode: Schema.Literals([
                            'full-compliance',
                            'changes-only',
                            'reports-disabled',
                          ]),
                        }),
                      ),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                      jsonSchemaExamples: ['success'],
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [4] }),
          precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getNodeCompliance').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      nodes: Schema.Array(
                        Schema.Struct({
                          compliance: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({
                            description: 'Rule compliance level',
                            jsonSchemaExamples: [57.43],
                          }),
                          complianceDetails: Schema.Struct({
                            error: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [1.32] }),
                            ),
                            noReport: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [36.18] }),
                            ),
                            successAlreadyOK: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [48.68] }),
                            ),
                            successNotApplicable: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [5.92] }),
                            ),
                            successRepaired: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                            unexpectedMissingComponent: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                          }),
                          id: Schema.String.check(Schema.isUUID()).annotate({
                            description: 'id of the node',
                            jsonSchemaExamples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                          }),
                          mode: Schema.Literals([
                            'full-compliance',
                            'changes-only',
                            'reports-disabled',
                          ]),
                        }),
                      ),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                      jsonSchemaExamples: ['success'],
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [4] }),
          precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getRulesCompliance').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      rules: Schema.Array(
                        Schema.Struct({
                          compliance: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({
                            description: 'Rule compliance level',
                            jsonSchemaExamples: [57.43],
                          }),
                          complianceDetails: Schema.Struct({
                            error: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [1.32] }),
                            ),
                            noReport: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [36.18] }),
                            ),
                            successAlreadyOK: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [48.68] }),
                            ),
                            successNotApplicable: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [5.92] }),
                            ),
                            successRepaired: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                            unexpectedMissingComponent: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                          }),
                          id: Schema.String.check(Schema.isUUID()).annotate({
                            description: 'id of the rule',
                            jsonSchemaExamples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                          }),
                          mode: Schema.Literals([
                            'full-compliance',
                            'changes-only',
                            'reports-disabled',
                          ]),
                        }),
                      ),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                      jsonSchemaExamples: ['success'],
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [4] }),
          precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getRuleCompliance').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      rules: Schema.Array(
                        Schema.Struct({
                          compliance: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({
                            description: 'Rule compliance level',
                            jsonSchemaExamples: [57.43],
                          }),
                          complianceDetails: Schema.Struct({
                            error: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [1.32] }),
                            ),
                            noReport: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [36.18] }),
                            ),
                            successAlreadyOK: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [48.68] }),
                            ),
                            successNotApplicable: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [5.92] }),
                            ),
                            successRepaired: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                            unexpectedMissingComponent: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({ jsonSchemaExamples: [2.63] }),
                            ),
                          }),
                          id: Schema.String.check(Schema.isUUID()).annotate({
                            description: 'id of the rule',
                            jsonSchemaExamples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                          }),
                          mode: Schema.Literals([
                            'full-compliance',
                            'changes-only',
                            'reports-disabled',
                          ]),
                        }),
                      ),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                      jsonSchemaExamples: ['success'],
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [4] }),
          precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
