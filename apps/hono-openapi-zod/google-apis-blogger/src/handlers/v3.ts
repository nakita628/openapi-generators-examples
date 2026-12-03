import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BlogSchema,
  BlogListSchema,
  BlogUserInfoSchema,
  CommentSchema,
  CommentListSchema,
  PageSchema,
  PageListSchema,
  PageviewsSchema,
  PostSchema,
  PostListSchema,
  PostUserInfoSchema,
  PostUserInfosListSchema,
  UserSchema,
} from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/blogs/byurl',
    describeRoute({
      description: 'Gets a blog by url.',
      operationId: 'blogger.blogs.getByUrl',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BlogSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['blogs'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        url: z.string(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/blogs/:blogId',
    describeRoute({
      description: 'Gets a blog by id.',
      operationId: 'blogger.blogs.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BlogSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['blogs'],
    }),
    validator('param', z.object({ blogId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxPosts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/blogs/:blogId/comments',
    describeRoute({
      description: 'Lists comments by blog.',
      operationId: 'blogger.comments.listByBlog',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['comments'],
    }),
    validator('param', z.object({ blogId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        fetchBodies: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['LIVE', 'EMPTIED', 'PENDING', 'SPAM'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/blogs/:blogId/pages',
    describeRoute({
      description: 'Lists pages.',
      operationId: 'blogger.pages.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['pages'],
    }),
    validator('param', z.object({ blogId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fetchBodies: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['LIVE', 'DRAFT', 'SOFT_TRASHED'])),
          )
          .exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/blogs/:blogId/pages',
    describeRoute({
      description: 'Inserts a page.',
      operationId: 'blogger.pages.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['pages'],
    }),
    validator('param', z.object({ blogId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        isDraft: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', PageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/blogs/:blogId/pages/:pageId',
    describeRoute({
      description: 'Gets a page by blog id and page id.',
      operationId: 'blogger.pages.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['pages'],
    }),
    validator('param', z.object({ blogId: z.string(), pageId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/blogs/:blogId/pages/:pageId',
    describeRoute({
      description: 'Updates a page by blog id and page id.',
      operationId: 'blogger.pages.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['pages'],
    }),
    validator('param', z.object({ blogId: z.string(), pageId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        publish: z.stringbool().exactOptional(),
        revert: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', PageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/blogs/:blogId/pages/:pageId',
    describeRoute({
      description: 'Deletes a page by blog id and page id.',
      operationId: 'blogger.pages.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['pages'],
    }),
    validator('param', z.object({ blogId: z.string(), pageId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        useTrash: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/blogs/:blogId/pages/:pageId',
    describeRoute({
      description: 'Patches a page.',
      operationId: 'blogger.pages.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['pages'],
    }),
    validator('param', z.object({ blogId: z.string(), pageId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        publish: z.stringbool().exactOptional(),
        revert: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', PageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/blogs/:blogId/pages/:pageId/publish',
    describeRoute({
      description: 'Publishes a page.',
      operationId: 'blogger.pages.publish',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['pages'],
    }),
    validator('param', z.object({ blogId: z.string(), pageId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/blogs/:blogId/pages/:pageId/revert',
    describeRoute({
      description: 'Reverts a published or scheduled page to draft state.',
      operationId: 'blogger.pages.revert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['pages'],
    }),
    validator('param', z.object({ blogId: z.string(), pageId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/blogs/:blogId/pageviews',
    describeRoute({
      description: 'Gets page views by blog id.',
      operationId: 'blogger.pageViews.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageviewsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['pageViews'],
    }),
    validator('param', z.object({ blogId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        range: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', '30DAYS', '7DAYS'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/blogs/:blogId/posts',
    describeRoute({
      description: 'Lists posts.',
      operationId: 'blogger.posts.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PostListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['posts'],
    }),
    validator('param', z.object({ blogId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        fetchBodies: z.stringbool().exactOptional(),
        fetchImages: z.stringbool().exactOptional(),
        labels: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orderBy: z.enum(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED']).exactOptional(),
        pageToken: z.string().exactOptional(),
        sortOption: z.enum(['SORT_OPTION_UNSPECIFIED', 'DESCENDING', 'ASCENDING']).exactOptional(),
        startDate: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])),
          )
          .exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/blogs/:blogId/posts',
    describeRoute({
      description: 'Inserts a post.',
      operationId: 'blogger.posts.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PostSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['posts'],
    }),
    validator('param', z.object({ blogId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fetchBody: z.stringbool().exactOptional(),
        fetchImages: z.stringbool().exactOptional(),
        isDraft: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', PostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/blogs/:blogId/posts/bypath',
    describeRoute({
      description: 'Gets a post by path.',
      operationId: 'blogger.posts.getByPath',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PostSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['posts'],
    }),
    validator('param', z.object({ blogId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        maxComments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/blogs/:blogId/posts/search',
    describeRoute({
      description: 'Searches for posts matching given query terms in the specified blog.',
      operationId: 'blogger.posts.search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PostListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['posts'],
    }),
    validator('param', z.object({ blogId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        q: z.string(),
        fetchBodies: z.stringbool().exactOptional(),
        orderBy: z.enum(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/blogs/:blogId/posts/:postId',
    describeRoute({
      description: 'Gets a post by blog id and post id',
      operationId: 'blogger.posts.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PostSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['posts'],
    }),
    validator('param', z.object({ blogId: z.string(), postId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fetchBody: z.stringbool().exactOptional(),
        fetchImages: z.stringbool().exactOptional(),
        maxComments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/blogs/:blogId/posts/:postId',
    describeRoute({
      description: 'Updates a post by blog id and post id.',
      operationId: 'blogger.posts.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PostSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['posts'],
    }),
    validator('param', z.object({ blogId: z.string(), postId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fetchBody: z.stringbool().exactOptional(),
        fetchImages: z.stringbool().exactOptional(),
        maxComments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        publish: z.stringbool().exactOptional(),
        revert: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', PostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/blogs/:blogId/posts/:postId',
    describeRoute({
      description: 'Deletes a post by blog id and post id.',
      operationId: 'blogger.posts.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['posts'],
    }),
    validator('param', z.object({ blogId: z.string(), postId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        useTrash: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/blogs/:blogId/posts/:postId',
    describeRoute({
      description: 'Patches a post.',
      operationId: 'blogger.posts.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PostSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['posts'],
    }),
    validator('param', z.object({ blogId: z.string(), postId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fetchBody: z.stringbool().exactOptional(),
        fetchImages: z.stringbool().exactOptional(),
        maxComments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        publish: z.stringbool().exactOptional(),
        revert: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', PostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/blogs/:blogId/posts/:postId/comments',
    describeRoute({
      description: 'Lists comments.',
      operationId: 'blogger.comments.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['comments'],
    }),
    validator('param', z.object({ blogId: z.string(), postId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        fetchBodies: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        status: z.enum(['LIVE', 'EMPTIED', 'PENDING', 'SPAM']).exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/blogs/:blogId/posts/:postId/comments/:commentId',
    describeRoute({
      description: 'Gets a comment by id.',
      operationId: 'blogger.comments.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['comments'],
    }),
    validator('param', z.object({ blogId: z.string(), postId: z.string(), commentId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/blogs/:blogId/posts/:postId/comments/:commentId',
    describeRoute({
      description: 'Deletes a comment by blog id, post id and comment id.',
      operationId: 'blogger.comments.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['comments'],
    }),
    validator('param', z.object({ blogId: z.string(), postId: z.string(), commentId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/blogs/:blogId/posts/:postId/comments/:commentId/approve',
    describeRoute({
      description: 'Marks a comment as not spam by blog id, post id and comment id.',
      operationId: 'blogger.comments.approve',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['comments'],
    }),
    validator('param', z.object({ blogId: z.string(), postId: z.string(), commentId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/blogs/:blogId/posts/:postId/comments/:commentId/removecontent',
    describeRoute({
      description: 'Removes the content of a comment by blog id, post id and comment id.',
      operationId: 'blogger.comments.removeContent',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['comments'],
    }),
    validator('param', z.object({ blogId: z.string(), postId: z.string(), commentId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/blogs/:blogId/posts/:postId/comments/:commentId/spam',
    describeRoute({
      description: 'Marks a comment as spam by blog id, post id and comment id.',
      operationId: 'blogger.comments.markAsSpam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['comments'],
    }),
    validator('param', z.object({ blogId: z.string(), postId: z.string(), commentId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/blogs/:blogId/posts/:postId/publish',
    describeRoute({
      description: 'Publishes a post.',
      operationId: 'blogger.posts.publish',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PostSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['posts'],
    }),
    validator('param', z.object({ blogId: z.string(), postId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        publishDate: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/blogs/:blogId/posts/:postId/revert',
    describeRoute({
      description: 'Reverts a published or scheduled post to draft state.',
      operationId: 'blogger.posts.revert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PostSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
      tags: ['posts'],
    }),
    validator('param', z.object({ blogId: z.string(), postId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/users/:userId',
    describeRoute({
      description: 'Gets one user by user_id.',
      operationId: 'blogger.users.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/users/:userId/blogs',
    describeRoute({
      description: 'Lists blogs by user.',
      operationId: 'blogger.blogs.listByUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BlogListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['blogs'],
    }),
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fetchUserInfo: z.stringbool().exactOptional(),
        role: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['LIVE', 'DELETED'])),
          )
          .exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/users/:userId/blogs/:blogId',
    describeRoute({
      description: 'Gets one blog and user info pair by blog id and user id.',
      operationId: 'blogger.blogUserInfos.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BlogUserInfoSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['blogUserInfos'],
    }),
    validator('param', z.object({ userId: z.string(), blogId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxPosts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/users/:userId/blogs/:blogId/posts',
    describeRoute({
      description: 'Lists post and user info pairs.',
      operationId: 'blogger.postUserInfos.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PostUserInfosListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['postUserInfos'],
    }),
    validator('param', z.object({ userId: z.string(), blogId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        fetchBodies: z.stringbool().exactOptional(),
        labels: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orderBy: z.enum(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED']).exactOptional(),
        pageToken: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])),
          )
          .exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/users/:userId/blogs/:blogId/posts/:postId',
    describeRoute({
      description: 'Gets one post and user info pair, by post_id and user_id.',
      operationId: 'blogger.postUserInfos.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PostUserInfoSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
      tags: ['postUserInfos'],
    }),
    validator('param', z.object({ userId: z.string(), blogId: z.string(), postId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxComments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
