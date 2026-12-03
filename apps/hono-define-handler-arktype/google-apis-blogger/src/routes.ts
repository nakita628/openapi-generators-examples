import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CommentSchema = type({
  'author?': type({
    'displayName?': type('string').describe('The display name.'),
    'id?': type('string').describe('The identifier of the creator.'),
    'image?': type({ 'url?': type('string').describe("The creator's avatar URL.") }).describe(
      "The creator's avatar.",
    ),
    'url?': type('string').describe("The URL of the creator's Profile page."),
  }).describe('The author of this Comment.'),
  'blog?': type({
    'id?': type('string').describe('The identifier of the blog containing this comment.'),
  }).describe('Data about the blog containing this comment.'),
  'content?': type('string').describe(
    'The actual content of the comment. May include HTML markup.',
  ),
  'id?': type('string').describe('The identifier for this resource.'),
  'inReplyTo?': type({
    'id?': type('string').describe('The identified of the parent of this comment.'),
  }).describe('Data about the comment this is in reply to.'),
  'kind?': type('string').describe('The kind of this entry. Always blogger#comment.'),
  'post?': type({
    'id?': type('string').describe('The identifier of the post containing this comment.'),
  }).describe('Data about the post containing this comment.'),
  'published?': type('string').describe('RFC 3339 date-time when this comment was published.'),
  'selfLink?': type('string').describe('The API REST URL to fetch this resource from.'),
  'status?': type("'LIVE' | 'EMPTIED' | 'PENDING' | 'SPAM'").describe(
    'The status of the comment (only populated for admin users).',
  ),
  'updated?': type('string').describe('RFC 3339 date-time when this comment was last updated.'),
})

export type Comment = typeof CommentSchema.infer

export const PostSchema = type({
  'author?': type({
    'displayName?': type('string').describe('The display name.'),
    'id?': type('string').describe('The identifier of the creator.'),
    'image?': type({ 'url?': type('string').describe("The creator's avatar URL.") }).describe(
      "The creator's avatar.",
    ),
    'url?': type('string').describe("The URL of the creator's Profile page."),
  }).describe('The author of this Post.'),
  'blog?': type({
    'id?': type('string').describe('The identifier of the Blog that contains this Post.'),
  }).describe('Data about the blog containing this Post.'),
  'content?': type('string').describe('The content of the Post. May contain HTML markup.'),
  'customMetaData?': type('string').describe('The JSON meta-data for the Post.'),
  'etag?': type('string').describe('Etag of the resource.'),
  'id?': type('string').describe('The identifier of this Post.'),
  'images?': type(type({ 'url?': 'string' }))
    .array()
    .describe('Display image for the Post.'),
  'kind?': type('string').describe('The kind of this entity. Always blogger#post.'),
  'labels?': type('string[]').describe('The list of labels this Post was tagged with.'),
  'location?': type({
    'lat?': type('number').describe("Location's latitude."),
    'lng?': type('number').describe("Location's longitude."),
    'name?': type('string').describe('Location name.'),
    'span?': type('string').describe(
      "Location's viewport span. Can be used when rendering a map preview.",
    ),
  }).describe('The location for geotagged posts.'),
  'published?': type('string').describe('RFC 3339 date-time when this Post was published.'),
  'readerComments?': type(
    "'ALLOW' | 'DONT_ALLOW_SHOW_EXISTING' | 'DONT_ALLOW_HIDE_EXISTING'",
  ).describe('Comment control and display setting for readers of this post.'),
  'replies?': type({
    'items?': type(CommentSchema).array().describe('The List of Comments for this Post.'),
    'selfLink?': type('string').describe('The URL of the comments on this post.'),
    'totalItems?': type('string').describe('The count of comments on this post.'),
  }).describe('The container of comments on this Post.'),
  'selfLink?': type('string').describe('The API REST URL to fetch this resource from.'),
  'status?': type("'LIVE' | 'DRAFT' | 'SCHEDULED' | 'SOFT_TRASHED'").describe(
    'Status of the post. Only set for admin-level requests.',
  ),
  'title?': type('string').describe('The title of the Post.'),
  'titleLink?': type('string').describe("The title link URL, similar to atom's related link."),
  'trashed?': type('string').describe('RFC 3339 date-time when this Post was last trashed.'),
  'updated?': type('string').describe('RFC 3339 date-time when this Post was last updated.'),
  'url?': type('string').describe('The URL where this Post is displayed.'),
})

export type Post = typeof PostSchema.infer

