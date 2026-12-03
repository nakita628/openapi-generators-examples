import { t, type UnwrapSchema } from 'elysia'

export const ExudeModel = {
  filterStoppingsParams: t.Object({ type: t.String() }),
  filterStoppingsBody: t.Form({
    data: t.Optional(t.String()),
    links: t.Optional(t.ArrayQuery(t.String())),
  }),
  filterFileDataStoppingsParams: t.Object({ type: t.String() }),
  filterFileDataStoppingsBody: t.Form({ file: t.Optional(t.File()) }),
} as const

export type ExudeModel = { [k in keyof typeof ExudeModel]: UnwrapSchema<(typeof ExudeModel)[k]> }
