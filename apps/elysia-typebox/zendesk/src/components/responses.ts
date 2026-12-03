import { t } from 'elysia'
import { BrandUserMigrationErrorResponseSchema } from './schemas'

export const AdHocUserMigrationTooManyRequestsResponseSchema = BrandUserMigrationErrorResponseSchema

export const BrandUserMigrationEnqueueFailedResponseSchema = BrandUserMigrationErrorResponseSchema

export const BrandUserMigrationPreviewEnqueueFailedResponseSchema =
  BrandUserMigrationErrorResponseSchema

export const BrandUserMigrationPreviewTooManyJobsResponseSchema =
  BrandUserMigrationErrorResponseSchema

export const BrandUserMigrationTooManyJobsResponseSchema = BrandUserMigrationErrorResponseSchema

export const BrandUserMigrationValidationEnqueueFailedResponseSchema =
  BrandUserMigrationErrorResponseSchema

export const BrandUserMigrationValidationTooManyJobsResponseSchema =
  BrandUserMigrationErrorResponseSchema

export const UserMigrationEnqueueFailedResponseSchema = BrandUserMigrationErrorResponseSchema

export const UserMigrationInteractionLookupUnavailableResponseSchema = t.Object({
  error: t.Object({ message: t.String(), title: t.String() }),
})

export const UserMigrationTooManyJobsResponseSchema = BrandUserMigrationErrorResponseSchema
