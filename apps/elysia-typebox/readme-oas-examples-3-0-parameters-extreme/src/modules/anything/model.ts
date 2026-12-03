import { t, type UnwrapSchema } from 'elysia'

export const AnythingModel = {
  postAnythingAllParamTypesByIdById2Params: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id2: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postAnythingAllParamTypesByIdById2Query: t.Object({
    queryParam: t.Optional(t.String()),
    queryParam2: t.Optional(t.String()),
  }),
  postAnythingAllParamTypesByIdById2Headers: t.Object({
    'x-header-value': t.Optional(t.String()),
    'x-header-data': t.Optional(t.String()),
  }),
  postAnythingAllParamTypesByIdById2Cookie: t.Cookie({
    cookieString: t.Optional(t.String()),
    cookieInt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
