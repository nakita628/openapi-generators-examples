import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  Activity31Schema,
  AlbumSchema,
  CategorySchema,
  ChannelSchema,
  GroupSchema,
  OnDemandPageSchema,
  PictureSchema,
  PortfolioSchema,
  PresetsSchema,
  ProjectSchema,
  UserSchema,
  VideoSchema,
} from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMe: t.procedure
    .input(
      type({
        'bio?': type('string').describe("The user's bio."),
        'content_filter?': type('string[]').describe(
          "A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint. You must provide a comma-separated list if you're using a query string or an array if you're using JSON.",
        ),
        'link?': type('string').describe("The user's custom Vimeo URL."),
        'location?': type('string').describe("The user's location."),
        'name?': type('string').describe("The user's display name."),
        'password?': type('string').describe(
          'The default password for all future videos that this user uploads. To use this field, the **videos.privacy.view** field must be `password`.',
        ),
        'videos?': type({
          'privacy?': type({
            'add?': type('boolean').describe(
              'Whether a user can add the video to an album, channel, or group. This value becomes the default add setting for all future videos that this user uploads.',
            ),
            'comments?': type("'anybody' | 'contacts' | 'nobody'").describe(
              'Who can comment on the video. This value becomes the default comment setting for all future videos that this user uploads.',
            ),
            'download?': type('boolean').describe(
              'Whether a user can download the video. This value becomes the default download setting for all future videos that this user uploads.',
            ),
            'embed?': type("'private' | 'public' | 'whitelist'").describe(
              'The privacy for embedded videos. The whitelist value enables you to define all valid embeddable domains. See our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for details on adding and removing domains.',
            ),
            'view?': type(
              "'anybody' | 'contacts' | 'disable' | 'nobody' | 'password' | 'unlisted' | 'users'",
            ).describe(
              'Who can view the video. This value becomes the default view setting for all future videos that this user uploads.',
            ),
          }),
        }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAlbums: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date' | 'duration' | 'videos'",
      }),
    )
    .output(type(AlbumSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeAlbums: t.procedure
    .input(
      type({
        'brand_color?': type('string').describe(
          'The hexadecimal code for the color of the player buttons.',
        ),
        'description?': type('string').describe('The description of the album.'),
        'hide_nav?': type('boolean').describe(
          'Whether to hide Vimeo navigation when displaying the album.',
        ),
        'layout?': type("'grid' | 'player'").describe(
          'The type of layout for presenting the album.',
        ),
        name: type('string').describe('The name of the album.'),
        'password?': type('string').describe(
          "The album's password. Required only if **privacy** is `password`.",
        ),
        'privacy?': type("'anybody' | 'embed_only' | 'password'").describe(
          'The privacy level of the album.',
        ),
        'review_mode?': type('boolean').describe(
          'Whether album videos should use the review mode URL.',
        ),
        'sort?': type(
          "'added_first' | 'added_last' | 'alphabetical' | 'arranged' | 'comments' | 'likes' | 'newest' | 'oldest' | 'plays'",
        ).describe("The default sort order of the album's videos."),
        'theme?': type("'dark' | 'standard'").describe('The color theme of the album.'),
      }),
    )
    .output(AlbumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAlbumsAlbumId: t.procedure
    .input(type({ album_id: 'number' }))
    .output(AlbumSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeAlbumsAlbumId: t.procedure.input(type({ album_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMeAlbumsAlbumId: t.procedure
    .input(
      type({
        album_id: 'number',
        'brand_color?': type('string').describe(
          'The hexadecimal code for the color of the player buttons.',
        ),
        'description?': type('string').describe('The description of the album.'),
        'domain?': type('string | null').describe(
          'The custom domain a user has selected for their album.',
        ),
        'hide_nav?': type('boolean').describe(
          'Whether to hide Vimeo navigation when displaying the album.',
        ),
        'layout?': type("'grid' | 'player'").describe(
          'The type of layout for presenting the album.',
        ),
        'name?': type('string').describe('The name of the album.'),
        'password?': type('string').describe(
          "The album's password. Required only if **privacy** is `password`.",
        ),
        'privacy?': type("'anybody' | 'embed_only' | 'password'").describe(
          'The privacy level of the album.',
        ),
        'review_mode?': type('boolean').describe(
          'Whether album videos should use the review mode URL.',
        ),
        'sort?': type(
          "'added_first' | 'added_last' | 'alphabetical' | 'arranged' | 'comments' | 'likes' | 'newest' | 'oldest' | 'plays'",
        ).describe("The default sort order of the album's videos."),
        'theme?': type("'dark' | 'standard'").describe('The color theme of the album.'),
        'url?': type('string | null').describe(
          'The custom Vimeo URL a user has selected for their album.',
        ),
        'use_custom_domain?': type('boolean').describe(
          'Whether the user has opted in to use a custom domain for their album.',
        ),
      }),
    )
    .output(AlbumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAlbumsAlbumIdVideos: t.procedure
    .input(
      type({
        album_id: 'number',
        'containing_uri?': 'string',
        'direction?': "'asc' | 'desc'",
        'filter?': "'embeddable'",
        'filter_embeddable?': 'boolean',
        'page?': 'number',
        'password?': 'string',
        'per_page?': 'number',
        'query?': 'string',
        'sort?':
          "'alphabetical' | 'comments' | 'date' | 'default' | 'duration' | 'likes' | 'manual' | 'modified_time' | 'plays'",
        'weak_search?': 'boolean',
      }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeAlbumsAlbumIdVideos: t.procedure
    .input(
      type({
        album_id: 'number',
        videos: type('string').describe('A comma-separated list of video URIs.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAlbumsAlbumIdVideosVideoId: t.procedure
    .input(type({ album_id: 'number', video_id: 'number', 'password?': 'string' }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeAlbumsAlbumIdVideosVideoId: t.procedure
    .input(type({ album_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeAlbumsAlbumIdVideosVideoId: t.procedure
    .input(type({ album_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail: t.procedure
    .input(
      type({
        album_id: 'number',
        video_id: 'number',
        'time_code?': type('number').describe(
          'The video frame time in seconds to use as the album thumbnail.',
        ),
      }),
    )
    .output(AlbumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAppearances: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'filter?': "'embeddable'",
        'filter_embeddable?': 'boolean',
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'comments' | 'date' | 'duration' | 'likes' | 'plays'",
      }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeCategories: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'sort?': "'alphabetical' | 'date' | 'name'",
      }),
    )
    .output(type(CategorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeCategoriesCategory: t.procedure.input(type({ category: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMeCategoriesCategory: t.procedure.input(type({ category: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMeCategoriesCategory: t.procedure.input(type({ category: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeChannels: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'filter?': "'moderated'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date' | 'followers' | 'videos'",
      }),
    )
    .output(type(ChannelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeChannelsChannelId: t.procedure.input(type({ channel_id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMeChannelsChannelId: t.procedure.input(type({ channel_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMeChannelsChannelId: t.procedure.input(type({ channel_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeCustomlogos: t.procedure.output(type(PictureSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMeCustomlogos: t.procedure.output(PictureSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeCustomlogosLogoId: t.procedure
    .input(type({ logo_id: 'number' }))
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFeed: t.procedure
    .input(
      type({
        'offset?': 'string',
        'page?': 'number',
        'per_page?': 'number',
        'type?':
          "'appears' | 'category_featured' | 'channel' | 'facebook_feed' | 'following' | 'group' | 'likes' | 'ondemand_publish' | 'share' | 'tagged_with' | 'twitter_timeline' | 'uploads'",
      }),
    )
    .output(type(Activity31Schema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowers: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date'",
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowing: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'filter?': "'online'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date'",
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeFollowing: t.procedure
    .input(
      type({
        users: type('string[]').describe(
          'An array of user IDs for the authenticated user to follow.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowingFollowUserId: t.procedure.input(type({ follow_user_id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMeFollowingFollowUserId: t.procedure.input(type({ follow_user_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMeFollowingFollowUserId: t.procedure
    .input(type({ follow_user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeGroups: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'filter?': "'moderated'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date' | 'members' | 'videos'",
      }),
    )
    .output(type(GroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeGroupsGroupId: t.procedure.input(type({ group_id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMeGroupsGroupId: t.procedure.input(type({ group_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMeGroupsGroupId: t.procedure.input(type({ group_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeLikes: t.procedure
    .input(
      type({
        'filter?': "'embeddable'",
        'filter_embeddable?': 'boolean',
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'comments' | 'date' | 'duration' | 'likes' | 'plays'",
      }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeLikesVideoId: t.procedure.input(type({ video_id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMeLikesVideoId: t.procedure.input(type({ video_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMeLikesVideoId: t.procedure.input(type({ video_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeOndemandPages: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'filter?': "'film' | 'series'",
        'page?': 'number',
        'per_page?': 'number',
        'sort?':
          "'added' | 'alphabetical' | 'date' | 'modified_time' | 'name' | 'publish.time' | 'rating'",
      }),
    )
    .output(type(OnDemandPageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeOndemandPages: t.procedure
    .input(
      type({
        'accepted_currencies?': type(
          "'AUD' | 'CAD' | 'CHF' | 'DKK' | 'EUR' | 'GBP' | 'JPY' | 'KRW' | 'NOK' | 'PLN' | 'SEK' | 'USD'",
        ).describe(
          'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
        ),
        'buy?': type({
          'active?': type('boolean').describe(
            'Whether the Buy action is active. *Required if `rent.active` is false.',
          ),
          'download?': type('boolean').describe(
            'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
          ),
          'price?': type({
            'AUD?': type('number').describe('The purchase price of this video in AUD.'),
            'CAD?': type('number').describe('The purchase price of this video in CAD.'),
            'CHF?': type('number').describe('The purchase price of this video in CHF.'),
            'DKK?': type('number').describe('The purchase price of this video in DKK.'),
            'EUR?': type('number').describe('The purchase price of this video in EUR.'),
            'GBP?': type('number').describe('The purchase price of this video in GBP.'),
            'JPY?': type('number').describe('The purchase price of this video in JPY.'),
            'KRW?': type('number').describe('The purchase price of this video in KRW.'),
            'NOK?': type('number').describe('The purchase price of this video in NOK.'),
            'PLN?': type('number').describe('The purchase price of this video in PLN.'),
            'SEK?': type('number').describe('The purchase price of this video in SEK.'),
            'USD?': type('number').describe(
              'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
            ),
          }),
        }),
        content_rating: type(
          "'drugs' | 'language' | 'nudity' | 'safe' | 'unrated' | 'violence'",
        ).describe(
          'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
        ),
        description: type('string').describe('The description of the On Demand page.'),
        'domain_link?': type('string').describe('The custom domain of the On Demand page.'),
        'episodes?': type({
          'buy?': type({
            'active?': type('boolean').describe('Whether episodes can be bought.'),
            'download?': type('boolean').describe(
              'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
            ),
            'price?': type({
              'USD?': type('number').describe(
                'The purchase price per episode. *Required if `episodes.buy.active` is true.',
              ),
            }),
          }),
          'rent?': type({
            'active?': type('boolean').describe('Whether episodes can be rented'),
            'period?': type(
              "'1 week' | '1 year' | '24 hour' | '3 month' | '30 day' | '48 hour' | '6 month' | '72 hour'",
            ).describe('The period in which this episode can be rented for.'),
            'price?': type({
              'USD?': type('number').describe(
                'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
              ),
            }),
          }),
        }),
        'link?': type('string').describe(
          "The custom string to use in this On Demand page's Vimeo URL.",
        ),
        name: type('string').describe('The name of the On Demand page.'),
        'rent?': type({
          'active?': type('boolean').describe(
            'Whether the video can be rented. *Required if `buy.active` is false.',
          ),
          'period?': type(
            "'1 week' | '1 year' | '24 hour' | '3 month' | '30 day' | '48 hour' | '6 month' | '72 hour'",
          ).describe('The period in which this can be rented for.'),
          'price?': type({
            'AUD?': type('number').describe('The rental price of this video in AUD.'),
            'CAD?': type('number').describe('The rental price of this video in CAD.'),
            'CHF?': type('number').describe('The rental price of this video in CHF.'),
            'DKK?': type('number').describe('The rental price of this video in DKK.'),
            'EUR?': type('number').describe('The rental price of this video in EUR.'),
            'GBP?': type('number').describe('The rental price of this video in GBP.'),
            'JPY?': type('number').describe('The rental price of this video in JPY.'),
            'KRW?': type('number').describe('The rental price of this video in KRW.'),
            'NOK?': type('number').describe('The rental price of this video in NOK.'),
            'PLN?': type('number').describe('The rental price of this video in PLN.'),
            'SEK?': type('number').describe('The rental price of this video in SEK.'),
            'USD?': type('number').describe(
              'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
            ),
          }),
        }),
        'subscription?': type({
          'monthly?': type({
            'active?': type('boolean').describe(
              'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
            ),
            'price?': type({
              'USD?': type('number').describe(
                'The monthly subscription price in USD. *Required if `subscription.active` is true.',
              ),
            }),
          }),
        }),
        type: type("'film' | 'series'").describe('The type of On Demand page.'),
      }),
    )
    .output(OnDemandPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeOndemandPurchases: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'filter?':
          "'all' | 'expiring_soon' | 'film' | 'important' | 'purchased' | 'rented' | 'series' | 'subscription' | 'unwatched' | 'watched'",
        'page?': 'number',
        'per_page?': 'number',
        'sort?':
          "'added' | 'alphabetical' | 'date' | 'name' | 'purchase_time' | 'rating' | 'release_date'",
      }),
    )
    .output(type(OnDemandPageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeOndemandPurchasesOndemandId: t.procedure
    .input(type({ ondemand_id: 'number' }))
    .output(OnDemandPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePictures: t.procedure
    .input(type({ 'page?': 'number', 'per_page?': 'number' }))
    .output(type(PictureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMePictures: t.procedure.output(PictureSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMePicturesPortraitsetId: t.procedure
    .input(type({ portraitset_id: 'number' }))
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMePicturesPortraitsetId: t.procedure
    .input(type({ portraitset_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMePicturesPortraitsetId: t.procedure
    .input(
      type({
        portraitset_id: 'number',
        'active?': type('boolean').describe(
          "Whether the picture is the authenticated user's active portrait.",
        ),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePortfolios: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date'",
      }),
    )
    .output(type(PortfolioSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePortfoliosPortfolioId: t.procedure
    .input(type({ portfolio_id: 'number' }))
    .output(PortfolioSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePortfoliosPortfolioIdVideos: t.procedure
    .input(
      type({
        portfolio_id: 'number',
        'containing_uri?': 'string',
        'filter?': "'embeddable'",
        'filter_embeddable?': 'boolean',
        'page?': 'number',
        'per_page?': 'number',
        'sort?': "'alphabetical' | 'comments' | 'date' | 'default' | 'likes' | 'manual' | 'plays'",
      }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(type({ portfolio_id: 'number', video_id: 'number' }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMePortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(type({ portfolio_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMePortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(type({ portfolio_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePresets: t.procedure
    .input(type({ 'page?': 'number', 'per_page?': 'number' }))
    .output(type(PresetsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePresetsPresetId: t.procedure
    .input(type({ preset_id: 'number' }))
    .output(PresetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMePresetsPresetId: t.procedure
    .input(
      type({ preset_id: 'number', 'outro?': type("'nothing'").describe('Disable the outro.') }),
    )
    .output(PresetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePresetsPresetIdVideos: t.procedure
    .input(type({ preset_id: 'number', 'page?': 'number', 'per_page?': 'number' }))
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeProjects: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'sort?': "'date' | 'default' | 'modified_time' | 'name'",
      }),
    )
    .output(type(ProjectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeProjects: t.procedure
    .input(type({ name: type('string').describe('The name of the project.') }))
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeProjectsProjectId: t.procedure
    .input(type({ project_id: 'number' }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeProjectsProjectId: t.procedure
    .input(type({ project_id: 'number', 'should_delete_clips?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMeProjectsProjectId: t.procedure
    .input(
      type({ project_id: 'number', name: type('string').describe('The name of the project.') }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeProjectsProjectIdVideos: t.procedure
    .input(
      type({
        project_id: 'number',
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'sort?': "'alphabetical' | 'date' | 'default' | 'duration' | 'last_user_action_event_date'",
      }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeProjectsProjectIdVideos: t.procedure
    .input(type({ project_id: 'number', uris: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeProjectsProjectIdVideos: t.procedure
    .input(type({ project_id: 'number', 'should_delete_clips?': 'boolean', uris: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeProjectsProjectIdVideosVideoId: t.procedure
    .input(type({ project_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeProjectsProjectIdVideosVideoId: t.procedure
    .input(type({ project_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeVideos: t.procedure
    .input(
      type({
        'containing_uri?': 'string',
        'direction?': "'asc' | 'desc'",
        'filter?': "'app_only' | 'embeddable' | 'featured' | 'playable'",
        'filter_embeddable?': 'boolean',
        'filter_playable?': 'boolean',
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?':
          "'alphabetical' | 'comments' | 'date' | 'default' | 'duration' | 'last_user_action_event_date' | 'likes' | 'modified_time' | 'plays'",
      }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeVideos: t.procedure
    .input(
      type({
        'content_rating?': type('string[]').describe(
          'A list of values describing the content in this video. Find the full list in the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint.',
        ),
        'description?': type('string').describe('The description of the video.'),
        'embed?': type({
          'buttons?': type({
            'embed?': type('boolean').describe(
              'Whether to show the embed button on the embeddable player.',
            ),
            'fullscreen?': type('boolean').describe(
              'Whether to show the fullscreen button on the embeddable player.',
            ),
            'hd?': type('boolean').describe(
              'Whether to show the HD button on the embeddable player.',
            ),
            'like?': type('boolean').describe('Show or hide the Like button.'),
            'scaling?': type('boolean').describe(
              'Whether to show the scaling button on the embeddable player in fullscreen mode.',
            ),
            'share?': type('boolean').describe(
              'Whether to show the share button on the embeddable player.',
            ),
            'watchlater?': type('boolean').describe(
              'Whether to show the watch later button on the embeddable player.',
            ),
          }),
          'color?': type('string').describe('The main color of the embeddable player.'),
          'logos?': type({
            'custom?': type({
              'active?': type('boolean').describe(
                'Whether to show the active custom logo on the embeddable player.',
              ),
              'link?': type('string').describe(
                'The URL that loads when the user clicks the custom logo.',
              ),
              'sticky?': type('boolean').describe(
                'Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`).',
              ),
            }),
            'vimeo?': type('boolean').describe(
              'Whether to show the Vimeo logo on the embeddable player.',
            ),
          }),
          'playbar?': type('boolean').describe(
            'Whether to show the playbar on the embeddable player.',
          ),
          'title?': type({
            'name?': type("'hide' | 'show' | 'user'").describe(
              'How to handle the video title in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the video title.\n * `show` - Show the video title.\n * `user` - Enable the user to decide.\n',
            ),
            'owner?': type("'hide' | 'show' | 'user'").describe(
              'How to handle the owner information in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the owner info.\n * `show` - Show the owner info.\n * `user` - Enable the user to decide.\n',
            ),
            'portrait?': type("'hide' | 'show' | 'user'").describe(
              'How to handle the owner portrait in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the portrait.\n * `show` - Show the portrait.\n * `user` - Enable the user to decide.\n',
            ),
          }),
          'volume?': type('boolean').describe(
            'Whether to show the volume selector on the embeddable player.',
          ),
        }),
        'license?': type(
          "'by' | 'by-nc' | 'by-nc-nd' | 'by-nc-sa' | 'by-nd' | 'by-sa' | 'cc0'",
        ).describe('The Creative Commons license under which the video is offered.'),
        'locale?': type('string').describe(
          "The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.",
        ),
        'name?': type('string').describe('The title of the video.'),
        'password?': type('string').describe(
          'The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter.',
        ),
        'privacy?': type({
          'add?': type('boolean').describe(
            'Whether a user can add the video to an album, channel, or group.',
          ),
          'comments?': type("'anybody' | 'contacts' | 'nobody'").describe(
            'The privacy level required to comment on the video.',
          ),
          'download?': type('boolean').describe(
            'Whether a user can download the video. Not available to Vimeo Basic members.',
          ),
          'embed?': type("'private' | 'public' | 'whitelist'").describe(
            "The video's embed setting. Specify the `whitelist` value if you want to provide a list of all valid embed domains; see our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for more information.",
          ),
          'view?': type(
            "'anybody' | 'contacts' | 'disable' | 'nobody' | 'password' | 'unlisted' | 'users'",
          ).describe(
            "The video's privacy setting. When this value is `users`, `application/json` is the only valid content type. Also, Vimeo Basic members can't set this value to `disable` or `unlisted`.",
          ),
        }),
        'review_page?': type({
          'active?': type('boolean').describe('Whether to enable video review.'),
        }),
        'spatial?': type({
          'director_timeline?': type(
            type({
              pitch: type('number').describe(
                'The 360 director timeline pitch. This value must be between −90 and 90. Required only when **spatial.director_timeline** is defined.',
              ),
              'roll?': type('number').describe('The 360 director timeline roll.'),
              time_code: type('number').describe(
                'The 360 director timeline time code. Required only when **spatial.director_timeline** is defined.',
              ),
              yaw: type('number').describe(
                'The 360 director timeline yaw. This value must be between 0 and 360. Required only when **spatial.director_timeline** is defined.',
              ),
            }),
          )
            .array()
            .describe('An array representing the 360 director timeline.'),
          'field_of_view?': type('number').describe(
            'The 360 field of view. This value must be between 30 and 90. The default is 50.',
          ),
          'projection?': type(
            "'cubical' | 'cylindrical' | 'dome' | 'equirectangular' | 'pyramid'",
          ).describe('The 360 spatial projection.'),
          'stereo_format?': type("'left-right' | 'mono' | 'top-bottom'").describe(
            'The 360 spatial stereo format.',
          ),
        }),
        upload: type({
          approach: type("'post' | 'pull' | 'streaming' | 'tus'").describe('The upload approach.'),
          'link?': type('string').describe(
            'The public URL at which the video is hosted. The URL must be valid for at least 24 hours. Use this parameter when `approach` is `pull`.',
          ),
          'redirect_url?': type('string').describe(
            "The app's redirect URL. Use this parameter when `approach` is `post`.",
          ),
          'size?': type('string').describe('The size in bytes of the video to upload.'),
        }),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeVideosVideoId: t.procedure
    .input(type({ video_id: 'number' }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeWatchedVideos: t.procedure
    .input(type({ 'page?': 'number', 'per_page?': 'number' }))
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeWatchedVideos: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMeWatchedVideosVideoId: t.procedure.input(type({ video_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeWatchlater: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'filter?': "'embeddable'",
        'filter_embeddable?': 'boolean',
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'comments' | 'date' | 'duration' | 'likes' | 'plays'",
      }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeWatchlaterVideoId: t.procedure
    .input(type({ video_id: 'number' }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeWatchlaterVideoId: t.procedure.input(type({ video_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMeWatchlaterVideoId: t.procedure.input(type({ video_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