export const BlogSchema = type({
  'customMetaData?': type('string').describe('The JSON custom meta-data for the Blog.'),
  'description?': type('string').describe(
    'The description of this blog. This is displayed underneath the title.',
  ),
  'id?': type('string').describe('The identifier for this resource.'),
  'kind?': type('string').describe('The kind of this entry. Always blogger#blog.'),
  'locale?': type({
    'country?': type('string').describe("The country this blog's locale is set to."),
    'language?': type('string').describe('The language this blog is authored in.'),
    'variant?': type('string').describe('The language variant this blog is authored in.'),
  }).describe('The locale this Blog is set to.'),
  'name?': type('string').describe('The name of this blog. This is displayed as the title.'),
  'pages?': type({
    'selfLink?': type('string').describe('The URL of the container for pages in this blog.'),
    'totalItems?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The count of pages in this blog.',
    ),
  }).describe('The container of pages in this blog.'),
  'posts?': type({
    'items?': type(PostSchema).array().describe('The List of Posts for this Blog.'),
    'selfLink?': type('string').describe('The URL of the container for posts in this blog.'),
    'totalItems?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The count of posts in this blog.',
    ),
  }).describe('The container of posts in this blog.'),
  'published?': type('string').describe('RFC 3339 date-time when this blog was published.'),
  'selfLink?': type('string').describe('The API REST URL to fetch this resource from.'),
  'status?': type("'LIVE' | 'DELETED'").describe('The status of the blog.'),
  'updated?': type('string').describe('RFC 3339 date-time when this blog was last updated.'),
  'url?': type('string').describe('The URL where this blog is published.'),
})

export type Blog = typeof BlogSchema.infer

export const BlogPerUserInfoSchema = type({
  'blogId?': type('string').describe('ID of the Blog resource.'),
  'hasAdminAccess?': type('boolean').describe(
    'True if the user has Admin level access to the blog.',
  ),
  'kind?': type('string').describe('The kind of this entity. Always blogger#blogPerUserInfo.'),
  'photosAlbumKey?': type('string').describe(
    'The Photo Album Key for the user when adding photos to the blog.',
  ),
  'role?': type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'").describe(
    'Access permissions that the user has for the blog (ADMIN, AUTHOR, or READER).',
  ),
  'userId?': type('string').describe('ID of the User.'),
})

export type BlogPerUserInfo = typeof BlogPerUserInfoSchema.infer

export const BlogUserInfoSchema = type({
  'blog?': BlogSchema.describe('The Blog resource.'),
  'blog_user_info?': BlogPerUserInfoSchema.describe('Information about a User for the Blog.'),
  'kind?': type('string').describe('The kind of this entity. Always blogger#blogUserInfo.'),
})

export type BlogUserInfo = typeof BlogUserInfoSchema.infer

export const BlogListSchema = type({
  'blogUserInfos?': type(BlogUserInfoSchema)
    .array()
    .describe('Admin level list of blog per-user information.'),
  'items?': type(BlogSchema)
    .array()
    .describe('The list of Blogs this user has Authorship or Admin rights over.'),
  'kind?': type('string').describe('The kind of this entity. Always blogger#blogList.'),
})

export type BlogList = typeof BlogListSchema.infer

export const CommentListSchema = type({
  'etag?': type('string').describe('Etag of the response.'),
  'items?': type(CommentSchema).array().describe('The List of Comments for a Post.'),
  'kind?': type('string').describe('The kind of this entry. Always blogger#commentList.'),
  'nextPageToken?': type('string').describe(
    'Pagination token to fetch the next page, if one exists.',
  ),
  'prevPageToken?': type('string').describe(
    'Pagination token to fetch the previous page, if one exists.',
  ),
})

export type CommentList = typeof CommentListSchema.infer

export const PageSchema = type({
  'author?': type({
    'displayName?': type('string').describe('The display name.'),
    'id?': type('string').describe('The identifier of the creator.'),
    'image?': type({ 'url?': type('string').describe("The creator's avatar URL.") }).describe(
      "The creator's avatar.",
    ),
    'url?': type('string').describe("The URL of the creator's Profile page."),
  }).describe('The author of this Page.'),
  'blog?': type({
    'id?': type('string').describe('The identifier of the blog containing this page.'),
  }).describe('Data about the blog containing this Page.'),
  'content?': type('string').describe('The body content of this Page, in HTML.'),
  'etag?': type('string').describe('Etag of the resource.'),
  'id?': type('string').describe('The identifier for this resource.'),
  'kind?': type('string').describe('The kind of this entity. Always blogger#page.'),
  'published?': type('string').describe('RFC 3339 date-time when this Page was published.'),
  'selfLink?': type('string').describe('The API REST URL to fetch this resource from.'),
  'status?': type("'LIVE' | 'DRAFT' | 'SOFT_TRASHED'").describe(
    'The status of the page for admin resources (either LIVE or DRAFT).',
  ),
  'title?': type('string').describe(
    'The title of this entity. This is the name displayed in the Admin user interface.',
  ),
  'trashed?': type('string').describe('RFC 3339 date-time when this Page was trashed.'),
  'updated?': type('string').describe('RFC 3339 date-time when this Page was last updated.'),
  'url?': type('string').describe('The URL that this Page is displayed at.'),
})

