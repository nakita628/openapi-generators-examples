import { t, type UnwrapSchema } from 'elysia'
import {
  ErrorAPIKEYEMPTYSchema,
  ErrorAPIKEYMISMATCHSchema,
  ErrorAPIKEYNOTFOUNDSchema,
} from '../../components/schemas'

export const CustompagesModel = {
  getCustomPagesQuery: t.Object({
    perPage: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  getCustomPagesResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  getCustomPagesResponse403: ErrorAPIKEYMISMATCHSchema,
  createCustomPageResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  createCustomPageResponse403: ErrorAPIKEYMISMATCHSchema,
  getCustomPageParams: t.Object({ slug: t.String() }),
  getCustomPageResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  getCustomPageResponse403: ErrorAPIKEYMISMATCHSchema,
  updateCustomPageParams: t.Object({ slug: t.String() }),
  updateCustomPageResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  updateCustomPageResponse403: ErrorAPIKEYMISMATCHSchema,
  deleteCustomPageParams: t.Object({ slug: t.String() }),
  deleteCustomPageResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  deleteCustomPageResponse403: ErrorAPIKEYMISMATCHSchema,
} as const

export type CustompagesModel = {
  [k in keyof typeof CustompagesModel]: UnwrapSchema<(typeof CustompagesModel)[k]>
}
