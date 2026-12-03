import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CommentSchema = v.pipe(
  v.partial(
    v.object({
      author: v.pipe(
        v.partial(
          v.object({
            displayName: v.pipe(v.string(), v.description('The display name.')),
            id: v.pipe(v.string(), v.description('The identifier of the creator.')),
            image: v.pipe(
              v.partial(
                v.object({ url: v.pipe(v.string(), v.description("The creator's avatar URL.")) }),
              ),
              v.description("The creator's avatar."),
            ),
            url: v.pipe(v.string(), v.description("The URL of the creator's Profile page.")),
          }),
        ),
        v.description('The author of this Comment.'),
      ),
      blog: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The identifier of the blog containing this comment.'),
            ),
          }),
        ),
        v.description('Data about the blog containing this comment.'),
      ),
      content: v.pipe(
        v.string(),
        v.description('The actual content of the comment. May include HTML markup.'),
      ),
      id: v.pipe(v.string(), v.description('The identifier for this resource.')),
      inReplyTo: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.description('The identified of the parent of this comment.')),
          }),
        ),
        v.description('Data about the comment this is in reply to.'),
      ),
      kind: v.pipe(v.string(), v.description('The kind of this entry. Always blogger#comment.')),
      post: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The identifier of the post containing this comment.'),
            ),
          }),
        ),
        v.description('Data about the post containing this comment.'),
      ),
      published: v.pipe(
        v.string(),
        v.description('RFC 3339 date-time when this comment was published.'),
      ),
      selfLink: v.pipe(v.string(), v.description('The API REST URL to fetch this resource from.')),
      status: v.pipe(
        v.picklist(['LIVE', 'EMPTIED', 'PENDING', 'SPAM']),
        v.description('The status of the comment (only populated for admin users).'),
      ),
      updated: v.pipe(
        v.string(),
        v.description('RFC 3339 date-time when this comment was last updated.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Comment' }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const PostSchema = v.pipe(
  v.partial(
    v.object({
      author: v.pipe(
        v.partial(
          v.object({
            displayName: v.pipe(v.string(), v.description('The display name.')),
            id: v.pipe(v.string(), v.description('The identifier of the creator.')),
            image: v.pipe(
              v.partial(
                v.object({ url: v.pipe(v.string(), v.description("The creator's avatar URL.")) }),
              ),
              v.description("The creator's avatar."),
            ),
            url: v.pipe(v.string(), v.description("The URL of the creator's Profile page.")),
          }),
        ),
        v.description('The author of this Post.'),
      ),
      blog: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The identifier of the Blog that contains this Post.'),
            ),
          }),
        ),
        v.description('Data about the blog containing this Post.'),
      ),
      content: v.pipe(
        v.string(),
        v.description('The content of the Post. May contain HTML markup.'),
      ),
      customMetaData: v.pipe(v.string(), v.description('The JSON meta-data for the Post.')),
      etag: v.pipe(v.string(), v.description('Etag of the resource.')),
      id: v.pipe(v.string(), v.description('The identifier of this Post.')),
      images: v.pipe(
        v.array(v.partial(v.object({ url: v.string() }))),
        v.description('Display image for the Post.'),
      ),
      kind: v.pipe(v.string(), v.description('The kind of this entity. Always blogger#post.')),
      labels: v.pipe(
        v.array(v.string()),
        v.description('The list of labels this Post was tagged with.'),
      ),
      location: v.pipe(
        v.partial(
          v.object({
            lat: v.pipe(v.number(), v.description("Location's latitude.")),
            lng: v.pipe(v.number(), v.description("Location's longitude.")),
            name: v.pipe(v.string(), v.description('Location name.')),
            span: v.pipe(
              v.string(),
              v.description("Location's viewport span. Can be used when rendering a map preview."),
            ),
          }),
        ),
        v.description('The location for geotagged posts.'),
      ),
      published: v.pipe(
        v.string(),
        v.description('RFC 3339 date-time when this Post was published.'),
      ),
      readerComments: v.pipe(
        v.picklist(['ALLOW', 'DONT_ALLOW_SHOW_EXISTING', 'DONT_ALLOW_HIDE_EXISTING']),
        v.description('Comment control and display setting for readers of this post.'),
      ),
      replies: v.pipe(
        v.partial(
          v.object({
            items: v.pipe(
              v.array(CommentSchema),
              v.description('The List of Comments for this Post.'),
            ),
            selfLink: v.pipe(v.string(), v.description('The URL of the comments on this post.')),
            totalItems: v.pipe(v.string(), v.description('The count of comments on this post.')),
          }),
        ),
        v.description('The container of comments on this Post.'),
      ),
      selfLink: v.pipe(v.string(), v.description('The API REST URL to fetch this resource from.')),
      status: v.pipe(
        v.picklist(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED']),
        v.description('Status of the post. Only set for admin-level requests.'),
      ),
      title: v.pipe(v.string(), v.description('The title of the Post.')),
      titleLink: v.pipe(
        v.string(),
        v.description("The title link URL, similar to atom's related link."),
      ),
      trashed: v.pipe(
        v.string(),
        v.description('RFC 3339 date-time when this Post was last trashed.'),
      ),
      updated: v.pipe(
        v.string(),
        v.description('RFC 3339 date-time when this Post was last updated.'),
      ),
      url: v.pipe(v.string(), v.description('The URL where this Post is displayed.')),
    }),
  ),
  v.metadata({ ref: 'Post' }),
)

