import { t, type UnwrapSchema } from 'elysia'

export const PluginsModel = {
  getPluginsIdParams: t.Object({
    idPlugin: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putPluginsIdParams: t.Object({
    idPlugin: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postPluginsIdpluginListingParams: t.Object({
    idPlugin: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postPluginsIdpluginListingBody: t.Object({
    description: t.Optional(
      t.String({ description: 'The description to show for the given locale' }),
    ),
    locale: t.Optional(
      t.String({ description: 'The locale that this listing should be displayed for.' }),
    ),
    overview: t.Optional(t.String({ description: 'The overview to show for the given locale.' })),
    name: t.Optional(t.String({ description: 'The name to use for the given locale.' })),
  }),
  getPluginsIdComplianceMemberprivacyParams: t.Object({
    idPlugin: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putPluginsIdpluginListingsIdlistingParams: t.Object({
    idPlugin: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idListing: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putPluginsIdpluginListingsIdlistingBody: t.Object({
    description: t.Optional(
      t.String({ description: 'The description to show for the given locale' }),
    ),
    locale: t.Optional(
      t.String({ description: 'The locale that this listing should be displayed for.' }),
    ),
    overview: t.Optional(t.String({ description: 'The overview to show for the given locale.' })),
    name: t.Optional(t.String({ description: 'The name to use for the given locale.' })),
  }),
} as const

export type PluginsModel = {
  [k in keyof typeof PluginsModel]: UnwrapSchema<(typeof PluginsModel)[k]>
}
