import { t, type UnwrapSchema } from 'elysia'
import {
  ChildObjectsSchema,
  SlideGraphicTypesSchema,
  SlideGroupElementTypesSchema,
} from '../../components/schemas'

export const SlidesModel = {
  slides_slides_childobjects_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  slides_slides_childobjects_get_idResponse200: t.Array(ChildObjectsSchema),
  slides_colormaps_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  slides_slides_details_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  slides_graphictypes_getResponse200: t.Array(SlideGraphicTypesSchema),
  slides_graphictypes_typeid_get_type_idParams: t.Object({
    type_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  slides_graphictypes_get_idParams: t.Object({ id: t.String({ format: 'uuid', description: '' }) }),
  slides_graphics_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  slides_groupelementtypes_getResponse200: t.Array(SlideGroupElementTypesSchema),
  slides_groupelementtypes_typeid_get_type_idParams: t.Object({
    type_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  slides_groupelementtypes_get_idParams: t.Object({
    id: t.String({ format: 'uuid', description: '' }),
  }),
  slides_groupelements_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  slides_slides_openofficexml_get_id_updatedParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  slides_slides_openofficexml_get_id_updatedQuery: t.Object({
    updated: t.Optional(t.Boolean({ default: true })),
  }),
  slides_slides_openofficexml_put_idParams: t.Object({ id: t.String() }),
  slides_slidemasters_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  slides_slides_svg_get_id_use_cacheParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  slides_slides_svg_get_id_use_cacheQuery: t.Object({
    use_cache: t.Optional(t.Boolean({ default: false })),
  }),
  slides_slides_get_idParams: t.Object({
    id: t.String({ format: 'uuid', description: 'An Id of the respository DTO elemennt' }),
  }),
} as const

export type SlidesModel = { [k in keyof typeof SlidesModel]: UnwrapSchema<(typeof SlidesModel)[k]> }
