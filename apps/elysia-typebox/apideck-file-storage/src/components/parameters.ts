import { t } from 'elysia'
import {
  DriveGroupsFilterSchema,
  DrivesFilterSchema,
  FilesFilterSchema,
  FilesSortSchema,
  PassThroughQuerySchema,
} from './schemas'

export const ApplicationIdParamsSchema = t.String()

export const ConsumerIdParamsSchema = t.String()

export const CursorParamsSchema = t.Union([t.String(), t.Null()])

export const DigestParamsSchema = t.String({ example: 'sha=fpRyg5eVQletdZqEKaFlqwBXJzM=' })

export const DigestPartParamsSchema = t.String({ example: 'sha=fpRyg5eVQletdZqEKaFlqwBXJzM=' })

export const DriveGroupsFilterParamsSchema = DriveGroupsFilterSchema

export const DrivesFilterParamsSchema = DrivesFilterSchema

export const FieldsParamsSchema = t.Union([t.String(), t.Null()])

export const FilesFilterParamsSchema = FilesFilterSchema

export const FilesSortParamsSchema = FilesSortSchema

export const IdParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 200, default: 20 })

export const MetadataParamsSchema = t.Unknown()

export const PartNumberParamsSchema = t.Number({ minimum: 0, maximum: 10000, example: 0 })

export const PassThroughParamsSchema = PassThroughQuerySchema

export const RawParamsSchema = t.Boolean({ default: false })

export const ServiceIdParamsSchema = t.String()
