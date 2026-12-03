import { t, type UnwrapSchema } from 'elysia'
import { ChildObjectsSchema, ThemeIntensitySchema } from '../../components/schemas'

export const ThemesModel = {
  themes_backgroundfills_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  theme_themes_childobjects_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  theme_themes_childobjects_get_idResponse200: t.Array(ChildObjectsSchema),
  themes_colors_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  themes_customcolors_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  theme_themes_details_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  themes_effectmap_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  themes_fills_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  themes_fonts_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  themes_intensity_getResponse200: t.Array(ThemeIntensitySchema),
  themes_intensity_typeid_get_type_idParams: t.Object({
    type_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  themes_intensity_get_idParams: t.Object({ id: t.String({ format: 'uuid', description: '' }) }),
  themes_linemap_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  theme_themes_openofficexml_get_id_updatedParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  theme_themes_openofficexml_get_id_updatedQuery: t.Object({
    updated: t.Optional(t.Boolean({ default: true })),
  }),
  theme_themes_openofficexml_put_idParams: t.Object({ id: t.String() }),
  theme_themes_svg_get_id_use_cacheParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  theme_themes_svg_get_id_use_cacheQuery: t.Object({
    use_cache: t.Optional(t.Boolean({ default: false })),
  }),
  theme_themes_get_idParams: t.Object({
    id: t.String({ format: 'uuid', description: 'An Id of the respository DTO elemennt' }),
  }),
} as const

export type ThemesModel = { [k in keyof typeof ThemesModel]: UnwrapSchema<(typeof ThemesModel)[k]> }
