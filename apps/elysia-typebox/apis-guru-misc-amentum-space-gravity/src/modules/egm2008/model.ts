import { t, type UnwrapSchema } from 'elysia'

export const Egm2008Model = {
  appApiEgm2008EndpointsEGM2008CalculateHeightQuery: t.Object({
    latitude: t.Number({ example: -45 }),
    longitude: t.Number({ example: 45 }),
  }),
  appApiEgm2008EndpointsEGM2008CalculateAnomalyQuery: t.Object({
    latitude: t.Number({ example: -45 }),
    longitude: t.Number({ example: 45 }),
  }),
} as const

export type Egm2008Model = {
  [k in keyof typeof Egm2008Model]: UnwrapSchema<(typeof Egm2008Model)[k]>
}
