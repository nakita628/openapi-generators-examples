import { t, type UnwrapSchema } from 'elysia'
import {
  CustomFieldRequestSchema,
  CustomFieldResponseSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  EnumOptionInsertRequestSchema,
  EnumOptionRequestSchema,
} from '../../components/schemas'

export const CustomFieldsModel = {
  createCustomFieldQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  createCustomFieldBody: t.Object({ data: t.Optional(CustomFieldRequestSchema) }),
  createCustomFieldResponse201: t.Object({ data: t.Optional(CustomFieldResponseSchema) }),
  getCustomFieldParams: t.Object({ custom_field_gid: t.String() }),
  getCustomFieldQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getCustomFieldResponse200: t.Object({ data: t.Optional(CustomFieldResponseSchema) }),
  updateCustomFieldParams: t.Object({ custom_field_gid: t.String() }),
  updateCustomFieldQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  updateCustomFieldBody: t.Object({ data: t.Optional(CustomFieldRequestSchema) }),
  updateCustomFieldResponse200: t.Object({ data: t.Optional(CustomFieldResponseSchema) }),
  deleteCustomFieldParams: t.Object({ custom_field_gid: t.String() }),
  deleteCustomFieldQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  deleteCustomFieldResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  createEnumOptionForCustomFieldParams: t.Object({ custom_field_gid: t.String() }),
  createEnumOptionForCustomFieldQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  createEnumOptionForCustomFieldBody: t.Object({ data: t.Optional(EnumOptionRequestSchema) }),
  createEnumOptionForCustomFieldResponse201: t.Object({ data: t.Optional(EnumOptionSchema) }),
  insertEnumOptionForCustomFieldParams: t.Object({ custom_field_gid: t.String() }),
  insertEnumOptionForCustomFieldQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  insertEnumOptionForCustomFieldBody: t.Object({ data: t.Optional(EnumOptionInsertRequestSchema) }),
  insertEnumOptionForCustomFieldResponse200: t.Object({ data: t.Optional(EnumOptionSchema) }),
} as const

export type CustomFieldsModel = {
  [k in keyof typeof CustomFieldsModel]: UnwrapSchema<(typeof CustomFieldsModel)[k]>
}
