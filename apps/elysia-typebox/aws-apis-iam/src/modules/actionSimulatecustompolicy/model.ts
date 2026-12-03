import { t, type UnwrapSchema } from 'elysia'
import { ContextEntrySchema } from '../../components/schemas'

export const ActionSimulatecustompolicyModel = {
  GET_SimulateCustomPolicyQuery: t.Object({
    PolicyInputList: t.Array(
      t.String({
        pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
        minLength: 1,
        maxLength: 131072,
      }),
    ),
    PermissionsBoundaryPolicyInputList: t.Optional(
      t.Array(
        t.String({
          pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
          minLength: 1,
          maxLength: 131072,
        }),
      ),
    ),
    ActionNames: t.Array(t.String({ minLength: 3, maxLength: 128 })),
    ResourceArns: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 2048 }))),
    ResourcePolicy: t.Optional(
      t.String({
        pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
        minLength: 1,
        maxLength: 131072,
      }),
    ),
    ResourceOwner: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    CallerArn: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    ContextEntries: t.Optional(t.Array(ContextEntrySchema)),
    ResourceHandlingOption: t.Optional(t.String({ minLength: 1, maxLength: 64 })),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    Marker: t.Optional(t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 320 })),
    Action: t.Literal('SimulateCustomPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_SimulateCustomPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SimulateCustomPolicyQuery: t.Object({
    MaxItems: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('SimulateCustomPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_SimulateCustomPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSimulatecustompolicyModel = {
  [k in keyof typeof ActionSimulatecustompolicyModel]: UnwrapSchema<
    (typeof ActionSimulatecustompolicyModel)[k]
  >
}
