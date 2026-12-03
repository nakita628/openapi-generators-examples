import { t } from 'elysia'
import {
  ApplicationActivitiesSchema,
  BoundariesSchema,
  BoundarySchema,
  CreatedExportSchema,
  CreatedUploadSchema,
  EmptySchema,
  ErrorSchema,
  ExportStatusSchema,
  FarmOrganizationSchema,
  FieldSchema,
  FieldsSchema,
  HarvestActivitiesSchema,
  OperationsSchema,
  PlantingActivitiesSchema,
  ResourceOwnerSchema,
  ScoutingObservationAttachmentsSchema,
  ScoutingObservationSchema,
  ScoutingObservationsSchema,
  UploadStatusSchema,
  UploadStatusesSchema,
  UploadedBoundaryIdSchema,
} from './schemas'

export const _200ResponseSchema = t.Void()

export const _204ResponseSchema = t.Void()

export const _304ResponseSchema = EmptySchema

export const _400ResponseSchema = ErrorSchema

export const _401ResponseSchema = ErrorSchema

export const _403ResponseSchema = ErrorSchema

export const _404ResponseSchema = ErrorSchema

export const _409ResponseSchema = ErrorSchema

export const _410ResponseSchema = ErrorSchema

export const _416ResponseSchema = ErrorSchema

export const _429ResponseSchema = ErrorSchema

export const _500ResponseSchema = ErrorSchema

export const _503ResponseSchema = ErrorSchema

export const FetchApplicationActivitiesOkResponseSchema = ApplicationActivitiesSchema

export const FetchApplicationActivitiesPartialResponseSchema = ApplicationActivitiesSchema

export const FetchApplicationActivityOkResponseSchema = t.Void()

export const FetchApplicationActivityPartialResponseSchema = t.Void()

export const FetchBoundariesOkResponseSchema = BoundariesSchema

export const FetchBoundaryByIdOkResponseSchema = BoundarySchema

export const FetchExportContentsByIdPartialResponseSchema = t.Void()

export const FetchExportStatusByIdOkResponseSchema = ExportStatusSchema

export const FetchFarmOrganizationByTypeAndIdOkResponseSchema = FarmOrganizationSchema

export const FetchFieldByIdOkResponseSchema = FieldSchema

export const FetchFieldsOkResponseSchema = FieldsSchema

export const FetchFieldsPartialResponseSchema = FieldsSchema

export const FetchHarvestActivitiesOkResponseSchema = HarvestActivitiesSchema

export const FetchHarvestActivitiesPartialResponseSchema = HarvestActivitiesSchema

export const FetchHarvestActivityOkResponseSchema = t.Void()

export const FetchHarvestActivityPartialResponseSchema = t.Void()

export const FetchOperationsOkResponseSchema = OperationsSchema

export const FetchPlantingActivitiesOkResponseSchema = PlantingActivitiesSchema

export const FetchPlantingActivitiesPartialResponseSchema = PlantingActivitiesSchema

export const FetchPlantingActivityOkResponseSchema = t.Void()

export const FetchPlantingActivityPartialResponseSchema = t.Void()

export const FetchResourceOwnerOkResponseSchema = ResourceOwnerSchema

export const FetchScoutingObservationAttachmentContentsOkResponseSchema = t.Void()

export const FetchScoutingObservationAttachmentContentsPartialResponseSchema = t.Void()

export const FetchScoutingObservationAttachmentsOkResponseSchema =
  ScoutingObservationAttachmentsSchema

export const FetchScoutingObservationAttachmentsPartialResponseSchema =
  ScoutingObservationAttachmentsSchema

export const FetchScoutingObservationByIdOkResponseSchema = ScoutingObservationSchema

export const FetchScoutingObservationsOkResponseSchema = ScoutingObservationsSchema

export const FetchScoutingObservationsPartialResponseSchema = ScoutingObservationsSchema

export const FetchUploadStatusByIdOkResponseSchema = UploadStatusSchema

export const FetchUploadStatusesOkResponseSchema = UploadStatusesSchema

export const HealthzOkResponseSchema = EmptySchema

export const PostExportOkResponseSchema = CreatedExportSchema

export const PostUploadOkResponseSchema = CreatedUploadSchema

export const ReportConflictResponseSchema = ErrorSchema

export const ReportGoneResponseSchema = ErrorSchema

export const UploadBoundaryOkResponseSchema = UploadedBoundaryIdSchema
