import { t, type UnwrapSchema } from 'elysia'
import {
  ArticleIndexSchema,
  CommentSchema,
  FollowedTagSchema,
  OrganizationSchema,
  PageSchema,
  PodcastEpisodeIndexSchema,
  ProfileImageSchema,
  TagSchema,
  UserSchema,
  VideoArticleSchema,
} from '../../components/schemas'

export const ApiModel = {
  getArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
    tag: t.Optional(t.String()),
    tags: t.Optional(t.String()),
    tags_exclude: t.Optional(t.String()),
    username: t.Optional(t.String()),
    state: t.Optional(t.UnionEnum(['fresh', 'rising', 'all'], { default: undefined })),
    top: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
    collection_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getArticlesResponse200: t.Array(ArticleIndexSchema),
  getLatestArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getLatestArticlesResponse200: t.Array(ArticleIndexSchema),
  getUserArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getUserArticlesResponse200: t.Array(ArticleIndexSchema),
  getUserAllArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getUserAllArticlesResponse200: t.Array(ArticleIndexSchema),
  getUserPublishedArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getUserPublishedArticlesResponse200: t.Array(ArticleIndexSchema),
  getUserUnpublishedArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getUserUnpublishedArticlesResponse200: t.Array(ArticleIndexSchema),
  getArticleByIdParams: t.Object({ username: t.Integer({ maximum: 9007199254740991 }) }),
  getArticleByIdResponse200: t.Object({}),
  updateArticleParams: t.Object({
    username: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  unpublishArticleParams: t.Object({
    username: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  unpublishArticleQuery: t.Object({ note: t.Optional(t.String()) }),
  getArticleByPathParams: t.Object({ username: t.String(), slug: t.String() }),
  getArticleByPathResponse200: t.Object({}),
  getCommentsByArticleIdQuery: t.Object({
    a_id: t.Optional(t.String()),
    p_id: t.Optional(t.String()),
  }),
  getCommentsByArticleIdResponse200: t.Array(CommentSchema),
  getCommentByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  postApiDisplay_adsBody: t.Object({
    approved: t.Optional(
      t.Boolean({ description: 'Ad must be both published and approved to be in rotation' }),
    ),
    body_markdown: t.String({ description: 'The text (in markdown) of the ad (required)' }),
    creator_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Identifies the user who created the ad.',
      }),
    ),
    display_to: t.Optional(
      t.UnionEnum(['all', 'logged_in', 'logged_out'], {
        description: 'Potentially limits visitors to whom the ad is visible',
        default: 'all',
      }),
    ),
    name: t.String({ description: 'For internal use, helps distinguish ads from one another' }),
    organization_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Identifies the organization to which the ad belongs',
      }),
    ),
    placement_area: t.UnionEnum(
      ['sidebar_left', 'sidebar_left_2', 'sidebar_right', 'post_sidebar', 'post_comments'],
      {
        description: 'Identifies which area of site layout the ad can appear in',
        default: undefined,
      },
    ),
    published: t.Optional(
      t.Boolean({ description: 'Ad must be both published and approved to be in rotation' }),
    ),
    tag_list: t.Optional(
      t.String({ description: 'Tags on which this ad can be displayed (blank is all/any tags)' }),
    ),
    type_of: t.Optional(
      t.UnionEnum(['in_house', 'community', 'external'], {
        description:
          "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
        default: 'in_house',
      }),
    ),
  }),
  getApiDisplay_adsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  putApiDisplay_adsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  putApiDisplay_adsByIdBody: t.Object({
    approved: t.Optional(
      t.Boolean({ description: 'Ad must be both published and approved to be in rotation' }),
    ),
    body_markdown: t.String({ description: 'The text (in markdown) of the ad (required)' }),
    creator_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Identifies the user who created the ad.',
      }),
    ),
    display_to: t.Optional(
      t.UnionEnum(['all', 'logged_in', 'logged_out'], {
        description: 'Potentially limits visitors to whom the ad is visible',
        default: 'all',
      }),
    ),
    name: t.String({ description: 'For internal use, helps distinguish ads from one another' }),
    organization_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Identifies the organization to which the ad belongs, required for 'community' type ads",
      }),
    ),
    placement_area: t.UnionEnum(
      ['sidebar_left', 'sidebar_left_2', 'sidebar_right', 'post_sidebar', 'post_comments'],
      {
        description: 'Identifies which area of site layout the ad can appear in',
        default: undefined,
      },
    ),
    published: t.Optional(
      t.Boolean({ description: 'Ad must be both published and approved to be in rotation' }),
    ),
    tag_list: t.Optional(
      t.String({ description: 'Tags on which this ad can be displayed (blank is all/any tags)' }),
    ),
  }),
  putApiDisplay_adsByIdUnpublishParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getFollowersQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
    sort: t.Optional(t.String()),
  }),
  getFollowersResponse200: t.Array(
    t.Object(
      {
        id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        name: t.Optional(t.String({ description: "The follower's name" })),
        path: t.Optional(t.String({ description: "A path to the follower's profile" })),
        profile_image: t.Optional(t.String({ description: 'Profile image (640x640)' })),
        type_of: t.Optional(t.String({ description: 'user_follower by default' })),
        user_id: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: "The follower's user id",
          }),
        ),
      },
      { description: 'A follower' },
    ),
  ),
  getFollowedTagsResponse200: t.Array(FollowedTagSchema),
  getOrganizationParams: t.Object({ username: t.String() }),
  getOrganizationResponse200: t.Object({}),
  getOrgArticlesParams: t.Object({ username: t.String() }),
  getOrgArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getOrgArticlesResponse200: t.Array(ArticleIndexSchema),
  getOrgUsersParams: t.Object({ username: t.String() }),
  getOrgUsersQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getOrgUsersResponse200: t.Array(UserSchema),
  getApiPagesResponse200: t.Array(PageSchema),
  postApiPagesBody: t.Object({
    body_json: t.Optional(t.String({ description: 'For JSON pages, the JSON body' })),
    body_markdown: t.Optional(
      t.String({ description: 'The text (in markdown) of the ad (required)' }),
    ),
    description: t.Optional(
      t.String({ description: 'For internal use, helps similar pages from one another' }),
    ),
    is_top_level_path: t.Optional(
      t.Boolean({
        description:
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
      }),
    ),
    slug: t.Optional(
      t.String({ description: 'Used to link to this page in URLs, must be unique and URL-safe' }),
    ),
    template: t.Optional(
      t.UnionEnum(['contained', 'full_within_layout', 'nav_bar_included', 'json'], {
        description: 'Controls what kind of layout the page is rendered in',
        default: 'contained',
      }),
    ),
    title: t.Optional(t.String({ description: 'Title of the page' })),
  }),
  getApiPagesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  putApiPagesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  deleteApiPagesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getPodcastEpisodesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
    username: t.Optional(t.String()),
  }),
  getPodcastEpisodesResponse200: t.Array(PodcastEpisodeIndexSchema),
  getProfileImageParams: t.Object({ username: t.String() }),
  getProfileImageResponse200: t.Object({}),
  postApiReactionsQuery: t.Object({
    category: t.UnionEnum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire'], {
      default: undefined,
    }),
    reactable_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    reactable_type: t.UnionEnum(['Comment', 'Article', 'User'], { default: undefined }),
  }),
  postApiReactionsToggleQuery: t.Object({
    category: t.UnionEnum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire'], {
      default: undefined,
    }),
    reactable_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    reactable_type: t.UnionEnum(['Comment', 'Article', 'User'], { default: undefined }),
  }),
  getReadinglistQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getReadinglistResponse200: t.Array(ArticleIndexSchema),
  getTagsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  getTagsResponse200: t.Array(TagSchema),
  getUserMeResponse200: t.Object({}),
  getUserParams: t.Object({ id: t.String() }),
  getUserResponse200: t.Object({}),
  suspendUserParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  unpublishUserParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  videosQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 24 })),
  }),
  videosResponse200: t.Array(VideoArticleSchema),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
