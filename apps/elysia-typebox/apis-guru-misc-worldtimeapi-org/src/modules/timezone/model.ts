import { t, type UnwrapSchema } from 'elysia'

export const TimezoneModel = {
  getTimezoneByAreaParams: t.Object({ area: t.String() }),
  getTimezoneByAreaByLocationParams: t.Object({ area: t.String(), location: t.String() }),
  getTimezoneByAreaByLocationByRegionParams: t.Object({
    area: t.String(),
    location: t.String(),
    region: t.String(),
  }),
} as const

export type TimezoneModel = {
  [k in keyof typeof TimezoneModel]: UnwrapSchema<(typeof TimezoneModel)[k]>
}
