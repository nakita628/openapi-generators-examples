import { t } from 'elysia'

export const BulkIdParamsSchema = t.Array(t.String())

export const BulkNameParamsSchema = t.Array(t.String())

export const MetadataQueryParamsSchema = t.Record(t.String(), t.String())
