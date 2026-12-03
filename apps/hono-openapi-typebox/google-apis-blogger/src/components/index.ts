import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CommentSchema = Type.Object(
  {
    author: Type.Optional(
      Type.Object(
        {
          displayName: Type.Optional(Type.String({ description: 'The display name.' })),
          id: Type.Optional(Type.String({ description: 'The identifier of the creator.' })),
          image: Type.Optional(
            Type.Object(
              { url: Type.Optional(Type.String({ description: "The creator's avatar URL." })) },
              { description: "The creator's avatar." },
            ),
          ),
          url: Type.Optional(
            Type.String({ description: "The URL of the creator's Profile page." }),
          ),
        },
        { description: 'The author of this Comment.' },
      ),
    ),
    blog: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({ description: 'The identifier of the blog containing this comment.' }),
          ),
        },
        { description: 'Data about the blog containing this comment.' },
      ),
    ),
    content: Type.Optional(
      Type.String({ description: 'The actual content of the comment. May include HTML markup.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The identifier for this resource.' })),
    inReplyTo: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({ description: 'The identified of the parent of this comment.' }),
          ),
        },
        { description: 'Data about the comment this is in reply to.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entry. Always blogger#comment.' }),
    ),
    post: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({ description: 'The identifier of the post containing this comment.' }),
          ),
        },
        { description: 'Data about the post containing this comment.' },
      ),
    ),
    published: Type.Optional(
      Type.String({ description: 'RFC 3339 date-time when this comment was published.' }),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'The API REST URL to fetch this resource from.' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIVE'),
          Type.Literal('EMPTIED'),
          Type.Literal('PENDING'),
          Type.Literal('SPAM'),
        ],
        { description: 'The status of the comment (only populated for admin users).' },
      ),
    ),
    updated: Type.Optional(
      Type.String({ description: 'RFC 3339 date-time when this comment was last updated.' }),
    ),
  },
  { ref: 'Comment' },
)

export type Comment = Static<typeof CommentSchema>

export const PostSchema = Type.Object(
  {
    author: Type.Optional(
      Type.Object(
        {
          displayName: Type.Optional(Type.String({ description: 'The display name.' })),
          id: Type.Optional(Type.String({ description: 'The identifier of the creator.' })),
          image: Type.Optional(
            Type.Object(
              { url: Type.Optional(Type.String({ description: "The creator's avatar URL." })) },
              { description: "The creator's avatar." },
            ),
          ),
          url: Type.Optional(
            Type.String({ description: "The URL of the creator's Profile page." }),
          ),
        },
        { description: 'The author of this Post.' },
      ),
    ),
    blog: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({ description: 'The identifier of the Blog that contains this Post.' }),
          ),
        },
        { description: 'Data about the blog containing this Post.' },
      ),
    ),
    content: Type.Optional(
      Type.String({ description: 'The content of the Post. May contain HTML markup.' }),
    ),
    customMetaData: Type.Optional(Type.String({ description: 'The JSON meta-data for the Post.' })),
    etag: Type.Optional(Type.String({ description: 'Etag of the resource.' })),
    id: Type.Optional(Type.String({ description: 'The identifier of this Post.' })),
    images: Type.Optional(
      Type.Array(Type.Object({ url: Type.Optional(Type.String()) }), {
        description: 'Display image for the Post.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entity. Always blogger#post.' }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of labels this Post was tagged with.' }),
    ),
    location: Type.Optional(
      Type.Object(
        {
          lat: Type.Optional(Type.Number({ description: "Location's latitude." })),
          lng: Type.Optional(Type.Number({ description: "Location's longitude." })),
          name: Type.Optional(Type.String({ description: 'Location name.' })),
          span: Type.Optional(
            Type.String({
              description: "Location's viewport span. Can be used when rendering a map preview.",
            }),
          ),
        },
        { description: 'The location for geotagged posts.' },
      ),
    ),
    published: Type.Optional(
      Type.String({ description: 'RFC 3339 date-time when this Post was published.' }),
    ),
    readerComments: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALLOW'),
          Type.Literal('DONT_ALLOW_SHOW_EXISTING'),
          Type.Literal('DONT_ALLOW_HIDE_EXISTING'),
        ],
        { description: 'Comment control and display setting for readers of this post.' },
      ),
    ),
    replies: Type.Optional(
      Type.Object(
        {
          items: Type.Optional(
            Type.Array(CommentSchema, { description: 'The List of Comments for this Post.' }),
          ),
          selfLink: Type.Optional(
            Type.String({ description: 'The URL of the comments on this post.' }),
          ),
          totalItems: Type.Optional(
            Type.String({ description: 'The count of comments on this post.' }),
          ),
        },
        { description: 'The container of comments on this Post.' },
      ),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'The API REST URL to fetch this resource from.' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIVE'),
          Type.Literal('DRAFT'),
          Type.Literal('SCHEDULED'),
          Type.Literal('SOFT_TRASHED'),
        ],
        { description: 'Status of the post. Only set for admin-level requests.' },
      ),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the Post.' })),
    titleLink: Type.Optional(
      Type.String({ description: "The title link URL, similar to atom's related link." }),
    ),
    trashed: Type.Optional(
      Type.String({ description: 'RFC 3339 date-time when this Post was last trashed.' }),
    ),
    updated: Type.Optional(
      Type.String({ description: 'RFC 3339 date-time when this Post was last updated.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The URL where this Post is displayed.' })),
  },
  { ref: 'Post' },
)