export type Post = v.InferOutput<typeof PostSchema>

export const BlogSchema = v.pipe(
  v.partial(
    v.object({
      customMetaData: v.pipe(v.string(), v.description('The JSON custom meta-data for the Blog.')),
      description: v.pipe(
        v.string(),
        v.description('The description of this blog. This is displayed underneath the title.'),
      ),
      id: v.pipe(v.string(), v.description('The identifier for this resource.')),
      kind: v.pipe(v.string(), v.description('The kind of this entry. Always blogger#blog.')),
      locale: v.pipe(
        v.partial(
          v.object({
            country: v.pipe(v.string(), v.description("The country this blog's locale is set to.")),
            language: v.pipe(v.string(), v.description('The language this blog is authored in.')),
            variant: v.pipe(
              v.string(),
              v.description('The language variant this blog is authored in.'),
            ),
          }),
        ),
        v.description('The locale this Blog is set to.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of this blog. This is displayed as the title.'),
      ),
      pages: v.pipe(
        v.partial(
          v.object({
            selfLink: v.pipe(
              v.string(),
              v.description('The URL of the container for pages in this blog.'),
            ),
            totalItems: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The count of pages in this blog.'),
            ),
          }),
        ),
        v.description('The container of pages in this blog.'),
      ),
      posts: v.pipe(
        v.partial(
          v.object({
            items: v.pipe(v.array(PostSchema), v.description('The List of Posts for this Blog.')),
            selfLink: v.pipe(
              v.string(),
              v.description('The URL of the container for posts in this blog.'),
            ),
            totalItems: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The count of posts in this blog.'),
            ),
          }),
        ),
        v.description('The container of posts in this blog.'),
      ),
      published: v.pipe(
        v.string(),
        v.description('RFC 3339 date-time when this blog was published.'),
      ),
      selfLink: v.pipe(v.string(), v.description('The API REST URL to fetch this resource from.')),
      status: v.pipe(v.picklist(['LIVE', 'DELETED']), v.description('The status of the blog.')),
      updated: v.pipe(
        v.string(),
        v.description('RFC 3339 date-time when this blog was last updated.'),
      ),
      url: v.pipe(v.string(), v.description('The URL where this blog is published.')),
    }),
  ),
  v.metadata({ ref: 'Blog' }),
)

export type Blog = v.InferOutput<typeof BlogSchema>

