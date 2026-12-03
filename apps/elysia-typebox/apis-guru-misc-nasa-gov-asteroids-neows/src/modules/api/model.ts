import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiProjectsByFormatParams: t.Object({ '.format': t.String() }),
  getApiProjectsByFormatQuery: t.Object({
    updatedSince: t.Date(),
    format: t.UnionEnum(['json', 'xml'], { default: 'json' }),
  }),
  getApiProjectsByFormatResponse200: t.Object({
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    lastUpdated: t.Optional(t.String()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
