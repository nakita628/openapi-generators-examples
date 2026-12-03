import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BlogListSchema,
  BlogSchema,
  BlogUserInfoSchema,
  CommentListSchema,
  CommentSchema,
  PageListSchema,
  PageSchema,
  PageviewsSchema,
  PostListSchema,
  PostSchema,
  PostUserInfoSchema,
  PostUserInfosListSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3BlogsByurl: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        url: 'string',
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
      }),
    )
    .output(BlogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        'maxPosts?': 'number.integer',
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
      }),
    )
    .output(BlogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdComments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        'endDate?': 'string',
        'fetchBodies?': 'boolean',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'startDate?': 'string',
        'status?': type("'LIVE' | 'EMPTIED' | 'PENDING' | 'SPAM'").array(),
      }),
    )
    .output(CommentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        'fetchBodies?': 'boolean',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'status?': type("'LIVE' | 'DRAFT' | 'SOFT_TRASHED'").array(),
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
      }),
    )
    .output(PageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        'isDraft?': 'boolean',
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
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        pageId: 'string',
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        pageId: 'string',
        'publish?': 'boolean',
        'revert?': 'boolean',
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
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        pageId: 'string',
        'useTrash?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        pageId: 'string',
        'publish?': 'boolean',
        'revert?': 'boolean',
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
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPagesPageIdPublish: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        pageId: 'string',
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPagesPageIdRevert: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        pageId: 'string',
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPageviews: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        'range?': type("'all' | '30DAYS' | '7DAYS'").array(),
      }),
    )
    .output(PageviewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPosts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        'endDate?': 'string',
        'fetchBodies?': 'boolean',
        'fetchImages?': 'boolean',
        'labels?': 'string',
        'maxResults?': 'number.integer',
        'orderBy?': "'ORDER_BY_UNSPECIFIED' | 'PUBLISHED' | 'UPDATED'",
        'pageToken?': 'string',
        'sortOption?': "'SORT_OPTION_UNSPECIFIED' | 'DESCENDING' | 'ASCENDING'",
        'startDate?': 'string',
        'status?': type("'LIVE' | 'DRAFT' | 'SCHEDULED' | 'SOFT_TRASHED'").array(),
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
      }),
    )
    .output(PostListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPosts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        'fetchBody?': 'boolean',
        'fetchImages?': 'boolean',
        'isDraft?': 'boolean',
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
        'titleLink?': type('string').describe(
          "The title link URL, similar to atom's related link.",
        ),
        'trashed?': type('string').describe('RFC 3339 date-time when this Post was last trashed.'),
        'updated?': type('string').describe('RFC 3339 date-time when this Post was last updated.'),
        'url?': type('string').describe('The URL where this Post is displayed.'),
      }),
    )
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsBypath: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        path: 'string',
        'maxComments?': 'number.integer',
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
      }),
    )
    .output(PostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsSearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        q: 'string',
        'fetchBodies?': 'boolean',
        'orderBy?': "'ORDER_BY_UNSPECIFIED' | 'PUBLISHED' | 'UPDATED'",
      }),
    )
    .output(PostListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        postId: 'string',
        'fetchBody?': 'boolean',
        'fetchImages?': 'boolean',
        'maxComments?': 'number.integer',
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
      }),
    )
    .output(PostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        postId: 'string',
        'fetchBody?': 'boolean',
        'fetchImages?': 'boolean',
        'maxComments?': 'number.integer',
        'publish?': 'boolean',
        'revert?': 'boolean',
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
        'titleLink?': type('string').describe(
          "The title link URL, similar to atom's related link.",
        ),
        'trashed?': type('string').describe('RFC 3339 date-time when this Post was last trashed.'),
        'updated?': type('string').describe('RFC 3339 date-time when this Post was last updated.'),
        'url?': type('string').describe('The URL where this Post is displayed.'),
      }),
    )
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        postId: 'string',
        'useTrash?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        postId: 'string',
        'fetchBody?': 'boolean',
        'fetchImages?': 'boolean',
        'maxComments?': 'number.integer',
        'publish?': 'boolean',
        'revert?': 'boolean',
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
        'titleLink?': type('string').describe(
          "The title link URL, similar to atom's related link.",
        ),
        'trashed?': type('string').describe('RFC 3339 date-time when this Post was last trashed.'),
        'updated?': type('string').describe('RFC 3339 date-time when this Post was last updated.'),
        'url?': type('string').describe('The URL where this Post is displayed.'),
      }),
    )
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsPostIdComments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        postId: 'string',
        'endDate?': 'string',
        'fetchBodies?': 'boolean',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'startDate?': 'string',
        'status?': "'LIVE' | 'EMPTIED' | 'PENDING' | 'SPAM'",
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
      }),
    )
    .output(CommentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsPostIdCommentsCommentId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        postId: 'string',
        commentId: 'string',
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
      }),
    )
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BlogsBlogIdPostsPostIdCommentsCommentId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        postId: 'string',
        commentId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdApprove: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        postId: 'string',
        commentId: 'string',
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontent: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        postId: 'string',
        commentId: 'string',
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdSpam: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        postId: 'string',
        commentId: 'string',
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdPublish: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        postId: 'string',
        'publishDate?': 'string',
      }),
    )
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdRevert: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        blogId: 'string',
        postId: 'string',
      }),
    )
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        'fetchUserInfo?': 'boolean',
        'role?': type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'").array(),
        'status?': type("'LIVE' | 'DELETED'").array(),
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
      }),
    )
    .output(BlogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogsBlogId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        blogId: 'string',
        'maxPosts?': 'number.integer',
      }),
    )
    .output(BlogUserInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogsBlogIdPosts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        blogId: 'string',
        'endDate?': 'string',
        'fetchBodies?': 'boolean',
        'labels?': 'string',
        'maxResults?': 'number.integer',
        'orderBy?': "'ORDER_BY_UNSPECIFIED' | 'PUBLISHED' | 'UPDATED'",
        'pageToken?': 'string',
        'startDate?': 'string',
        'status?': type("'LIVE' | 'DRAFT' | 'SCHEDULED' | 'SOFT_TRASHED'").array(),
        'view?': "'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'",
      }),
    )
    .output(PostUserInfosListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogsBlogIdPostsPostId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        userId: 'string',
        blogId: 'string',
        postId: 'string',
        'maxComments?': 'number.integer',
      }),
    )
    .output(PostUserInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
