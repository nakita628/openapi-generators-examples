import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        url: 'string',
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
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
    validator('param', type({ blogId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'maxPosts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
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
    validator('param', type({ blogId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'endDate?': 'string',
        'fetchBodies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'startDate?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'LIVE' | 'EMPTIED' | 'PENDING' | 'SPAM'").array(),
        ),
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
    validator('param', type({ blogId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'fetchBodies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'LIVE' | 'DRAFT' | 'SOFT_TRASHED'").array(),
        ),
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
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
    validator('param', type({ blogId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'isDraft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ blogId: 'string', pageId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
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
    validator('param', type({ blogId: 'string', pageId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'publish?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'revert?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ blogId: 'string', pageId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'useTrash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ blogId: 'string', pageId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'publish?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'revert?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ blogId: 'string', pageId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ blogId: 'string', pageId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ blogId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'range?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | '30DAYS' | '7DAYS'").array(),
        ),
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
    validator('param', type({ blogId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'endDate?': 'string',
        'fetchBodies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fetchImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'labels?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orderBy?': "'ORDER_BY_UNSPECIFIED' | 'PUBLISHED' | 'UPDATED'",
        'pageToken?': 'string',
        'sortOption?': "'SORT_OPTION_UNSPECIFIED' | 'DESCENDING' | 'ASCENDING'",
        'startDate?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'LIVE' | 'DRAFT' | 'SCHEDULED' | 'SOFT_TRASHED'").array(),
        ),
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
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
    validator('param', type({ blogId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'fetchBody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fetchImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isDraft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ blogId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
        'maxComments?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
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
    validator('param', type({ blogId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        q: 'string',
        'fetchBodies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'orderBy?': "'ORDER_BY_UNSPECIFIED' | 'PUBLISHED' | 'UPDATED'",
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
    validator('param', type({ blogId: 'string', postId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'fetchBody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fetchImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxComments?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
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
    validator('param', type({ blogId: 'string', postId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'fetchBody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fetchImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxComments?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'publish?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'revert?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ blogId: 'string', postId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'useTrash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ blogId: 'string', postId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'fetchBody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fetchImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxComments?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'publish?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'revert?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ blogId: 'string', postId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'endDate?': 'string',
        'fetchBodies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'startDate?': 'string',
        'status?': "'LIVE' | 'EMPTIED' | 'PENDING' | 'SPAM'",
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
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
    validator('param', type({ blogId: 'string', postId: 'string', commentId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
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
    validator('param', type({ blogId: 'string', postId: 'string', commentId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ blogId: 'string', postId: 'string', commentId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ blogId: 'string', postId: 'string', commentId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ blogId: 'string', postId: 'string', commentId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ blogId: 'string', postId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'publishDate?': 'string',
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
    validator('param', type({ blogId: 'string', postId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ userId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ userId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'fetchUserInfo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'role?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'").array(),
        ),
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'LIVE' | 'DELETED'").array(),
        ),
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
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
    validator('param', type({ userId: 'string', blogId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'maxPosts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator('param', type({ userId: 'string', blogId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'endDate?': 'string',
        'fetchBodies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'labels?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orderBy?': "'ORDER_BY_UNSPECIFIED' | 'PUBLISHED' | 'UPDATED'",
        'pageToken?': 'string',
        'startDate?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'LIVE' | 'DRAFT' | 'SCHEDULED' | 'SOFT_TRASHED'").array(),
        ),
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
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
    validator('param', type({ userId: 'string', blogId: 'string', postId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'maxComments?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
