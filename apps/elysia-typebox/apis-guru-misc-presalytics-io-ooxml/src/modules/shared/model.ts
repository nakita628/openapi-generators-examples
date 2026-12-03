import { t, type UnwrapSchema } from 'elysia'
import {
  SharedColorTypesSchema,
  SharedDashTypesSchema,
  SharedEffectTypesSchema,
  SharedFillTypesSchema,
  SharedLineEndSizesSchema,
  SharedLineEndTypesSchema,
} from '../../components/schemas'

export const SharedModel = {
  shared_colortransformationattributes_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_colortransformations_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_colortypes_getResponse200: t.Array(SharedColorTypesSchema),
  shared_colortypes_typeid_get_type_idParams: t.Object({
    type_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  shared_colortypes_get_idParams: t.Object({ id: t.String({ format: 'uuid', description: '' }) }),
  shared_dashtypes_getResponse200: t.Array(SharedDashTypesSchema),
  shared_dashtypes_typeid_get_type_idParams: t.Object({
    type_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  shared_dashtypes_get_idParams: t.Object({ id: t.String({ format: 'uuid', description: '' }) }),
  shared_effectattributes_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_effecttypes_getResponse200: t.Array(SharedEffectTypesSchema),
  shared_effecttypes_typeid_get_type_idParams: t.Object({
    type_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  shared_effecttypes_get_idParams: t.Object({ id: t.String({ format: 'uuid', description: '' }) }),
  shared_effects_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_fillmap_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_filltypes_getResponse200: t.Array(SharedFillTypesSchema),
  shared_filltypes_typeid_get_type_idParams: t.Object({
    type_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  shared_filltypes_get_idParams: t.Object({ id: t.String({ format: 'uuid', description: '' }) }),
  shared_gradientfills_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_gradientstops_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_imagefills_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_lineendsizes_getResponse200: t.Array(SharedLineEndSizesSchema),
  shared_lineendsizes_typeid_get_type_idParams: t.Object({
    type_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  shared_lineendsizes_get_idParams: t.Object({ id: t.String({ format: 'uuid', description: '' }) }),
  shared_lineendtypes_getResponse200: t.Array(SharedLineEndTypesSchema),
  shared_lineendtypes_typeid_get_type_idParams: t.Object({
    type_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  shared_lineendtypes_get_idParams: t.Object({ id: t.String({ format: 'uuid', description: '' }) }),
  shared_lines_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_paragraph_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_solidfills_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_text_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_textcontainer_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type SharedModel = { [k in keyof typeof SharedModel]: UnwrapSchema<(typeof SharedModel)[k]> }
