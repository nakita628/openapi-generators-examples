import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const CommentSchema = z
  .object({
    author: z
      .object({
        displayName: z.string().meta({ description: 'The display name.' }).exactOptional(),
        id: z.string().meta({ description: 'The identifier of the creator.' }).exactOptional(),
        image: z
          .object({
            url: z.string().meta({ description: "The creator's avatar URL." }).exactOptional(),
          })
          .meta({ description: "The creator's avatar." })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: "The URL of the creator's Profile page." })
          .exactOptional(),
      })
      .meta({ description: 'The author of this Comment.' })
      .exactOptional(),
    blog: z
      .object({
        id: z
          .string()
          .meta({ description: 'The identifier of the blog containing this comment.' })
          .exactOptional(),
      })
      .meta({ description: 'Data about the blog containing this comment.' })
      .exactOptional(),
    content: z
      .string()
      .meta({ description: 'The actual content of the comment. May include HTML markup.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The identifier for this resource.' }).exactOptional(),
    inReplyTo: z
      .object({
        id: z
          .string()
          .meta({ description: 'The identified of the parent of this comment.' })
          .exactOptional(),
      })
      .meta({ description: 'Data about the comment this is in reply to.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this entry. Always blogger#comment.' })
      .exactOptional(),
    post: z
      .object({
        id: z
          .string()
          .meta({ description: 'The identifier of the post containing this comment.' })
          .exactOptional(),
      })
      .meta({ description: 'Data about the post containing this comment.' })
      .exactOptional(),
    published: z
      .string()
      .meta({ description: 'RFC 3339 date-time when this comment was published.' })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'The API REST URL to fetch this resource from.' })
      .exactOptional(),
    status: z
      .enum(['LIVE', 'EMPTIED', 'PENDING', 'SPAM'])
      .meta({ description: 'The status of the comment (only populated for admin users).' })
      .exactOptional(),
    updated: z
      .string()
      .meta({ description: 'RFC 3339 date-time when this comment was last updated.' })
      .exactOptional(),
  })
  .meta({ ref: 'Comment' })

export type Comment = z.infer<typeof CommentSchema>

export const PostSchema = z
  .object({
    author: z
      .object({
        displayName: z.string().meta({ description: 'The display name.' }).exactOptional(),
        id: z.string().meta({ description: 'The identifier of the creator.' }).exactOptional(),
        image: z
          .object({
            url: z.string().meta({ description: "The creator's avatar URL." }).exactOptional(),
          })
          .meta({ description: "The creator's avatar." })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: "The URL of the creator's Profile page." })
          .exactOptional(),
      })
      .meta({ description: 'The author of this Post.' })
      .exactOptional(),
    blog: z
      .object({
        id: z
          .string()
          .meta({ description: 'The identifier of the Blog that contains this Post.' })
          .exactOptional(),
      })
      .meta({ description: 'Data about the blog containing this Post.' })
      .exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the Post. May contain HTML markup.' })
      .exactOptional(),
    customMetaData: z
      .string()
      .meta({ description: 'The JSON meta-data for the Post.' })
      .exactOptional(),
    etag: z.string().meta({ description: 'Etag of the resource.' }).exactOptional(),
    id: z.string().meta({ description: 'The identifier of this Post.' }).exactOptional(),
    images: z
      .array(z.object({ url: z.string().exactOptional() }))
      .meta({ description: 'Display image for the Post.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this entity. Always blogger#post.' })
      .exactOptional(),
    labels: z
      .array(z.string())
      .meta({ description: 'The list of labels this Post was tagged with.' })
      .exactOptional(),
    location: z
      .object({
        lat: z.number().meta({ description: "Location's latitude." }).exactOptional(),
        lng: z.number().meta({ description: "Location's longitude." }).exactOptional(),
        name: z.string().meta({ description: 'Location name.' }).exactOptional(),
        span: z
          .string()
          .meta({
            description: "Location's viewport span. Can be used when rendering a map preview.",
          })
          .exactOptional(),
      })
      .meta({ description: 'The location for geotagged posts.' })
      .exactOptional(),
    published: z
      .string()
      .meta({ description: 'RFC 3339 date-time when this Post was published.' })
      .exactOptional(),
    readerComments: z
      .enum(['ALLOW', 'DONT_ALLOW_SHOW_EXISTING', 'DONT_ALLOW_HIDE_EXISTING'])
      .meta({ description: 'Comment control and display setting for readers of this post.' })
      .exactOptional(),
    replies: z
      .object({
        items: z
          .array(CommentSchema)
          .meta({ description: 'The List of Comments for this Post.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The URL of the comments on this post.' })
          .exactOptional(),
        totalItems: z
          .string()
          .meta({ description: 'The count of comments on this post.' })
          .exactOptional(),
      })
      .meta({ description: 'The container of comments on this Post.' })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'The API REST URL to fetch this resource from.' })
      .exactOptional(),
    status: z
      .enum(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])
      .meta({ description: 'Status of the post. Only set for admin-level requests.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the Post.' }).exactOptional(),
    titleLink: z
      .string()
      .meta({ description: "The title link URL, similar to atom's related link." })
      .exactOptional(),
    trashed: z
      .string()
      .meta({ description: 'RFC 3339 date-time when this Post was last trashed.' })
      .exactOptional(),
    updated: z
      .string()
      .meta({ description: 'RFC 3339 date-time when this Post was last updated.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL where this Post is displayed.' }).exactOptional(),
  })
  .meta({ ref: 'Post' })