export const BlogPerUserInfoSchema = v.pipe(
  v.partial(
    v.object({
      blogId: v.pipe(v.string(), v.description('ID of the Blog resource.')),
      hasAdminAccess: v.pipe(
        v.boolean(),
        v.description('True if the user has Admin level access to the blog.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description('The kind of this entity. Always blogger#blogPerUserInfo.'),
      ),
      photosAlbumKey: v.pipe(
        v.string(),
        v.description('The Photo Album Key for the user when adding photos to the blog.'),
      ),
      role: v.pipe(
        v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
        v.description(
          'Access permissions that the user has for the blog (ADMIN, AUTHOR, or READER).',
        ),
      ),
      userId: v.pipe(v.string(), v.description('ID of the User.')),
    }),
  ),
  v.metadata({ ref: 'BlogPerUserInfo' }),
)

export type BlogPerUserInfo = v.InferOutput<typeof BlogPerUserInfoSchema>

export const BlogUserInfoSchema = v.pipe(
  v.partial(
    v.object({
      blog: v.pipe(BlogSchema, v.description('The Blog resource.')),
      blog_user_info: v.pipe(
        BlogPerUserInfoSchema,
        v.description('Information about a User for the Blog.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description('The kind of this entity. Always blogger#blogUserInfo.'),
      ),
    }),
  ),
  v.metadata({ ref: 'BlogUserInfo' }),
)

export type BlogUserInfo = v.InferOutput<typeof BlogUserInfoSchema>

export const BlogListSchema = v.pipe(
  v.partial(
    v.object({
      blogUserInfos: v.pipe(
        v.array(BlogUserInfoSchema),
        v.description('Admin level list of blog per-user information.'),
      ),
      items: v.pipe(
        v.array(BlogSchema),
        v.description('The list of Blogs this user has Authorship or Admin rights over.'),
      ),
      kind: v.pipe(v.string(), v.description('The kind of this entity. Always blogger#blogList.')),
    }),
  ),
  v.metadata({ ref: 'BlogList' }),
)

export type BlogList = v.InferOutput<typeof BlogListSchema>

export const CommentListSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(v.string(), v.description('Etag of the response.')),
      items: v.pipe(v.array(CommentSchema), v.description('The List of Comments for a Post.')),
      kind: v.pipe(
        v.string(),
        v.description('The kind of this entry. Always blogger#commentList.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to fetch the next page, if one exists.'),
      ),
      prevPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to fetch the previous page, if one exists.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CommentList' }),
)

export type CommentList = v.InferOutput<typeof CommentListSchema>

export const PageSchema = v.pipe(
  v.partial(
    v.object({
      author: v.pipe(
        v.partial(
          v.object({
            displayName: v.pipe(v.string(), v.description('The display name.')),
            id: v.pipe(v.string(), v.description('The identifier of the creator.')),
            image: v.pipe(
              v.partial(
                v.object({ url: v.pipe(v.string(), v.description("The creator's avatar URL.")) }),
              ),
              v.description("The creator's avatar."),
            ),
            url: v.pipe(v.string(), v.description("The URL of the creator's Profile page.")),
          }),
        ),
        v.description('The author of this Page.'),
      ),
      blog: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The identifier of the blog containing this page.'),
            ),
          }),
        ),
        v.description('Data about the blog containing this Page.'),
      ),
      content: v.pipe(v.string(), v.description('The body content of this Page, in HTML.')),
      etag: v.pipe(v.string(), v.description('Etag of the resource.')),
      id: v.pipe(v.string(), v.description('The identifier for this resource.')),
      kind: v.pipe(v.string(), v.description('The kind of this entity. Always blogger#page.')),
      published: v.pipe(
        v.string(),
        v.description('RFC 3339 date-time when this Page was published.'),
      ),
      selfLink: v.pipe(v.string(), v.description('The API REST URL to fetch this resource from.')),
      status: v.pipe(
        v.picklist(['LIVE', 'DRAFT', 'SOFT_TRASHED']),
        v.description('The status of the page for admin resources (either LIVE or DRAFT).'),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'The title of this entity. This is the name displayed in the Admin user interface.',
        ),
      ),
      trashed: v.pipe(v.string(), v.description('RFC 3339 date-time when this Page was trashed.')),
      updated: v.pipe(
        v.string(),
        v.description('RFC 3339 date-time when this Page was last updated.'),
      ),
      url: v.pipe(v.string(), v.description('The URL that this Page is displayed at.')),
    }),
  ),
  v.metadata({ ref: 'Page' }),
)

export type Page = v.InferOutput<typeof PageSchema>

export const PageListSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(v.string(), v.description('Etag of the response.')),
      items: v.pipe(v.array(PageSchema), v.description('The list of Pages for a Blog.')),
      kind: v.pipe(v.string(), v.description('The kind of this entity. Always blogger#pageList.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to fetch the next page, if one exists.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PageList' }),
)

