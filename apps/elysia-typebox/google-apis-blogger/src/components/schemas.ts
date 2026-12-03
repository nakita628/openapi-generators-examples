import { t } from 'elysia'

export const CommentSchema = t.Object({
  author: t.Optional(
    t.Object(
      {
        displayName: t.Optional(t.String({ description: 'The display name.' })),
        id: t.Optional(t.String({ description: 'The identifier of the creator.' })),
        image: t.Optional(
          t.Object(
            { url: t.Optional(t.String({ description: "The creator's avatar URL." })) },
            { description: "The creator's avatar." },
          ),
        ),
        url: t.Optional(t.String({ description: "The URL of the creator's Profile page." })),
      },
      { description: 'The author of this Comment.' },
    ),
  ),
  blog: t.Optional(
    t.Object(
      {
        id: t.Optional(
          t.String({ description: 'The identifier of the blog containing this comment.' }),
        ),
      },
      { description: 'Data about the blog containing this comment.' },
    ),
  ),
  content: t.Optional(
    t.String({ description: 'The actual content of the comment. May include HTML markup.' }),
  ),
  id: t.Optional(t.String({ description: 'The identifier for this resource.' })),
  inReplyTo: t.Optional(
    t.Object(
      {
        id: t.Optional(t.String({ description: 'The identified of the parent of this comment.' })),
      },
      { description: 'Data about the comment this is in reply to.' },
    ),
  ),
  kind: t.Optional(t.String({ description: 'The kind of this entry. Always blogger#comment.' })),
  post: t.Optional(
    t.Object(
      {
        id: t.Optional(
          t.String({ description: 'The identifier of the post containing this comment.' }),
        ),
      },
      { description: 'Data about the post containing this comment.' },
    ),
  ),
  published: t.Optional(
    t.String({ description: 'RFC 3339 date-time when this comment was published.' }),
  ),
  selfLink: t.Optional(t.String({ description: 'The API REST URL to fetch this resource from.' })),
  status: t.Optional(
    t.UnionEnum(['LIVE', 'EMPTIED', 'PENDING', 'SPAM'], {
      description: 'The status of the comment (only populated for admin users).',
      default: undefined,
    }),
  ),
  updated: t.Optional(
    t.String({ description: 'RFC 3339 date-time when this comment was last updated.' }),
  ),
})

