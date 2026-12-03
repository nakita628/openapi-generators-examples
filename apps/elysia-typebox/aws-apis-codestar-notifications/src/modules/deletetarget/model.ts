import { t, type UnwrapSchema } from 'elysia'

export const DeletetargetModel = {
  DeleteTargetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteTargetBody: t.Object({
    TargetAddress: t.String({
      minLength: 1,
      maxLength: 320,
      description:
        'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
    }),
    ForceUnsubscribeAll: t.Optional(
      t.Boolean({
        description:
          'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
      }),
    ),
  }),
} as const

export type DeletetargetModel = {
  [k in keyof typeof DeletetargetModel]: UnwrapSchema<(typeof DeletetargetModel)[k]>
}