export type Post = Static<typeof PostSchema>

export const BlogSchema = Type.Object(
  {
    customMetaData: Type.Optional(
      Type.String({ description: 'The JSON custom meta-data for the Blog.' }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of this blog. This is displayed underneath the title.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The identifier for this resource.' })),
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entry. Always blogger#blog.' }),
    ),
    locale: Type.Optional(
      Type.Object(
        {
          country: Type.Optional(
            Type.String({ description: "The country this blog's locale is set to." }),
          ),
          language: Type.Optional(
            Type.String({ description: 'The language this blog is authored in.' }),
          ),
          variant: Type.Optional(
            Type.String({ description: 'The language variant this blog is authored in.' }),
          ),
        },
        { description: 'The locale this Blog is set to.' },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of this blog. This is displayed as the title.' }),
    ),
    pages: Type.Optional(
      Type.Object(
        {
          selfLink: Type.Optional(
            Type.String({ description: 'The URL of the container for pages in this blog.' }),
          ),
          totalItems: Type.Optional(
            Type.Integer({ description: 'The count of pages in this blog.' }),
          ),
        },
        { description: 'The container of pages in this blog.' },
      ),
    ),
    posts: Type.Optional(
      Type.Object(
        {
          items: Type.Optional(
            Type.Array(PostSchema, { description: 'The List of Posts for this Blog.' }),
          ),
          selfLink: Type.Optional(
            Type.String({ description: 'The URL of the container for posts in this blog.' }),
          ),
          totalItems: Type.Optional(
            Type.Integer({ description: 'The count of posts in this blog.' }),
          ),
        },
        { description: 'The container of posts in this blog.' },
      ),
    ),
    published: Type.Optional(
      Type.String({ description: 'RFC 3339 date-time when this blog was published.' }),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'The API REST URL to fetch this resource from.' }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('LIVE'), Type.Literal('DELETED')], {
        description: 'The status of the blog.',
      }),
    ),
    updated: Type.Optional(
      Type.String({ description: 'RFC 3339 date-time when this blog was last updated.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The URL where this blog is published.' })),
  },
  { ref: 'Blog' },
)

export type Blog = Static<typeof BlogSchema>

