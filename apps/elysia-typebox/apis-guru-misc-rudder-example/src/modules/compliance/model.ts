import { t, type UnwrapSchema } from 'elysia'

export const ComplianceModel = {
  getGlobalComplianceQuery: t.Object({
    precision: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 2 })),
  }),
  getGlobalComplianceResponse200: t.Object({
    action: t.Literal('getGlobalCompliance', { description: 'The id of the action' }),
    data: t.Object({
      globalCompliance: t.Object({
        compliance: t.Number({
          format: 'integer',
          example: 57,
          description: 'Global compliance level (`-1` when no policies are defined)',
        }),
        complianceDetails: t.Optional(
          t.Object({
            error: t.Optional(t.Number({ format: 'float', example: 1.32 })),
            noReport: t.Optional(t.Number({ format: 'float', example: 36.18 })),
            successAlreadyOK: t.Optional(t.Number({ format: 'float', example: 48.68 })),
            successNotApplicable: t.Optional(t.Number({ format: 'float', example: 5.92 })),
            successRepaired: t.Optional(t.Number({ format: 'float', example: 2.63 })),
            unexpectedMissingComponent: t.Optional(t.Number({ format: 'float', example: 2.63 })),
            unexpectedUnknownComponent: t.Optional(t.Number({ format: 'float', example: 2.63 })),
          }),
        ),
      }),
    }),
    result: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getNodesComplianceQuery: t.Object({
    level: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 10 })),
    precision: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 2 })),
  }),
  getNodesComplianceResponse200: t.Object({
    action: t.Literal('getNodesCompliance', { description: 'The id of the action' }),
    data: t.Object({
      nodes: t.Array(
        t.Object({
          compliance: t.Number({
            format: 'float',
            example: 57.43,
            description: 'Rule compliance level',
          }),
          complianceDetails: t.Object({
            error: t.Optional(t.Number({ format: 'float', example: 1.32 })),
            noReport: t.Optional(t.Number({ format: 'float', example: 36.18 })),
            successAlreadyOK: t.Optional(t.Number({ format: 'float', example: 48.68 })),
            successNotApplicable: t.Optional(t.Number({ format: 'float', example: 5.92 })),
            successRepaired: t.Optional(t.Number({ format: 'float', example: 2.63 })),
            unexpectedMissingComponent: t.Optional(t.Number({ format: 'float', example: 2.63 })),
            unexpectedUnknownComponent: t.Optional(t.Number({ format: 'float', example: 2.63 })),
          }),
          id: t.String({
            format: 'uuid',
            example: 'f37f4928-fcb5-4acf-a422-d40f123a9670',
            description: 'id of the node',
          }),
          mode: t.UnionEnum(['full-compliance', 'changes-only', 'reports-disabled'], {
            default: undefined,
          }),
        }),
      ),
    }),
    result: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getNodeComplianceParams: t.Object({
    nodeId: t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  getNodeComplianceQuery: t.Object({
    level: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 10 })),
    precision: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 2 })),
  }),
  getNodeComplianceResponse200: t.Object({
    action: t.Literal('getNodeCompliance', { description: 'The id of the action' }),
    data: t.Object({
      nodes: t.Array(
        t.Object({
          compliance: t.Number({
            format: 'float',
            example: 57.43,
            description: 'Rule compliance level',
          }),
          complianceDetails: t.Object({
            error: t.Optional(t.Number({ format: 'float', example: 1.32 })),
            noReport: t.Optional(t.Number({ format: 'float', example: 36.18 })),
            successAlreadyOK: t.Optional(t.Number({ format: 'float', example: 48.68 })),
            successNotApplicable: t.Optional(t.Number({ format: 'float', example: 5.92 })),
            successRepaired: t.Optional(t.Number({ format: 'float', example: 2.63 })),
            unexpectedMissingComponent: t.Optional(t.Number({ format: 'float', example: 2.63 })),
            unexpectedUnknownComponent: t.Optional(t.Number({ format: 'float', example: 2.63 })),
          }),
          id: t.String({
            format: 'uuid',
            example: 'f37f4928-fcb5-4acf-a422-d40f123a9670',
            description: 'id of the node',
          }),
          mode: t.UnionEnum(['full-compliance', 'changes-only', 'reports-disabled'], {
            default: undefined,
          }),
        }),
      ),
    }),
    result: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getRulesComplianceQuery: t.Object({
    level: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 10 })),
    precision: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 2 })),
  }),
  getRulesComplianceResponse200: t.Object({
    action: t.Literal('getRulesCompliance', { description: 'The id of the action' }),
    data: t.Object({
      rules: t.Array(
        t.Object({
          compliance: t.Number({
            format: 'float',
            example: 57.43,
            description: 'Rule compliance level',
          }),
          complianceDetails: t.Object({
            error: t.Optional(t.Number({ format: 'float', example: 1.32 })),
            noReport: t.Optional(t.Number({ format: 'float', example: 36.18 })),
            successAlreadyOK: t.Optional(t.Number({ format: 'float', example: 48.68 })),
            successNotApplicable: t.Optional(t.Number({ format: 'float', example: 5.92 })),
            successRepaired: t.Optional(t.Number({ format: 'float', example: 2.63 })),
            unexpectedMissingComponent: t.Optional(t.Number({ format: 'float', example: 2.63 })),
            unexpectedUnknownComponent: t.Optional(t.Number({ format: 'float', example: 2.63 })),
          }),
          id: t.String({
            format: 'uuid',
            example: 'f37f4928-fcb5-4acf-a422-d40f123a9670',
            description: 'id of the rule',
          }),
          mode: t.UnionEnum(['full-compliance', 'changes-only', 'reports-disabled'], {
            default: undefined,
          }),
        }),
      ),
    }),
    result: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getRuleComplianceParams: t.Object({
    ruleId: t.String({ format: 'uuid', example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  getRuleComplianceQuery: t.Object({
    level: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 10 })),
    precision: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 2 })),
  }),
  getRuleComplianceResponse200: t.Object({
    action: t.Literal('getRuleCompliance', { description: 'The id of the action' }),
    data: t.Object({
      rules: t.Array(
        t.Object({
          compliance: t.Number({
            format: 'float',
            example: 57.43,
            description: 'Rule compliance level',
          }),
          complianceDetails: t.Object({
            error: t.Optional(t.Number({ format: 'float', example: 1.32 })),
            noReport: t.Optional(t.Number({ format: 'float', example: 36.18 })),
            successAlreadyOK: t.Optional(t.Number({ format: 'float', example: 48.68 })),
            successNotApplicable: t.Optional(t.Number({ format: 'float', example: 5.92 })),
            successRepaired: t.Optional(t.Number({ format: 'float', example: 2.63 })),
            unexpectedMissingComponent: t.Optional(t.Number({ format: 'float', example: 2.63 })),
            unexpectedUnknownComponent: t.Optional(t.Number({ format: 'float', example: 2.63 })),
          }),
          id: t.String({
            format: 'uuid',
            example: 'f37f4928-fcb5-4acf-a422-d40f123a9670',
            description: 'id of the rule',
          }),
          mode: t.UnionEnum(['full-compliance', 'changes-only', 'reports-disabled'], {
            default: undefined,
          }),
        }),
      ),
    }),
    result: t.UnionEnum(['success', 'error'], {
      example: 'success',
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type ComplianceModel = {
  [k in keyof typeof ComplianceModel]: UnwrapSchema<(typeof ComplianceModel)[k]>
}