export type Post = z.infer<typeof PostSchema>

export const BlogSchema = z
  .object({
    customMetaData: z
      .string()
      .meta({ description: 'The JSON custom meta-data for the Blog.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of this blog. This is displayed underneath the title.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The identifier for this resource.' }).exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this entry. Always blogger#blog.' })
      .exactOptional(),
    locale: z
      .object({
        country: z
          .string()
          .meta({ description: "The country this blog's locale is set to." })
          .exactOptional(),
        language: z
          .string()
          .meta({ description: 'The language this blog is authored in.' })
          .exactOptional(),
        variant: z
          .string()
          .meta({ description: 'The language variant this blog is authored in.' })
          .exactOptional(),
      })
      .meta({ description: 'The locale this Blog is set to.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of this blog. This is displayed as the title.' })
      .exactOptional(),
    pages: z
      .object({
        selfLink: z
          .string()
          .meta({ description: 'The URL of the container for pages in this blog.' })
          .exactOptional(),
        totalItems: z
          .int32()
          .meta({ description: 'The count of pages in this blog.' })
          .exactOptional(),
      })
      .meta({ description: 'The container of pages in this blog.' })
      .exactOptional(),
    posts: z
      .object({
        items: z
          .array(PostSchema)
          .meta({ description: 'The List of Posts for this Blog.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The URL of the container for posts in this blog.' })
          .exactOptional(),
        totalItems: z
          .int32()
          .meta({ description: 'The count of posts in this blog.' })
          .exactOptional(),
      })
      .meta({ description: 'The container of posts in this blog.' })
      .exactOptional(),
    published: z
      .string()
      .meta({ description: 'RFC 3339 date-time when this blog was published.' })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'The API REST URL to fetch this resource from.' })
      .exactOptional(),
    status: z
      .enum(['LIVE', 'DELETED'])
      .meta({ description: 'The status of the blog.' })
      .exactOptional(),
    updated: z
      .string()
      .meta({ description: 'RFC 3339 date-time when this blog was last updated.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL where this blog is published.' }).exactOptional(),
  })
  .meta({ ref: 'Blog' })

export type Blog = z.infer<typeof BlogSchema>

export const BlogPerUserInfoSchema = z
  .object({
    blogId: z.string().meta({ description: 'ID of the Blog resource.' }).exactOptional(),
    hasAdminAccess: z
      .boolean()
      .meta({ description: 'True if the user has Admin level access to the blog.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this entity. Always blogger#blogPerUserInfo.' })
      .exactOptional(),
    photosAlbumKey: z
      .string()
      .meta({ description: 'The Photo Album Key for the user when adding photos to the blog.' })
      .exactOptional(),
    role: z
      .enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])
      .meta({
        description:
          'Access permissions that the user has for the blog (ADMIN, AUTHOR, or READER).',
      })
      .exactOptional(),
    userId: z.string().meta({ description: 'ID of the User.' }).exactOptional(),
  })
  .meta({ ref: 'BlogPerUserInfo' })

