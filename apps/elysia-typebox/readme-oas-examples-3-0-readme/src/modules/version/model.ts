import { t, type UnwrapSchema } from 'elysia'
import {
  ErrorAPIKEYEMPTYSchema,
  ErrorAPIKEYMISMATCHSchema,
  ErrorAPIKEYNOTFOUNDSchema,
  ErrorVERSIONDUPLICATESchema,
  ErrorVERSIONEMPTYSchema,
  ErrorVERSIONFORKEMPTYSchema,
} from '../../components/schemas'

export const VersionModel = {
  getVersionsResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  getVersionsResponse403: ErrorAPIKEYMISMATCHSchema,
  createVersionResponse400: t.Union([
    ErrorVERSIONEMPTYSchema,
    ErrorVERSIONDUPLICATESchema,
    ErrorVERSIONFORKEMPTYSchema,
  ]),
  createVersionResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  createVersionResponse403: ErrorAPIKEYMISMATCHSchema,
  getVersionParams: t.Object({ versionId: t.String() }),
  getVersionResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  getVersionResponse403: ErrorAPIKEYMISMATCHSchema,
  updateVersionParams: t.Object({ versionId: t.String() }),
  updateVersionResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  updateVersionResponse403: ErrorAPIKEYMISMATCHSchema,
  deleteVersionParams: t.Object({ versionId: t.String() }),
  deleteVersionResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  deleteVersionResponse403: ErrorAPIKEYMISMATCHSchema,
} as const

export type VersionModel = {
  [k in keyof typeof VersionModel]: UnwrapSchema<(typeof VersionModel)[k]>
}
