import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const siteRouter = t.router({
  getSiteBasicInfoJson: t.procedure
    .output(
      type({
        logo_url: 'string',
        logo_small_url: 'string',
        apple_touch_icon_url: 'string',
        favicon_url: 'string',
        title: 'string',
        description: 'string',
        header_primary_color: 'string',
        header_background_color: 'string',
        login_required: 'boolean',
        locale: 'string',
        include_in_discourse_discover: 'boolean',
        mobile_logo_url: 'string',
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
