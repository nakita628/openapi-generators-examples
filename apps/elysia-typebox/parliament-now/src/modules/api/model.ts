import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiMessageMessageByAnnunciatorCurrentParams: t.Object({
    annunciator: t.UnionEnum(['CommonsMain', 'LordsMain'], { default: undefined }),
  }),
  getApiMessageMessageByAnnunciatorByDateParams: t.Object({
    annunciator: t.UnionEnum(['CommonsMain', 'LordsMain'], { default: undefined }),
    date: t.Date(),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
