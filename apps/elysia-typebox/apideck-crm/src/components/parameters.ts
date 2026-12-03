import { t } from 'elysia'
import {
  ActivitiesFilterSchema,
  CompaniesFilterSchema,
  CompaniesSortSchema,
  ContactsFilterSchema,
  ContactsSortSchema,
  LeadsFilterSchema,
  LeadsSortSchema,
  OpportunitiesFilterSchema,
  OpportunitiesSortSchema,
} from './schemas'

export const ActivitiesFilterParamsSchema = ActivitiesFilterSchema

export const ApplicationIdParamsSchema = t.String()

export const CompaniesFilterParamsSchema = CompaniesFilterSchema

export const CompaniesSortParamsSchema = CompaniesSortSchema

export const ConsumerIdParamsSchema = t.String()

export const ContactsFilterParamsSchema = ContactsFilterSchema

export const ContactsSortParamsSchema = ContactsSortSchema

export const CursorParamsSchema = t.Union([t.String(), t.Null()])

export const FieldsParamsSchema = t.Union([t.String(), t.Null()])

export const IdParamsSchema = t.String()

export const LeadsFilterParamsSchema = LeadsFilterSchema

export const LeadsSortParamsSchema = LeadsSortSchema

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 200, default: 20 })

export const OpportunitiesFilterParamsSchema = OpportunitiesFilterSchema

export const OpportunitiesSortParamsSchema = OpportunitiesSortSchema

export const RawParamsSchema = t.Boolean({ default: false })

export const ServiceIdParamsSchema = t.String()
