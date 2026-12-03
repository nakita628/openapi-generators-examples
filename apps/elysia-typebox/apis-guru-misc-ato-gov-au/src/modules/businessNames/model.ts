import { t, type UnwrapSchema } from 'elysia'
import { BusinessNameSchema } from '../../components/schemas'

export const BusinessNamesModel = {
  getBusinessNamesHeaders: t.Object({ apikey: t.String() }),
  getBusinessNamesResponse200: t.Array(BusinessNameSchema),
} as const

export type BusinessNamesModel = {
  [k in keyof typeof BusinessNamesModel]: UnwrapSchema<(typeof BusinessNamesModel)[k]>
}
