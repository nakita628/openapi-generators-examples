import { t, type UnwrapSchema } from 'elysia'

export const SiteModel = {
  getSiteBasicInfoResponse200: t.Object(
    {
      logo_url: t.String(),
      logo_small_url: t.String(),
      apple_touch_icon_url: t.String(),
      favicon_url: t.String(),
      title: t.String(),
      description: t.String(),
      header_primary_color: t.String(),
      header_background_color: t.String(),
      login_required: t.Boolean(),
      locale: t.String(),
      include_in_discourse_discover: t.Boolean(),
      mobile_logo_url: t.String(),
    },
    { additionalProperties: false },
  ),
} as const

export type SiteModel = { [k in keyof typeof SiteModel]: UnwrapSchema<(typeof SiteModel)[k]> }