export type Page = typeof PageSchema.infer

export const PageListSchema = type({
  'etag?': type('string').describe('Etag of the response.'),
  'items?': type(PageSchema).array().describe('The list of Pages for a Blog.'),
  'kind?': type('string').describe('The kind of this entity. Always blogger#pageList.'),
  'nextPageToken?': type('string').describe(
    'Pagination token to fetch the next page, if one exists.',
  ),
})

export type PageList = typeof PageListSchema.infer

export const PageviewsSchema = type({
  'blogId?': type('string').describe('Blog Id.'),
  'counts?': type(
    type({
      'count?': type('string').describe('Count of page views for the given time range.'),
      'timeRange?': type("'ALL_TIME' | 'THIRTY_DAYS' | 'SEVEN_DAYS'").describe(
        'Time range the given count applies to.',
      ),
    }),
  )
    .array()
    .describe('The container of posts in this blog.'),
  'kind?': type('string').describe('The kind of this entry. Always blogger#page_views.'),
})

export type Pageviews = typeof PageviewsSchema.infer

export const PostListSchema = type({
  'etag?': type('string').describe('Etag of the response.'),
  'items?': type(PostSchema).array().describe('The list of Posts for this Blog.'),
  'kind?': type('string').describe('The kind of this entity. Always blogger#postList.'),
  'nextPageToken?': type('string').describe(
    'Pagination token to fetch the next page, if one exists.',
  ),
  'prevPageToken?': type('string').describe(
    'Pagination token to fetch the previous page, if one exists.',
  ),
})

export type PostList = typeof PostListSchema.infer

export const PostPerUserInfoSchema = type({
  'blogId?': type('string').describe('ID of the Blog that the post resource belongs to.'),
  'hasEditAccess?': type('boolean').describe(
    'True if the user has Author level access to the post.',
  ),
  'kind?': type('string').describe('The kind of this entity. Always blogger#postPerUserInfo.'),
  'postId?': type('string').describe('ID of the Post resource.'),
  'userId?': type('string').describe('ID of the User.'),
})

export type PostPerUserInfo = typeof PostPerUserInfoSchema.infer

export const PostUserInfoSchema = type({
  'kind?': type('string').describe('The kind of this entity. Always blogger#postUserInfo.'),
  'post?': PostSchema.describe('The Post resource.'),
  'post_user_info?': PostPerUserInfoSchema.describe('Information about a User for the Post.'),
})

export type PostUserInfo = typeof PostUserInfoSchema.infer

export const PostUserInfosListSchema = type({
  'items?': type(PostUserInfoSchema)
    .array()
    .describe('The list of Posts with User information for the post, for this Blog.'),
  'kind?': type('string').describe('The kind of this entity. Always blogger#postList.'),
  'nextPageToken?': type('string').describe(
    'Pagination token to fetch the next page, if one exists.',
  ),
})

export type PostUserInfosList = typeof PostUserInfosListSchema.infer

export const UserSchema = type({
  'about?': type('string').describe('Profile summary information.'),
  'blogs?': type({
    'selfLink?': type('string').describe('The URL of the Blogs for this user.'),
  }).describe('The container of blogs for this user.'),
  'created?': type('string').describe(
    'The timestamp of when this profile was created, in seconds since epoch.',
  ),
  'displayName?': type('string').describe('The display name.'),
  'id?': type('string').describe('The identifier for this User.'),
  'kind?': type('string').describe('The kind of this entity. Always blogger#user.'),
  'locale?': type({
    'country?': type('string').describe("The country this blog's locale is set to."),
    'language?': type('string').describe('The language this blog is authored in.'),
    'variant?': type('string').describe('The language variant this blog is authored in.'),
  }).describe("This user's locale"),
  'selfLink?': type('string').describe('The API REST URL to fetch this resource from.'),
  'url?': type('string').describe("The user's profile page."),
})

