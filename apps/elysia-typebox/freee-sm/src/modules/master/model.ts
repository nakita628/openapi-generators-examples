import { t, type UnwrapSchema } from 'elysia'
import {
  BusinessPhase2Schema,
  CustomFieldDefinitionSchema,
  DealLineTypeSchema,
  Employee2Schema,
  MasterItemSchema,
  MasterMemberSchema,
  SalesProgression2Schema,
} from '../../components/schemas'

export const MasterModel = {
  get_master_business_phasesQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  get_master_business_phasesResponse200: t.Object(
    { business_phases: t.Array(BusinessPhase2Schema) },
    { additionalProperties: false },
  ),
  get_sales_progressionsQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  get_sales_progressionsResponse200: t.Object(
    { sales_progressions: t.Array(SalesProgression2Schema) },
    { additionalProperties: false },
  ),
  get_master_itemsQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 500, default: 100 })),
    type: t.UnionEnum(['sales', 'procurement'], { default: undefined }),
  }),
  get_master_itemsResponse200: t.Object(
    { items: t.Array(MasterItemSchema) },
    { additionalProperties: false },
  ),
  get_master_deal_line_typesQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
    type: t.UnionEnum(['sales', 'procurement'], { default: undefined }),
  }),
  get_master_deal_line_typesResponse200: t.Object(
    { deal_line_types: t.Array(DealLineTypeSchema) },
    { additionalProperties: false },
  ),
  get_master_employeesQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 500, default: 100 })),
  }),
  get_master_employeesResponse200: t.Object(
    { employees: t.Array(Employee2Schema) },
    { additionalProperties: false },
  ),
  get_master_membersQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 500, default: 100 })),
  }),
  get_master_membersResponse200: t.Object(
    { members: t.Array(MasterMemberSchema) },
    { additionalProperties: false },
  ),
  get_master_custom_fields_business_definitionsQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  get_master_custom_fields_business_definitionsResponse200: t.Object(
    { custom_field_definitions: t.Array(CustomFieldDefinitionSchema) },
    { additionalProperties: false },
  ),
} as const

export type MasterModel = { [k in keyof typeof MasterModel]: UnwrapSchema<(typeof MasterModel)[k]> }
