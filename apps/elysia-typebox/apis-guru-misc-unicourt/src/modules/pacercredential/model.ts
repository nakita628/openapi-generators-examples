import { t, type UnwrapSchema } from 'elysia'

export const PacercredentialModel = {
  getPacerCredentialQuery: t.Object({
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, example: 1 })),
  }),
  getPacerCredentialByIdParams: t.Object({
    pacerUserId: t.String({ minLength: 6, maxLength: 40 }),
  }),
  removePacerCredentialByIdParams: t.Object({
    pacerUserId: t.String({ minLength: 6, maxLength: 40 }),
  }),
} as const

export type PacercredentialModel = {
  [k in keyof typeof PacercredentialModel]: UnwrapSchema<(typeof PacercredentialModel)[k]>
}
