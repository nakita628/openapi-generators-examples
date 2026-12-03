import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const publicationRouter = t.router({
  getPublicationIdForPublicationSlug: t.procedure
    .input(type({ publication_slug: 'string' }))
    .output(
      type({
        'publication_id?': type('string').describe('Unique hash id of the publication.'),
        'publication_slug?': type('string').describe(
          'Same publication slug that you passed in the path parameters.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicationPublicationId: t.procedure
    .input(type({ publication_id: 'string' }))
    .output(
      type({
        'creator?': 'string',
        'description?': 'string',
        'editors?': 'string[]',
        'facebook_pagename?': 'string',
        'followers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': 'string',
        'instagram_username?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'tagline?': 'string',
        'tags?': 'string[]',
        'twitter_username?': 'string',
        'url?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicationPublicationIdArticles: t.procedure
    .input(type({ publication_id: 'string', 'from?': 'string' }))
    .output(type({ 'publication_articles?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicationPublicationIdNewsletter: t.procedure
    .input(type({ publication_id: 'string' }))
    .output(
      type({
        'creator_id?': 'string',
        'description?': 'string',
        'id?': 'string',
        'image?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'subscribers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
