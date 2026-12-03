import { t, type UnwrapSchema } from 'elysia'
import { PassportElementErrorSchema } from '../../components/schemas'

export const SetpassportdataerrorsModel = {
  postSetPassportDataErrorsBody: t.Object({
    errors: t.Array(PassportElementErrorSchema, {
      description: 'A JSON-serialized array describing the errors',
    }),
    user_id: t.Integer({ maximum: 9007199254740991, description: 'User identifier' }),
  }),
  postSetPassportDataErrorsResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type SetpassportdataerrorsModel = {
  [k in keyof typeof SetpassportdataerrorsModel]: UnwrapSchema<
    (typeof SetpassportdataerrorsModel)[k]
  >
}
