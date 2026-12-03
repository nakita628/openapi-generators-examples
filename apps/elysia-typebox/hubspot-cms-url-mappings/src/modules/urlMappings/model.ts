import { t, type UnwrapSchema } from 'elysia'
import { UrlMappingSchema } from '../../components/schemas'

export const UrlMappingsModel = {
  getUrlMappings202609UrlMappingsUrlMappingsV3UrlMappingsResponse200: t.Array(UrlMappingSchema, {
    example: null,
  }),
  getUrlMappings202609UrlMappingsIdUrlMappingsV3UrlMappingsIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  deleteUrlMappings202609UrlMappingsIdUrlMappingsV3UrlMappingsIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
} as const

export type UrlMappingsModel = {
  [k in keyof typeof UrlMappingsModel]: UnwrapSchema<(typeof UrlMappingsModel)[k]>
}
