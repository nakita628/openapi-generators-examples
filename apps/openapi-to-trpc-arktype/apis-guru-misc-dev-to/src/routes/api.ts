import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArticleIndexSchema,
  ArticleSchema,
  CommentSchema,
  FollowedTagSchema,
  PageSchema,
  PodcastEpisodeIndexSchema,
  TagSchema,
  UserInviteParamSchema,
  UserSchema,
  VideoArticleSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiAdminUsers: t.procedure.input(UserInviteParamSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiArticles: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'tag?': 'string',
        'tags?': 'string',
        'tags_exclude?': 'string',
        'username?': 'string',
        'state?': "'fresh' | 'rising' | 'all'",
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'collection_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticles: t.procedure.input(ArticleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiArticlesLatest: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMe: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeAll: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMePublished: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeUnpublished: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'article?': type({
          'body_markdown?': 'string',
          'canonical_url?': 'string | null',
          'description?': 'string',
          'main_image?': 'string | null',
          'organization_id?': 'number.integer | null',
          'published?': 'boolean',
          'series?': 'string | null',
          'tags?': 'string',
          'title?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesIdUnpublish: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'note?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesUsernameSlug: t.procedure
    .input(type({ username: 'string', slug: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(type({ 'a_id?': 'string', 'p_id?': 'string' }))
    .output(type(CommentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsId: t.procedure.input(type({ id: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDisplayAds: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiDisplayAds: t.procedure
    .input(
      type({
        'approved?': type('boolean').describe(
          'Ad must be both published and approved to be in rotation',
        ),
        body_markdown: type('string').describe('The text (in markdown) of the ad (required)'),
        'creator_id?': type('number.integer').describe('Identifies the user who created the ad.'),
        'display_to?': type("'all' | 'logged_in' | 'logged_out'").describe(
          'Potentially limits visitors to whom the ad is visible',
        ),
        name: type('string').describe('For internal use, helps distinguish ads from one another'),
        'organization_id?': type('number.integer').describe(
          'Identifies the organization to which the ad belongs',
        ),
        placement_area: type(
          "'sidebar_left' | 'sidebar_left_2' | 'sidebar_right' | 'post_sidebar' | 'post_comments'",
        ).describe('Identifies which area of site layout the ad can appear in'),
        'published?': type('boolean').describe(
          'Ad must be both published and approved to be in rotation',
        ),
        'tag_list?': type('string').describe(
          'Tags on which this ad can be displayed (blank is all/any tags)',
        ),
        'type_of?': type("'in_house' | 'community' | 'external'").describe(
          "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDisplayAdsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDisplayAdsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'approved?': type('boolean').describe(
          'Ad must be both published and approved to be in rotation',
        ),
        body_markdown: type('string').describe('The text (in markdown) of the ad (required)'),
        'creator_id?': type('number.integer').describe('Identifies the user who created the ad.'),
        'display_to?': type("'all' | 'logged_in' | 'logged_out'").describe(
          'Potentially limits visitors to whom the ad is visible',
        ),
        name: type('string').describe('For internal use, helps distinguish ads from one another'),
        'organization_id?': type('number.integer').describe(
          "Identifies the organization to which the ad belongs, required for 'community' type ads",
        ),
        placement_area: type(
          "'sidebar_left' | 'sidebar_left_2' | 'sidebar_right' | 'post_sidebar' | 'post_comments'",
        ).describe('Identifies which area of site layout the ad can appear in'),
        'published?': type('boolean').describe(
          'Ad must be both published and approved to be in rotation',
        ),
        'tag_list?': type('string').describe(
          'Tags on which this ad can be displayed (blank is all/any tags)',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDisplayAdsIdUnpublish: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFollowersUsers: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'sort?': 'string',
      }),
    )
    .output(
      type(
        type({
          'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'name?': type('string').describe("The follower's name"),
          'path?': type('string').describe("A path to the follower's profile"),
          'profile_image?': type('string').describe('Profile image (640x640)'),
          'type_of?': type('string').describe('user_follower by default'),
          'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The follower's user id",
          ),
        }).describe('A follower'),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFollowsTags: t.procedure.output(type(FollowedTagSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOrganizationsUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsUsernameArticles: t.procedure
    .input(
      type({
        username: 'string',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsUsernameUsers: t.procedure
    .input(
      type({
        username: 'string',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPages: t.procedure.output(type(PageSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPages: t.procedure
    .input(
      type({
        'body_json?': type('string').describe('For JSON pages, the JSON body'),
        'body_markdown?': type('string').describe('The text (in markdown) of the ad (required)'),
        'description?': type('string').describe(
          'For internal use, helps similar pages from one another',
        ),
        'is_top_level_path?': type('boolean').describe(
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
        ),
        'slug?': type('string').describe(
          'Used to link to this page in URLs, must be unique and URL-safe',
        ),
        'template?': type(
          "'contained' | 'full_within_layout' | 'nav_bar_included' | 'json'",
        ).describe('Controls what kind of layout the page is rendered in'),
        'title?': type('string').describe('Title of the page'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPagesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPagesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'body_json?': type('string | null').describe('For JSON pages, the JSON body'),
        'body_markdown?': type('string | null').describe(
          'The text (in markdown) of the ad (required)',
        ),
        description: type('string').describe(
          'For internal use, helps similar pages from one another',
        ),
        'is_top_level_path?': type('boolean').describe(
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
        ),
        slug: type('string').describe(
          'Used to link to this page in URLs, must be unique and URL-safe',
        ),
        'social_image?': type(type({})).or('null'),
        template: type("'contained' | 'full_within_layout' | 'nav_bar_included' | 'json'").describe(
          'Controls what kind of layout the page is rendered in',
        ),
        title: type('string').describe('Title of the page'),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPagesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastEpisodes: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'username?': 'string',
      }),
    )
    .output(type(PodcastEpisodeIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileImagesUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactions: t.procedure
    .input(
      type({
        category: "'like' | 'unicorn' | 'exploding_head' | 'raised_hands' | 'fire'",
        reactable_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        reactable_type: "'Comment' | 'Article' | 'User'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactionsToggle: t.procedure
    .input(
      type({
        category: "'like' | 'unicorn' | 'exploding_head' | 'raised_hands' | 'fire'",
        reactable_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        reactable_type: "'Comment' | 'Article' | 'User'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadinglist: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(TagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersMe: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdSuspend: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdUnpublish: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVideos: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(VideoArticleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
