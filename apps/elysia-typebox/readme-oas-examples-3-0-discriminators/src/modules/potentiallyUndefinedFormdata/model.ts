import { t, type UnwrapSchema } from 'elysia'
import {
  ApplicationApprovedEventSchema,
  ApplicationDeniedEventSchema,
} from '../../components/schemas'

export const PotentiallyUndefinedFormdataModel = {
  postPotentiallyUndefinedFormDataBody: t.Union([
    ApplicationApprovedEventSchema,
    ApplicationDeniedEventSchema,
  ]),
} as const

export type PotentiallyUndefinedFormdataModel = {
  [k in keyof typeof PotentiallyUndefinedFormdataModel]: UnwrapSchema<
    (typeof PotentiallyUndefinedFormdataModel)[k]
  >
}
