import { t, type UnwrapSchema } from 'elysia'
import { ChildObjectsSchema } from '../../components/schemas'

export const ShapetreesModel = {
  slides_shapetrees_childobjects_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  slides_shapetrees_childobjects_get_idResponse200: t.Array(ChildObjectsSchema),
  slides_shapetrees_details_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  slides_shapetrees_openofficexml_get_id_updatedParams: t.Object({
    id: t.String({ format: 'uuid' }),
  }),
  slides_shapetrees_openofficexml_get_id_updatedQuery: t.Object({
    updated: t.Optional(t.Boolean({ default: true })),
  }),
  slides_shapetrees_openofficexml_put_idParams: t.Object({ id: t.String() }),
  slides_shapetrees_svg_get_id_use_cacheParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  slides_shapetrees_svg_get_id_use_cacheQuery: t.Object({
    use_cache: t.Optional(t.Boolean({ default: false })),
  }),
  slides_shapetrees_get_idParams: t.Object({
    id: t.String({ format: 'uuid', description: 'An Id of the respository DTO elemennt' }),
  }),
} as const

export type ShapetreesModel = {
  [k in keyof typeof ShapetreesModel]: UnwrapSchema<(typeof ShapetreesModel)[k]>
}