export const PostSchema = t.Object({
  author: t.Optional(
    t.Object(
      {
        displayName: t.Optional(t.String({ description: 'The display name.' })),
        id: t.Optional(t.String({ description: 'The identifier of the creator.' })),
        image: t.Optional(
          t.Object(
            { url: t.Optional(t.String({ description: "The creator's avatar URL." })) },
            { description: "The creator's avatar." },
          ),
        ),
        url: t.Optional(t.String({ description: "The URL of the creator's Profile page." })),
      },
      { description: 'The author of this Post.' },
    ),
  ),
  blog: t.Optional(
    t.Object(
      {
        id: t.Optional(
          t.String({ description: 'The identifier of the Blog that contains this Post.' }),
        ),
      },
      { description: 'Data about the blog containing this Post.' },
    ),
  ),
  content: t.Optional(
    t.String({ description: 'The content of the Post. May contain HTML markup.' }),
  ),
  customMetaData: t.Optional(t.String({ description: 'The JSON meta-data for the Post.' })),
  etag: t.Optional(t.String({ description: 'Etag of the resource.' })),
  id: t.Optional(t.String({ description: 'The identifier of this Post.' })),
  images: t.Optional(
    t.Array(t.Object({ url: t.Optional(t.String()) }), {
      description: 'Display image for the Post.',
    }),
  ),
  kind: t.Optional(t.String({ description: 'The kind of this entity. Always blogger#post.' })),
  labels: t.Optional(
    t.Array(t.String(), { description: 'The list of labels this Post was tagged with.' }),
  ),
  location: t.Optional(
    t.Object(
      {
        lat: t.Optional(t.Number({ format: 'double', description: "Location's latitude." })),
        lng: t.Optional(t.Number({ format: 'double', description: "Location's longitude." })),
        name: t.Optional(t.String({ description: 'Location name.' })),
        span: t.Optional(
          t.String({
            description: "Location's viewport span. Can be used when rendering a map preview.",
          }),
        ),
      },
      { description: 'The location for geotagged posts.' },
    ),
  ),
  published: t.Optional(
    t.String({ description: 'RFC 3339 date-time when this Post was published.' }),
  ),
  readerComments: t.Optional(
    t.UnionEnum(['ALLOW', 'DONT_ALLOW_SHOW_EXISTING', 'DONT_ALLOW_HIDE_EXISTING'], {
      description: 'Comment control and display setting for readers of this post.',
      default: undefined,
    }),
  ),
  replies: t.Optional(
    t.Object(
      {
        items: t.Optional(
          t.Array(CommentSchema, { description: 'The List of Comments for this Post.' }),
        ),
        selfLink: t.Optional(t.String({ description: 'The URL of the comments on this post.' })),
        totalItems: t.Optional(t.String({ description: 'The count of comments on this post.' })),
      },
      { description: 'The container of comments on this Post.' },
    ),
  ),
  selfLink: t.Optional(t.String({ description: 'The API REST URL to fetch this resource from.' })),
  status: t.Optional(
    t.UnionEnum(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'], {
      description: 'Status of the post. Only set for admin-level requests.',
      default: undefined,
    }),
  ),
  title: t.Optional(t.String({ description: 'The title of the Post.' })),
  titleLink: t.Optional(
    t.String({ description: "The title link URL, similar to atom's related link." }),
  ),
  trashed: t.Optional(
    t.String({ description: 'RFC 3339 date-time when this Post was last trashed.' }),
  ),
  updated: t.Optional(
    t.String({ description: 'RFC 3339 date-time when this Post was last updated.' }),
  ),
  url: t.Optional(t.String({ description: 'The URL where this Post is displayed.' })),
})

export const BlogSchema = t.Object({
  customMetaData: t.Optional(t.String({ description: 'The JSON custom meta-data for the Blog.' })),
  description: t.Optional(
    t.String({
      description: 'The description of this blog. This is displayed underneath the title.',
    }),
  ),
  id: t.Optional(t.String({ description: 'The identifier for this resource.' })),
  kind: t.Optional(t.String({ description: 'The kind of this entry. Always blogger#blog.' })),
  locale: t.Optional(
    t.Object(
      {
        country: t.Optional(t.String({ description: "The country this blog's locale is set to." })),
        language: t.Optional(t.String({ description: 'The language this blog is authored in.' })),
        variant: t.Optional(
          t.String({ description: 'The language variant this blog is authored in.' }),
        ),
      },
      { description: 'The locale this Blog is set to.' },
    ),
  ),
  name: t.Optional(
    t.String({ description: 'The name of this blog. This is displayed as the title.' }),
  ),
  pages: t.Optional(
    t.Object(
      {
        selfLink: t.Optional(
          t.String({ description: 'The URL of the container for pages in this blog.' }),
        ),
        totalItems: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'The count of pages in this blog.',
          }),
        ),
      },
      { description: 'The container of pages in this blog.' },
    ),
  ),
  posts: t.Optional(
    t.Object(
      {
        items: t.Optional(t.Array(PostSchema, { description: 'The List of Posts for this Blog.' })),
        selfLink: t.Optional(
          t.String({ description: 'The URL of the container for posts in this blog.' }),
        ),
        totalItems: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'The count of posts in this blog.',
          }),
        ),
      },
      { description: 'The container of posts in this blog.' },
    ),
  ),
  published: t.Optional(
    t.String({ description: 'RFC 3339 date-time when this blog was published.' }),
  ),
  selfLink: t.Optional(t.String({ description: 'The API REST URL to fetch this resource from.' })),
  status: t.Optional(
    t.UnionEnum(['LIVE', 'DELETED'], {
      description: 'The status of the blog.',
      default: undefined,
    }),
  ),
  updated: t.Optional(
    t.String({ description: 'RFC 3339 date-time when this blog was last updated.' }),
  ),
  url: t.Optional(t.String({ description: 'The URL where this blog is published.' })),
})

