import { t, type UnwrapSchema } from 'elysia'
import {
  ErrorAPIKEYEMPTYSchema,
  ErrorAPIKEYMISMATCHSchema,
  ErrorAPIKEYNOTFOUNDSchema,
  ErrorSPECFILEEMPTYSchema,
  ErrorSPECIDDUPLICATESchema,
  ErrorSPECIDINVALIDSchema,
  ErrorSPECINVALIDSchema,
  ErrorSPECINVALIDSCHEMASchema,
  ErrorSPECVERSIONNOTFOUNDSchema,
} from '../../components/schemas'

export const ApiSpecificationModel = {
  getAPISpecificationQuery: t.Object({
    perPage: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  getAPISpecificationHeaders: t.Object({ 'x-readme-version': t.Optional(t.String()) }),
  getAPISpecificationResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  getAPISpecificationResponse403: ErrorAPIKEYMISMATCHSchema,
  uploadAPISpecificationHeaders: t.Object({ 'x-readme-version': t.Optional(t.String()) }),
  uploadAPISpecificationBody: t.Form({
    spec: t.Optional(t.File({ description: 'OpenAPI/Swagger file. We accept JSON or YAML.' })),
  }),
  uploadAPISpecificationResponse400: t.Union([
    ErrorSPECFILEEMPTYSchema,
    ErrorSPECINVALIDSchema,
    ErrorSPECINVALIDSCHEMASchema,
    ErrorSPECVERSIONNOTFOUNDSchema,
  ]),
  uploadAPISpecificationResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  uploadAPISpecificationResponse403: ErrorAPIKEYMISMATCHSchema,
  updateAPISpecificationParams: t.Object({ id: t.String() }),
  updateAPISpecificationBody: t.Form({
    spec: t.Optional(t.File({ description: 'OpenAPI/Swagger file. We accept JSON or YAML.' })),
  }),
  updateAPISpecificationResponse400: t.Union([
    ErrorSPECFILEEMPTYSchema,
    ErrorSPECIDDUPLICATESchema,
    ErrorSPECIDINVALIDSchema,
    ErrorSPECINVALIDSchema,
    ErrorSPECINVALIDSCHEMASchema,
    ErrorSPECVERSIONNOTFOUNDSchema,
  ]),
  updateAPISpecificationResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  updateAPISpecificationResponse403: ErrorAPIKEYMISMATCHSchema,
  deleteAPISpecificationParams: t.Object({ id: t.String() }),
  deleteAPISpecificationResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  deleteAPISpecificationResponse403: ErrorAPIKEYMISMATCHSchema,
} as const

export type ApiSpecificationModel = {
  [k in keyof typeof ApiSpecificationModel]: UnwrapSchema<(typeof ApiSpecificationModel)[k]>
}