export const BlogPerUserInfoSchema = Type.Object(
  {
    blogId: Type.Optional(Type.String({ description: 'ID of the Blog resource.' })),
    hasAdminAccess: Type.Optional(
      Type.Boolean({ description: 'True if the user has Admin level access to the blog.' }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entity. Always blogger#blogPerUserInfo.' }),
    ),
    photosAlbumKey: Type.Optional(
      Type.String({
        description: 'The Photo Album Key for the user when adding photos to the blog.',
      }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIEW_TYPE_UNSPECIFIED'),
          Type.Literal('READER'),
          Type.Literal('AUTHOR'),
          Type.Literal('ADMIN'),
        ],
        {
          description:
            'Access permissions that the user has for the blog (ADMIN, AUTHOR, or READER).',
        },
      ),
    ),
    userId: Type.Optional(Type.String({ description: 'ID of the User.' })),
  },
  { ref: 'BlogPerUserInfo' },
)

export type BlogPerUserInfo = Static<typeof BlogPerUserInfoSchema>

export const BlogUserInfoSchema = Type.Object(
  {
    blog: Type.Optional(BlogSchema),
    blog_user_info: Type.Optional(BlogPerUserInfoSchema),
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entity. Always blogger#blogUserInfo.' }),
    ),
  },
  { ref: 'BlogUserInfo' },
)

export type BlogUserInfo = Static<typeof BlogUserInfoSchema>

export const BlogListSchema = Type.Object(
  {
    blogUserInfos: Type.Optional(
      Type.Array(BlogUserInfoSchema, {
        description: 'Admin level list of blog per-user information.',
      }),
    ),
    items: Type.Optional(
      Type.Array(BlogSchema, {
        description: 'The list of Blogs this user has Authorship or Admin rights over.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entity. Always blogger#blogList.' }),
    ),
  },
  { ref: 'BlogList' },
)

export type BlogList = Static<typeof BlogListSchema>

export const CommentListSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of the response.' })),
    items: Type.Optional(
      Type.Array(CommentSchema, { description: 'The List of Comments for a Post.' }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entry. Always blogger#commentList.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to fetch the next page, if one exists.' }),
    ),
    prevPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to fetch the previous page, if one exists.' }),
    ),
  },
  { ref: 'CommentList' },
)

export type CommentList = Static<typeof CommentListSchema>

export const PageSchema = Type.Object(
  {
    author: Type.Optional(
      Type.Object(
        {
          displayName: Type.Optional(Type.String({ description: 'The display name.' })),
          id: Type.Optional(Type.String({ description: 'The identifier of the creator.' })),
          image: Type.Optional(
            Type.Object(
              { url: Type.Optional(Type.String({ description: "The creator's avatar URL." })) },
              { description: "The creator's avatar." },
            ),
          ),
          url: Type.Optional(
            Type.String({ description: "The URL of the creator's Profile page." }),
          ),
        },
        { description: 'The author of this Page.' },
      ),
    ),
    blog: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({ description: 'The identifier of the blog containing this page.' }),
          ),
        },
        { description: 'Data about the blog containing this Page.' },
      ),
    ),
    content: Type.Optional(Type.String({ description: 'The body content of this Page, in HTML.' })),
    etag: Type.Optional(Type.String({ description: 'Etag of the resource.' })),
    id: Type.Optional(Type.String({ description: 'The identifier for this resource.' })),
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entity. Always blogger#page.' }),
    ),
    published: Type.Optional(
      Type.String({ description: 'RFC 3339 date-time when this Page was published.' }),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'The API REST URL to fetch this resource from.' }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('LIVE'), Type.Literal('DRAFT'), Type.Literal('SOFT_TRASHED')], {
        description: 'The status of the page for admin resources (either LIVE or DRAFT).',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'The title of this entity. This is the name displayed in the Admin user interface.',
      }),
    ),
    trashed: Type.Optional(
      Type.String({ description: 'RFC 3339 date-time when this Page was trashed.' }),
    ),
    updated: Type.Optional(
      Type.String({ description: 'RFC 3339 date-time when this Page was last updated.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The URL that this Page is displayed at.' })),
  },
  { ref: 'Page' },
)

export type Page = Static<typeof PageSchema>

