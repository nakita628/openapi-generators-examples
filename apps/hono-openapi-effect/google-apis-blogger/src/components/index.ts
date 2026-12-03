import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const CommentSchema = Schema.Struct({
  author: Schema.optionalKey(
    Schema.Struct({
      displayName: Schema.optionalKey(Schema.String.annotate({ description: 'The display name.' })),
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The identifier of the creator.' }),
      ),
      image: Schema.optionalKey(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({ description: "The creator's avatar URL." }),
          ),
        }).annotate({ description: "The creator's avatar." }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ description: "The URL of the creator's Profile page." }),
      ),
    }).annotate({ description: 'The author of this Comment.' }),
  ),
  blog: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The identifier of the blog containing this comment.',
        }),
      ),
    }).annotate({ description: 'Data about the blog containing this comment.' }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The actual content of the comment. May include HTML markup.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier for this resource.' }),
  ),
  inReplyTo: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The identified of the parent of this comment.' }),
      ),
    }).annotate({ description: 'Data about the comment this is in reply to.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The kind of this entry. Always blogger#comment.' }),
  ),
  post: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The identifier of the post containing this comment.',
        }),
      ),
    }).annotate({ description: 'Data about the post containing this comment.' }),
  ),
  published: Schema.optionalKey(
    Schema.String.annotate({ description: 'RFC 3339 date-time when this comment was published.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API REST URL to fetch this resource from.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['LIVE', 'EMPTIED', 'PENDING', 'SPAM']).annotate({
      description: 'The status of the comment (only populated for admin users).',
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'RFC 3339 date-time when this comment was last updated.',
    }),
  ),
}).annotate({ identifier: 'Comment' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const PostSchema = Schema.Struct({
  author: Schema.optionalKey(
    Schema.Struct({
      displayName: Schema.optionalKey(Schema.String.annotate({ description: 'The display name.' })),
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The identifier of the creator.' }),
      ),
      image: Schema.optionalKey(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({ description: "The creator's avatar URL." }),
          ),
        }).annotate({ description: "The creator's avatar." }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ description: "The URL of the creator's Profile page." }),
      ),
    }).annotate({ description: 'The author of this Post.' }),
  ),
  blog: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The identifier of the Blog that contains this Post.',
        }),
      ),
    }).annotate({ description: 'Data about the blog containing this Post.' }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content of the Post. May contain HTML markup.' }),
  ),
  customMetaData: Schema.optionalKey(
    Schema.String.annotate({ description: 'The JSON meta-data for the Post.' }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of the resource.' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The identifier of this Post.' })),
  images: Schema.optionalKey(
    Schema.Array(Schema.Struct({ url: Schema.optionalKey(Schema.String) })).annotate({
      description: 'Display image for the Post.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The kind of this entity. Always blogger#post.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of labels this Post was tagged with.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.Struct({
      lat: Schema.optionalKey(Schema.Number.annotate({ description: "Location's latitude." })),
      lng: Schema.optionalKey(Schema.Number.annotate({ description: "Location's longitude." })),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Location name.' })),
      span: Schema.optionalKey(
        Schema.String.annotate({
          description: "Location's viewport span. Can be used when rendering a map preview.",
        }),
      ),
    }).annotate({ description: 'The location for geotagged posts.' }),
  ),
  published: Schema.optionalKey(
    Schema.String.annotate({ description: 'RFC 3339 date-time when this Post was published.' }),
  ),
  readerComments: Schema.optionalKey(
    Schema.Literals(['ALLOW', 'DONT_ALLOW_SHOW_EXISTING', 'DONT_ALLOW_HIDE_EXISTING']).annotate({
      description: 'Comment control and display setting for readers of this post.',
    }),
  ),
  replies: Schema.optionalKey(
    Schema.Struct({
      items: Schema.optionalKey(
        Schema.Array(CommentSchema).annotate({
          description: 'The List of Comments for this Post.',
        }),
      ),
      selfLink: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL of the comments on this post.' }),
      ),
      totalItems: Schema.optionalKey(
        Schema.String.annotate({ description: 'The count of comments on this post.' }),
      ),
    }).annotate({ description: 'The container of comments on this Post.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API REST URL to fetch this resource from.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED']).annotate({
      description: 'Status of the post. Only set for admin-level requests.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the Post.' })),
  titleLink: Schema.optionalKey(
    Schema.String.annotate({ description: "The title link URL, similar to atom's related link." }),
  ),
  trashed: Schema.optionalKey(
    Schema.String.annotate({ description: 'RFC 3339 date-time when this Post was last trashed.' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({ description: 'RFC 3339 date-time when this Post was last updated.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL where this Post is displayed.' }),
  ),
}).annotate({ identifier: 'Post' })

export type Post = Schema.Schema.Type<typeof PostSchema>

