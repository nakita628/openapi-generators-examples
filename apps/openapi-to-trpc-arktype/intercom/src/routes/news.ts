import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeletedObjectSchema,
  NewsItemRequestSchema,
  NewsItemSchema,
  NewsfeedAssignmentSchema,
  NewsfeedSchema,
  PaginatedResponseSchema,
} from '../components'

const t = initTRPC.create()

export const newsRouter = t.router({
  getNewsNewsItems: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer <= 20' }))
    .output(PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNewsNewsItems: t.procedure
    .input(NewsItemRequestSchema)
    .output(NewsItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNewsNewsItemsNewsItemId: t.procedure
    .input(type({ news_item_id: 'number.integer' }))
    .output(NewsItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNewsNewsItemsNewsItemId: t.procedure
    .input(
      type({
        news_item_id: 'number.integer',
        'title?': type('string').describe('The title of the news item.'),
        'body?': type('string').describe('The news item body, which may contain HTML.'),
        sender_id: type('number.integer').describe(
          'The id of the sender of the news item. Must be a teammate on the workspace.',
        ),
        'state?': type("'draft' | 'live'").describe(
          'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
        ),
        'deliver_silently?': type('boolean').describe(
          'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
        ),
        'labels?': type('string[]').describe(
          'Label names displayed to users to categorize the news item. Send the full list; the labels you leave out are removed.',
        ),
        'cover_image_url?': type('string.url').describe(
          'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
        ),
        'reactions?': type('string[]').describe(
          'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected.',
        ),
        'newsfeed_assignments?': type(NewsfeedAssignmentSchema)
          .array()
          .describe(
            'A list of newsfeed_assignments to assign to the specified newsfeed. Send the full list; the assignments you leave out are removed.',
          ),
      }),
    )
    .output(NewsItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNewsNewsItemsNewsItemId: t.procedure
    .input(type({ news_item_id: 'number.integer' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNewsNewsfeedsNewsfeedIdItems: t.procedure
    .input(
      type({
        newsfeed_id: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer <= 20',
      }),
    )
    .output(PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNewsNewsfeeds: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer <= 20' }))
    .output(PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNewsNewsfeedsNewsfeedId: t.procedure
    .input(type({ newsfeed_id: 'string' }))
    .output(NewsfeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
