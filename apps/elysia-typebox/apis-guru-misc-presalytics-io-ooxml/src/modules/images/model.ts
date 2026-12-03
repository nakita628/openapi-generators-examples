import { t, type UnwrapSchema } from 'elysia'
import { ChildObjectsSchema } from '../../components/schemas'

export const ImagesModel = {
  shared_images_childobjects_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_images_childobjects_get_idResponse200: t.Array(ChildObjectsSchema),
  shared_images_details_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_images_getimage_put_idParams: t.Object({
    Id: t.String({ format: 'uuid', description: 'The Image Id' }),
  }),
  shared_images_openofficexml_get_id_updatedParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_images_openofficexml_get_id_updatedQuery: t.Object({
    updated: t.Optional(t.Boolean({ default: true })),
  }),
  shared_images_openofficexml_put_idParams: t.Object({ id: t.String() }),
  shared_images_svg_get_id_use_cacheParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  shared_images_svg_get_id_use_cacheQuery: t.Object({
    use_cache: t.Optional(t.Boolean({ default: false })),
  }),
  shared_images_get_idParams: t.Object({
    id: t.String({ format: 'uuid', description: 'An Id of the respository DTO elemennt' }),
  }),
} as const

export type ImagesModel = { [k in keyof typeof ImagesModel]: UnwrapSchema<(typeof ImagesModel)[k]> }