export const PageListSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of the response.' })),
    items: Type.Optional(Type.Array(PageSchema, { description: 'The list of Pages for a Blog.' })),
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entity. Always blogger#pageList.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to fetch the next page, if one exists.' }),
    ),
  },
  { ref: 'PageList' },
)

export type PageList = Static<typeof PageListSchema>

export const PageviewsSchema = Type.Object(
  {
    blogId: Type.Optional(Type.String({ description: 'Blog Id.' })),
    counts: Type.Optional(
      Type.Array(
        Type.Object({
          count: Type.Optional(
            Type.String({ description: 'Count of page views for the given time range.' }),
          ),
          timeRange: Type.Optional(
            Type.Union(
              [Type.Literal('ALL_TIME'), Type.Literal('THIRTY_DAYS'), Type.Literal('SEVEN_DAYS')],
              { description: 'Time range the given count applies to.' },
            ),
          ),
        }),
        { description: 'The container of posts in this blog.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entry. Always blogger#page_views.' }),
    ),
  },
  { ref: 'Pageviews' },
)

export type Pageviews = Static<typeof PageviewsSchema>

export const PostListSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Etag of the response.' })),
    items: Type.Optional(
      Type.Array(PostSchema, { description: 'The list of Posts for this Blog.' }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entity. Always blogger#postList.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to fetch the next page, if one exists.' }),
    ),
    prevPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to fetch the previous page, if one exists.' }),
    ),
  },
  { ref: 'PostList' },
)

export type PostList = Static<typeof PostListSchema>

export const PostPerUserInfoSchema = Type.Object(
  {
    blogId: Type.Optional(
      Type.String({ description: 'ID of the Blog that the post resource belongs to.' }),
    ),
    hasEditAccess: Type.Optional(
      Type.Boolean({ description: 'True if the user has Author level access to the post.' }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entity. Always blogger#postPerUserInfo.' }),
    ),
    postId: Type.Optional(Type.String({ description: 'ID of the Post resource.' })),
    userId: Type.Optional(Type.String({ description: 'ID of the User.' })),
  },
  { ref: 'PostPerUserInfo' },
)

export type PostPerUserInfo = Static<typeof PostPerUserInfoSchema>

export const PostUserInfoSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entity. Always blogger#postUserInfo.' }),
    ),
    post: Type.Optional(PostSchema),
    post_user_info: Type.Optional(PostPerUserInfoSchema),
  },
  { ref: 'PostUserInfo' },
)

export type PostUserInfo = Static<typeof PostUserInfoSchema>

export const PostUserInfosListSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(PostUserInfoSchema, {
        description: 'The list of Posts with User information for the post, for this Blog.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entity. Always blogger#postList.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token to fetch the next page, if one exists.' }),
    ),
  },
  { ref: 'PostUserInfosList' },
)

export type PostUserInfosList = Static<typeof PostUserInfosListSchema>

export const UserSchema = Type.Object(
  {
    about: Type.Optional(Type.String({ description: 'Profile summary information.' })),
    blogs: Type.Optional(
      Type.Object(
        {
          selfLink: Type.Optional(
            Type.String({ description: 'The URL of the Blogs for this user.' }),
          ),
        },
        { description: 'The container of blogs for this user.' },
      ),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp of when this profile was created, in seconds since epoch.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The display name.' })),
    id: Type.Optional(Type.String({ description: 'The identifier for this User.' })),
    kind: Type.Optional(
      Type.String({ description: 'The kind of this entity. Always blogger#user.' }),
    ),
    locale: Type.Optional(
      Type.Object(
        {
          country: Type.Optional(
            Type.String({ description: "The country this blog's locale is set to." }),
          ),
          language: Type.Optional(
            Type.String({ description: 'The language this blog is authored in.' }),
          ),
          variant: Type.Optional(
            Type.String({ description: 'The language variant this blog is authored in.' }),
          ),
        },
        { description: "This user's locale" },
      ),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'The API REST URL to fetch this resource from.' }),
    ),
    url: Type.Optional(Type.String({ description: "The user's profile page." })),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
