import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CampaignIdSchema,
  LinkDeleteResponseSchema,
  LinkResponseSchema,
  LinkSingleSchema,
  LinksResponseSchema,
  MetadataSchema,
  RedirectLinkSchema,
} from '../components'

const t = initTRPC.create()

export const linksRouter = t.router({
  getLinksLinkId: t.procedure
    .input(type({ link_id: 'string' }))
    .output(LinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinksLinkId: t.procedure
    .input(type({ link_id: 'string' }))
    .output(LinkDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLinksLinkId: t.procedure
    .input(
      type({
        link_id: 'string',
        'title?': type('string').describe('The title of the URL.'),
        redirect_link: RedirectLinkSchema,
        'metadata?': MetadataSchema,
      }),
    )
    .output(LinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinks: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'campaign_id?': CampaignIdSchema,
        'domain_id?': type('string').and(/^(dom)_[a-zA-Z0-9]+$/),
      }),
    )
    .output(LinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinks: t.procedure
    .input(LinkSingleSchema)
    .output(LinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
