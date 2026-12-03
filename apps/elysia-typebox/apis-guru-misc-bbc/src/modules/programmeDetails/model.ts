import { t, type UnwrapSchema } from 'elysia'

export const ProgrammeDetailsModel = {
  listProgrammeDetailsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 10 })),
    partner_pid: t.Optional(
      t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
    ),
    pid: t.Optional(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
  }),
} as const

export type ProgrammeDetailsModel = {
  [k in keyof typeof ProgrammeDetailsModel]: UnwrapSchema<(typeof ProgrammeDetailsModel)[k]>
}
