import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        url: v.string(),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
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
    validator('param', v.object({ blogId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          maxPosts: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          view: v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          endDate: v.string(),
          fetchBodies: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          startDate: v.string(),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['LIVE', 'EMPTIED', 'PENDING', 'SPAM'])),
          ),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          fetchBodies: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['LIVE', 'DRAFT', 'SOFT_TRASHED'])),
          ),
          view: v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          isDraft: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), pageId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          view: v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), pageId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          publish: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          revert: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), pageId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          useTrash: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), pageId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          publish: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          revert: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), pageId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), pageId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          range: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', '30DAYS', '7DAYS'])),
          ),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          endDate: v.string(),
          fetchBodies: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          fetchImages: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          labels: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          orderBy: v.picklist(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED']),
          pageToken: v.string(),
          sortOption: v.picklist(['SORT_OPTION_UNSPECIFIED', 'DESCENDING', 'ASCENDING']),
          startDate: v.string(),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])),
          ),
          view: v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          fetchBody: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          fetchImages: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          isDraft: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string() })),
    validator(
      'query',
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        maxComments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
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
    validator('param', v.object({ blogId: v.string() })),
    validator(
      'query',
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        q: v.string(),
        fetchBodies: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        orderBy: v.optional(v.picklist(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED'])),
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
    validator('param', v.object({ blogId: v.string(), postId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          fetchBody: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          fetchImages: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          maxComments: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          view: v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), postId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          fetchBody: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          fetchImages: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          maxComments: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          publish: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          revert: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), postId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          useTrash: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), postId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          fetchBody: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          fetchImages: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          maxComments: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          publish: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          revert: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), postId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          endDate: v.string(),
          fetchBodies: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          startDate: v.string(),
          status: v.picklist(['LIVE', 'EMPTIED', 'PENDING', 'SPAM']),
          view: v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), postId: v.string(), commentId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          view: v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), postId: v.string(), commentId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), postId: v.string(), commentId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), postId: v.string(), commentId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), postId: v.string(), commentId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), postId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          publishDate: v.string(),
        }),
      ),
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
    validator('param', v.object({ blogId: v.string(), postId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ userId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ userId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          fetchUserInfo: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          role: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
          ),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['LIVE', 'DELETED'])),
          ),
          view: v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
        }),
      ),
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
    validator('param', v.object({ userId: v.string(), blogId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          maxPosts: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
    validator('param', v.object({ userId: v.string(), blogId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          endDate: v.string(),
          fetchBodies: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          labels: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          orderBy: v.picklist(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED']),
          pageToken: v.string(),
          startDate: v.string(),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])),
          ),
          view: v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
        }),
      ),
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
    validator('param', v.object({ userId: v.string(), blogId: v.string(), postId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          maxComments: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
