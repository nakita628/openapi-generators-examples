import { t, type UnwrapSchema } from 'elysia'

export const ResourcesModel = {
  GetResourcesHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetResourcesResponse200: t.Array(t.String()),
} as const

export type ResourcesModel = {
  [k in keyof typeof ResourcesModel]: UnwrapSchema<(typeof ResourcesModel)[k]>
}
