import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SerpDataSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CrawlQuery: t.procedure
    .input(type({ query: 'string' }))
    .output(type({ 'answer?': 'string', 'results?': 'string[]', 'total?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesQuery: t.procedure
    .input(type({ query: 'string' }))
    .output(
      type({
        'answers?': 'string[]',
        'image_results?': type(
          type({
            'image?': type({ 'alt?': 'string', 'src?': 'string' }),
            'link?': type({ 'domain?': 'string', 'href?': 'string', 'title?': 'string' }),
          }),
        ).array(),
        'results?': type(type({})).array(),
        'total?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NewsQuery: t.procedure
    .input(type({ query: 'string' }))
    .output(
      type({
        'entries?': type(
          type({
            'guidislink?': 'string',
            'id?': 'string',
            'link?': 'string',
            'links?': 'string',
            'published?': 'string',
            'published_parsed?': 'string',
            'source?': 'string',
            'sub_articles?': 'string',
            'summary?': 'string',
            'summary_detail?': 'string',
            'title?': 'string',
            'title_detail?': 'string',
          }),
        ).array(),
        'feed?': type({
          'generator?': 'string',
          'generator_detail?': 'string',
          'language?': 'string',
          'link?': 'string',
          'links?': 'string',
          'publisher?': 'string',
          'publisher_detail?': 'string',
          'rights?': 'string',
          'rights_detail?': 'string',
          'subtitle?': 'string',
          'subtitle_detail?': 'string',
          'title?': 'string',
          'updated?': 'string',
          'updated_parsed?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SearchQuery: t.procedure
    .input(type({ query: 'string' }))
    .output(
      type({
        'answer?': 'string',
        'results?': type(
          type({ 'description?': 'string', 'link?': 'string', 'title?': 'string' }),
        ).array(),
        'total?': 'string',
      }).describe('results'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Serp: t.procedure
    .input(SerpDataSchema)
    .output(
      type({
        'position?': 'number.integer',
        'query?': 'string',
        'searched_results?': 'number.integer',
        'website?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
