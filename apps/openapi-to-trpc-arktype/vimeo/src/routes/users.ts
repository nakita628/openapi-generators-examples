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
  UploadAttemptSchema,
  UserSchema,
  VideoSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date' | 'followers' | 'relevant' | 'videos'",
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(type({ user_id: 'number' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserId: t.procedure
    .input(
      type({
        user_id: 'number',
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
  getUsersUserIdAlbums: t.procedure
    .input(
      type({
        user_id: 'number',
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
  postUsersUserIdAlbums: t.procedure
    .input(
      type({
        user_id: 'number',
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
  getUsersUserIdAlbumsAlbumId: t.procedure
    .input(type({ album_id: 'number', user_id: 'number' }))
    .output(AlbumSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumId: t.procedure
    .input(type({ album_id: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdAlbumsAlbumId: t.procedure
    .input(
      type({
        album_id: 'number',
        user_id: 'number',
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
  getUsersUserIdAlbumsAlbumIdCustomThumbnails: t.procedure
    .input(
      type({ album_id: 'number', user_id: 'number', 'page?': 'number', 'per_page?': 'number' }),
    )
    .output(type(PictureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAlbumsAlbumIdCustomThumbnails: t.procedure
    .input(type({ album_id: 'number', user_id: 'number' }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: t.procedure
    .input(type({ album_id: 'number', thumbnail_id: 'number', user_id: 'number' }))
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: t.procedure
    .input(type({ album_id: 'number', thumbnail_id: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: t.procedure
    .input(
      type({
        album_id: 'number',
        thumbnail_id: 'number',
        user_id: 'number',
        'active?': type('boolean').describe('Whether to make this the active album thumbnail.'),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdLogos: t.procedure
    .input(
      type({ album_id: 'number', user_id: 'number', 'page?': 'number', 'per_page?': 'number' }),
    )
    .output(type(PictureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAlbumsAlbumIdLogos: t.procedure
    .input(type({ album_id: 'number', user_id: 'number' }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdLogosLogoId: t.procedure
    .input(type({ album_id: 'number', logo_id: 'number', user_id: 'number' }))
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumIdLogosLogoId: t.procedure
    .input(type({ album_id: 'number', logo_id: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdAlbumsAlbumIdLogosLogoId: t.procedure
    .input(
      type({
        album_id: 'number',
        logo_id: 'number',
        user_id: 'number',
        'active?': type('boolean').describe('Whether to make this the active album logo.'),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdVideos: t.procedure
    .input(
      type({
        album_id: 'number',
        user_id: 'number',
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
  putUsersUserIdAlbumsAlbumIdVideos: t.procedure
    .input(
      type({
        album_id: 'number',
        user_id: 'number',
        videos: type('string').describe('A comma-separated list of video URIs.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdVideosVideoId: t.procedure
    .input(
      type({ album_id: 'number', user_id: 'number', video_id: 'number', 'password?': 'string' }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdAlbumsAlbumIdVideosVideoId: t.procedure
    .input(type({ album_id: 'number', user_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumIdVideosVideoId: t.procedure
    .input(type({ album_id: 'number', user_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail: t.procedure
    .input(
      type({
        album_id: 'number',
        user_id: 'number',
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
  getUsersUserIdAppearances: t.procedure
    .input(
      type({
        user_id: 'number',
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
  getUsersUserIdCategories: t.procedure
    .input(
      type({
        user_id: 'number',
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
  getUsersUserIdCategoriesCategory: t.procedure
    .input(type({ category: 'string', user_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdCategoriesCategory: t.procedure
    .input(type({ category: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdCategoriesCategory: t.procedure
    .input(type({ category: 'string', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdChannels: t.procedure
    .input(
      type({
        user_id: 'number',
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
  getUsersUserIdChannelsChannelId: t.procedure
    .input(type({ channel_id: 'number', user_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdChannelsChannelId: t.procedure
    .input(type({ channel_id: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdChannelsChannelId: t.procedure
    .input(type({ channel_id: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCustomlogos: t.procedure
    .input(type({ user_id: 'number' }))
    .output(type(PictureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdCustomlogos: t.procedure
    .input(type({ user_id: 'number' }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCustomlogosLogoId: t.procedure
    .input(type({ logo_id: 'number', user_id: 'number' }))
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFeed: t.procedure
    .input(
      type({
        user_id: 'number',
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
  getUsersUserIdFollowers: t.procedure
    .input(
      type({
        user_id: 'number',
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
  getUsersUserIdFollowing: t.procedure
    .input(
      type({
        user_id: 'number',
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
  postUsersUserIdFollowing: t.procedure
    .input(
      type({
        user_id: 'number',
        users: type('string[]').describe(
          'An array of user IDs for the authenticated user to follow.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowingFollowUserId: t.procedure
    .input(type({ follow_user_id: 'number', user_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdFollowingFollowUserId: t.procedure
    .input(type({ follow_user_id: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdFollowingFollowUserId: t.procedure
    .input(type({ follow_user_id: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGroups: t.procedure
    .input(
      type({
        user_id: 'number',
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
  getUsersUserIdGroupsGroupId: t.procedure
    .input(type({ group_id: 'number', user_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdGroupsGroupId: t.procedure
    .input(type({ group_id: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdGroupsGroupId: t.procedure
    .input(type({ group_id: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdLikes: t.procedure
    .input(
      type({
        user_id: 'number',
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
  getUsersUserIdLikesVideoId: t.procedure
    .input(type({ user_id: 'number', video_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdLikesVideoId: t.procedure
    .input(type({ user_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdLikesVideoId: t.procedure
    .input(type({ user_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOndemandPages: t.procedure
    .input(
      type({
        user_id: 'number',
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
  postUsersUserIdOndemandPages: t.procedure
    .input(
      type({
        user_id: 'number',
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
  getUsersUserIdOndemandPurchases: t.procedure
    .input(type({ user_id: 'number' }))
    .output(OnDemandPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPictures: t.procedure
    .input(type({ user_id: 'number', 'page?': 'number', 'per_page?': 'number' }))
    .output(type(PictureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPictures: t.procedure
    .input(type({ user_id: 'number' }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPicturesPortraitsetId: t.procedure
    .input(type({ portraitset_id: 'number', user_id: 'number' }))
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPicturesPortraitsetId: t.procedure
    .input(type({ portraitset_id: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPicturesPortraitsetId: t.procedure
    .input(
      type({
        portraitset_id: 'number',
        user_id: 'number',
        'active?': type('boolean').describe(
          "Whether the picture is the authenticated user's active portrait.",
        ),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPortfolios: t.procedure
    .input(
      type({
        user_id: 'number',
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
  getUsersUserIdPortfoliosPortfolioId: t.procedure
    .input(type({ portfolio_id: 'number', user_id: 'number' }))
    .output(PortfolioSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPortfoliosPortfolioIdVideos: t.procedure
    .input(
      type({
        portfolio_id: 'number',
        user_id: 'number',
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
  getUsersUserIdPortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(type({ portfolio_id: 'number', user_id: 'number', video_id: 'number' }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdPortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(type({ portfolio_id: 'number', user_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(type({ portfolio_id: 'number', user_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPresets: t.procedure
    .input(type({ user_id: 'number', 'page?': 'number', 'per_page?': 'number' }))
    .output(type(PresetsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPresetsPresetId: t.procedure
    .input(type({ preset_id: 'number', user_id: 'number' }))
    .output(PresetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPresetsPresetId: t.procedure
    .input(
      type({
        preset_id: 'number',
        user_id: 'number',
        'outro?': type("'nothing'").describe('Disable the outro.'),
      }),
    )
    .output(PresetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPresetsPresetIdVideos: t.procedure
    .input(
      type({ preset_id: 'number', user_id: 'number', 'page?': 'number', 'per_page?': 'number' }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdProjects: t.procedure
    .input(
      type({
        user_id: 'number',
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
  postUsersUserIdProjects: t.procedure
    .input(type({ user_id: 'number', name: type('string').describe('The name of the project.') }))
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdProjectsProjectId: t.procedure
    .input(type({ project_id: 'number', user_id: 'number' }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdProjectsProjectId: t.procedure
    .input(type({ project_id: 'number', user_id: 'number', 'should_delete_clips?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdProjectsProjectId: t.procedure
    .input(
      type({
        project_id: 'number',
        user_id: 'number',
        name: type('string').describe('The name of the project.'),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdProjectsProjectIdVideos: t.procedure
    .input(
      type({
        project_id: 'number',
        user_id: 'number',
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
  putUsersUserIdProjectsProjectIdVideos: t.procedure
    .input(type({ project_id: 'number', user_id: 'number', uris: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdProjectsProjectIdVideos: t.procedure
    .input(
      type({
        project_id: 'number',
        user_id: 'number',
        'should_delete_clips?': 'boolean',
        uris: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdProjectsProjectIdVideosVideoId: t.procedure
    .input(type({ project_id: 'number', user_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdProjectsProjectIdVideosVideoId: t.procedure
    .input(type({ project_id: 'number', user_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdUploadsUploadId: t.procedure
    .input(type({ upload_id: 'number', user_id: 'number' }))
    .output(UploadAttemptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdUploadsUploadId: t.procedure
    .input(
      type({
        upload_id: 'number',
        user_id: 'number',
        signature: 'string',
        video_file_id: 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdVideos: t.procedure
    .input(
      type({
        user_id: 'number',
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
  postUsersUserIdVideos: t.procedure
    .input(
      type({
        user_id: 'number',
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
  getUsersUserIdVideosVideoId: t.procedure
    .input(type({ user_id: 'number', video_id: 'number' }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdWatchlater: t.procedure
    .input(
      type({
        user_id: 'number',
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
  getUsersUserIdWatchlaterVideoId: t.procedure
    .input(type({ user_id: 'number', video_id: 'number' }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdWatchlaterVideoId: t.procedure
    .input(type({ user_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdWatchlaterVideoId: t.procedure
    .input(type({ user_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