export const BlogSchema = Schema.Struct({
  customMetaData: Schema.optionalKey(
    Schema.String.annotate({ description: 'The JSON custom meta-data for the Blog.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of this blog. This is displayed underneath the title.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier for this resource.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The kind of this entry. Always blogger#blog.' }),
  ),
  locale: Schema.optionalKey(
    Schema.Struct({
      country: Schema.optionalKey(
        Schema.String.annotate({ description: "The country this blog's locale is set to." }),
      ),
      language: Schema.optionalKey(
        Schema.String.annotate({ description: 'The language this blog is authored in.' }),
      ),
      variant: Schema.optionalKey(
        Schema.String.annotate({ description: 'The language variant this blog is authored in.' }),
      ),
    }).annotate({ description: 'The locale this Blog is set to.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of this blog. This is displayed as the title.',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Struct({
      selfLink: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL of the container for pages in this blog.' }),
      ),
      totalItems: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The count of pages in this blog.',
        }),
      ),
    }).annotate({ description: 'The container of pages in this blog.' }),
  ),
  posts: Schema.optionalKey(
    Schema.Struct({
      items: Schema.optionalKey(
        Schema.Array(PostSchema).annotate({ description: 'The List of Posts for this Blog.' }),
      ),
      selfLink: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL of the container for posts in this blog.' }),
      ),
      totalItems: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The count of posts in this blog.',
        }),
      ),
    }).annotate({ description: 'The container of posts in this blog.' }),
  ),
  published: Schema.optionalKey(
    Schema.String.annotate({ description: 'RFC 3339 date-time when this blog was published.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API REST URL to fetch this resource from.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['LIVE', 'DELETED']).annotate({ description: 'The status of the blog.' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({ description: 'RFC 3339 date-time when this blog was last updated.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL where this blog is published.' }),
  ),
}).annotate({ identifier: 'Blog' })

export type Blog = Schema.Schema.Type<typeof BlogSchema>

export const BlogPerUserInfoSchema = Schema.Struct({
  blogId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the Blog resource.' })),
  hasAdminAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the user has Admin level access to the blog.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of this entity. Always blogger#blogPerUserInfo.',
    }),
  ),
  photosAlbumKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Photo Album Key for the user when adding photos to the blog.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).annotate({
      description: 'Access permissions that the user has for the blog (ADMIN, AUTHOR, or READER).',
    }),
  ),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the User.' })),
}).annotate({ identifier: 'BlogPerUserInfo' })

export type BlogPerUserInfo = Schema.Schema.Type<typeof BlogPerUserInfoSchema>

export const BlogUserInfoSchema = Schema.Struct({
  blog: Schema.optionalKey(BlogSchema.annotate({ description: 'The Blog resource.' })),
  blog_user_info: Schema.optionalKey(
    BlogPerUserInfoSchema.annotate({ description: 'Information about a User for the Blog.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of this entity. Always blogger#blogUserInfo.',
    }),
  ),
}).annotate({ identifier: 'BlogUserInfo' })

export type BlogUserInfo = Schema.Schema.Type<typeof BlogUserInfoSchema>

export const BlogListSchema = Schema.Struct({
  blogUserInfos: Schema.optionalKey(
    Schema.Array(BlogUserInfoSchema).annotate({
      description: 'Admin level list of blog per-user information.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(BlogSchema).annotate({
      description: 'The list of Blogs this user has Authorship or Admin rights over.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The kind of this entity. Always blogger#blogList.' }),
  ),
}).annotate({ identifier: 'BlogList' })

export type BlogList = Schema.Schema.Type<typeof BlogListSchema>

export const CommentListSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of the response.' })),
  items: Schema.optionalKey(
    Schema.Array(CommentSchema).annotate({ description: 'The List of Comments for a Post.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The kind of this entry. Always blogger#commentList.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to fetch the next page, if one exists.',
    }),
  ),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to fetch the previous page, if one exists.',
    }),
  ),
}).annotate({ identifier: 'CommentList' })

export type CommentList = Schema.Schema.Type<typeof CommentListSchema>

export const PageSchema = Schema.Struct({
  author: Schema.optionalKey(
    Schema.Struct({
      displayName: Schema.optionalKey(Schema.String.annotate({ description: 'The display name.' })),
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The identifier of the creator.' }),
      ),
      image: Schema.optionalKey(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({ description: "The creator's avatar URL." }),
          ),
        }).annotate({ description: "The creator's avatar." }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ description: "The URL of the creator's Profile page." }),
      ),
    }).annotate({ description: 'The author of this Page.' }),
  ),
  blog: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The identifier of the blog containing this page.' }),
      ),
    }).annotate({ description: 'Data about the blog containing this Page.' }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The body content of this Page, in HTML.' }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of the resource.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier for this resource.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The kind of this entity. Always blogger#page.' }),
  ),
  published: Schema.optionalKey(
    Schema.String.annotate({ description: 'RFC 3339 date-time when this Page was published.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API REST URL to fetch this resource from.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['LIVE', 'DRAFT', 'SOFT_TRASHED']).annotate({
      description: 'The status of the page for admin resources (either LIVE or DRAFT).',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of this entity. This is the name displayed in the Admin user interface.',
    }),
  ),
  trashed: Schema.optionalKey(
    Schema.String.annotate({ description: 'RFC 3339 date-time when this Page was trashed.' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({ description: 'RFC 3339 date-time when this Page was last updated.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL that this Page is displayed at.' }),
  ),
}).annotate({ identifier: 'Page' })

