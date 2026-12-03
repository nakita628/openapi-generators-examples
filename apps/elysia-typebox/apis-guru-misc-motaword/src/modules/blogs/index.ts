import { Elysia } from 'elysia'
import {
  BlogArticleSchema,
  BlogArticleLinksSchema,
  BlogArticleListSchema,
  HrefSchema,
  LinksMetaSchema,
  PagingLinksMetaSchema,
  PagingMetaSchema,
} from '../../components/schemas'
import { BlogsModel } from './model'

export const blogs = new Elysia()
  .model({
    BlogArticle: BlogArticleSchema,
    BlogArticleLinks: BlogArticleLinksSchema,
    BlogArticleList: BlogArticleListSchema,
    Href: HrefSchema,
    LinksMeta: LinksMetaSchema,
    PagingLinksMeta: PagingLinksMetaSchema,
    PagingMeta: PagingMetaSchema,
  })
  .get('/blogs', ({ query }) => { throw new Error('Not implemented') }, {
    query: BlogsModel.getBlogPostsQuery,
    response: { 200: 'BlogArticleList' },
    detail: {
      tags: ['Blog'],
      summary: 'Get blog posts - ordered by created desc by default',
      operationId: 'getBlogPosts',
    },
  })