export type BlogPerUserInfo = z.infer<typeof BlogPerUserInfoSchema>

export const BlogUserInfoSchema = z
  .object({
    blog: BlogSchema.meta({ description: 'The Blog resource.' }).exactOptional(),
    blog_user_info: BlogPerUserInfoSchema.meta({
      description: 'Information about a User for the Blog.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this entity. Always blogger#blogUserInfo.' })
      .exactOptional(),
  })
  .meta({ ref: 'BlogUserInfo' })

export type BlogUserInfo = z.infer<typeof BlogUserInfoSchema>

export const BlogListSchema = z
  .object({
    blogUserInfos: z
      .array(BlogUserInfoSchema)
      .meta({ description: 'Admin level list of blog per-user information.' })
      .exactOptional(),
    items: z
      .array(BlogSchema)
      .meta({ description: 'The list of Blogs this user has Authorship or Admin rights over.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this entity. Always blogger#blogList.' })
      .exactOptional(),
  })
  .meta({ ref: 'BlogList' })

export type BlogList = z.infer<typeof BlogListSchema>

export const CommentListSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of the response.' }).exactOptional(),
    items: z
      .array(CommentSchema)
      .meta({ description: 'The List of Comments for a Post.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this entry. Always blogger#commentList.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to fetch the next page, if one exists.' })
      .exactOptional(),
    prevPageToken: z
      .string()
      .meta({ description: 'Pagination token to fetch the previous page, if one exists.' })
      .exactOptional(),
  })
  .meta({ ref: 'CommentList' })

export type CommentList = z.infer<typeof CommentListSchema>

export const PageSchema = z
  .object({
    author: z
      .object({
        displayName: z.string().meta({ description: 'The display name.' }).exactOptional(),
        id: z.string().meta({ description: 'The identifier of the creator.' }).exactOptional(),
        image: z
          .object({
            url: z.string().meta({ description: "The creator's avatar URL." }).exactOptional(),
          })
          .meta({ description: "The creator's avatar." })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: "The URL of the creator's Profile page." })
          .exactOptional(),
      })
      .meta({ description: 'The author of this Page.' })
      .exactOptional(),
    blog: z
      .object({
        id: z
          .string()
          .meta({ description: 'The identifier of the blog containing this page.' })
          .exactOptional(),
      })
      .meta({ description: 'Data about the blog containing this Page.' })
      .exactOptional(),
    content: z
      .string()
      .meta({ description: 'The body content of this Page, in HTML.' })
      .exactOptional(),
    etag: z.string().meta({ description: 'Etag of the resource.' }).exactOptional(),
    id: z.string().meta({ description: 'The identifier for this resource.' }).exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this entity. Always blogger#page.' })
      .exactOptional(),
    published: z
      .string()
      .meta({ description: 'RFC 3339 date-time when this Page was published.' })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'The API REST URL to fetch this resource from.' })
      .exactOptional(),
    status: z
      .enum(['LIVE', 'DRAFT', 'SOFT_TRASHED'])
      .meta({ description: 'The status of the page for admin resources (either LIVE or DRAFT).' })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The title of this entity. This is the name displayed in the Admin user interface.',
      })
      .exactOptional(),
    trashed: z
      .string()
      .meta({ description: 'RFC 3339 date-time when this Page was trashed.' })
      .exactOptional(),
    updated: z
      .string()
      .meta({ description: 'RFC 3339 date-time when this Page was last updated.' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'The URL that this Page is displayed at.' })
      .exactOptional(),
  })
  .meta({ ref: 'Page' })

export type Page = z.infer<typeof PageSchema>

export const PageListSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of the response.' }).exactOptional(),
    items: z
      .array(PageSchema)
      .meta({ description: 'The list of Pages for a Blog.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this entity. Always blogger#pageList.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to fetch the next page, if one exists.' })
      .exactOptional(),
  })
  .meta({ ref: 'PageList' })

export type PageList = z.infer<typeof PageListSchema>

