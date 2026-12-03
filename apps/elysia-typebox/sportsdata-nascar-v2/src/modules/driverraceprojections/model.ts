import { t, type UnwrapSchema } from 'elysia'
import { DriverRaceProjectionSchema } from '../../components/schemas'

export const DriverraceprojectionsModel = {
  DriverRaceProjectionsEntryListParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    raceid: t.String(),
  }),
  DriverRaceProjectionsEntryListResponse200: t.Array(DriverRaceProjectionSchema),
} as const

export type DriverraceprojectionsModel = {
  [k in keyof typeof DriverraceprojectionsModel]: UnwrapSchema<
    (typeof DriverraceprojectionsModel)[k]
  >
}
