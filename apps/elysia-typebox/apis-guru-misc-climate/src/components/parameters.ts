import { t } from 'elysia'

export const AcceptParamsSchema = t.String()

export const ApplicationActivityIdParamsSchema = t.String({ format: 'uuid' })

export const BinaryContentTypeParamsSchema = t.String()

export const BoundaryIdParamsSchema = t.String({ format: 'uuid' })

export const ContentRangeParamsSchema = t.String()

export const ExportIdParamsSchema = t.String({ format: 'uuid' })

export const FarmOrganizationIdParamsSchema = t.String({ format: 'uuid' })

export const FarmOrganizationTypeParamsSchema = t.Literal('farm')

export const FieldIdParamsSchema = t.String({ format: 'uuid' })

export const HarvestActivityIdParamsSchema = t.String({ format: 'uuid' })

export const OccurredAfterParamsSchema = t.Date()

export const OccurredBeforeParamsSchema = t.Date()

export const OptionalFieldNamePrefixParamsSchema = t.String()

export const OptionalResourceOwnerIdParamsSchema = t.String({ format: 'uuid' })

export const OptionalResourceOwnerIdListParamsSchema = t.String()

export const PlantingActivityIdParamsSchema = t.String({ format: 'uuid' })

export const RangeParamsSchema = t.String()

export const ResourceOwnerIdParamsSchema = t.String({ format: 'uuid' })

export const ScoutingObservationAttachmentIdParamsSchema = t.String({ format: 'uuid' })

export const ScoutingObservationIdParamsSchema = t.String({ format: 'uuid' })

export const UpdatedAfterParamsSchema = t.Date()

export const UploadIdParamsSchema = t.String({ format: 'uuid' })

export const XLimitParamsSchema = t.Integer({ format: 'int32', minimum: 1, maximum: 100 })

export const XNextTokenParamsSchema = t.String()

export const XRecipientEmailParamsSchema = t.String()
