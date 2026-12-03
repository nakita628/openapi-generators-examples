import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getGlobalCompliance', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({
                      globalCompliance: Type.Object({
                        compliance: Type.Number({
                          description:
                            'Global compliance level (`-1` when no policies are defined)',
                          examples: [57],
                        }),
                        complianceDetails: Type.Optional(
                          Type.Object({
                            error: Type.Optional(Type.Number({ examples: [1.32] })),
                            noReport: Type.Optional(Type.Number({ examples: [36.18] })),
                            successAlreadyOK: Type.Optional(Type.Number({ examples: [48.68] })),
                            successNotApplicable: Type.Optional(Type.Number({ examples: [5.92] })),
                            successRepaired: Type.Optional(Type.Number({ examples: [2.63] })),
                            unexpectedMissingComponent: Type.Optional(
                              Type.Number({ examples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: Type.Optional(
                              Type.Number({ examples: [2.63] }),
                            ),
                          }),
                        ),
                      }),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                      examples: ['success'],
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
      toStandardSchemaV1(
        Type.Object({
          precision: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getNodesCompliance', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({
                      nodes: Type.Array(
                        Type.Object({
                          compliance: Type.Number({
                            description: 'Rule compliance level',
                            examples: [57.43],
                          }),
                          complianceDetails: Type.Object({
                            error: Type.Optional(Type.Number({ examples: [1.32] })),
                            noReport: Type.Optional(Type.Number({ examples: [36.18] })),
                            successAlreadyOK: Type.Optional(Type.Number({ examples: [48.68] })),
                            successNotApplicable: Type.Optional(Type.Number({ examples: [5.92] })),
                            successRepaired: Type.Optional(Type.Number({ examples: [2.63] })),
                            unexpectedMissingComponent: Type.Optional(
                              Type.Number({ examples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: Type.Optional(
                              Type.Number({ examples: [2.63] }),
                            ),
                          }),
                          id: Type.String({
                            format: 'uuid',
                            description: 'id of the node',
                            examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                          }),
                          mode: Type.Union([
                            Type.Literal('full-compliance'),
                            Type.Literal('changes-only'),
                            Type.Literal('reports-disabled'),
                          ]),
                        }),
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                      examples: ['success'],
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
      toStandardSchemaV1(
        Type.Object({
          level: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          precision: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getNodeCompliance', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({
                      nodes: Type.Array(
                        Type.Object({
                          compliance: Type.Number({
                            description: 'Rule compliance level',
                            examples: [57.43],
                          }),
                          complianceDetails: Type.Object({
                            error: Type.Optional(Type.Number({ examples: [1.32] })),
                            noReport: Type.Optional(Type.Number({ examples: [36.18] })),
                            successAlreadyOK: Type.Optional(Type.Number({ examples: [48.68] })),
                            successNotApplicable: Type.Optional(Type.Number({ examples: [5.92] })),
                            successRepaired: Type.Optional(Type.Number({ examples: [2.63] })),
                            unexpectedMissingComponent: Type.Optional(
                              Type.Number({ examples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: Type.Optional(
                              Type.Number({ examples: [2.63] }),
                            ),
                          }),
                          id: Type.String({
                            format: 'uuid',
                            description: 'id of the node',
                            examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                          }),
                          mode: Type.Union([
                            Type.Literal('full-compliance'),
                            Type.Literal('changes-only'),
                            Type.Literal('reports-disabled'),
                          ]),
                        }),
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                      examples: ['success'],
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
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          level: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          precision: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getRulesCompliance', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({
                      rules: Type.Array(
                        Type.Object({
                          compliance: Type.Number({
                            description: 'Rule compliance level',
                            examples: [57.43],
                          }),
                          complianceDetails: Type.Object({
                            error: Type.Optional(Type.Number({ examples: [1.32] })),
                            noReport: Type.Optional(Type.Number({ examples: [36.18] })),
                            successAlreadyOK: Type.Optional(Type.Number({ examples: [48.68] })),
                            successNotApplicable: Type.Optional(Type.Number({ examples: [5.92] })),
                            successRepaired: Type.Optional(Type.Number({ examples: [2.63] })),
                            unexpectedMissingComponent: Type.Optional(
                              Type.Number({ examples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: Type.Optional(
                              Type.Number({ examples: [2.63] }),
                            ),
                          }),
                          id: Type.String({
                            format: 'uuid',
                            description: 'id of the rule',
                            examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                          }),
                          mode: Type.Union([
                            Type.Literal('full-compliance'),
                            Type.Literal('changes-only'),
                            Type.Literal('reports-disabled'),
                          ]),
                        }),
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                      examples: ['success'],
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
      toStandardSchemaV1(
        Type.Object({
          level: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          precision: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getRuleCompliance', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({
                      rules: Type.Array(
                        Type.Object({
                          compliance: Type.Number({
                            description: 'Rule compliance level',
                            examples: [57.43],
                          }),
                          complianceDetails: Type.Object({
                            error: Type.Optional(Type.Number({ examples: [1.32] })),
                            noReport: Type.Optional(Type.Number({ examples: [36.18] })),
                            successAlreadyOK: Type.Optional(Type.Number({ examples: [48.68] })),
                            successNotApplicable: Type.Optional(Type.Number({ examples: [5.92] })),
                            successRepaired: Type.Optional(Type.Number({ examples: [2.63] })),
                            unexpectedMissingComponent: Type.Optional(
                              Type.Number({ examples: [2.63] }),
                            ),
                            unexpectedUnknownComponent: Type.Optional(
                              Type.Number({ examples: [2.63] }),
                            ),
                          }),
                          id: Type.String({
                            format: 'uuid',
                            description: 'id of the rule',
                            examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                          }),
                          mode: Type.Union([
                            Type.Literal('full-compliance'),
                            Type.Literal('changes-only'),
                            Type.Literal('reports-disabled'),
                          ]),
                        }),
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                      examples: ['success'],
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
      toStandardSchemaV1(
        Type.Object({
          ruleId: Type.String({
            format: 'uuid',
            examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          level: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          precision: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