export type User = typeof UserSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/blogger': 'Manage your Blogger account',
        'https://www.googleapis.com/auth/blogger.readonly': 'View your Blogger account',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/blogger': 'Manage your Blogger account',
        'https://www.googleapis.com/auth/blogger.readonly': 'View your Blogger account',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV3BlogsByurlHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': BlogSchema['~standard'] },
})

export const getV3BlogsBlogIdHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': BlogSchema['~standard'] },
})

export const getV3BlogsBlogIdCommentsHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': CommentListSchema['~standard'] },
})

export const getV3BlogsBlogIdPagesHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PageListSchema['~standard'] },
})

export const postV3BlogsBlogIdPagesHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': PageSchema['~standard'] },
  response: { '~standard': PageSchema['~standard'] },
})

export const getV3BlogsBlogIdPagesPageIdHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string', pageId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PageSchema['~standard'] },
})

export const putV3BlogsBlogIdPagesPageIdHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string', pageId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': PageSchema['~standard'] },
  response: { '~standard': PageSchema['~standard'] },
})

export const deleteV3BlogsBlogIdPagesPageIdHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string', pageId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchV3BlogsBlogIdPagesPageIdHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string', pageId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': PageSchema['~standard'] },
  response: { '~standard': PageSchema['~standard'] },
})

export const postV3BlogsBlogIdPagesPageIdPublishHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string', pageId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PageSchema['~standard'] },
})

export const postV3BlogsBlogIdPagesPageIdRevertHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string', pageId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PageSchema['~standard'] },
})

export const getV3BlogsBlogIdPageviewsHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PageviewsSchema['~standard'] },
})

export const getV3BlogsBlogIdPostsHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PostListSchema['~standard'] },
})

export const postV3BlogsBlogIdPostsHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
      'fetchBody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fetchImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isDraft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': PostSchema['~standard'] },
  response: { '~standard': PostSchema['~standard'] },
})

export const getV3BlogsBlogIdPostsBypathHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PostSchema['~standard'] },
})

export const getV3BlogsBlogIdPostsSearchHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PostListSchema['~standard'] },
})

export const getV3BlogsBlogIdPostsPostIdHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string', postId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
      'fetchBody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fetchImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxComments?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
    })['~standard'],
  },
  response: { '~standard': PostSchema['~standard'] },
})

export const putV3BlogsBlogIdPostsPostIdHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string', postId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
      'fetchBody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    })['~standard'],
  },
  json: { '~standard': PostSchema['~standard'] },
  response: { '~standard': PostSchema['~standard'] },
})

export const deleteV3BlogsBlogIdPostsPostIdHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string', postId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchV3BlogsBlogIdPostsPostIdHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string', postId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
      'fetchBody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    })['~standard'],
  },
  json: { '~standard': PostSchema['~standard'] },
  response: { '~standard': PostSchema['~standard'] },
})

export const getV3BlogsBlogIdPostsPostIdCommentsHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string', postId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': CommentListSchema['~standard'] },
})

export const getV3BlogsBlogIdPostsPostIdCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({ blogId: 'string', postId: 'string', commentId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': CommentSchema['~standard'] },
})

export const deleteV3BlogsBlogIdPostsPostIdCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({ blogId: 'string', postId: 'string', commentId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postV3BlogsBlogIdPostsPostIdCommentsCommentIdApproveHandler = defineHandler({
  param: {
    '~standard': type({ blogId: 'string', postId: 'string', commentId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': CommentSchema['~standard'] },
})

export const postV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontentHandler = defineHandler({
  param: {
    '~standard': type({ blogId: 'string', postId: 'string', commentId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': CommentSchema['~standard'] },
})

export const postV3BlogsBlogIdPostsPostIdCommentsCommentIdSpamHandler = defineHandler({
  param: {
    '~standard': type({ blogId: 'string', postId: 'string', commentId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': CommentSchema['~standard'] },
})

export const postV3BlogsBlogIdPostsPostIdPublishHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string', postId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PostSchema['~standard'] },
})

export const postV3BlogsBlogIdPostsPostIdRevertHandler = defineHandler({
  param: { '~standard': type({ blogId: 'string', postId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PostSchema['~standard'] },
})

export const getV3UsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getV3UsersUserIdBlogsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': BlogListSchema['~standard'] },
})

export const getV3UsersUserIdBlogsBlogIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', blogId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': BlogUserInfoSchema['~standard'] },
})

export const getV3UsersUserIdBlogsBlogIdPostsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', blogId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PostUserInfosListSchema['~standard'] },
})

export const getV3UsersUserIdBlogsBlogIdPostsPostIdHandler = defineHandler({
  param: {
    '~standard': type({ userId: 'string', blogId: 'string', postId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PostUserInfoSchema['~standard'] },
})
