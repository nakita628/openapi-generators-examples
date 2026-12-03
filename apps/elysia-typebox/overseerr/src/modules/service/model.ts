import { t, type UnwrapSchema } from 'elysia'
import {
  RadarrSettingsSchema,
  ServiceProfileSchema,
  SonarrSeriesSchema,
  SonarrSettingsSchema,
} from '../../components/schemas'

export const ServiceModel = {
  getServiceRadarrResponse200: t.Array(RadarrSettingsSchema),
  getServiceRadarrByRadarrIdParams: t.Object({ radarrId: t.Number({ example: 0 }) }),
  getServiceRadarrByRadarrIdResponse200: t.Object({
    server: t.Optional(RadarrSettingsSchema),
    profiles: t.Optional(ServiceProfileSchema),
  }),
  getServiceSonarrResponse200: t.Array(SonarrSettingsSchema),
  getServiceSonarrBySonarrIdParams: t.Object({ sonarrId: t.Number({ example: 0 }) }),
  getServiceSonarrBySonarrIdResponse200: t.Object({
    server: t.Optional(SonarrSettingsSchema),
    profiles: t.Optional(ServiceProfileSchema),
  }),
  getServiceSonarrLookupByTmdbIdParams: t.Object({ tmdbId: t.Number({ example: 0 }) }),
  getServiceSonarrLookupByTmdbIdResponse200: t.Array(SonarrSeriesSchema),
} as const

export type ServiceModel = {
  [k in keyof typeof ServiceModel]: UnwrapSchema<(typeof ServiceModel)[k]>
}
