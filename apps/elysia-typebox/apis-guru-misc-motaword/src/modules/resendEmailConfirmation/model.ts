import { t, type UnwrapSchema } from 'elysia'
import { OperationStatusSchema } from '../../components/schemas'

export const ResendEmailConfirmationModel = {
  sendEmailConfirmationResponse200: t.Intersect([
    OperationStatusSchema,
    t.Object({
      status: t.Optional(t.UnionEnum(['success', 'already_confirmed'], { default: 'success' })),
    }),
  ]),
  sendUserEmailConfirmationParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  sendUserEmailConfirmationResponse200: t.Intersect([
    OperationStatusSchema,
    t.Object({ status: t.Optional(t.Literal('success', { default: 'success' })) }),
  ]),
  sendUserEmailConfirmationResponse202: t.Intersect([
    OperationStatusSchema,
    t.Object({
      status: t.Optional(t.Literal('already_confirmed', { default: 'already_confirmed' })),
    }),
  ]),
} as const

export type ResendEmailConfirmationModel = {
  [k in keyof typeof ResendEmailConfirmationModel]: UnwrapSchema<
    (typeof ResendEmailConfirmationModel)[k]
  >
}
