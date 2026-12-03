import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  TanzaniaRegionsParams: t.Object({ country: t.String() }),
  DistrictsInARegionParams: t.Object({ country: t.String(), region: t.String() }),
  WardsInADistrictParams: t.Object({
    country: t.String(),
    region: t.String(),
    district: t.String(),
  }),
  streetsInAWardParams: t.Object({
    country: t.String(),
    region: t.String(),
    district: t.String(),
    ward: t.String(),
  }),
  neighborhoodInAStreetParams: t.Object({
    country: t.String(),
    region: t.String(),
    district: t.String(),
    ward: t.String(),
    street: t.String(),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
