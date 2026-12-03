import { t, type UnwrapSchema } from 'elysia'
import { AlbumSchema, ProjectSchema, VideoSchema } from '../../components/schemas'

export const UsersModel = {
  search_usersQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'date', 'followers', 'relevant', 'videos'], {
        default: undefined,
      }),
    ),
  }),
  get_userParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  edit_userParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_albumsParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_albumsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'date', 'duration', 'videos'], { default: undefined }),
    ),
  }),
  get_albumsResponse200: t.Array(AlbumSchema),
  create_albumParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_albumParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    user_id: t.Number({ example: 152184 }),
  }),
  delete_albumParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    user_id: t.Number({ example: 152184 }),
  }),
  edit_albumParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_album_custom_thumbsParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_album_custom_thumbsQuery: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  create_album_custom_thumbParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_album_custom_thumbnailParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    thumbnail_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  delete_album_custom_thumbnailParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    thumbnail_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  replace_album_custom_thumbParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    thumbnail_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_album_logosParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_album_logosQuery: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  create_album_logoParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_album_logoParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    logo_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  delete_album_logoParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    logo_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  replace_album_logoParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    logo_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_album_videosParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_album_videosQuery: t.Object({
    containing_uri: t.Optional(t.String({ example: '/videos/258684937' })),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.Literal('embeddable')),
    filter_embeddable: t.Optional(t.Boolean({ example: 'true' })),
    page: t.Optional(t.Number({ example: 1 })),
    password: t.Optional(t.String({ example: 'hunter1' })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'alphabetical',
          'comments',
          'date',
          'default',
          'duration',
          'likes',
          'manual',
          'modified_time',
          'plays',
        ],
        { default: undefined },
      ),
    ),
    weak_search: t.Optional(t.Boolean({ example: 'false' })),
  }),
  replace_videos_in_albumParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    user_id: t.Number({ example: 152184 }),
  }),
  replace_videos_in_albumBody: t.Object({
    videos: t.String({
      example: '/videos/258684937,/videos/273576296',
      description: 'A comma-separated list of video URIs.',
    }),
  }),
  get_album_videoParams: t.Object({
    album_id: t.Number({ example: 3706071 }),
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 196367152 }),
  }),
  get_album_videoQuery: t.Object({ password: t.Optional(t.String({ example: 'hunter1' })) }),
  add_video_to_albumParams: t.Object({
    album_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 196367152 }),
  }),
  remove_video_from_albumParams: t.Object({
    album_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 196367152 }),
  }),
  set_video_as_album_thumbnailParams: t.Object({
    album_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 196367152 }),
  }),
  set_video_as_album_thumbnailBody: t.Object({
    time_code: t.Optional(
      t.Number({
        example: 300,
        description: 'The video frame time in seconds to use as the album thumbnail.',
      }),
    ),
  }),
  get_appearancesParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_appearancesQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.Literal('embeddable')),
    filter_embeddable: t.Optional(t.Boolean({ example: 'true' })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'], {
        default: undefined,
      }),
    ),
  }),
  get_category_subscriptionsParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_category_subscriptionsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(t.UnionEnum(['alphabetical', 'date', 'name'], { default: undefined })),
  }),
  check_if_user_subscribed_to_categoryParams: t.Object({
    category: t.String({ example: 'animation' }),
    user_id: t.Number({ example: 152184 }),
  }),
  subscribe_to_categoryParams: t.Object({
    category: t.Number({ example: 0 }),
    user_id: t.Number({ example: 152184 }),
  }),
  unsubscribe_from_categoryParams: t.Object({
    category: t.String({ example: 'animation' }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_channel_subscriptionsParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_channel_subscriptionsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.Literal('moderated')),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'date', 'followers', 'videos'], { default: undefined }),
    ),
  }),
  check_if_user_subscribed_to_channelParams: t.Object({
    channel_id: t.Number({ example: 927 }),
    user_id: t.Number({ example: 152184 }),
  }),
  subscribe_to_channelParams: t.Object({
    channel_id: t.Number({ example: 927 }),
    user_id: t.Number({ example: 152184 }),
  }),
  unsubscribe_from_channelParams: t.Object({
    channel_id: t.Number({ example: 927 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_custom_logosParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  create_custom_logoParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_custom_logoParams: t.Object({
    logo_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_feedParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_feedQuery: t.Object({
    offset: t.Optional(t.String({ example: '280' })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    type: t.Optional(
      t.UnionEnum(
        [
          'appears',
          'category_featured',
          'channel',
          'facebook_feed',
          'following',
          'group',
          'likes',
          'ondemand_publish',
          'share',
          'tagged_with',
          'twitter_timeline',
          'uploads',
        ],
        { default: undefined },
      ),
    ),
  }),
  get_followersParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_followersQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(t.UnionEnum(['alphabetical', 'date'], { default: undefined })),
  }),
  get_user_followingParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_user_followingQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.Literal('online')),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(t.UnionEnum(['alphabetical', 'date'], { default: undefined })),
  }),
  follow_usersParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  follow_usersBody: t.Object({
    users: t.Array(t.String(), {
      description: 'An array of user URIs for the list of users to follow.',
    }),
  }),
  check_if_user_is_followingParams: t.Object({
    follow_user_id: t.Number({ example: 3766357 }),
    user_id: t.Number({ example: 152184 }),
  }),
  follow_userParams: t.Object({
    follow_user_id: t.Number({ example: 3766357 }),
    user_id: t.Number({ example: 152184 }),
  }),
  unfollow_userParams: t.Object({
    follow_user_id: t.Number({ example: 3766357 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_user_groupsParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_user_groupsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.Literal('moderated')),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'date', 'members', 'videos'], { default: undefined }),
    ),
  }),
  check_if_user_joined_groupParams: t.Object({
    group_id: t.Number({ example: 1108 }),
    user_id: t.Number({ example: 152184 }),
  }),
  join_groupParams: t.Object({
    group_id: t.Number({ example: 1108 }),
    user_id: t.Number({ example: 152184 }),
  }),
  leave_groupParams: t.Object({
    group_id: t.Number({ example: 1108 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_likesParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_likesQuery: t.Object({
    filter: t.Optional(t.Literal('embeddable')),
    filter_embeddable: t.Optional(t.Boolean({ example: 'true' })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'], {
        default: undefined,
      }),
    ),
  }),
  check_if_user_liked_videoParams: t.Object({
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  like_videoParams: t.Object({
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  unlike_videoParams: t.Object({
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_user_vodsParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_user_vodsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.UnionEnum(['film', 'series'], { default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(
      t.UnionEnum(
        ['added', 'alphabetical', 'date', 'modified_time', 'name', 'publish.time', 'rating'],
        { default: undefined },
      ),
    ),
  }),
  create_vodParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  create_vodBody: t.Object({
    accepted_currencies: t.Optional(
      t.UnionEnum(
        ['AUD', 'CAD', 'CHF', 'DKK', 'EUR', 'GBP', 'JPY', 'KRW', 'NOK', 'PLN', 'SEK', 'USD'],
        {
          description:
            'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
          default: undefined,
        },
      ),
    ),
    buy: t.Optional(
      t.Object({
        active: t.Optional(
          t.Boolean({
            example: 'true',
            description: 'Whether the Buy action is active. *Required if `rent.active` is false.',
          }),
        ),
        download: t.Optional(
          t.Boolean({
            example: 'true',
            description:
              'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
          }),
        ),
        price: t.Optional(
          t.Object({
            AUD: t.Optional(
              t.Number({ example: 2.99, description: 'The purchase price of this video in AUD.' }),
            ),
            CAD: t.Optional(
              t.Number({ example: 2.99, description: 'The purchase price of this video in CAD.' }),
            ),
            CHF: t.Optional(
              t.Number({ example: 2.99, description: 'The purchase price of this video in CHF.' }),
            ),
            DKK: t.Optional(
              t.Number({ example: 2.99, description: 'The purchase price of this video in DKK.' }),
            ),
            EUR: t.Optional(
              t.Number({ example: 2.99, description: 'The purchase price of this video in EUR.' }),
            ),
            GBP: t.Optional(
              t.Number({ example: 2.99, description: 'The purchase price of this video in GBP.' }),
            ),
            JPY: t.Optional(
              t.Number({ example: 2.99, description: 'The purchase price of this video in JPY.' }),
            ),
            KRW: t.Optional(
              t.Number({ example: 2.99, description: 'The purchase price of this video in KRW.' }),
            ),
            NOK: t.Optional(
              t.Number({ example: 2.99, description: 'The purchase price of this video in NOK.' }),
            ),
            PLN: t.Optional(
              t.Number({ example: 2.99, description: 'The purchase price of this video in PLN.' }),
            ),
            SEK: t.Optional(
              t.Number({ example: 2.99, description: 'The purchase price of this video in SEK.' }),
            ),
            USD: t.Optional(
              t.Number({
                example: 2.99,
                description:
                  'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
              }),
            ),
          }),
        ),
      }),
    ),
    content_rating: t.UnionEnum(['drugs', 'language', 'nudity', 'safe', 'unrated', 'violence'], {
      description:
        'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
      default: undefined,
    }),
    description: t.String({
      example: 'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
      description: 'The description of the On Demand page.',
    }),
    domain_link: t.Optional(
      t.String({
        example: 'https://example.com',
        description: 'The custom domain of the On Demand page.',
      }),
    ),
    episodes: t.Optional(
      t.Object({
        buy: t.Optional(
          t.Object({
            active: t.Optional(
              t.Boolean({ example: 'true', description: 'Whether episodes can be bought.' }),
            ),
            download: t.Optional(
              t.Boolean({
                example: 'true',
                description:
                  'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
              }),
            ),
            price: t.Optional(
              t.Object({
                USD: t.Optional(
                  t.Number({
                    example: 1.99,
                    description:
                      'The purchase price per episode. *Required if `episodes.buy.active` is true.',
                  }),
                ),
              }),
            ),
          }),
        ),
        rent: t.Optional(
          t.Object({
            active: t.Optional(
              t.Boolean({ example: 'true', description: 'Whether episodes can be rented' }),
            ),
            period: t.Optional(
              t.UnionEnum(
                [
                  '1 week',
                  '1 year',
                  '24 hour',
                  '3 month',
                  '30 day',
                  '48 hour',
                  '6 month',
                  '72 hour',
                ],
                {
                  description: 'The period in which this episode can be rented for.',
                  default: undefined,
                },
              ),
            ),
            price: t.Optional(
              t.Object({
                USD: t.Optional(
                  t.Number({
                    example: 0.99,
                    description:
                      'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
                  }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    link: t.Optional(
      t.String({
        example: 'darbyforever',
        description: "The custom string to use in this On Demand page's Vimeo URL.",
      }),
    ),
    name: t.String({ example: 'Darby Forever', description: 'The name of the On Demand page.' }),
    rent: t.Optional(
      t.Object({
        active: t.Optional(
          t.Boolean({
            example: 'true',
            description: 'Whether the video can be rented. *Required if `buy.active` is false.',
          }),
        ),
        period: t.Optional(
          t.UnionEnum(
            ['1 week', '1 year', '24 hour', '3 month', '30 day', '48 hour', '6 month', '72 hour'],
            { description: 'The period in which this can be rented for.', default: undefined },
          ),
        ),
        price: t.Optional(
          t.Object({
            AUD: t.Optional(
              t.Number({ example: 0.99, description: 'The rental price of this video in AUD.' }),
            ),
            CAD: t.Optional(
              t.Number({ example: 0.99, description: 'The rental price of this video in CAD.' }),
            ),
            CHF: t.Optional(
              t.Number({ example: 0.99, description: 'The rental price of this video in CHF.' }),
            ),
            DKK: t.Optional(
              t.Number({ example: 0.99, description: 'The rental price of this video in DKK.' }),
            ),
            EUR: t.Optional(
              t.Number({ example: 0.99, description: 'The rental price of this video in EUR.' }),
            ),
            GBP: t.Optional(
              t.Number({ example: 0.99, description: 'The rental price of this video in GBP.' }),
            ),
            JPY: t.Optional(
              t.Number({ example: 0.99, description: 'The rental price of this video in JPY.' }),
            ),
            KRW: t.Optional(
              t.Number({ example: 0.99, description: 'The rental price of this video in KRW.' }),
            ),
            NOK: t.Optional(
              t.Number({ example: 0.99, description: 'The rental price of this video in NOK.' }),
            ),
            PLN: t.Optional(
              t.Number({ example: 0.99, description: 'The rental price of this video in PLN.' }),
            ),
            SEK: t.Optional(
              t.Number({ example: 0.99, description: 'The rental price of this video in SEK.' }),
            ),
            USD: t.Optional(
              t.Number({
                example: 0.99,
                description:
                  'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
              }),
            ),
          }),
        ),
      }),
    ),
    subscription: t.Optional(
      t.Object({
        monthly: t.Optional(
          t.Object({
            active: t.Optional(
              t.Boolean({
                example: 'true',
                description:
                  'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
              }),
            ),
            price: t.Optional(
              t.Object({
                USD: t.Optional(
                  t.Number({
                    example: 9.99,
                    description:
                      'The monthly subscription price in USD. *Required if `subscription.active` is true.',
                  }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.UnionEnum(['film', 'series'], {
      description: 'The type of On Demand page.',
      default: undefined,
    }),
  }),
  check_if_vod_was_purchasedParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_picturesParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_picturesQuery: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  create_pictureParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_pictureParams: t.Object({
    portraitset_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  delete_pictureParams: t.Object({
    portraitset_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  edit_pictureParams: t.Object({
    portraitset_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_portfoliosParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_portfoliosQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(t.UnionEnum(['alphabetical', 'date'], { default: undefined })),
  }),
  get_portfolioParams: t.Object({
    portfolio_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_portfolio_videosParams: t.Object({
    portfolio_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_portfolio_videosQuery: t.Object({
    containing_uri: t.Optional(t.String({ example: '/videos/258684937' })),
    filter: t.Optional(t.Literal('embeddable')),
    filter_embeddable: t.Optional(t.Boolean({ example: 'true' })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'comments', 'date', 'default', 'likes', 'manual', 'plays'], {
        default: undefined,
      }),
    ),
  }),
  get_portfolio_videoParams: t.Object({
    portfolio_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  add_video_to_portfolioParams: t.Object({
    portfolio_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  delete_video_from_portfolioParams: t.Object({
    portfolio_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_embed_presetsParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_embed_presetsQuery: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  get_embed_presetParams: t.Object({
    preset_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  edit_embed_presetParams: t.Object({
    preset_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_embed_preset_videosParams: t.Object({
    preset_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_embed_preset_videosQuery: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  get_projectsParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_projectsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(
      t.UnionEnum(['date', 'default', 'modified_time', 'name'], { default: undefined }),
    ),
  }),
  get_projectsResponse200: t.Array(ProjectSchema),
  create_projectParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  create_projectBody: t.Object({
    name: t.String({ example: 'Rough cuts', description: 'The name of the project.' }),
  }),
  get_projectParams: t.Object({
    project_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  delete_projectParams: t.Object({
    project_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  delete_projectQuery: t.Object({
    should_delete_clips: t.Optional(t.Boolean({ example: 'true' })),
  }),
  edit_projectParams: t.Object({
    project_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  edit_projectBody: t.Object({
    name: t.String({ example: 'Rough cuts', description: 'The name of the project.' }),
  }),
  get_project_videosParams: t.Object({
    project_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_project_videosQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'date', 'default', 'duration', 'last_user_action_event_date'], {
        default: undefined,
      }),
    ),
  }),
  get_project_videosResponse200: t.Array(VideoSchema),
  add_videos_to_projectParams: t.Object({
    project_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  add_videos_to_projectQuery: t.Object({
    uris: t.String({ example: '/videos/258684937,/videos/273576296' }),
  }),
  remove_videos_from_projectParams: t.Object({
    project_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  remove_videos_from_projectQuery: t.Object({
    should_delete_clips: t.Optional(t.Boolean({ example: 'false' })),
    uris: t.String({ example: '/videos/258684937,/videos/273576296' }),
  }),
  add_video_to_projectParams: t.Object({
    project_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  remove_video_from_projectParams: t.Object({
    project_id: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_upload_attemptParams: t.Object({
    upload: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  complete_streaming_uploadParams: t.Object({
    upload: t.Number({ example: 12345 }),
    user_id: t.Number({ example: 152184 }),
  }),
  complete_streaming_uploadQuery: t.Object({
    signature: t.String({ example: 'cd89a20adde7a608f3331e71c37bdfa087bacbf3' }),
    video_file_id: t.Number({ example: 1234 }),
  }),
  get_videosParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_videosQuery: t.Object({
    containing_uri: t.Optional(t.String({ example: '/videos/258684937' })),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(
      t.UnionEnum(['app_only', 'embeddable', 'featured', 'playable'], { default: undefined }),
    ),
    filter_embeddable: t.Optional(t.Boolean({ example: 'true' })),
    filter_playable: t.Optional(t.Boolean({ example: 'true' })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'alphabetical',
          'comments',
          'date',
          'default',
          'duration',
          'last_user_action_event_date',
          'likes',
          'modified_time',
          'plays',
        ],
        { default: undefined },
      ),
    ),
  }),
  upload_videoParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  check_if_user_owns_videoParams: t.Object({
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_watch_later_queueParams: t.Object({ user_id: t.Number({ example: 152184 }) }),
  get_watch_later_queueQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.Literal('embeddable')),
    filter_embeddable: t.Optional(t.Boolean({ example: 'true' })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'], {
        default: undefined,
      }),
    ),
  }),
  check_watch_later_queueParams: t.Object({
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  add_video_to_watch_laterParams: t.Object({
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  delete_video_from_watch_laterParams: t.Object({
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 258684937 }),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