export type Page = Schema.Schema.Type<typeof PageSchema>

export const PageListSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of the response.' })),
  items: Schema.optionalKey(
    Schema.Array(PageSchema).annotate({ description: 'The list of Pages for a Blog.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The kind of this entity. Always blogger#pageList.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to fetch the next page, if one exists.',
    }),
  ),
}).annotate({ identifier: 'PageList' })

export type PageList = Schema.Schema.Type<typeof PageListSchema>

export const PageviewsSchema = Schema.Struct({
  blogId: Schema.optionalKey(Schema.String.annotate({ description: 'Blog Id.' })),
  counts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        count: Schema.optionalKey(
          Schema.String.annotate({ description: 'Count of page views for the given time range.' }),
        ),
        timeRange: Schema.optionalKey(
          Schema.Literals(['ALL_TIME', 'THIRTY_DAYS', 'SEVEN_DAYS']).annotate({
            description: 'Time range the given count applies to.',
          }),
        ),
      }),
    ).annotate({ description: 'The container of posts in this blog.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The kind of this entry. Always blogger#page_views.' }),
  ),
}).annotate({ identifier: 'Pageviews' })

export type Pageviews = Schema.Schema.Type<typeof PageviewsSchema>

export const PostListSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'Etag of the response.' })),
  items: Schema.optionalKey(
    Schema.Array(PostSchema).annotate({ description: 'The list of Posts for this Blog.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The kind of this entity. Always blogger#postList.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to fetch the next page, if one exists.',
    }),
  ),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to fetch the previous page, if one exists.',
    }),
  ),
}).annotate({ identifier: 'PostList' })

export type PostList = Schema.Schema.Type<typeof PostListSchema>

export const PostPerUserInfoSchema = Schema.Struct({
  blogId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the Blog that the post resource belongs to.' }),
  ),
  hasEditAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the user has Author level access to the post.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of this entity. Always blogger#postPerUserInfo.',
    }),
  ),
  postId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the Post resource.' })),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the User.' })),
}).annotate({ identifier: 'PostPerUserInfo' })

export type PostPerUserInfo = Schema.Schema.Type<typeof PostPerUserInfoSchema>

export const PostUserInfoSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The kind of this entity. Always blogger#postUserInfo.',
    }),
  ),
  post: Schema.optionalKey(PostSchema.annotate({ description: 'The Post resource.' })),
  post_user_info: Schema.optionalKey(
    PostPerUserInfoSchema.annotate({ description: 'Information about a User for the Post.' }),
  ),
}).annotate({ identifier: 'PostUserInfo' })

export type PostUserInfo = Schema.Schema.Type<typeof PostUserInfoSchema>

export const PostUserInfosListSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(PostUserInfoSchema).annotate({
      description: 'The list of Posts with User information for the post, for this Blog.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The kind of this entity. Always blogger#postList.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token to fetch the next page, if one exists.',
    }),
  ),
}).annotate({ identifier: 'PostUserInfosList' })

export type PostUserInfosList = Schema.Schema.Type<typeof PostUserInfosListSchema>

export const UserSchema = Schema.Struct({
  about: Schema.optionalKey(
    Schema.String.annotate({ description: 'Profile summary information.' }),
  ),
  blogs: Schema.optionalKey(
    Schema.Struct({
      selfLink: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL of the Blogs for this user.' }),
      ),
    }).annotate({ description: 'The container of blogs for this user.' }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when this profile was created, in seconds since epoch.',
    }),
  ),
  displayName: Schema.optionalKey(Schema.String.annotate({ description: 'The display name.' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The identifier for this User.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The kind of this entity. Always blogger#user.' }),
  ),
  locale: Schema.optionalKey(
    Schema.Struct({
      country: Schema.optionalKey(
        Schema.String.annotate({ description: "The country this blog's locale is set to." }),
      ),
      language: Schema.optionalKey(
        Schema.String.annotate({ description: 'The language this blog is authored in.' }),
      ),
      variant: Schema.optionalKey(
        Schema.String.annotate({ description: 'The language variant this blog is authored in.' }),
      ),
    }).annotate({ description: "This user's locale" }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API REST URL to fetch this resource from.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: "The user's profile page." })),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
