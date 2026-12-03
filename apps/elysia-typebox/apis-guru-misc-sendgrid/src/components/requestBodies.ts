import { t } from 'elysia'
import {
  CreateIntegrationRequestSchema,
  DesignDuplicateInputSchema,
  MonitorSchema,
  ParseSettingSchema,
  SegmentWriteV2Schema,
  SinglesendRequestSchema,
  SuppressionsRequestSchema,
  TransactionalTemplateVersionCreateSchema,
  VerifiedSenderRequestSchemaSchema,
} from './schemas'

export const DELETEContactdbListsListIdBodyRequestBodySchema = t.Unknown()

export const CreateIntegrationRequestRequestBodySchema = CreateIntegrationRequestSchema

export const DesignDuplicateInputRequestBodySchema = DesignDuplicateInputSchema

export const MonitorRequestBodySchema = MonitorSchema

export const ParseSettingRequestBodySchema = ParseSettingSchema

export const SegmentWriteV2RequestBodySchema = SegmentWriteV2Schema

export const SinglesendRequestRequestBodySchema = SinglesendRequestSchema

export const SuppressionsRequestRequestBodySchema = SuppressionsRequestSchema

export const TransactionalTemplateVersionCreateRequestBodySchema =
  TransactionalTemplateVersionCreateSchema

export const VerifiedSenderRequestSchemaRequestBodySchema = VerifiedSenderRequestSchemaSchema
