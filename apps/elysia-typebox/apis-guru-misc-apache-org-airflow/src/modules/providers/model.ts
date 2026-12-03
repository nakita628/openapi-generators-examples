import { t, type UnwrapSchema } from 'elysia'
import { CollectionInfoSchema, ProviderCollectionSchema } from '../../components/schemas'

export const ProvidersModel = {
  get_providersResponse200: t.Intersect([ProviderCollectionSchema, CollectionInfoSchema]),
} as const

export type ProvidersModel = {
  [k in keyof typeof ProvidersModel]: UnwrapSchema<(typeof ProvidersModel)[k]>
}
