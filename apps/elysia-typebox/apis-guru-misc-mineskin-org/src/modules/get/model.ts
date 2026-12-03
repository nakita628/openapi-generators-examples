import { t, type UnwrapSchema } from 'elysia'
import { PartialSkinInfoSchema } from '../../components/schemas'

export const GetModel = {
  getGetDelayHeaders: t.Object({ 'user-agent': t.String() }),
  getGetDelayResponse200: t.Object({
    delay: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    nextRelative: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getGetIdByIdParams: t.Object({ id: t.Number({ format: 'integer' }) }),
  getGetIdByIdHeaders: t.Object({ 'user-agent': t.String() }),
  getGetListByPageParams: t.Object({ page: t.Number({ format: 'integer' }) }),
  getGetListByPageHeaders: t.Object({ 'user-agent': t.String() }),
  getGetListByPageResponse200: t.Object({
    filter: t.Optional(t.String()),
    page: t.Object({
      amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
    skins: t.Array(PartialSkinInfoSchema),
  }),
  getGetUuidByUuidParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  getGetUuidByUuidHeaders: t.Object({ 'user-agent': t.String() }),
} as const

export type GetModel = { [k in keyof typeof GetModel]: UnwrapSchema<(typeof GetModel)[k]> }
