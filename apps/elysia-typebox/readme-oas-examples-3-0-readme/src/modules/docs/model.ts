import { t, type UnwrapSchema } from 'elysia'
import {
  ErrorAPIKEYEMPTYSchema,
  ErrorAPIKEYMISMATCHSchema,
  ErrorAPIKEYNOTFOUNDSchema,
} from '../../components/schemas'

export const DocsModel = {
  getDocParams: t.Object({ slug: t.String() }),
  getDocHeaders: t.Object({ 'x-readme-version': t.Optional(t.String()) }),
  getDocResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  getDocResponse403: ErrorAPIKEYMISMATCHSchema,
  updateDocParams: t.Object({ slug: t.String() }),
  updateDocHeaders: t.Object({ 'x-readme-version': t.Optional(t.String()) }),
  updateDocResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  updateDocResponse403: ErrorAPIKEYMISMATCHSchema,
  deleteDocParams: t.Object({ slug: t.String() }),
  deleteDocHeaders: t.Object({ 'x-readme-version': t.Optional(t.String()) }),
  deleteDocResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  deleteDocResponse403: ErrorAPIKEYMISMATCHSchema,
  getProductionDocParams: t.Object({ slug: t.String() }),
  getProductionDocHeaders: t.Object({ 'x-readme-version': t.Optional(t.String()) }),
  getProductionDocResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  getProductionDocResponse403: ErrorAPIKEYMISMATCHSchema,
  createDocHeaders: t.Object({ 'x-readme-version': t.Optional(t.String()) }),
  createDocResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  createDocResponse403: ErrorAPIKEYMISMATCHSchema,
  searchDocsQuery: t.Object({ search: t.String() }),
  searchDocsHeaders: t.Object({ 'x-readme-version': t.Optional(t.String()) }),
  searchDocsResponse401: t.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]),
  searchDocsResponse403: ErrorAPIKEYMISMATCHSchema,
} as const

export type DocsModel = { [k in keyof typeof DocsModel]: UnwrapSchema<(typeof DocsModel)[k]> }