export const PageviewsSchema = z
  .object({
    blogId: z.string().meta({ description: 'Blog Id.' }).exactOptional(),
    counts: z
      .array(
        z.object({
          count: z
            .string()
            .meta({ description: 'Count of page views for the given time range.' })
            .exactOptional(),
          timeRange: z
            .enum(['ALL_TIME', 'THIRTY_DAYS', 'SEVEN_DAYS'])
            .meta({ description: 'Time range the given count applies to.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The container of posts in this blog.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this entry. Always blogger#page_views.' })
      .exactOptional(),
  })
  .meta({ ref: 'Pageviews' })

export type Pageviews = z.infer<typeof PageviewsSchema>

export const PostListSchema = z
  .object({
    etag: z.string().meta({ description: 'Etag of the response.' }).exactOptional(),
    items: z
      .array(PostSchema)
      .meta({ description: 'The list of Posts for this Blog.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this entity. Always blogger#postList.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to fetch the next page, if one exists.' })
      .exactOptional(),
    prevPageToken: z
      .string()
      .meta({ description: 'Pagination token to fetch the previous page, if one exists.' })
      .exactOptional(),
  })
  .meta({ ref: 'PostList' })

export type PostList = z.infer<typeof PostListSchema>

export const PostPerUserInfoSchema = z
  .object({
    blogId: z
      .string()
      .meta({ description: 'ID of the Blog that the post resource belongs to.' })
      .exactOptional(),
    hasEditAccess: z
      .boolean()
      .meta({ description: 'True if the user has Author level access to the post.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this entity. Always blogger#postPerUserInfo.' })
      .exactOptional(),
    postId: z.string().meta({ description: 'ID of the Post resource.' }).exactOptional(),
    userId: z.string().meta({ description: 'ID of the User.' }).exactOptional(),
  })
  .meta({ ref: 'PostPerUserInfo' })

export type PostPerUserInfo = z.infer<typeof PostPerUserInfoSchema>

export const PostUserInfoSchema = z
  .object({
    kind: z
      .string()
      .meta({ description: 'The kind of this entity. Always blogger#postUserInfo.' })
      .exactOptional(),
    post: PostSchema.meta({ description: 'The Post resource.' }).exactOptional(),
    post_user_info: PostPerUserInfoSchema.meta({
      description: 'Information about a User for the Post.',
    }).exactOptional(),
  })
  .meta({ ref: 'PostUserInfo' })

export type PostUserInfo = z.infer<typeof PostUserInfoSchema>

export const PostUserInfosListSchema = z
  .object({
    items: z
      .array(PostUserInfoSchema)
      .meta({ description: 'The list of Posts with User information for the post, for this Blog.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this entity. Always blogger#postList.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token to fetch the next page, if one exists.' })
      .exactOptional(),
  })
  .meta({ ref: 'PostUserInfosList' })

export type PostUserInfosList = z.infer<typeof PostUserInfosListSchema>

export const UserSchema = z
  .object({
    about: z.string().meta({ description: 'Profile summary information.' }).exactOptional(),
    blogs: z
      .object({
        selfLink: z
          .string()
          .meta({ description: 'The URL of the Blogs for this user.' })
          .exactOptional(),
      })
      .meta({ description: 'The container of blogs for this user.' })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp of when this profile was created, in seconds since epoch.',
      })
      .exactOptional(),
    displayName: z.string().meta({ description: 'The display name.' }).exactOptional(),
    id: z.string().meta({ description: 'The identifier for this User.' }).exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The kind of this entity. Always blogger#user.' })
      .exactOptional(),
    locale: z
      .object({
        country: z
          .string()
          .meta({ description: "The country this blog's locale is set to." })
          .exactOptional(),
        language: z
          .string()
          .meta({ description: 'The language this blog is authored in.' })
          .exactOptional(),
        variant: z
          .string()
          .meta({ description: 'The language variant this blog is authored in.' })
          .exactOptional(),
      })
      .meta({ description: "This user's locale" })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'The API REST URL to fetch this resource from.' })
      .exactOptional(),
    url: z.string().meta({ description: "The user's profile page." }).exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
