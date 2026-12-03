import { t, type UnwrapSchema } from 'elysia'
import {
  GraphExportRequestSchema,
  GraphExportResponseSchema,
  ResourceExportRequestSchema,
  ResourceExportResponseSchema,
} from '../../components/schemas'

export const ExportsModel = {
  createGraphExportBody: t.Object({ data: t.Optional(GraphExportRequestSchema) }),
  createGraphExportResponse201: t.Object({ data: t.Optional(GraphExportResponseSchema) }),
  createResourceExportBody: t.Object({ data: t.Optional(ResourceExportRequestSchema) }),
  createResourceExportResponse201: t.Object({ data: t.Optional(ResourceExportResponseSchema) }),
} as const

export type ExportsModel = {
  [k in keyof typeof ExportsModel]: UnwrapSchema<(typeof ExportsModel)[k]>
}
