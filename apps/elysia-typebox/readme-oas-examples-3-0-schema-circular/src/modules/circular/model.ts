import { t, type UnwrapSchema } from 'elysia'
import { FormDataBodyPartSchema } from '../../components/schemas'

export const CircularModel = {
  putCircularHeaders: t.Object({ authorization: t.String() }),
  putCircularBody: t.Form({
    file: t.Optional(FormDataBodyPartSchema),
    typename: t.Optional(t.String()),
  }),
} as const

export type CircularModel = {
  [k in keyof typeof CircularModel]: UnwrapSchema<(typeof CircularModel)[k]>
}
