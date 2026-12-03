import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BackgroundSchema } from '../components'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpAppsThemingThemeThemeIdCss: t.procedure
    .input(type({ themeId: 'string', 'plain?': 'boolean', 'withCustomCss?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingImageKey: t.procedure
    .input(type({ key: 'string', 'useSvg?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingManifestApp: t.procedure
    .input(type({ app: 'string' }))
    .output(
      type({
        name: 'string',
        short_name: 'string',
        start_url: 'string',
        theme_color: 'string',
        background_color: 'string',
        description: 'string',
        icons: type(
          type({
            src: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            type: 'string',
            sizes: 'string',
          }),
        ).array(),
        display_override: 'string[]',
        display: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingFaviconApp: t.procedure.input(type({ app: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexPhpAppsThemingIconApp: t.procedure.input(type({ app: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexPhpAppsThemingImgAppImage: t.procedure
    .input(type({ app: 'string', image: type('string').and(/^.+$/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAppsThemingBackground: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexPhpAppsThemingBackgroundType: t.procedure
    .input(
      type({
        type: 'string',
        'value?': type('string').describe('Path of the background image'),
        'color?': type('string | null').describe('Color for the background'),
      }),
    )
    .output(BackgroundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexPhpAppsThemingBackgroundCustom: t.procedure.output(BackgroundSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