export const BlogPerUserInfoSchema = t.Object({
  blogId: t.Optional(t.String({ description: 'ID of the Blog resource.' })),
  hasAdminAccess: t.Optional(
    t.Boolean({ description: 'True if the user has Admin level access to the blog.' }),
  ),
  kind: t.Optional(
    t.String({ description: 'The kind of this entity. Always blogger#blogPerUserInfo.' }),
  ),
  photosAlbumKey: t.Optional(
    t.String({ description: 'The Photo Album Key for the user when adding photos to the blog.' }),
  ),
  role: t.Optional(
    t.UnionEnum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'], {
      description: 'Access permissions that the user has for the blog (ADMIN, AUTHOR, or READER).',
      default: undefined,
    }),
  ),
  userId: t.Optional(t.String({ description: 'ID of the User.' })),
})

export const BlogUserInfoSchema = t.Object({
  blog: t.Optional(BlogSchema),
  blog_user_info: t.Optional(BlogPerUserInfoSchema),
  kind: t.Optional(
    t.String({ description: 'The kind of this entity. Always blogger#blogUserInfo.' }),
  ),
})

export const BlogListSchema = t.Object({
  blogUserInfos: t.Optional(
    t.Array(BlogUserInfoSchema, { description: 'Admin level list of blog per-user information.' }),
  ),
  items: t.Optional(
    t.Array(BlogSchema, {
      description: 'The list of Blogs this user has Authorship or Admin rights over.',
    }),
  ),
  kind: t.Optional(t.String({ description: 'The kind of this entity. Always blogger#blogList.' })),
})

export const CommentListSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of the response.' })),
  items: t.Optional(t.Array(CommentSchema, { description: 'The List of Comments for a Post.' })),
  kind: t.Optional(
    t.String({ description: 'The kind of this entry. Always blogger#commentList.' }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'Pagination token to fetch the next page, if one exists.' }),
  ),
  prevPageToken: t.Optional(
    t.String({ description: 'Pagination token to fetch the previous page, if one exists.' }),
  ),
})

export const PageSchema = t.Object({
  author: t.Optional(
    t.Object(
      {
        displayName: t.Optional(t.String({ description: 'The display name.' })),
        id: t.Optional(t.String({ description: 'The identifier of the creator.' })),
        image: t.Optional(
          t.Object(
            { url: t.Optional(t.String({ description: "The creator's avatar URL." })) },
            { description: "The creator's avatar." },
          ),
        ),
        url: t.Optional(t.String({ description: "The URL of the creator's Profile page." })),
      },
      { description: 'The author of this Page.' },
    ),
  ),
  blog: t.Optional(
    t.Object(
      {
        id: t.Optional(
          t.String({ description: 'The identifier of the blog containing this page.' }),
        ),
      },
      { description: 'Data about the blog containing this Page.' },
    ),
  ),
  content: t.Optional(t.String({ description: 'The body content of this Page, in HTML.' })),
  etag: t.Optional(t.String({ description: 'Etag of the resource.' })),
  id: t.Optional(t.String({ description: 'The identifier for this resource.' })),
  kind: t.Optional(t.String({ description: 'The kind of this entity. Always blogger#page.' })),
  published: t.Optional(
    t.String({ description: 'RFC 3339 date-time when this Page was published.' }),
  ),
  selfLink: t.Optional(t.String({ description: 'The API REST URL to fetch this resource from.' })),
  status: t.Optional(
    t.UnionEnum(['LIVE', 'DRAFT', 'SOFT_TRASHED'], {
      description: 'The status of the page for admin resources (either LIVE or DRAFT).',
      default: undefined,
    }),
  ),
  title: t.Optional(
    t.String({
      description:
        'The title of this entity. This is the name displayed in the Admin user interface.',
    }),
  ),
  trashed: t.Optional(t.String({ description: 'RFC 3339 date-time when this Page was trashed.' })),
  updated: t.Optional(
    t.String({ description: 'RFC 3339 date-time when this Page was last updated.' }),
  ),
  url: t.Optional(t.String({ description: 'The URL that this Page is displayed at.' })),
})

