import { t, type UnwrapSchema } from 'elysia'
import {
  ErrorAPIKEYEMPTYSchema,
  ErrorAPIKEYMISMATCHSchema,
  ErrorAPIKEYNOTFOUNDSchema,
} from '../../components/schemas'

export const RootModel = {
  getProjectResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  getProjectResponse403: ErrorAPIKEYMISMATCHSchema,
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
