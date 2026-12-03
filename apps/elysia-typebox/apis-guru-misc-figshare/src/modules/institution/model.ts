import { t, type UnwrapSchema } from 'elysia'

export const InstitutionModel = {
  institution_hrfeed_uploadBody: t.Form({
    hrfeed: t.Optional(t.File({ description: 'You can find an example in the Hr Feed section' })),
  }),
} as const

export type InstitutionModel = {
  [k in keyof typeof InstitutionModel]: UnwrapSchema<(typeof InstitutionModel)[k]>
}
