import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArticleSchema,
  EditionImageSchema,
  EditionSchema,
  FacebookPostSchema,
  HomeSchema,
  KeyValuePair2Schema,
  MinisterSchema,
  MinistrySchema,
  NewsletterSchema,
  PostSchema,
  ResourceLinkSchema,
  SectorSchema,
  ServiceSchema,
  SlideSchema,
  TagSchema,
  ThemeSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiFacebookPostsByUri: t.procedure
    .input(type({ 'uri?': 'string', 'api-version': 'string' }))
    .output(FacebookPostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHome: t.procedure
    .input(type({ 'api-version': 'string' }))
    .output(HomeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMinistries: t.procedure
    .input(type({ 'api-version': 'string' }))
    .output(type(MinistrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMinistriesKey: t.procedure
    .input(type({ key: 'string', 'api-version': 'string' }))
    .output(MinistrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMinistriesKeyMinister: t.procedure
    .input(type({ key: 'string', 'api-version': 'string' }))
    .output(MinisterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewsletters: t.procedure
    .input(type({ 'api-version': 'string' }))
    .output(type(NewsletterSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersImagesGuid: t.procedure
    .input(type({ guid: 'string', 'api-version': 'string' }))
    .output(EditionImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersNewsletterKey: t.procedure
    .input(type({ newsletterKey: 'string', 'api-version': 'string' }))
    .output(NewsletterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersNewsletterKeyEditionsEditionKey: t.procedure
    .input(type({ newsletterKey: 'string', editionKey: 'string', 'api-version': 'string' }))
    .output(EditionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKey: t.procedure
    .input(
      type({
        newsletterKey: 'string',
        editionKey: 'string',
        articleKey: 'string',
        'api-version': 'string',
      }),
    )
    .output(ArticleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPosts: t.procedure
    .input(type({ 'postKeys?': 'string[]', 'api-version': 'string' }))
    .output(type(PostSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsKeysIndexKindIndexKey: t.procedure
    .input(
      type({
        indexKind: 'string',
        indexKey: 'string',
        'postKind?': 'string',
        'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'api-version': 'string',
      }),
    )
    .output(type(KeyValuePair2Schema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsKeysReference: t.procedure
    .input(type({ reference: 'string', 'api-version': 'string' }))
    .output(KeyValuePair2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsLatestIndexKindIndexKey: t.procedure
    .input(
      type({
        indexKind: 'string',
        indexKey: 'string',
        'postKind?': 'string',
        'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'api-version': 'string',
      }),
    )
    .output(type(PostSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsLatestMediaUriMediaType: t.procedure
    .input(type({ mediaType: 'string', 'api-version': 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsKey: t.procedure
    .input(type({ key: 'string', 'api-version': 'string' }))
    .output(PostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiResourceLinks: t.procedure
    .input(type({ 'api-version': 'string' }))
    .output(type(ResourceLinkSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectors: t.procedure
    .input(type({ 'api-version': 'string' }))
    .output(type(SectorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectorsKey: t.procedure
    .input(type({ key: 'string', 'api-version': 'string' }))
    .output(SectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServices: t.procedure
    .input(type({ 'api-version': 'string' }))
    .output(type(ServiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesKey: t.procedure
    .input(type({ key: 'string', 'api-version': 'string' }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSlides: t.procedure
    .input(type({ 'api-version': 'string' }))
    .output(type(SlideSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSlidesId: t.procedure
    .input(type({ id: 'string', 'api-version': 'string' }))
    .output(SlideSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(type({ 'api-version': 'string' }))
    .output(type(TagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsKey: t.procedure
    .input(type({ key: 'string', 'api-version': 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemes: t.procedure
    .input(type({ 'api-version': 'string' }))
    .output(type(ThemeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemesKey: t.procedure
    .input(type({ key: 'string', 'api-version': 'string' }))
    .output(ThemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