export type PageList = v.InferOutput<typeof PageListSchema>

export const PageviewsSchema = v.pipe(
  v.partial(
    v.object({
      blogId: v.pipe(v.string(), v.description('Blog Id.')),
      counts: v.pipe(
        v.array(
          v.partial(
            v.object({
              count: v.pipe(
                v.string(),
                v.description('Count of page views for the given time range.'),
              ),
              timeRange: v.pipe(
                v.picklist(['ALL_TIME', 'THIRTY_DAYS', 'SEVEN_DAYS']),
                v.description('Time range the given count applies to.'),
              ),
            }),
          ),
        ),
        v.description('The container of posts in this blog.'),
      ),
      kind: v.pipe(v.string(), v.description('The kind of this entry. Always blogger#page_views.')),
    }),
  ),
  v.metadata({ ref: 'Pageviews' }),
)

export type Pageviews = v.InferOutput<typeof PageviewsSchema>

export const PostListSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(v.string(), v.description('Etag of the response.')),
      items: v.pipe(v.array(PostSchema), v.description('The list of Posts for this Blog.')),
      kind: v.pipe(v.string(), v.description('The kind of this entity. Always blogger#postList.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to fetch the next page, if one exists.'),
      ),
      prevPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to fetch the previous page, if one exists.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PostList' }),
)

export type PostList = v.InferOutput<typeof PostListSchema>

export const PostPerUserInfoSchema = v.pipe(
  v.partial(
    v.object({
      blogId: v.pipe(
        v.string(),
        v.description('ID of the Blog that the post resource belongs to.'),
      ),
      hasEditAccess: v.pipe(
        v.boolean(),
        v.description('True if the user has Author level access to the post.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description('The kind of this entity. Always blogger#postPerUserInfo.'),
      ),
      postId: v.pipe(v.string(), v.description('ID of the Post resource.')),
      userId: v.pipe(v.string(), v.description('ID of the User.')),
    }),
  ),
  v.metadata({ ref: 'PostPerUserInfo' }),
)

export type PostPerUserInfo = v.InferOutput<typeof PostPerUserInfoSchema>

export const PostUserInfoSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description('The kind of this entity. Always blogger#postUserInfo.'),
      ),
      post: v.pipe(PostSchema, v.description('The Post resource.')),
      post_user_info: v.pipe(
        PostPerUserInfoSchema,
        v.description('Information about a User for the Post.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PostUserInfo' }),
)

export type PostUserInfo = v.InferOutput<typeof PostUserInfoSchema>

export const PostUserInfosListSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(PostUserInfoSchema),
        v.description('The list of Posts with User information for the post, for this Blog.'),
      ),
      kind: v.pipe(v.string(), v.description('The kind of this entity. Always blogger#postList.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token to fetch the next page, if one exists.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PostUserInfosList' }),
)

export type PostUserInfosList = v.InferOutput<typeof PostUserInfosListSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      about: v.pipe(v.string(), v.description('Profile summary information.')),
      blogs: v.pipe(
        v.partial(
          v.object({
            selfLink: v.pipe(v.string(), v.description('The URL of the Blogs for this user.')),
          }),
        ),
        v.description('The container of blogs for this user.'),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp of when this profile was created, in seconds since epoch.'),
      ),
      displayName: v.pipe(v.string(), v.description('The display name.')),
      id: v.pipe(v.string(), v.description('The identifier for this User.')),
      kind: v.pipe(v.string(), v.description('The kind of this entity. Always blogger#user.')),
      locale: v.pipe(
        v.partial(
          v.object({
            country: v.pipe(v.string(), v.description("The country this blog's locale is set to.")),
            language: v.pipe(v.string(), v.description('The language this blog is authored in.')),
            variant: v.pipe(
              v.string(),
              v.description('The language variant this blog is authored in.'),
            ),
          }),
        ),
        v.description("This user's locale"),
      ),
      selfLink: v.pipe(v.string(), v.description('The API REST URL to fetch this resource from.')),
      url: v.pipe(v.string(), v.description("The user's profile page.")),
    }),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