export const PageListSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of the response.' })),
  items: t.Optional(t.Array(PageSchema, { description: 'The list of Pages for a Blog.' })),
  kind: t.Optional(t.String({ description: 'The kind of this entity. Always blogger#pageList.' })),
  nextPageToken: t.Optional(
    t.String({ description: 'Pagination token to fetch the next page, if one exists.' }),
  ),
})

export const PageviewsSchema = t.Object({
  blogId: t.Optional(t.String({ description: 'Blog Id.' })),
  counts: t.Optional(
    t.Array(
      t.Object({
        count: t.Optional(
          t.String({ description: 'Count of page views for the given time range.' }),
        ),
        timeRange: t.Optional(
          t.UnionEnum(['ALL_TIME', 'THIRTY_DAYS', 'SEVEN_DAYS'], {
            description: 'Time range the given count applies to.',
            default: undefined,
          }),
        ),
      }),
      { description: 'The container of posts in this blog.' },
    ),
  ),
  kind: t.Optional(t.String({ description: 'The kind of this entry. Always blogger#page_views.' })),
})

export const PostListSchema = t.Object({
  etag: t.Optional(t.String({ description: 'Etag of the response.' })),
  items: t.Optional(t.Array(PostSchema, { description: 'The list of Posts for this Blog.' })),
  kind: t.Optional(t.String({ description: 'The kind of this entity. Always blogger#postList.' })),
  nextPageToken: t.Optional(
    t.String({ description: 'Pagination token to fetch the next page, if one exists.' }),
  ),
  prevPageToken: t.Optional(
    t.String({ description: 'Pagination token to fetch the previous page, if one exists.' }),
  ),
})

export const PostPerUserInfoSchema = t.Object({
  blogId: t.Optional(
    t.String({ description: 'ID of the Blog that the post resource belongs to.' }),
  ),
  hasEditAccess: t.Optional(
    t.Boolean({ description: 'True if the user has Author level access to the post.' }),
  ),
  kind: t.Optional(
    t.String({ description: 'The kind of this entity. Always blogger#postPerUserInfo.' }),
  ),
  postId: t.Optional(t.String({ description: 'ID of the Post resource.' })),
  userId: t.Optional(t.String({ description: 'ID of the User.' })),
})

export const PostUserInfoSchema = t.Object({
  kind: t.Optional(
    t.String({ description: 'The kind of this entity. Always blogger#postUserInfo.' }),
  ),
  post: t.Optional(PostSchema),
  post_user_info: t.Optional(PostPerUserInfoSchema),
})

export const PostUserInfosListSchema = t.Object({
  items: t.Optional(
    t.Array(PostUserInfoSchema, {
      description: 'The list of Posts with User information for the post, for this Blog.',
    }),
  ),
  kind: t.Optional(t.String({ description: 'The kind of this entity. Always blogger#postList.' })),
  nextPageToken: t.Optional(
    t.String({ description: 'Pagination token to fetch the next page, if one exists.' }),
  ),
})

export const UserSchema = t.Object({
  about: t.Optional(t.String({ description: 'Profile summary information.' })),
  blogs: t.Optional(
    t.Object(
      { selfLink: t.Optional(t.String({ description: 'The URL of the Blogs for this user.' })) },
      { description: 'The container of blogs for this user.' },
    ),
  ),
  created: t.Optional(
    t.String({
      description: 'The timestamp of when this profile was created, in seconds since epoch.',
    }),
  ),
  displayName: t.Optional(t.String({ description: 'The display name.' })),
  id: t.Optional(t.String({ description: 'The identifier for this User.' })),
  kind: t.Optional(t.String({ description: 'The kind of this entity. Always blogger#user.' })),
  locale: t.Optional(
    t.Object(
      {
        country: t.Optional(t.String({ description: "The country this blog's locale is set to." })),
        language: t.Optional(t.String({ description: 'The language this blog is authored in.' })),
        variant: t.Optional(
          t.String({ description: 'The language variant this blog is authored in.' }),
        ),
      },
      { description: "This user's locale" },
    ),
  ),
  selfLink: t.Optional(t.String({ description: 'The API REST URL to fetch this resource from.' })),
  url: t.Optional(t.String({ description: "The user's profile page." })),
})
