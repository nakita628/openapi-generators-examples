import { t, type UnwrapSchema } from 'elysia'
import { WatchProviderDetailsSchema, WatchProviderRegionSchema } from '../../components/schemas'

export const WatchprovidersModel = {
  getWatchprovidersRegionsResponse200: t.Array(WatchProviderRegionSchema),
  getWatchprovidersMoviesQuery: t.Object({ watchRegion: t.String({ example: 'US' }) }),
  getWatchprovidersMoviesResponse200: t.Array(WatchProviderDetailsSchema),
  getWatchprovidersTvQuery: t.Object({ watchRegion: t.String({ example: 'US' }) }),
  getWatchprovidersTvResponse200: t.Array(WatchProviderDetailsSchema),
} as const

export type WatchprovidersModel = {
  [k in keyof typeof WatchprovidersModel]: UnwrapSchema<(typeof WatchprovidersModel)[k]>
}
