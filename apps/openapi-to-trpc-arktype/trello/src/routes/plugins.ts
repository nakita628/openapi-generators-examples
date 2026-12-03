import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PluginListingSchema, PluginSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPluginsId: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(PluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsId: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(PluginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsIdPluginListings: t.procedure
    .input(
      type({
        idPlugin: TrelloIDSchema,
        'description?': type('string').describe('The description to show for the given locale'),
        'locale?': type('string').describe('The locale that this listing should be displayed for.'),
        'overview?': type('string').describe('The overview to show for the given locale.'),
        'name?': type('string').describe('The name to use for the given locale.'),
      }),
    )
    .output(PluginListingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsIdComplianceMemberPrivacy: t.procedure.input(type({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPluginsIdPluginListingsIdListing: t.procedure
    .input(
      type({
        idPlugin: TrelloIDSchema,
        idListing: TrelloIDSchema,
        'description?': type('string').describe('The description to show for the given locale'),
        'locale?': type('string').describe('The locale that this listing should be displayed for.'),
        'overview?': type('string').describe('The overview to show for the given locale.'),
        'name?': type('string').describe('The name to use for the given locale.'),
      }),
    )
    .output(PluginListingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
