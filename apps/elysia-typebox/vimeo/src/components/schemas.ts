import { t } from 'elysia'

export const PictureSchema = t.Object(
  {
    active: t.Boolean({
      example: true,
      description: 'Whether this picture is the active picture for its parent resource.',
    }),
    link: t.Optional(
      t.String({
        description:
          'The upload URL for the picture. This field appears when you create the picture resource for the first time.',
      }),
    ),
    resource_key: t.String({
      example: 'dc724af18fbdd4e59189f5fe768a5f8311527050',
      description: "The picture's resource key string.",
    }),
    sizes: t.Array(
      t.Object({
        height: t.Union([
          t.Number({ example: 720, description: 'The height of the image.' }),
          t.Null(),
        ]),
        link: t.String({
          example: 'https://i.vimeocdn.com/video/581495283_1280x720.jpg?r=pad',
          description: 'The direct link to the image.',
        }),
        link_with_play_button: t.Optional(
          t.String({
            example:
              'https://i.vimeocdn.com/filter/overlay?src0=https%3A%2F%2Fi.vimeocdn.com%2Fvideo%2F581495283_1280x720.jpg&src1=http%3A%2F%2Ff.vimeocdn.com%2Fp%2Fimages%2Fcrawler_play.png',
            description: 'The direct link to the image with a play button overlay.',
          }),
        ),
        width: t.Number({ example: 1280, description: 'The width of the image.' }),
      }),
      { description: 'An array containing reference information about all available image files.' },
    ),
    type: t.UnionEnum(['caution', 'custom', 'default'], {
      example: 'caution',
      description:
        'The type of the picture:\n\nOption descriptions:\n * `caution` - An image that is appropriate for all ages.\n * `custom` - A custom image for the video.\n * `default` - The default image for the video.\n',
      default: undefined,
    }),
    uri: t.String({ example: '/users/152184/pictures/12345', description: "The picture's URI." }),
  },
  { title: 'Picture' },
)

export const CategorySchema = t.Object(
  {
    icon: t.Optional(PictureSchema),
    last_video_featured_time: t.String({
      example: '2017-05-17T17:46:09+00:00',
      description: 'The last time, in ISO 8601 format, that a video was featured.',
    }),
    link: t.String({
      example: 'https://vimeo.com/categories/animation',
      description: 'The URL to access the category in a browser.',
    }),
    metadata: t.Object(
      {
        connections: t.Object(
          {
            channels: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 90,
                  description: 'The total number of channels on this connection.',
                }),
                uri: t.String({
                  example: '/categories/animation/channels',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the channels related to this category.' },
            ),
            groups: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 15,
                  description: 'The total number of groups on this connection.',
                }),
                uri: t.String({
                  example: '/categories/animation/groups',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the groups related to this category.' },
            ),
            users: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 140,
                  description: 'The total number of users on this connection.',
                }),
                uri: t.String({
                  example: '/categories/animation/videos',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the users related to this category.' },
            ),
            videos: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 960,
                  description: 'The total number of videos on this connection.',
                }),
                uri: t.String({
                  example: '/categories/animation/videos',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the videos related to this category.' },
            ),
          },
          { description: 'A collection of information that is connected to this resource.' },
        ),
        interactions: t.Object(
          {
            follow: t.Object(
              {
                added: t.Boolean({
                  example: true,
                  description: 'Whether the authenticated user has followed this category.',
                }),
                added_time: t.Union([
                  t.String({
                    example: '2017-05-17T17:46:09+00:00',
                    description:
                      "The time in ISO 8601 format that the user followed this category, or the null value if the user hasn't followed this category.",
                  }),
                  t.Null(),
                ]),
                uri: t.String({
                  example: '/users/152184/categories/animation',
                  description:
                    'The URI for following or unfollowing this category: PUT to this URI to follow the category, or DELETE to this URI to unfollow the category.',
                }),
              },
              {
                description:
                  'An action indicating if the authenticated user has followed this category.',
              },
            ),
          },
          { description: 'The permissible actions related to the category.' },
        ),
      },
      { description: 'Metadata about the category.' },
    ),
    name: t.String({
      example: 'Animation',
      description: 'The display name that identifies the category.',
    }),
    parent: t.Union([
      t.Object(
        {
          link: t.String({
            example: 'https://vimeo.com/categories/animation',
            description: 'The URL to access the parent category in a browser.',
          }),
          name: t.String({
            example: 'Animation',
            description: 'The display name that identifies the parent category.',
          }),
          uri: t.String({
            example: '/categories/animation',
            description: 'The unique identifier to access the parent of this category resource.',
          }),
        },
        {
          description:
            "The container of this category's parent category, if the current category is a subcategory.",
        },
      ),
      t.Null(),
    ]),
    pictures: PictureSchema,
    resource_key: t.String({
      example: 'e5595241643259c658ed6c85ca82985a6341edc7',
      description: 'The resource key of the category.',
    }),
    subcategories: t.Optional(
      t.Array(
        t.Object({
          link: t.String({
            example: 'https://vimeo.com/categories/animation/2d/videos',
            description: 'The URL to access the subcategory in a browser.',
          }),
          name: t.String({
            example: '2D',
            description: 'The display name that identifies the subcategory.',
          }),
          uri: t.String({
            example: '/categories/animation/subcategories/2d',
            description: 'The unique identifier to access the subcategory resource.',
          }),
        }),
        {
          description:
            'All the subcategories that belong to this category, if the current category is a top-level parent.',
        },
      ),
    ),
    top_level: t.Boolean({
      example: true,
      description: "Whether the category isn't a subcategory of another category.",
    }),
    uri: t.String({
      example: '/categories/animation',
      description: 'The unique identifier to access the category resource.',
    }),
  },
  { title: 'Category' },
)

export const TagSchema = t.Object(
  {
    canonical: t.String({ example: 'awesome', description: 'The normalized canonical tag name.' }),
    metadata: t.Object(
      {
        connections: t.Object(
          {
            videos: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 34371,
                  description: 'The total number of videos on this connection.',
                }),
                uri: t.String({
                  example: '/tags/awesome/videos',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the videos related to this tag.' },
            ),
          },
          { description: 'A collection of information that is connected to this resource.' },
        ),
      },
      { description: 'Metadata about the group.' },
    ),
    name: t.String({ example: 'awesome', description: 'The tag value.' }),
    resource_key: t.String({
      example: 'bac1033deba2310ebba2caec33c23e4beea67aba',
      description: "The tag's resource key string.",
    }),
    uri: t.String({
      example: '/videos/258684937/tags/awesome',
      description: 'The canonical relative URI of the tag.',
    }),
  },
  { title: 'Tag' },
)

export const UserSchema = t.Object(
  {
    account: t.UnionEnum(
      [
        'basic',
        'business',
        'live_business',
        'live_premium',
        'live_pro',
        'plus',
        'pro',
        'pro_unlimited',
        'producer',
      ],
      {
        example: 'basic',
        description:
          "The user's account type:\n\nOption descriptions:\n * `basic` - The user has a Vimeo Basic subscription.\n * `business` - The user has a Vimeo Business subscription.\n * `live_business` - The user has a Vimeo Business Live subscription.\n * `live_premium` - The user has a Vimeo Premium subscription.\n * `live_pro` - The user has a Vimeo PRO Live subscription.\n * `plus` - The user has a Vimeo Plus subscription.\n * `pro` - The user has a Vimeo Pro subscription.\n * `pro_unlimited` - The user has a Vimeo PRO Unlimited subscription.\n * `producer` - The user has a Vimeo Producer subscription.\n",
        default: undefined,
      },
    ),
    bio: t.Union([
      t.String({
        example: 'This is where you will find videos and news updates from the staff.',
        description: "The user's bio.",
      }),
      t.Null(),
    ]),
    content_filter: t.Optional(
      t.UnionEnum(['drugs', 'language', 'nudity', 'safe', 'unrated', 'violence'], {
        example: 'drugs',
        description:
          "The user's content filters:\n\nOption descriptions:\n * `drugs` - Drugs or alcohol use.\n * `language` - Profanity or sexually suggestive content.\n * `nudity` - Nudity.\n * `safe` - Suitable for all audiences.\n * `unrated` - No rating.\n * `violence` - Violent or graphic content.\n",
        default: undefined,
      }),
    ),
    created_time: t.String({
      example: '2007-01-18T16:40:11+00:00',
      description: 'The time in ISO 8601 format when the user account was created.',
    }),
    email: t.Optional(
      t.String({
        example: 'user@example.com',
        description:
          "The user's email address. This data requires a bearer token with the `email` scope.",
      }),
    ),
    link: t.String({
      example: 'https://vimeo.com/staff',
      description: "The absolute URL of this user's profile page.",
    }),
    location: t.Union([
      t.String({ example: 'New York City', description: "The user's location." }),
      t.Null(),
    ]),
    metadata: t.Object(
      {
        connections: t.Object(
          {
            albums: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 3,
                  description: 'The total number of albums on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/albums',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the albums created by this user.' },
            ),
            appearances: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 6,
                  description: 'The total number of appearances on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/appearances',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the appearances of this user in other videos.' },
            ),
            block: t.Object(
              {
                options: t.Array(t.String(), {
                  description:
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                }),
                total: t.Number({
                  example: 73,
                  description:
                    'The total number of blocked users on this connection. This data requires a bearer token with the `private` scope.',
                }),
                uri: t.String({
                  example: '/me/block',
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                }),
              },
              {
                description:
                  'Information on the users that the current user has blocked. This data requires a bearer token with the `private` scope.',
              },
            ),
            categories: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 5,
                  description: 'The total number of categories on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/categories',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: "Information about this user's followed categories." },
            ),
            channels: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 4,
                  description: 'The total number of channels on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/channels',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: "Information about this user's subscribed channels." },
            ),
            feed: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                uri: t.String({
                  example: '/users/152184/feed',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: "Information about this user's feed." },
            ),
            folders: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 9,
                  description: 'The total number of folders on this connection.',
                }),
                uri: t.String({
                  example: '/me/folders',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: "Information about this user's folders." },
            ),
            followers: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 12,
                  description: 'The total number of followers on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/followers',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: "Information about the user's followers." },
            ),
            following: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 47,
                  description: 'The total number of users on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/following',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the users that the current user is following.' },
            ),
            groups: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 2,
                  description: 'The total number of groups on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/groups',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the groups created by this user.' },
            ),
            likes: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 300,
                  description: 'The total number of likes on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/likes',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the videos that this user has liked.' },
            ),
            moderated_channels: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 1,
                  description: 'The total number of channels on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/channels?filter=moderated',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the channels that this user moderates.' },
            ),
            pictures: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 3,
                  description: 'The total number of pictures on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/pictures',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: "Information about this user's portraits." },
            ),
            portfolios: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 5,
                  description: 'The total number of portfolios on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/portfolios',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: "Information about this user's portfolios." },
            ),
            recommended_channels: t.Object(
              {
                options: t.Array(t.String(), {
                  description:
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                }),
                total: t.Number({
                  example: 4,
                  description:
                    'The total number of channels on this connection. This data requires a bearer token with the `private` scope.',
                }),
                uri: t.String({
                  example: '/me/recommendations/channels',
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                }),
              },
              {
                description:
                  'A collection of recommended channels for the current user to follow. This data requires a bearer token with the `private` scope.',
              },
            ),
            recommended_users: t.Object(
              {
                options: t.Array(t.String(), {
                  description:
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                }),
                total: t.Number({
                  example: 6,
                  description:
                    'The total number of users on this connection. This data requires a bearer token with the `private` scope.',
                }),
                uri: t.String({
                  example: '/me/recommendations/users',
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                }),
              },
              {
                description:
                  'A Collection of recommended users for the current user to follow. This data requires a bearer token with the `private` scope.',
              },
            ),
            shared: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 15,
                  description: 'The total number of videos on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/shared/videos',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the videos that have been shared with this user.' },
            ),
            videos: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 36,
                  description: 'The total number of videos on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/videos',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the videos uploaded by this user.' },
            ),
            watched_videos: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 322,
                  description: 'The total number of videos on this connection.',
                }),
                uri: t.String({
                  example: '/me/watched/videos',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the videos that this user has watched.' },
            ),
            watchlater: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 14,
                  description: 'The total number of videos on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/watchlater',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the videos that this user wants to watch later.' },
            ),
          },
          { description: 'The list of resource URIs related to the user.' },
        ),
        interactions: t.Object({
          add_privacy_user: t.Optional(
            t.Object({
              options: t.Optional(
                t.Array(t.String(), {
                  description:
                    'An array of the HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                }),
              ),
              uri: t.Optional(
                t.String({
                  example: '/channels/152184/privacy/users',
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                }),
              ),
            }),
          ),
          block: t.Object(
            {
              added: t.Boolean({
                example: true,
                description: 'Whether a user is blocking the current user.',
              }),
              added_time: t.Union([
                t.String({
                  example: '2017-05-16T15:05:43+00:00',
                  description:
                    'The time in ISO 8601 format when the block occurred, or the null value if no block exists.',
                }),
                t.Null(),
              ]),
              options: t.Array(t.String(), {
                description: 'An array of the HTTP methods permitted on this URI.',
              }),
              uri: t.String({
                example: '/me/block/3766357',
                description: 'The URI to block or unblock the user.',
              }),
            },
            { description: 'Information related to the block status of this user.' },
          ),
          follow: t.Object(
            {
              added: t.Boolean({
                example: true,
                description: 'Whether a user is following the current user.',
              }),
              options: t.Array(t.String(), {
                description: 'An array of the HTTP methods permitted on this URI.',
              }),
              uri: t.String({
                example: '/users/152184/following/3766357',
                description: 'The URI to follow the user.',
              }),
            },
            { description: 'Information related to the followed status of this user.' },
          ),
          report: t.Object(
            {
              options: t.Array(t.String(), {
                description: 'An array of the HTTP methods permitted on this URI.',
              }),
              reason: t.Array(t.String(), {
                description: 'List of valid reasons for reporting a video.',
              }),
              uri: t.String({
                example: '/users/152184/report',
                description: 'The API URI that resolves to the connection data.',
              }),
            },
            { description: 'Information regarding where and how to report a user.' },
          ),
        }),
      },
      { description: "The user's metadata." },
    ),
    name: t.String({ example: 'Vimeo Staff', description: "The user's display name." }),
    pictures: PictureSchema,
    preferences: t.Optional(
      t.Object({
        videos: t.Optional(
          t.Object({
            privacy: t.Optional(
              t.Object({
                add: t.Optional(
                  t.Boolean({
                    example: true,
                    description: "Whether other users can add the user's videos.",
                  }),
                ),
                comments: t.Optional(
                  t.UnionEnum(['anybody', 'contacts', 'nobody'], {
                    example: 'anybody',
                    description:
                      "The user's privacy preference for comments:\n\nOption descriptions:\n * `anybody` - Anyone can comment on the user's videos.\n * `contacts` - Only contacts can comment on the user's videos.\n * `nobody` - No one can comment on the user's videos.\n",
                    default: undefined,
                  }),
                ),
                download: t.Optional(
                  t.Boolean({
                    example: true,
                    description: "Whether other users can download the user's videos.",
                  }),
                ),
                embed: t.Optional(
                  t.UnionEnum(['private', 'public', 'whitelist'], {
                    example: 'private',
                    description:
                      "The user's privacy preference for embeds:\n\nOption descriptions:\n * `private` - Only the user can embed their own videos.\n * `public` - Anyone can embed the user's videos.\n * `whitelist` - Only those on the whitelist can embed the user's videos.\n",
                    default: undefined,
                  }),
                ),
                view: t.Optional(
                  t.UnionEnum(
                    ['anybody', 'contacts', 'disable', 'nobody', 'password', 'unlisted', 'users'],
                    {
                      example: 'anybody',
                      description:
                        "The user's privacy preference for views:\n\nOption descriptions:\n * `anybody` - Anyone can view the user's videos.\n * `contacts` - Only contacts can view the user's videos.\n * `disable` - Views are disabled for the user's videos.\n * `nobody` - No one except the user can view the user's videos.\n * `password` - Only those with the password can view the user's videos.\n * `unlisted` - Anybody can view the user's videos if they have a link.\n * `users` - Only other Vimeo members can view the user's videos.\n",
                      default: undefined,
                    },
                  ),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    resource_key: t.String({
      example: 'bac1033deba2310ebba2caec33c23e4beea67aba',
      description: "The user's resource key string.",
    }),
    upload_quota: t.Object(
      {
        lifetime: t.Object(
          {
            free: t.Union([
              t.Number({
                example: 5000000,
                description: 'The number of bytes remaining in your lifetime maximum.',
              }),
              t.Null(),
            ]),
            max: t.Union([
              t.Number({
                example: 5368709120,
                description:
                  'The total number of bytes that you can upload across the lifetime of your account.',
              }),
              t.Null(),
            ]),
            used: t.Union([
              t.Number({
                example: 5368704120,
                description:
                  "The number of bytes that you've already uploaded against your lifetime limit.",
              }),
              t.Null(),
            ]),
          },
          { description: "Information about the user's lifetime upload usage." },
        ),
        periodic: t.Object(
          {
            free: t.Union([
              t.Number({
                example: 5000000,
                description:
                  'The number of bytes remaining in your upload quota for the current period.',
              }),
              t.Null(),
            ]),
            max: t.Union([
              t.Number({
                example: 5368709120,
                description: 'The total number of bytes that you can upload per period.',
              }),
              t.Null(),
            ]),
            reset_date: t.Union([
              t.String({
                example: '2029-03-13T02:35:13-04:00',
                description: 'The time in ISO 8601 format when your upload quota resets.',
              }),
              t.Null(),
            ]),
            used: t.Union([
              t.Number({
                example: 5368704120,
                description:
                  "The number of bytes that you've already uploaded against your quota in the current period.",
              }),
              t.Null(),
            ]),
          },
          { description: "Information about the user's usage for the current period." },
        ),
        space: t.Object(
          {
            free: t.Number({
              example: 5000000,
              description: 'The number of bytes remaining in your upload quota.',
            }),
            max: t.Union([
              t.Number({
                example: 5368709120,
                description: 'The maximum number of bytes allotted to your upload quota.',
              }),
              t.Null(),
            ]),
            showing: t.UnionEnum(['lifetime', 'periodic'], {
              example: 'lifetime',
              description:
                'Whether the values of the upload_quota.space fields are for the lifetime quota or the periodic quota.',
              default: undefined,
            }),
            used: t.Number({
              example: 5368704120,
              description: "The number of bytes that you've already uploaded against your quota.",
            }),
          },
          {
            description:
              "Information about the user's upload space remaining for the current period.",
          },
        ),
      },
      {
        description:
          'Appears only when the user has upload access and is looking at their own user record.',
      },
    ),
    uri: t.String({ example: '/users/152184', description: "The user's canonical relative URI." }),
    websites: t.Array(
      t.Object({
        description: t.Union([
          t.String({ example: 'Follow us on Twitter!', description: "The website's description." }),
          t.Null(),
        ]),
        link: t.String({
          example: 'https://twitter.com/vimeo',
          description: 'The URL of the website.',
        }),
        name: t.Union([
          t.String({ example: 'Twitter', description: 'The name of the website.' }),
          t.Null(),
        ]),
      }),
      { description: "The user's websites." },
    ),
  },
  { title: 'User' },
)

export const ChannelSchema = t.Object(
  {
    categories: t.Array(CategorySchema, {
      description:
        'The categories to which this channel belongs as specified by the channel moderators.',
    }),
    created_time: t.String({
      example: '2007-10-23T17:00:43+00:00',
      description: 'The time in ISO 8601 format when the channel was created.',
    }),
    description: t.Union([
      t.String({
        example: 'We really love videos, and these are the videos we really, really love.',
        description: "A brief explanation of the channel's content.",
      }),
      t.Null(),
    ]),
    header: PictureSchema,
    link: t.String({
      example: 'https://vimeo.com/channels/staffpicks',
      description: 'The URL to access the channel in a browser.',
    }),
    metadata: t.Object(
      {
        connections: t.Object(
          {
            privacy_users: t.Object(
              {
                options: t.Array(t.String(), {
                  description:
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                }),
                total: t.Number({
                  example: 36,
                  description:
                    'The total number of users on this connection. This data requires a bearer token with the `private` scope.',
                }),
                uri: t.String({
                  example: '/channels/927/privacy/users',
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                }),
              },
              {
                description:
                  'Information provided to channel moderators about which users they have specifically permitted to access a private channel. This data requires a bearer token with the `private` scope.',
              },
            ),
            users: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 794634,
                  description: 'The total number of users on this connection.',
                }),
                uri: t.String({
                  example: '/channels/927/users',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the users following or moderating this channel.' },
            ),
            videos: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 12448,
                  description: 'The total number of videos on this connection.',
                }),
                uri: t.String({
                  example: '/channels/927/videos',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the videos that belong to this channel.' },
            ),
          },
          { description: 'A collection of information that is connected to this resource.' },
        ),
        interactions: t.Union([
          t.Object(
            {
              add_moderators: t.Object(
                {
                  options: t.Array(t.String(), {
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                  uri: t.String({
                    example: '/channels/1234/moderators',
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  }),
                },
                {
                  description:
                    'An action indicating that the authenticated user is the owner of the channel and may therefore add other users as channel moderators. This data requires a bearer token with the `private` scope.',
                },
              ),
              add_to: t.Union([
                t.Object(
                  {
                    options: t.Array(t.String(), {
                      description:
                        'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                    }),
                    uri: t.String({
                      example: '/channels/1234/videos/5678',
                      description:
                        'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    }),
                  },
                  {
                    description:
                      'When a channel appears in the context of adding or removing a video from it (`/videos/{video_id}/available_channels`), include information about adding or removing the video. This data requires a bearer token with the `private` scope.',
                  },
                ),
                t.Null(),
              ]),
              follow: t.Object(
                {
                  added: t.Boolean({
                    example: true,
                    description:
                      'Whether the authenticated user has followed this channel. This data requires a bearer token with the `private` scope.',
                  }),
                  added_time: t.Union([
                    t.String({
                      example: '2017-05-22T17:50:11+00:00',
                      description:
                        "The time in ISO 8601 format that the user followed this channel, or the null value if the user hasn't followed the channel. This data requires a bearer token with the `private` scope.",
                    }),
                    t.Null(),
                  ]),
                  type: t.Union([
                    t.UnionEnum(['moderator', 'subscriber'], {
                      example: 'moderator',
                      description:
                        'Whether the authenticated user is a moderator or subscriber. This data requires a bearer token with the `private` scope.\n\nOption descriptions:\n * `moderator` - The authenticated user is a moderator.\n * `subscriber` - The authenticated user is a subscriber.\n',
                      default: undefined,
                    }),
                    t.Null(),
                  ]),
                  uri: t.String({
                    example: '/users/1234/channels/927',
                    description:
                      'The URI for following or unfollowing this channel. PUT to this URI to follow the channel, or DELETE to this URI to unfollow the channel. This data requires a bearer token with the `private` scope.',
                  }),
                },
                {
                  description:
                    'An action indicating if the authenticated user has followed this channel. This data requires a bearer token with the `private` scope.',
                },
              ),
              moderate_videos: t.Object(
                {
                  options: t.Array(t.String(), {
                    description:
                      'An array of HTTP methods allowed on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                  uri: t.String({
                    example: '/channels/1234/videos',
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  }),
                },
                {
                  description:
                    'An action indicating that the authenticated user is a moderator of the channel and may therefore add or remove videos from the channel. This data requires a bearer token with the `private` scope.',
                },
              ),
            },
            { description: 'A list of resource URIs related to the channel.' },
          ),
          t.Null(),
        ]),
      },
      { description: 'Metadata about the channel.' },
    ),
    modified_time: t.String({
      example: '2018-03-21T22:52:29+00:00',
      description: 'The time in ISO 8601 format when the album was last modified.',
    }),
    name: t.String({
      example: 'Vimeo Staff Picks',
      description: 'The display name that identifies the channel.',
    }),
    pictures: PictureSchema,
    privacy: t.Object(
      {
        view: t.UnionEnum(['anybody', 'moderators', 'users'], {
          example: 'anybody',
          description:
            'Who can view the channel:\n\nOption descriptions:\n * `anybody` - Anyone can view the channel.\n * `moderators` - Only moderators can view the channel.\n * `users` - Only registered users can view the channel.\n',
          default: undefined,
        }),
      },
      { description: 'The privacy settings of the channel.' },
    ),
    resource_key: t.String({
      example: 'e5595241643259c658ed6c85ca82985a6341edc7',
      description: 'The channel resource key.',
    }),
    tags: t.Array(TagSchema, { description: 'An array of all tags assigned to this channel.' }),
    uri: t.String({
      example: '/channels/927',
      description: 'The unique identifier to access the channel resource.',
    }),
    user: UserSchema,
  },
  { title: 'Channel' },
)

export const EmbedSettingsSchema = t.Object(
  {
    buttons: t.Object(
      {
        embed: t.Boolean({
          example: true,
          description: 'Whether the Embed button appears in the embeddable player for this video.',
        }),
        fullscreen: t.Boolean({
          example: true,
          description:
            'Whether the Fullscreen button appears in the embeddable player for this video.',
        }),
        hd: t.Boolean({
          example: true,
          description: 'Whether the HD button appears in the embeddable player for this video.',
        }),
        like: t.Boolean({
          example: true,
          description: 'Whether the Like button appears in the embeddable player for this video.',
        }),
        scaling: t.Boolean({
          example: true,
          description:
            'Whether the Scaling button appears in the embeddable player for this video.',
        }),
        share: t.Boolean({
          example: true,
          description: 'Whether the Share button appears in the embeddable player for this video.',
        }),
        watchlater: t.Boolean({
          example: true,
          description:
            'Whether the Watch Later button appears in the embeddable player for this video.',
        }),
      },
      {
        description:
          'A collection of information about the buttons that appear on the interface of the embeddable player.',
      },
    ),
    color: t.String({
      example: '#0a0808',
      description:
        'The primary player color, which controls the color of the progress bar, buttons, and more.',
    }),
    logos: t.Object(
      {
        custom: t.Object(
          {
            active: t.Boolean({
              example: true,
              description: 'Whether the custom logo appears in the embeddable player.',
            }),
            link: t.String({
              example: 'http://example.com',
              description: 'The URL that loads upon clicking the custom logo.',
            }),
            sticky: t.Boolean({
              example: true,
              description:
                'Whether the custom logo appears even when the player interface is hidden.',
            }),
          },
          {
            description:
              'A collection of information relating to custom logos in the embeddable player.',
          },
        ),
        vimeo: t.Boolean({
          example: true,
          description: 'Whether the Vimeo logo appears in the embeddable player for this video.',
        }),
      },
      {
        description:
          'A collection of information about the logo in the corner of the embeddable player.',
      },
    ),
    playbar: t.Boolean({
      example: true,
      description: 'Whether the playbar appears in the embeddable player for this video.',
    }),
    speed: t.Boolean({
      example: true,
      description: 'Whether the speed controls appear in the embeddable player for this video.',
    }),
    title: t.Object(
      {
        name: t.UnionEnum(['hide', 'show', 'user'], {
          example: 'hide',
          description:
            'How the embeddable player handles the video title:\n\nOption descriptions:\n * `hide` - The title is hidden.\n * `show` - The title is shown.\n',
          default: undefined,
        }),
        owner: t.UnionEnum(['hide', 'show', 'user'], {
          example: 'hide',
          description:
            "How the embeddable player handles the video owner's information:\n\nOption descriptions:\n * `hide` - The owner's information is hidden.\n * `show` - The owner's information is shown.\n",
          default: undefined,
        }),
        portrait: t.UnionEnum(['hide', 'show', 'user'], {
          example: 'hide',
          description:
            "How the embeddable player handles the video owner's portrait:\n\nOption descriptions:\n * `hide` - The owner's portrait is hidden\n * `show` - The owner's portrait is shown.\n",
          default: undefined,
        }),
      },
      { description: "A collection of information relating to the embeddable player's title bar." },
    ),
    uri: t.Optional(
      t.String({
        example: '/videos/258684937/presets/12345',
        description: 'The URI of the embed preset.',
      }),
    ),
    volume: t.Boolean({
      example: true,
      description: 'Whether the volume controls appear in the embeddable player for this video.',
    }),
  },
  { title: 'Embed Settings' },
)

export const ProjectSchema = t.Object(
  {
    created_time: t.String({
      example: '2017-05-23T14:36:22+00:00',
      description: 'The time in ISO 8601 format when the project was created.',
    }),
    metadata: t.Object(
      {
        connections: t.Object(
          {
            videos: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 12,
                  description: 'The total number of videos on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/projects/12345/videos',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              {
                description:
                  'A standard connection object indicating how to get all the videos in this project.',
              },
            ),
          },
          { description: 'A list of resource URIs related to the project.' },
        ),
      },
      { description: "The project's metadata." },
    ),
    modified_time: t.String({
      example: '2017-05-23T14:36:22+00:00',
      description: 'The time in ISO 8601 format when the project was last modified.',
    }),
    name: t.String({ example: 'Rough cuts', description: 'The name of the folder.' }),
    resource_key: t.String({
      example: 'dc724af18fbdd4e59189f5fe768a5f8311527050',
      description: 'The resource key string of the project.',
    }),
    uri: t.String({ example: '/me/projects/12345', description: 'The URI of the project.' }),
    user: UserSchema,
  },
  { title: 'Project' },
)

export const VideoSchema = t.Object(
  {
    categories: t.Array(CategorySchema, {
      description: 'The categories to which this video belongs.',
    }),
    content_rating: t.Array(t.String(), { description: 'The content ratings of this video.' }),
    context: t.Object(
      {
        action: t.UnionEnum(['Added to', 'Appearance by', 'Liked by', 'Uploaded by'], {
          example: 'Added to',
          description:
            'The contextual action:\n\nOption descriptions:\n * `Added to` - An Added To action.\n * `Appearance by` - An Appearance By action.\n * `Liked by` - A Liked By action.\n * `Uploaded by` - An Unloaded By action.\n',
          default: undefined,
        }),
        resource: t.Union([
          t.Object(
            {},
            {
              description:
                'The contextual resource: a user, group, or channel representation, or an object of a tag.',
            },
          ),
          t.Null(),
        ]),
        resource_type: t.String({ example: 'clip', description: 'The contextual resource type.' }),
      },
      {
        description:
          "The context of the video's subscription, if this video is part of a subscription.",
      },
    ),
    created_time: t.String({
      example: '2018-03-05T21:04:47+00:00',
      description: 'The time in ISO 8601 format when the video was created.',
    }),
    description: t.Union([
      t.String({
        example: 'A celebration of 10 years of Staff Picks.',
        description: "A brief explanation of the video's content.",
      }),
      t.Null(),
    ]),
    duration: t.Number({ example: 81, description: "The video's duration in seconds." }),
    embed: EmbedSettingsSchema,
    height: t.Number({ example: 1080, description: "The video's height in pixels." }),
    language: t.Union([
      t.String({ example: 'en-US', description: "The video's primary language." }),
      t.Null(),
    ]),
    last_user_action_event_date: t.Optional(
      t.Union([
        t.String({
          example: '2018-03-21T23:08:22+00:00',
          description: 'The time in ISO 8601 format when the user last modified the video.',
        }),
        t.Null(),
      ]),
    ),
    license: t.UnionEnum(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0'], {
      example: 'by',
      description:
        'The [Creative Commons](http://creativecommons.org/licenses/) license used for the video:\n\nOption descriptions:\n * `by` - Attribution\n * `by-nc` - Attribution Non-Commercial\n * `by-nc-nd` - Attribution Non-Commercial No Derivatives\n * `by-nc-sa` - Attribution Non-Commercial Share Alike\n * `by-nd` - Attribution No Derivatives\n * `by-sa` - Attribution Share Alike\n * `cc0` - Public Domain Dedication\n',
      default: undefined,
    }),
    link: t.String({
      example: 'https://vimeo.com/258684937',
      description: 'The link to the video.',
    }),
    metadata: t.Object(
      {
        connections: t.Object(
          {
            available_albums: t.Object(
              {
                options: t.Array(t.String(), {
                  description:
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                }),
                total: t.Number({
                  example: 14,
                  description:
                    'The total number of albums on this connection. This data requires a bearer token with the `private` scope.',
                }),
                uri: t.String({
                  example: '/videos/258684937/videos/available_albums',
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                }),
              },
              {
                description:
                  'Information about the albums to which this video may be added. This data requires a bearer token with the `private` scope.',
              },
            ),
            available_channels: t.Object(
              {
                options: t.Array(t.String(), {
                  description:
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                }),
                total: t.Number({
                  example: 14,
                  description:
                    'The total number of channels on this connection. This data requires a bearer token with the `private` scope.',
                }),
                uri: t.String({
                  example: '/videos/258684937/videos/available_channels',
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                }),
              },
              {
                description:
                  'Information about the channels to which this video may be added. This data requires a bearer token with the `private` scope.',
              },
            ),
            comments: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 14,
                  description: 'The total number of comments on this connection.',
                }),
                uri: t.String({
                  example: '/videos/258684937/comments',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the comments on this video.' },
            ),
            credits: t.Union([
              t.Object(
                {
                  options: t.Optional(
                    t.Array(t.String(), {
                      description: 'An array of HTTP methods permitted on this URI.',
                    }),
                  ),
                  total: t.Optional(
                    t.Number({
                      example: 4,
                      description: 'The total number of users on this connection.',
                    }),
                  ),
                  uri: t.Optional(
                    t.String({
                      example: '/videos/258684937/credits',
                      description: 'The API URI that resolves to the connection data.',
                    }),
                  ),
                },
                { description: 'Information about the users credited in this video.' },
              ),
              t.Null(),
            ]),
            likes: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 230,
                  description: 'The total number of likes on this connection.',
                }),
                uri: t.String({
                  example: '/videos/258684937/likes',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the users who have liked this video.' },
            ),
            ondemand: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                resource_key: t.String({
                  example: 'bac1033deba2310ebba2caec33c23e4beea67aba',
                  description: 'The On Demand connection resource key.',
                }),
                uri: t.String({
                  example: '/ondemand/pages/61326',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: "Information about this video's ondemand data." },
            ),
            pictures: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods allowed on this URI.',
                }),
                total: t.Number({
                  example: 1,
                  description: 'Total number of thumbnails on this connection.',
                }),
                uri: t.String({
                  example: '/videos/258684937/pictures',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: "Information about this video's thumbnails." },
            ),
            playback: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                uri: t.String({
                  example: '/videos/258684937/playback',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'The DRM playback status connection for this video.' },
            ),
            recommendations: t.Union([
              t.Object(
                {
                  options: t.Optional(
                    t.Array(t.String(), {
                      description: 'An array of HTTP methods allowed on this URI.',
                    }),
                  ),
                  uri: t.Optional(
                    t.String({
                      example: '/videos/258684937/recommendations',
                      description: 'The API URI that resolves to the connection data.',
                    }),
                  ),
                },
                { description: 'The recommendations for this video.' },
              ),
              t.Null(),
            ]),
            related: t.Union([
              t.Object(
                {
                  options: t.Optional(
                    t.Array(t.String(), {
                      description: 'An array of HTTP methods allowed on this URI.',
                    }),
                  ),
                  uri: t.Optional(
                    t.String({
                      example: '/videos/258684937?offset=10',
                      description: 'The API URI that resolves to the connection data.',
                    }),
                  ),
                },
                { description: 'Related content for this video.' },
              ),
              t.Null(),
            ]),
            season: t.Object(
              {
                name: t.String({ example: 'Season 1', description: 'The name of this season.' }),
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                uri: t.String({
                  example: '/ondemand/pages/61326/season/12345',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: "Information about the video's season." },
            ),
            texttracks: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 2,
                  description: 'The total number of text tracks on this connection.',
                }),
                uri: t.String({
                  example: '/videos/258684937/texttracks',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: "Information about this video's text tracks." },
            ),
            trailer: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                resource_key: t.String({
                  example: 'bac1033deba2310ebba2caec33c23e4beea67aba',
                  description: 'The trailer connection resource key.',
                }),
                uri: t.String({
                  example: '/ondemand/pages/61326/videos/12345',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: "Information about this video's VOD trailer." },
            ),
            users_with_access: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 8,
                  description: 'The total number of users on this connection.',
                }),
                uri: t.String({
                  example: '/videos/258684937/privacy/users',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              {
                description:
                  'Information about the user privacy of this video, if the video privacy is `users`.',
              },
            ),
            versions: t.Object(
              {
                current_uri: t.Optional(
                  t.String({
                    example: '/videos/258684937/versions/12345',
                    description: 'The URI of the current version of the video.',
                  }),
                ),
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                resource_key: t.Optional(
                  t.String({
                    example: 'bac1033deba2310ebba2caec33c23e4beea67aba',
                    description: 'The resource key string of the current version of the video.',
                  }),
                ),
                total: t.Number({
                  example: 3,
                  description: 'The total number of versions on this connection.',
                }),
                uri: t.String({
                  example: '/videos/258684937/versions',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the versions of this video.' },
            ),
          },
          { description: 'A list of resource URIs related to the video.' },
        ),
        interactions: t.Object(
          {
            buy: t.Union([
              t.Object(
                {
                  currency: t.Union([
                    t.String({
                      example: 'USD',
                      description: "The currency code for the current user's region.",
                    }),
                    t.Null(),
                  ]),
                  display_price: t.Union([
                    t.String({
                      example: '5.99',
                      description: 'Formatted price to display to buy an On Demand video.',
                    }),
                    t.Null(),
                  ]),
                  download: t.UnionEnum(['available', 'purchased', 'restricted', 'unavailable'], {
                    example: 'available',
                    description:
                      "The user's download access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for download.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to download the video.\n * `unavailable` - The video isn't available for download.\n",
                    default: undefined,
                  }),
                  drm: t.Boolean({ example: true, description: 'Whether the video has DRM.' }),
                  link: t.Union([
                    t.String({
                      example: 'https://vimeo.com/ondemand/darbyforever',
                      description: 'The URL to buy the On Demand video on Vimeo.',
                    }),
                    t.Null(),
                  ]),
                  price: t.Union([
                    t.Number({
                      example: 5.99,
                      description: 'The numeric value of the price for buying the On Demand video.',
                    }),
                    t.Null(),
                  ]),
                  purchase_time: t.Union([
                    t.String({
                      example: '2018-03-05T21:04:47+00:00',
                      description:
                        'The time in ISO 8601 format when the On Demand video was purchased.',
                    }),
                    t.Null(),
                  ]),
                  stream: t.UnionEnum(['available', 'purchased', 'restricted', 'unavailable'], {
                    example: 'available',
                    description:
                      "The user's streaming access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for streaming.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to stream the video.\n * `unavailable` - The video isn't available for streaming\n",
                    default: undefined,
                  }),
                  uri: t.Union([
                    t.String({
                      example: '/ondemand/pages/61326/products/12345',
                      description: 'The product URI to purchase the On Demand video.',
                    }),
                    t.Null(),
                  ]),
                },
                { description: 'The Buy interaction for a On Demand video.' },
              ),
              t.Null(),
            ]),
            channel: t.Union([
              t.Object(
                {
                  options: t.Array(t.String(), {
                    description: 'An array of HTTP methods permitted on this URI.',
                  }),
                  uri: t.String({
                    description: 'The API URI that resolves to the connection data.',
                  }),
                },
                {
                  description:
                    'When a video is referenced by a channel URI, if the user is a moderator of the channel, include information about removing the video from the channel.',
                },
              ),
              t.Null(),
            ]),
            like: t.Object(
              {
                added: t.Boolean({
                  example: true,
                  description: 'Whether the user has liked the video.',
                }),
                added_time: t.String({
                  description: 'The time in ISO 8601 format when the user liked the video.',
                }),
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                uri: t.String({ description: 'The API URI that resolves to the connection data.' }),
              },
              {
                description:
                  'Information about whether the authenticated user has liked this video.',
              },
            ),
            rent: t.Union([
              t.Object(
                {
                  currency: t.Union([
                    t.String({
                      example: 'USD',
                      description: "The currency code for the current user's region.",
                    }),
                    t.Null(),
                  ]),
                  display_price: t.Union([
                    t.String({
                      example: '5.99',
                      description: 'Formatted price to display to rent an On Demand video.',
                    }),
                    t.Null(),
                  ]),
                  drm: t.Boolean({ example: true, description: 'Whether the video has DRM.' }),
                  expires_time: t.Union([
                    t.String({
                      example: '2018-03-05T21:04:47+00:00',
                      description:
                        'The time in ISO 8601 format when the rental period for the video expires.',
                    }),
                    t.Null(),
                  ]),
                  link: t.Union([
                    t.String({
                      example: 'https://vimeo.com/ondemand/darbyforever',
                      description: 'The URL to rent the On Demand video on Vimeo.',
                    }),
                    t.Null(),
                  ]),
                  price: t.Union([
                    t.Number({
                      example: 5.99,
                      description: 'The numeric value of the price for buying the On Demand video.',
                    }),
                    t.Null(),
                  ]),
                  purchase_time: t.Union([
                    t.String({
                      example: '2018-09-16T09:02:40+00:00',
                      description:
                        'The time in ISO 8601 format when the On Demand video was rented.',
                    }),
                    t.Null(),
                  ]),
                  stream: t.UnionEnum(['available', 'purchased', 'restricted', 'unavailable'], {
                    example: 'available',
                    description:
                      "The user's streaming access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for streaming.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to stream the video.\n * `unavailable` - The video isn't available for streaming.\n",
                    default: undefined,
                  }),
                  uri: t.Union([
                    t.String({
                      example: '/ondemand/pages/61326/products/12345',
                      description: 'The product URI to rent the On Demand video.',
                    }),
                    t.Null(),
                  ]),
                },
                { description: 'The Rent interaction for an On Demand video.' },
              ),
              t.Null(),
            ]),
            report: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                reason: t.Array(t.String(), {
                  description: 'A list of valid reasons for reporting a video.',
                }),
                uri: t.String({ description: 'The API URI that resolves to the connection data.' }),
              },
              { description: 'Information about where and how to report a video.' },
            ),
            subscribe: t.Optional(
              t.Union([
                t.Object(
                  {
                    drm: t.Optional(
                      t.Boolean({ example: true, description: 'Whether the video has DRM.' }),
                    ),
                    expires_time: t.Optional(
                      t.String({
                        example: '2018-03-05T21:04:47+00:00',
                        description: 'The time in ISO 8601 format when the subscription expires.',
                      }),
                    ),
                    purchase_time: t.Optional(
                      t.String({
                        example: '2018-03-02T21:04:47+00:00',
                        description:
                          'The tine in ISO 8601 format when the subscription was purchased.',
                      }),
                    ),
                    stream: t.Optional(
                      t.String({ example: 'purchased', description: 'The stream type.' }),
                    ),
                  },
                  { description: 'Subscription information for an On Demand video.' },
                ),
                t.Null(),
              ]),
            ),
            watched: t.Object(
              {
                added: t.Boolean({
                  example: true,
                  description: 'Whether the user has watched the video.',
                }),
                added_time: t.String({
                  description: 'The time in ISO 8601 format when the user watched the video.',
                }),
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                uri: t.String({ description: 'The API URI that resolves to the connection data.' }),
              },
              {
                description:
                  "Information about removing this video from the user's list of watched videos.",
              },
            ),
            watchlater: t.Object(
              {
                added: t.Boolean({
                  example: true,
                  description: 'Whether the user has added the video to their Watch later list.',
                }),
                added_time: t.String({
                  description:
                    'The time in ISO 8601 format when the user added the video to their Watch Later list.',
                }),
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                uri: t.String({ description: 'The API URI that resolves to the connection data.' }),
              },
              {
                description:
                  "Information about whether this video appears on the authenticated user's Watch Later list.",
              },
            ),
          },
          { description: 'A list of resource URIs related to the video.' },
        ),
      },
      { description: "The video's metadata." },
    ),
    modified_time: t.String({
      example: '2018-09-16T09:02:40+00:00',
      description: 'The time in ISO 8601 format when the video metadata was last modified.',
    }),
    name: t.String({
      example: 'Celebrating 10 Years of Staff Picks',
      description: "The video's title.",
    }),
    parent_folder: t.Optional(t.Union([ProjectSchema, t.Null()])),
    password: t.Optional(
      t.String({
        example: 'hunter1',
        description:
          'The privacy-enabled password to watch this video. Only users can see their own video passwords. This data requires a bearer token with the `private` scope.',
      }),
    ),
    pictures: PictureSchema,
    privacy: t.Object(
      {
        add: t.Boolean({
          example: true,
          description: 'Whether the video can be added to collections.',
        }),
        comments: t.UnionEnum(['anybody', 'contacts', 'nobody'], {
          example: 'anybody',
          description:
            'Who can comment on the video:\n\nOption descriptions:\n * `anybody` - Anyone can comment on the video.\n * `contacts` - Only contacts can comment on the video.\n * `nobody` - No one can comment on the video.\n',
          default: undefined,
        }),
        download: t.Boolean({
          example: true,
          description: "The video's download permission setting.",
        }),
        embed: t.UnionEnum(['private', 'public'], {
          example: 'private',
          description:
            "The video's embed permission setting:\n\nOption descriptions:\n * `private` - The video is private.\n * `public` - Anyone can embed the video.\n",
          default: undefined,
        }),
        view: t.UnionEnum(
          ['anybody', 'contacts', 'disable', 'nobody', 'password', 'unlisted', 'users'],
          {
            example: 'anybody',
            description:
              "The general privacy setting for the video:\n\nOption descriptions:\n * `anybody` - Anyone can view the video.\n * `contacts` - Only contacts can view the video.\n * `disable` - Hide from vimeo\n * `nobody` - No one besides the owner can view the video.\n * `password` - Anyone with the video's password can view the video.\n * `unlisted` - Not searchable from vimeo.com\n * `users` - Only people with a Vimeo account can view the video.\n",
            default: undefined,
          },
        ),
      },
      { description: "The video's privacy setting." },
    ),
    release_time: t.String({
      example: '2018-03-05T21:04:47+00:00',
      description: 'The time in ISO 8601 format when the video was released.',
    }),
    resource_key: t.String({
      example: 'bac1033deba2310ebba2caec33c23e4beea67aba',
      description: 'The resource key string of the video.',
    }),
    spatial: t.Object(
      {
        director_timeline: t.Array(
          t.Object({
            pitch: t.Optional(
              t.Number({
                example: 70,
                description: 'The director timeline pitch, from -90 (minimum) to 90 (maximum).',
              }),
            ),
            roll: t.Optional(t.Number({ example: 0, description: 'The director timeline roll.' })),
            time_code: t.Optional(
              t.Number({ example: 300, description: 'The director timeline time code.' }),
            ),
            yaw: t.Optional(
              t.Number({
                example: 125,
                description: 'The director timeline yaw, from 0 (minimum) to 360 (maximum).',
              }),
            ),
          }),
          { description: '360 director timeline.' },
        ),
        field_of_view: t.Union([
          t.Number({
            example: 50,
            description:
              'The 360 field of view, from 30 (minimum) to 90 (maximum). The default is 50.',
          }),
          t.Null(),
        ]),
        projection: t.Union([
          t.UnionEnum(['cubical', 'cylindrical', 'dome', 'equirectangular', 'pyramid'], {
            example: 'cubical',
            description:
              'The 360 spatial projection:\n\nOption descriptions:\n * `cubical` - The spatial projection is cubical.\n * `cylindrical` - The spatial projection is cylindrical.\n * `dome` - The spatial projection is dome-shaped.\n * `equirectangular` - The spatial projection is equirectangular.\n * `pyramid` - The spatial projection is pyramid-shaped.\n',
            default: undefined,
          }),
          t.Null(),
        ]),
        stereo_format: t.Union([
          t.UnionEnum(['left-right', 'mono', 'top-bottom'], {
            example: 'left-right',
            description:
              'The 360 stereo format:\n\nOption descriptions:\n * `left-right` - The stereo format is left-right.\n * `mono` - The audio is monaural.\n * `top-bottom` - The stereo format is top-bottom.\n',
            default: undefined,
          }),
          t.Null(),
        ]),
      },
      { description: '360 spatial data.' },
    ),
    stats: t.Object(
      {
        plays: t.Union([
          t.Number({
            example: 20,
            description: 'The current total number of times that the video has been played.',
          }),
          t.Null(),
        ]),
      },
      { description: 'A collection of stats associated with this video.' },
    ),
    status: t.Union([
      t.UnionEnum(
        [
          'available',
          'quota_exceeded',
          'total_cap_exceeded',
          'transcode_starting',
          'transcoding',
          'transcoding_error',
          'unavailable',
          'uploading',
          'uploading_error',
        ],
        {
          example: 'available',
          description:
            "The status code for the availability of the video. This field is deprecated in favor of `upload` and `transcode`.\n\nOption descriptions:\n * `available` - The video is available.\n * `quota_exceeded` - The user's quota is exceeded with this video.\n * `total_cap_exceeded` - The user has exceeded their total cap with this video.\n * `transcode_starting` - Transcoding is beginning for the video.\n * `transcoding` - Transcoding is underway for the video.\n * `transcoding_error` - There was an error in transcoding the video.\n * `unavailable` - The video is unavailable.\n * `uploading` - The video is being uploaded.\n * `uploading_error` - There was an error in uploading the video.\n",
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    tags: t.Array(TagSchema, { description: 'An array of all tags assigned to this video.' }),
    transcode: t.Union([
      t.Object(
        {
          status: t.Optional(
            t.UnionEnum(['complete', 'error', 'in_progress'], {
              example: 'complete',
              description: "Status code for this video's availability.",
              default: undefined,
            }),
          ),
        },
        { description: 'The transcode information for a video upload.' },
      ),
      t.Null(),
    ]),
    type: t.UnionEnum(['live', 'stock', 'video'], {
      example: 'video',
      description:
        'The type of the video.\n\nOption descriptions:\n * `live` - The video is or was a live event.\n * `stock` - The video is a Vimeo Stock video.\n * `video` - The video is a standard Vimeo video.\n',
      default: undefined,
    }),
    upload: t.Union([
      t.Object(
        {
          approach: t.Optional(
            t.UnionEnum(['post', 'pull', 'streaming', 'tus'], {
              example: 'post',
              description: 'The approach for uploading the video.',
              default: undefined,
            }),
          ),
          complete_uri: t.Optional(t.String({ description: 'The URI for completing the upload.' })),
          form: t.Optional(
            t.String({
              description: 'The HTML form for uploading a video through the post approach.',
            }),
          ),
          link: t.Optional(
            t.String({
              description: 'The link of the video to capture through the pull approach.',
            }),
          ),
          redirect_url: t.Optional(
            t.String({ description: 'The redirect URL for the upload app.' }),
          ),
          size: t.Optional(
            t.Number({
              example: 60000,
              description: 'The file size in bytes of the uploaded video.',
            }),
          ),
          status: t.UnionEnum(['complete', 'error', 'in_progress'], {
            example: 'complete',
            description:
              'The status code for the availability of the uploaded video:\n\nOption descriptions:\n * `complete` - The upload is complete.\n * `error` - The upload ended with an error.\n * `in_progress` - The upload is underway.\n',
            default: undefined,
          }),
          upload_link: t.Optional(
            t.String({ description: 'The link for sending video file data.' }),
          ),
        },
        { description: 'The upload information for this video.' },
      ),
      t.Null(),
    ]),
    uri: t.String({
      example: '/videos/258684937',
      description: "The video's canonical relative URI.",
    }),
    user: t.Union([UserSchema, t.Null()]),
    width: t.Number({ example: 1920, description: "The video's width in pixels." }),
  },
  { title: 'Video' },
)

export const GroupSchema = t.Object(
  {
    created_time: t.String({
      example: '2008-07-05T14:52:43+00:00',
      description: 'The time in ISO 8601 format when the group was created.',
    }),
    description: t.Union([
      t.String({
        example:
          'Want to participate in our weekly Challenges? Join the Group to receive messages and new Challenges!',
        description: "The group's description.",
      }),
      t.Null(),
    ]),
    link: t.String({
      example: 'https://vimeo.com/groups/weekendchallenge',
      description: 'The link to the group.',
    }),
    metadata: t.Object(
      {
        connections: t.Object(
          {
            users: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 25798,
                  description: 'The total number of users on this connection.',
                }),
                uri: t.String({
                  example: '/groups/1108/users',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the members or moderators of this group.' },
            ),
            videos: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 7252,
                  description: 'The total number of videos on this connection.',
                }),
                uri: t.String({
                  example: '/groups/1108/videos',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the videos contained within this group.' },
            ),
          },
          { description: 'A collection of information that is connected to this resource.' },
        ),
        interactions: t.Object(
          {
            join: t.Object(
              {
                added: t.Boolean({
                  example: true,
                  description:
                    'Whether the authenticated user has followed this group. This data requires a bearer token with the `private` scope.',
                }),
                added_time: t.Union([
                  t.String({
                    description:
                      'The time in ISO 8601 format when the user joined this group. This data requires a bearer token with the `private` scope.',
                  }),
                  t.Null(),
                ]),
                title: t.Union([
                  t.String({
                    example: 'Vimeo Staff',
                    description:
                      "The user's title, or the null value if not applicable. This data requires a bearer token with the `private` scope.",
                  }),
                  t.Null(),
                ]),
                type: t.Union([
                  t.UnionEnum(['member', 'moderator'], {
                    example: 'member',
                    description:
                      'Whether the authenticated user is a moderator or subscriber. This data requires a bearer token with the `private` scope.\n\nOption descriptions:\n * `member` - The authenticated user is a member.\n * `moderator` - The authenticated user is a moderator.\n',
                    default: undefined,
                  }),
                  t.Null(),
                ]),
                uri: t.String({
                  example: '/users/152184/groups/1108',
                  description:
                    'The URI for following. PUT to this URI to follow, or DELETE to this URI to unfollow. This data requires a bearer token with the `private` scope.',
                }),
              },
              {
                description:
                  'An action indicating that someone has joined the group. This data requires a bearer token with the `private` scope.',
              },
            ),
          },
          {
            description:
              'User actions that have involved the group. This data requires a bearer token with the `private` scope.',
          },
        ),
      },
      { description: 'Metadata about the group.' },
    ),
    modified_time: t.String({
      example: '2018-09-16T15:41:45+00:00',
      description: 'The time in ISO 8601 format when the group was last modified.',
    }),
    name: t.String({
      example: 'Vimeo Weekend Challenge',
      description: "The group's display name.",
    }),
    pictures: PictureSchema,
    privacy: t.Object(
      {
        comment: t.UnionEnum(['all', 'members'], {
          example: 'all',
          description:
            'Who can comment on the group:\n\nOption descriptions:\n * `all` - Anyone can comment on the group.\n * `members` - Only members can comment on the group.\n',
          default: undefined,
        }),
        invite: t.UnionEnum(['all', 'members'], {
          example: 'all',
          description:
            'Who can invite new members to the group:\n\nOption descriptions:\n * `all` - Anyone can invite new members to join.\n * `members` - Only group members can invite new members to join.\n',
          default: undefined,
        }),
        join: t.UnionEnum(['anybody', 'members'], {
          example: 'anybody',
          description:
            'Who can join the group:\n\nOption descriptions:\n * `anybody` - Anyone can join the group.\n * `members` - Only people with a Vimeo account can join the group.\n',
          default: undefined,
        }),
        videos: t.UnionEnum(['all', 'members'], {
          example: 'all',
          description:
            'Who can add videos to the group:\n\nOption descriptions:\n * `all` - Anyone can add videos to the group.\n * `members` - Only group members can add videos to the group.\n',
          default: undefined,
        }),
        view: t.UnionEnum(['anybody', 'members'], {
          example: 'anybody',
          description:
            'Who can view the group:\n\nOption descriptions:\n * `anybody` - Anyone can view the group.\n * `members` - Only group members can view the group.\n',
          default: undefined,
        }),
      },
      { description: "The group's privacy settings." },
    ),
    resource_key: t.String({
      example: 'dc724af18fbdd4e59189f5fe768a5f8311527050',
      description: 'The resource key of the group.',
    }),
    uri: t.String({
      example: '/groups/1108',
      description: 'The canonical relative URI of this group.',
    }),
    user: t.Optional(t.Union([UserSchema, t.Null()])),
  },
  { title: 'Group' },
)

export const Activity31Schema = t.Object(
  {
    category: t.Optional(CategorySchema),
    channel: t.Optional(ChannelSchema),
    clip: VideoSchema,
    group: t.Optional(GroupSchema),
    metadata: t.Object(
      {
        connections: t.Object(
          {
            related: t.Union([
              t.Object(
                {
                  options: t.Array(t.String(), {
                    description: 'An array of HTTP methods permitted on this URI.',
                  }),
                  uri: t.String({
                    example: '/users/152184/activities?offset=20',
                    description: 'The API URI that resolves to the connection data.',
                  }),
                },
                { description: 'Related content for this activity.' },
              ),
              t.Null(),
            ]),
          },
          { description: 'A list of resource URIs related to the activity.' },
        ),
      },
      { description: "The activity's metadata." },
    ),
    tag: t.Optional(TagSchema),
    time: t.String({
      example: '2017-05-17T17:46:09+00:00',
      description: 'Time that the event occurred.',
    }),
    type: t.UnionEnum(
      [
        'appearance',
        'category',
        'channel',
        'facebook_feed',
        'group',
        'like',
        'ondemand',
        'share',
        'tag',
        'twitter_timeline',
        'upload',
      ],
      { example: 'appearance', description: 'Activity type', default: undefined },
    ),
    user: t.Optional(UserSchema),
  },
  { title: 'Activity 3.1' },
)

export const AlbumSchema = t.Object(
  {
    allow_continuous_play: t.Boolean({
      example: true,
      description: 'Whether an album should allow continuous play.',
    }),
    allow_downloads: t.Boolean({
      example: true,
      description: 'Whether an album should allow downloads.',
    }),
    allow_share: t.Boolean({
      example: true,
      description: 'Whether an album should allow sharing.',
    }),
    autoplay: t.Boolean({
      example: true,
      description:
        "Whether to start playback of the next video in the album's embedded playlist immediately after the previous video finishes.",
    }),
    brand_color: t.Union([
      t.String({
        example: 'ff66ee',
        description:
          'Hexadecimal color code for the decorative color. For example, album videos use this color for player buttons.',
      }),
      t.Null(),
    ]),
    created_time: t.String({
      example: '2015-12-17T21:32:44+00:00',
      description: 'The time in ISO 8601 format that the album was created.',
    }),
    custom_logo: t.Union([PictureSchema, t.Null()]),
    description: t.Union([
      t.String({
        example: 'Vimeo holiday videos!',
        description: "A brief description of the album's content.",
      }),
      t.Null(),
    ]),
    domain: t.Union([
      t.String({
        example: 'mycustomdomain.com',
        description: 'The custom domain a user has selected for their album.',
      }),
      t.Null(),
    ]),
    duration: t.Number({
      example: 1163,
      description: 'The total duration in seconds of all the videos in the album.',
    }),
    embed: t.Object(
      {
        html: t.Union([
          t.String({
            description:
              "The responsive HTML code to embed the playlist on a website. This is present only when `privacy.view` isn't password and when the album has embeddable videos.",
          }),
          t.Null(),
        ]),
      },
      { description: 'Embed data for the album.' },
    ),
    embed_brand_color: t.Union([
      t.Boolean({
        example: true,
        description:
          "Whether to show the album's custom brand color in the player of the album's embedded playlist.",
      }),
      t.Null(),
    ]),
    embed_custom_logo: t.Union([
      t.Boolean({
        example: true,
        description:
          "Whether to show the album's custom logo in the player of the album's embedded playlist.",
      }),
      t.Null(),
    ]),
    hide_nav: t.Boolean({
      example: true,
      description: 'Whether to hide the Vimeo navigation when viewing the album.',
    }),
    hide_vimeo_logo: t.Union([
      t.Boolean({
        example: true,
        description:
          "Whether to hide the Vimeo logo in the player of the album's embedded playlist.",
      }),
      t.Null(),
    ]),
    layout: t.UnionEnum(['grid', 'player'], {
      example: 'grid',
      description: "The album's layout preference",
      default: undefined,
    }),
    link: t.String({
      example: 'https://vimeo.com/album/Vimeo Holiday Videos!',
      description: 'The URL to access the album.',
    }),
    loop: t.Boolean({
      example: true,
      description:
        'Whether automatic playback will restart at the top of the embedded playlist after reaching the end of the last video in the playlist.',
    }),
    metadata: t.Object(
      {
        connections: t.Object(
          {
            videos: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of the HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 6,
                  description: 'The total number of videos on this connection.',
                }),
                uri: t.String({
                  example: '/albums/3706071/videos',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the videos that belong to this album.' },
            ),
          },
          { description: 'A collection of information that is connected to this resource.' },
        ),
        interactions: t.Union([
          t.Object(
            {
              add_custom_thumbnails: t.Object(
                {
                  options: t.Array(t.String(), {
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                  uri: t.String({
                    example: '/users/123456/albums/654321/custom_thumbnails',
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  }),
                },
                {
                  description:
                    'An action indicating that the authenticated user is an admin of the album and may therefore add custom thumbnails. This data requires a bearer token with the `private` scope.',
                },
              ),
              add_logos: t.Object(
                {
                  options: t.Array(t.String(), {
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                  uri: t.String({
                    example: '/users/123456/albums/654321/logos',
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  }),
                },
                {
                  description:
                    'An action indicating that the authenticated user is an admin of the album and may therefore add custom logos. This data requires a bearer token with the `private` scope.',
                },
              ),
              add_to: t.Union([
                t.Object(
                  {
                    options: t.Array(t.String(), {
                      description:
                        'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                    }),
                    uri: t.String({
                      example: '/albums/1234/videos/5678',
                      description:
                        'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    }),
                  },
                  {
                    description:
                      'Information about adding or removing a video from the album. This data requires a bearer token with the `private` scope.',
                  },
                ),
                t.Null(),
              ]),
              add_videos: t.Object(
                {
                  options: t.Array(t.String(), {
                    description:
                      'An array of HTTP methods allowed on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                  uri: t.String({
                    example: '/users/123456/albums/654321/videos',
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  }),
                },
                {
                  description:
                    'An action indicating that the authenticated user is an admin of the album and may therefore add videos. This data requires a bearer token with the `private` scope.',
                },
              ),
            },
            { description: 'A list of resource URIs related to the album.' },
          ),
          t.Null(),
        ]),
      },
      { description: 'Metadata about the album.' },
    ),
    modified_time: t.String({
      example: '2018-02-06T21:24:17+00:00',
      description: 'The time in ISO 8601 format when the album was last modified.',
    }),
    name: t.String({ example: 'Vimeo Holiday Videos!', description: "The album's display name." }),
    pictures: PictureSchema,
    privacy: t.Object(
      {
        password: t.Optional(
          t.String({
            example: 'hunter1',
            description:
              'The privacy-enabled password to see this album. Present only when `privacy.view` is `password`.',
          }),
        ),
        view: t.UnionEnum(['anybody', 'embed_only', 'password'], {
          example: 'anybody',
          description:
            'Who can view the album:\n\nOption descriptions:\n * `anybody` - Anyone can view the album.\n * `embed_only` - Only owner can see album, can be embedded off-site\n * `password` - Only those with the password can view the album.\n',
          default: undefined,
        }),
      },
      { description: 'The privacy settings of the album.' },
    ),
    resource_key: t.String({
      example: 'e5595241643259c658ed6c85ca82985a6341edc7',
      description: 'The album resource key.',
    }),
    review_mode: t.Boolean({
      example: true,
      description: 'Whether album videos should use the review mode URL.',
    }),
    share_link: t.String({ description: 'The URL to share the showcase.' }),
    sort: t.UnionEnum(
      [
        'added_first',
        'added_last',
        'alphabetical',
        'arranged',
        'comments',
        'likes',
        'newest',
        'oldest',
        'plays',
      ],
      { example: 'added_first', description: 'Sort type of the album.', default: undefined },
    ),
    theme: t.UnionEnum(['dark', 'standard'], {
      example: 'dark',
      description: "The album's color theme preference",
      default: undefined,
    }),
    uri: t.String({ example: '/albums/3706071', description: "The album's URI." }),
    url: t.Union([
      t.String({
        example: 'my-custom-url',
        description: 'The custom Vimeo URL a user has selected for their album.',
      }),
      t.Null(),
    ]),
    use_custom_domain: t.Boolean({
      example: false,
      description: 'Whether the user has opted in to use a custom domain for their album.',
    }),
    user: UserSchema,
    web_brand_color: t.Boolean({
      example: true,
      description: 'Whether an album should show the brand color in the web layout.',
    }),
    web_custom_logo: t.Boolean({
      example: true,
      description: "Whether an album's custom logo should be shown in the web layout.",
    }),
  },
  { title: 'Album' },
)

export const ApiAppSchema = t.Object(
  {
    name: t.String({ example: 'Vimeo Android', description: 'The name of the API app.' }),
    uri: t.String({ example: '/apps/12345', description: 'The canonical URI of the API app.' }),
  },
  { title: 'API App' },
)

export const AuthSchema = t.Object(
  {
    access_token: t.String({
      example: '01019a4a62aec63db077317ab7bb429db75652401e',
      description: 'The access token string.',
    }),
    app: ApiAppSchema,
    expires_on: t.Optional(
      t.String({ example: '1495048954', description: 'The date and time that the token expires.' }),
    ),
    refresh_token: t.Optional(
      t.String({
        example: '3d3bc8a9cb7debfd01b270e419b2d265983362f9',
        description: 'The refresh token string.',
      }),
    ),
    scope: t.String({
      example: 'private create edit upload public',
      description: 'The scope or scopes that the token supports.',
    }),
    token_type: t.Literal('bearer', {
      example: 'bearer',
      description:
        'The token type:\n\nOption descriptions:\n * `bearer` - The token is of the `bearer` type.\n',
    }),
    user: t.Optional(UserSchema),
  },
  { title: 'Auth' },
)

export const AuthErrorSchema = t.Object(
  {
    error: t.String({ example: 'server_error', description: 'The name of the error.' }),
    error_description: t.String({
      example: "An error has occurred on Vimeo's servers. Please try again.",
      description: 'The description of the error.',
    }),
  },
  { title: 'Auth Error' },
)

export const CommentSchema = t.Object(
  {
    created_on: t.String({
      example: '2018-03-05T21:04:47+00:00',
      description: 'The time in ISO 8601 format when the comment was posted.',
    }),
    metadata: t.Object({
      connections: t.Object({
        replies: t.Object(
          {
            options: t.Array(t.String(), {
              description: 'An array of HTTP methods permitted on this URI.',
            }),
            total: t.Number({
              example: 42,
              description: 'The total number of replies on this connection.',
            }),
            uri: t.String({
              example: '/videos/258684937/comments/12345/replies',
              description: 'The API URI that resolves to the connection data.',
            }),
          },
          { description: "Information about this comment's replies." },
        ),
      }),
    }),
    resource_key: t.String({
      example: 'bac1033deba2310ebba2caec33c23e4beea67aba',
      description: 'The resource key string for the comment.',
    }),
    text: t.String({ example: 'I love this!', description: 'The content of the comment.' }),
    type: t.Literal('video', {
      example: 'video',
      description:
        'The Vimeo content to which the comment relates:\n\nOption descriptions:\n * `video` - The comment is about a video.\n',
    }),
    uri: t.String({
      example: '/videos/258684937/comments/12345',
      description: 'The unique identifier to access the comment resource.',
    }),
    user: t.Union([UserSchema, t.Null()]),
  },
  { title: 'Comment' },
)

export const ContentRatingSchema = t.Object(
  {
    code: t.UnionEnum(['drugs', 'language', 'nudity', 'safe', 'unrated', 'violence'], {
      example: 'violence',
      description:
        'The code that uniquely identifies this content rating:\n\nOption descriptions:\n * `drugs` - Drug or alcohol use.\n * `language` - Profanity or sexually suggestive content.\n * `nudity` - Nudity.\n * `safe` - Suitable for all audiences.\n * `unrated` - No rating.\n * `violence` - Violent or graphic content.\n',
      default: undefined,
    }),
    name: t.String({ example: 'Violence', description: 'The description of this content rating.' }),
    uri: t.Union([
      t.String({
        example: '/contentrating/violence',
        description: 'The canonical relative URI of the content rating.',
      }),
      t.Null(),
    ]),
  },
  { title: 'Content Rating' },
)

export const CreativeCommonsSchema = t.Object(
  {
    code: t.UnionEnum(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0'], {
      example: 'by-sa',
      description:
        'The code that uniquely identifies this Creative Commons license:\n\nOption descriptions:\n * `by` - Attribution\n * `by-nc` - Attribution Non-Commercial\n * `by-nc-nd` - Attribution Non-Commercial No Derivatives\n * `by-nc-sa` - Attribution Non-Commercial Share Alike\n * `by-nd` - Attribution No Derivatives\n * `by-sa` - Attribution Share Alike\n * `cc0` - Public Domain Dedication\n',
      default: undefined,
    }),
    name: t.String({
      example: 'Attribution Share Alike',
      description: 'The description of this Creative Commons license.',
    }),
    uri: t.Union([
      t.String({
        example: '/creativecommons/by-sa',
        description: 'The canonical relative URI of the Creative Commons license.',
      }),
      t.Null(),
    ]),
  },
  { title: 'Creative Commons' },
)

export const CreditSchema = t.Object(
  {
    name: t.String({ example: 'Sam Doe', description: 'The name of the person credited.' }),
    role: t.String({
      example: 'Themselves',
      description:
        'The character that this person portrayed, or the job that this person performed.',
    }),
    uri: t.String({
      example: '/videos/258684937/credits/1234',
      description: 'The unique identifier to access the credits resource.',
    }),
    user: t.Optional(UserSchema),
    video: t.Optional(VideoSchema),
  },
  { title: 'Credit' },
)

export const DomainSchema = t.Object(
  {
    allow_hd: t.Boolean({
      example: true,
      description: 'Whether to permit HD embeds on this domain.',
    }),
    domain: t.String({ example: 'example.com', description: 'The domain name.' }),
    uri: t.String({
      example: '/videos/258684937/privacy/domains/example.com',
      description: 'The URI of the domain.',
    }),
  },
  { title: 'Domain' },
)

export const EndpointSchema = t.Object(
  {
    methods: t.Array(t.String(), { description: 'All HTTP methods permitted on this endpoint.' }),
    path: t.String({
      example: '/me',
      description:
        'The path section of the URL, which, when appended to the API host `https:///api.vimeo.com`, builds a full API endpoint.',
    }),
  },
  { title: 'Endpoint' },
)

export const ErrorSchema = t.Object(
  {
    developer_message: t.String({
      example: 'The specified resource does not exist.',
      description: 'The error message that developers receive.',
    }),
    error: t.String({
      example: 'Something strange occurred. Please try again.',
      description: 'The error message that non-developer users receive.',
    }),
    error_code: t.Number({ example: 5000, description: 'The error code.' }),
    link: t.String({ description: 'A link to more information about the error.' }),
  },
  { title: 'Error' },
)

export const LanguageSchema = t.Object(
  {
    code: t.String({ example: 'en-US', description: 'The code that represents this language.' }),
    name: t.String({
      example: 'English (United States)',
      description: 'The name of the language.',
    }),
  },
  { title: 'Language' },
)

export const LegacyErrorSchema = t.Object(
  {
    error: t.String({
      example: 'Something strange occurred. Please try again.',
      description: 'User-friendly error message',
    }),
  },
  { title: 'Legacy Error' },
)

export const OnDemandGenreSchema = t.Object(
  {
    canonical: t.String({
      example: 'horror',
      description: 'The canonical name or URL slug of the genre.',
    }),
    interactions: t.Object({
      page: t.Object(
        {
          added: t.Boolean({
            example: true,
            description: 'Whether this On Demand genre was added.',
          }),
          options: t.Array(t.String(), {
            description: 'An array of HTTP methods permitted on this URI.',
          }),
          uri: t.String({
            example: '/ondemand/genres/horror/pages/12345',
            description: 'The URI to access the On Demand page.',
          }),
        },
        { description: 'Interactions for On Demand pages that are in this genre.' },
      ),
    }),
    link: t.String({
      example: 'http://vimeo.com/ondemand/browse/horror',
      description: 'The Vimeo URL for this genre.',
    }),
    metadata: t.Object({
      connections: t.Object(
        {
          pages: t.Object(
            {
              options: t.Array(t.String(), {
                description: 'An array of HTTP methods permitted on this URI.',
              }),
              uri: t.String({
                example: '/ondemand/genres/horror/pages',
                description: 'The API URI that resolves to the connection data.',
              }),
            },
            { description: 'Information about the On Demand pages related to this group.' },
          ),
        },
        { description: 'A collection of information connected to this resource.' },
      ),
    }),
    name: t.String({ example: 'Horror', description: 'The descriptive name of the genre.' }),
    uri: t.String({
      example: '/ondemand/genres/horror',
      description: 'The relative URI of the On Demand genre.',
    }),
  },
  { title: 'On Demand Genre' },
)

export const PurchaseInteractionSchema = t.Object(
  {
    buy: t.Optional(
      t.Union([
        t.Object(
          {
            drm: t.Optional(
              t.Boolean({
                example: true,
                description: 'Whether the On Demand video for purchase has DRM.',
              }),
            ),
          },
          { description: 'Information on purchasing this video.' },
        ),
        t.Null(),
      ]),
    ),
    rent: t.Optional(
      t.Union([t.Object({}, { description: 'Information on renting this video.' }), t.Null()]),
    ),
    subscribe: t.Optional(
      t.Union([
        t.Object(
          {
            drm: t.Optional(
              t.Boolean({
                example: true,
                description: 'Whether the On Demand subscription has DRM.',
              }),
            ),
            expires_time: t.Optional(
              t.Union([
                t.String({
                  example: '2018-03-05T21:04:47+00:00',
                  description: 'The time in ISO 8601 format when the On Demand video will expire.',
                }),
                t.Null(),
              ]),
            ),
            link: t.Optional(
              t.Union([
                t.String({
                  example: 'https://vimeo.com/ondemand/darbyforever',
                  description: 'The URL to purchase this On Demand subscription on Vimeo.',
                }),
                t.Null(),
              ]),
            ),
            purchase_time: t.Optional(
              t.Union([
                t.String({
                  example: '2018-03-05T21:04:47+00:00',
                  description: 'The time in ISO 8601 format when the On Demand was purchased.',
                }),
                t.Null(),
              ]),
            ),
            stream: t.Optional(
              t.UnionEnum(['available', 'purchased', 'restricted', 'unavailable'], {
                example: 'available',
                description:
                  "The user's streaming access to this On Demand subscription:\n\nOption descriptions:\n * `available` - The On Demand subscription is available for streaming.\n * `purchased` - The On Demand subscription has been purchased.\n * `restricted` - Streaming for the On Demand subscription is restricted.\n * `unavailable` - The On Demand subscription is unavailable.\n",
                default: undefined,
              }),
            ),
            uri: t.Optional(
              t.Union([
                t.String({
                  example: '/ondemand/pages/61326/products/12345',
                  description: "The On Demand subscription's product URI.",
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'Information on subscribing to this video.' },
        ),
        t.Null(),
      ]),
    ),
  },
  { title: 'Purchase Interaction' },
)

export const OnDemandPageSchema = t.Object(
  {
    background: t.Union([PictureSchema, t.Null()]),
    colors: t.Object(
      {
        primary: t.String({
          example: '#0a0808',
          description: "The hexadecimal color code for the page's primary color.",
        }),
        secondary: t.String({
          example: '#ba4a17',
          description: "The hexadecimal color code for the page's secondary color.",
        }),
      },
      { description: 'The primary and secondary colors used for rendering this On Demand page.' },
    ),
    content_rating: t.Array(t.String(), { description: "An array of the page's content ratings." }),
    created_time: t.Optional(
      t.String({
        example: '2017-05-15T13:42:25+00:00',
        description: 'The time in ISO 8601 format when the page was created.',
      }),
    ),
    description: t.Union([
      t.String({
        example: 'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions"',
        description: 'The description of this On Demand page.',
      }),
      t.Null(),
    ]),
    domain_link: t.Union([
      t.String({
        example: 'https://example.com',
        description: 'The link to this page on its own domain.',
      }),
      t.Null(),
    ]),
    episodes: t.Object(
      {
        buy: t.Object({
          active: t.Boolean({
            example: true,
            description:
              'Whether all the videos on this On Demand page can be purchased as a whole.',
          }),
          price: t.Union([
            t.Number({ example: 9.99, description: 'The default price to buy an episode.' }),
            t.Null(),
          ]),
        }),
        rent: t.Object({
          active: t.Boolean({
            example: true,
            description: 'Whether all the videos on this On Demand page can be rented as a whole.',
          }),
          period: t.Union([
            t.UnionEnum(
              [
                '1 day',
                '1 month',
                '1 week',
                '1 year',
                '2 day',
                '24 hour',
                '3 day',
                '3 month',
                '30 day',
                '48 hour',
                '6 month',
                '60 day',
                '7 day',
                '72 hour',
              ],
              {
                example: '1 day',
                description:
                  'The rental period for the video:\n\nOption descriptions:\n * `1 day` - The rental period is one day.\n * `1 month` - The rental period is one month.\n * `1 week` - The rental period is one week.\n * `1 year` - The rental period is one year.\n * `2 day` - The rental period is two days.\n * `24 hour` - The rental period is 24 hours.\n * `3 day` - The rental period is three days.\n * `3 month` - The rental period is three months.\n * `30 day` - The rental period is 30 days.\n * `48 hour` - The rental period is 48 hours.\n * `6 month` - The rental period is six months.\n * `60 day` - The rental period is 60 days.\n * `7 day` - The rental period is 7 days.\n * `72 hour` - The rental period is 72 hours.\n',
                default: undefined,
              },
            ),
            t.Null(),
          ]),
          price: t.Union([
            t.Number({ example: 2.99, description: 'The default price to rent an episode.' }),
            t.Null(),
          ]),
        }),
      },
      {
        description:
          "Information about this On Demand page's episodes, if the page is for a series.",
      },
    ),
    film: t.Optional(VideoSchema),
    genres: t.Array(OnDemandGenreSchema, { description: 'All the genres assigned to this page.' }),
    link: t.String({
      example: 'https://vimeo.com/ondemand/darbyforever',
      description: 'The link to the page on Vimeo.',
    }),
    metadata: t.Object(
      {
        connections: t.Object(
          {
            metadata: t.Object({
              connections: t.Object({
                comments: t.Object(
                  {
                    options: t.Array(t.String(), {
                      description: 'An array of HTTP methods permitted on this URI.',
                    }),
                    total: t.Number({
                      example: 4,
                      description: 'The total number of comments on this connection.',
                    }),
                    uri: t.String({
                      example: '/ondemand/pages/61326/comments',
                      description: 'The API URI that resolves to the connection data.',
                    }),
                  },
                  { description: 'Information about the comments associated with this page.' },
                ),
                genres: t.Object(
                  {
                    options: t.Array(t.String(), {
                      description: 'An array of HTTP methods permitted on this URI.',
                    }),
                    total: t.Number({
                      example: 9,
                      description: 'The total number of genres on this connection.',
                    }),
                    uri: t.String({
                      example: '/ondemand/pages/61326/genres',
                      description: 'The API URI that resolves to the connection data.',
                    }),
                  },
                  { description: 'Information about the genres associated with this page.' },
                ),
                likes: t.Object(
                  {
                    options: t.Array(t.String(), {
                      description: 'An array of HTTP methods permitted on this URI.',
                    }),
                    total: t.Number({
                      example: 15,
                      description: 'The total number of likes on this connection.',
                    }),
                    uri: t.String({
                      example: '/ondemand/pages/61326/likes',
                      description: 'The API URI that resolves to the connection data.',
                    }),
                  },
                  { description: 'Information about the likes associated with this page.' },
                ),
                pictures: t.Object(
                  {
                    options: t.Array(t.String(), {
                      description: 'An array of HTTP methods permitted on this URI.',
                    }),
                    total: t.Number({
                      example: 3,
                      description: 'The total number of pictures on this connection.',
                    }),
                    uri: t.String({
                      example: '/ondemand/pages/61326/pictures',
                      description: 'The API URI that resolves to the connection data.',
                    }),
                  },
                  { description: 'Information about the pictures associated with this page.' },
                ),
                seasons: t.Object(
                  {
                    options: t.Array(t.String(), {
                      description: 'An array of HTTP methods permitted on this URI.',
                    }),
                    total: t.Number({
                      example: 3,
                      description: 'The total number of seasons on this connection.',
                    }),
                    uri: t.String({
                      example: '/ondemand/pages/61326/seasons',
                      description: 'The API URI that resolves to the connection data.',
                    }),
                  },
                  { description: 'Information about the seasons associated with this page.' },
                ),
                videos: t.Object(
                  {
                    extra_total: t.Number({
                      example: 14,
                      description: 'The total number of extra videos.',
                    }),
                    main_total: t.Number({
                      example: 36,
                      description: 'The total number of main videos.',
                    }),
                    options: t.Array(t.String(), {
                      description: 'An array of HTTP methods permitted on this URI.',
                    }),
                    total: t.Number({
                      example: 50,
                      description: 'The total number of videos on this connection.',
                    }),
                    uri: t.String({
                      example: '/ondemand/pages/61326/videos',
                      description: 'The API URI that resolves to the connection data.',
                    }),
                    viewable_total: t.Number({
                      example: 50,
                      description: 'The total number of viewable videos.',
                    }),
                  },
                  { description: 'Information about the videos associated with this page.' },
                ),
              }),
            }),
          },
          {
            description:
              'A collection of information that is connected to this resource, including videos, genres, and pictures connections.',
          },
        ),
        interactions: PurchaseInteractionSchema,
      },
      { description: 'Metadata about the On Demand page.' },
    ),
    modified_time: t.Optional(
      t.String({
        example: '2017-05-15T13:42:25+00:00',
        description: 'he time in ISO 8601 format when the page was last modified.',
      }),
    ),
    name: t.String({
      example: 'Darby Forever',
      description: 'A descriptive title of this On Demand page.',
    }),
    pictures: t.Union([PictureSchema, t.Null()]),
    preorder: t.Object({
      active: t.Boolean({
        example: true,
        description: 'Whether this page is available for preorder.',
      }),
      cancel_time: t.String({
        example: '2017-05-16T13:13:46+00:00',
        description: 'The time in ISO 8601 format when the preorder was cancelled.',
      }),
      publish_time: t.String({
        example: '2017-05-15T13:12:52+00:00',
        description: 'The time in ISO 8601 format when the preorder was released to the public.',
      }),
      time: t.String({
        example: '2017-05-15T13:13:31+00:00',
        description: 'The time in ISO 8601 format when the preorder started.',
      }),
    }),
    published: t.Object({
      enabled: t.Boolean({
        example: true,
        description: 'Whether this On Demand page has been published.',
      }),
      time: t.String({
        example: '2017-05-15T13:12:52+00:00',
        description: 'The time in IS 8601 format when this page was published.',
      }),
    }),
    rating: t.Union([t.Number({ example: 7, description: 'The rating of this page.' }), t.Null()]),
    resource_key: t.String({
      example: 'bac1033deba2310ebba2caec33c23e4beea67aba',
      description: 'The VOD resource key.',
    }),
    sku: t.Optional(
      t.Union([
        t.String({
          example: 'VIME0001',
          description: 'The creator-designated SKU for this On Demand page.',
        }),
        t.Null(),
      ]),
    ),
    subscription: t.Union([
      t.Object(
        {
          active: t.Boolean({ example: true, description: 'Whether this product is active.' }),
          link: t.Union([
            t.String({
              example: 'https://vimeo.com/ondemand/darbyforever',
              description: 'The link to this product on Vimeo.',
            }),
            t.Null(),
          ]),
          period: t.Optional(t.String({ description: "The product's rental period." })),
          price: t.Object(
            {},
            { description: 'The accepted currencies and respective pricing for this product.' },
          ),
        },
        { description: 'Information about subscribing to this On Demand page, if enabled.' },
      ),
      t.Null(),
    ]),
    theme: t.String({
      example: 'vader',
      description: 'The graphical theme for this On Demand page.',
    }),
    thumbnail: t.Union([PictureSchema, t.Null()]),
    trailer: t.Union([VideoSchema, t.Null()]),
    type: t.UnionEnum(['film', 'series'], {
      example: 'film',
      description:
        'Whether this On Demand page is for a film or a series.\n\nOption descriptions:\n * `film` - The On Demand page is for a film.\n * `series` - The On Demand page is for a series.\n',
      default: undefined,
    }),
    uri: t.String({
      example: '/ondemand/pages/61326',
      description: 'The relative URI of the On Demand page.',
    }),
    user: t.Union([UserSchema, t.Null()]),
  },
  { title: 'On Demand Page' },
)

export const OnDemandPromotionSchema = t.Object(
  {
    access_type: t.UnionEnum(['default', 'vip'], {
      example: 'default',
      description:
        "The type of access that this promotion grants:\n\nOption descriptions:\n * `default` - Grants discounts on existing product offerings.\n * `vip` - Grants free access either to VOD content before it is released or to access types that aren't part of the existing product offerings.\n",
      default: undefined,
    }),
    discount_type: t.UnionEnum(['dollars', 'free', 'percent'], {
      example: 'free',
      description:
        'The type of discount for which this promotion can be used.\n\nOption descriptions:\n * `dollars` - The discount is a certain fixed amount.\n * `free` - The discount is the full purchase price. VIP access promotions always use this discount type.\n * `percent` - The discount is a certain percentage of the full price.\n',
      default: undefined,
    }),
    download: t.Boolean({
      example: true,
      description: 'Whether this promotion grants download access to On Demand content.',
    }),
    label: t.Union([
      t.String({
        example: '8jgaieumbzstujhn8k304iwwezawkvwm',
        description: 'The prefix string for batch codes, or the null value for single codes.',
      }),
      t.Null(),
    ]),
    metadata: t.Object(
      {
        connections: t.Object(
          {
            codes: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 1,
                  description: 'The total number of uses on this connection.',
                }),
                uri: t.String({
                  example: '/ondemand/pages/61326/promotion/12345/codes',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the codes associated with this promotion.' },
            ),
          },
          { description: 'A list of resource URIs related to the On Demand promotion.' },
        ),
      },
      { description: "The video's metadata." },
    ),
    percent_off: t.Number({
      example: 100,
      description: 'The percentage amount that is deducted from the product price.',
    }),
    product_type: t.UnionEnum(['any', 'buy', 'buy_episode', 'rent', 'rent_episode', 'subscribe'], {
      example: 'any',
      description:
        'The type of product to which this promotion can be applied. Only `buy` and `rent` are available for the VIP access type:\n\nOption descriptions:\n * `any` - The promotion can be applied to any product.\n * `buy` - The promotion can be applied to a buyable single video.\n * `buy_episode` - The promotion can be applied to a buyable single episode.\n * `rent` - The promotion can be applied to a rentable single video.\n * `rent_episode` - The promotion can be applied to a rentable single episode.\n * `subscribe` - The promotion can be applied to a subscription.\n',
      default: undefined,
    }),
    stream_period: t.Union([
      t.UnionEnum(
        ['1_week', '1_year', '24_hour', '30_days', '3_month', '48_hour', '6_month', '72_hour'],
        {
          example: '1_week',
          description:
            'The amount of time that the user has access to the VOD content after redeeming a promo code.\n\nOption descriptions:\n * `1_week` - Access lasts for one week.\n * `1_year` - Access lasts for one year.\n * `24_hour` - Access lasts for 24 hours.\n * `30_days` - Access lasts for 30 days.\n * `3_month` - Access lasts for 3 months.\n * `48_hour` - Access lasts for 48 hours.\n * `6_month` - Access lasts for 6 months.\n * `72_hour` - Access lasts for 72 hours.\n',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    total: t.Number({
      example: 1,
      description: 'The total amount of times that this promotion can be used.',
    }),
    type: t.UnionEnum(['batch', 'batch_prefix', 'single'], {
      example: 'batch',
      description:
        'The way in which this promotion can generate promo codes:\n\nOption descriptions:\n * `batch` - Provides many unique promo codes that can only be used once each.\n * `batch_prefix` - Similar to `batch`, except that all codes have a similar prefix string. This mode is deprecated, yet it may still appear for some users.\n * `single` - Provides a single promo code with many uses.\n',
      default: undefined,
    }),
    uri: t.String({
      example: '/ondemand/pages/61326/promotions/12345',
      description: "The promotion's canonical relative URI.",
    }),
  },
  { title: 'On Demand Promotion' },
)

export const OnDemandPromotionCodeSchema = t.Object(
  {
    code: t.String({
      example: '8jgaieumbzstujhn8k304iwwezawkvwm',
      description: 'A promotion code that can be redeemed on Vimeo.',
    }),
    link: t.String({
      example: 'https://vimeo.com/r/0trBLg/OGpnYWlldW',
      description: 'A link to redeem the promotion code instantly.',
    }),
    max_uses: t.Number({
      example: 1,
      description: 'The total amount of times this code can be used.',
    }),
    uses: t.Number({
      example: 0,
      description: 'The number of times that this code has been used.',
    }),
  },
  { title: 'On Demand Promotion Code' },
)

export const OnDemandRegionSchema = t.Object(
  {
    country_code: t.String({
      example: 'US',
      description: 'The ISO 3166-1 alpha-2 code for this country.',
    }),
    country_name: t.String({
      example: 'United States',
      description: 'The descriptive name of this country.',
    }),
    uri: t.String({
      example: '/ondemand/pages/61326/regions/US',
      description: "The region container's relative URI.",
    }),
  },
  { title: 'On Demand Region' },
)

export const OnDemandSeasonSchema = t.Object(
  {
    description: t.String({ example: 'Season 1', description: 'The description for this season.' }),
    metadata: t.Object({
      connections: t.Object({
        videos: t.Object(
          {
            options: t.Array(t.String(), {
              description: 'An array of HTTP methods permitted on this URI.',
            }),
            total: t.Number({
              example: 13,
              description: 'The total number of videos on this connection.',
            }),
            uri: t.String({
              example: '/ondemand/pages/61326/season/12345/videos',
              description: 'The API URI that resolves to the connection ∂data.',
            }),
          },
          { description: 'The Videos connection.' },
        ),
      }),
    }),
    name: t.String({ example: 'Season 1', description: 'The descriptive name of the season.' }),
    position: t.Number({
      example: 1,
      description: 'The position of the season relative to other seasons in the series.',
    }),
    resource_key: t.String({
      example: 'bac1033deba2310ebba2caec33c23e4beea67aba',
      description: 'The unique identifier for this On Demand season.',
    }),
    type: t.String({ example: 'main', description: 'The type of season.' }),
    uri: t.String({
      example: '/ondemand/pages/61326/seasons/12345',
      description: "The season container's relative URI.",
    }),
    user: t.Union([UserSchema, t.Null()]),
  },
  { title: 'On Demand Season' },
)

export const OnDemandVideoSchema = t.Object(
  {
    buy: t.Union([
      t.Object(
        {
          active: t.Boolean({
            example: true,
            description: 'Whether this On Demand video can be purchased.',
          }),
          price: t.Object({}, { description: 'A map of currency type to price.' }),
          purchased: t.Optional(
            t.Boolean({
              example: true,
              description: 'Whether this On Demand video has been purchased.',
            }),
          ),
        },
        { description: 'Information about purchasing this video.' },
      ),
      t.Null(),
    ]),
    description: t.Optional(
      t.String({
        example: 'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
        description: 'Description of the On Demand video.',
      }),
    ),
    duration: t.Optional(
      t.String({ example: '1197', description: 'The duration of the On Demand video.' }),
    ),
    episode: t.Optional(
      t.Number({ example: 1, description: 'The episode number of the On Demand video.' }),
    ),
    interactions: t.Object(
      {
        page: t.Object(
          {
            added: t.Boolean({
              example: true,
              description: 'Whether this On Demand page was added.',
            }),
            options: t.Array(t.String(), {
              description: 'An array of HTTP methods permitted on this URI.',
            }),
            uri: t.String({
              example: '/ondemand/pages/61326',
              description: 'The URI to access the On Demand page.',
            }),
          },
          {
            description:
              "Information about how the authenticated user can interact with the connection to the video's On Demand page.",
          },
        ),
      },
      {
        description:
          'An object containing information about how the authenticated user can interact with this On Demand page.',
      },
    ),
    link: t.String({
      example: 'https://vimeo.com/ondemand/darbyforever/12345',
      description: 'The link to this video on Vimeo.',
    }),
    metadata: t.Object(
      {
        connections: t.Object({
          season: t.Object(
            {
              name: t.String({
                example: 'Season 1',
                description: 'The name of the season on this connection.',
              }),
              options: t.Array(t.String(), {
                description: 'An array of HTTP methods permitted on this URI.',
              }),
              uri: t.String({
                example: '/ondemand/pages/61326/seasons/12345',
                description: 'The API URI that resolves to the connection data.',
              }),
            },
            { description: 'Information about this season.' },
          ),
        }),
        interactions: t.Object({
          likes: t.Object(
            {
              added: t.Boolean({
                example: true,
                description: 'Whether the user has liked this video.',
              }),
              added_time: t.String({
                example: '2017-05-12T21:42:42+00:00',
                description: 'The time in ISO 8601 format when the user liked this video.',
              }),
              uri: t.String({
                example: '/users/152184/likes/12345',
                description: 'The URI for the user to like this video.',
              }),
            },
            { description: "Information about the user's Like interactions with this video." },
          ),
          watchlater: t.Object(
            {
              added: t.Boolean({
                example: true,
                description: 'Whether the user has added this video to their Watch Later queue.',
              }),
              added_time: t.String({
                example: '2017-05-12T21:42:42+00:00',
                description:
                  'The time in ISO 8601 format when the user added this video to their Watch Later queue.',
              }),
              uri: t.String({
                example: '/users/152184/watchlater/12345',
                description: 'The URI for the user to add this video to their Watch Later queue.',
              }),
            },
            {
              description: "Information about the user's Watch Later interactions with this video.",
            },
          ),
        }),
      },
      { description: 'Metadata information about this video.' },
    ),
    name: t.Optional(
      t.String({ example: 'Darby Forever', description: 'The title of the On Demand video.' }),
    ),
    options: t.Optional(
      t.Array(t.String(), { description: 'An array of HTTP methods permitted on this URI.' }),
    ),
    pictures: t.Optional(PictureSchema),
    play_progress: t.Number({
      example: 30,
      description: "The user's most recent play position in seconds for this video.",
    }),
    position: t.Optional(
      t.Number({
        example: 1,
        description:
          'Describes the manual position of this video relative to the other videos owned by this On Demand page.',
      }),
    ),
    release_date: t.Optional(
      t.String({
        example: '2017-05-12T21:06:42+00:00',
        description:
          'The time in ISO 8601 format when the On Demand video was created or published.',
      }),
    ),
    release_year: t.Union([
      t.Number({ example: 2016, description: 'The year that this On Demand video was released.' }),
      t.Null(),
    ]),
    rent: t.Union([
      t.Object(
        {
          active: t.Boolean({
            example: true,
            description: 'Whether this On Demand video can be rented.',
          }),
          price: t.Object({}, { description: 'A map of currency type to price.' }),
          purchased: t.Optional(
            t.Boolean({
              example: true,
              description: 'Whether this On Demand video has been rented.',
            }),
          ),
        },
        { description: 'Information about renting this video.' },
      ),
      t.Null(),
    ]),
    type: t.UnionEnum(['extra', 'main', 'trailer'], {
      example: 'main',
      description:
        'The type of the On Demand video:\n\nOption descriptions:\n * `extra` - The On Demand video is an extra feature.\n * `main` - The On Demand video is a main feature.\n * `trailer` - The On Demand video is a trailer.\n',
      default: undefined,
    }),
    uri: t.String({
      example: '/ondemand/pages/61326/videos/12345',
      description: "The video container's relative URI.",
    }),
    user: t.Optional(UserSchema),
  },
  { title: 'On Demand Video' },
)

export const PlaySchema = t.Object(
  {
    progressive: t.Optional(
      t.Array(
        t.Object({
          created_time: t.String({
            example: '2017-05-16T17:21:51+00:00',
            description: 'The time in ISO 8601 format when this video file was created.',
          }),
          fps: t.Number({ example: 30, description: 'The FPS of the video file.' }),
          height: t.Union([
            t.Number({ example: 720, description: 'The height in pixels of the video.' }),
            t.Null(),
          ]),
          link: t.String({ description: 'The direct link to this video file.' }),
          link_expiration_time: t.String({
            example: '2017-05-16T17:21:51+00:00',
            description: 'The time in ISO 8601 format when the link to this video file expires.',
          }),
          log: t.Optional(t.Object({}, { description: 'The URLs for logging events.' })),
          md5: t.String({
            example: '1bc29b36f623ba82aaf6724fd3b16718',
            description: 'The MD5 hash of the video file.',
          }),
          size: t.Union([
            t.Number({ example: 5000000, description: 'The file size in bytes of this video.' }),
            t.Null(),
          ]),
          type: t.Union([
            t.UnionEnum(['source', 'video/mp4', 'video/webm', 'vp6/x-video'], {
              example: 'source',
              description:
                'The type of the video file:\n\nOption descriptions:\n * `source` - The video is a source file.\n * `video/mp4` - The video is in MP4 format.\n * `video/webm` - The video is in WebM format.\n * `vp6/x-video` - The video is in VP6 format.\n',
              default: undefined,
            }),
            t.Null(),
          ]),
          width: t.Union([
            t.Number({ example: 1280, description: 'The width in pixels of the video.' }),
            t.Null(),
          ]),
        }),
        { description: 'Progressive files.' },
      ),
    ),
    status: t.UnionEnum(['playable', 'purchase_required', 'restricted', 'unavailable'], {
      example: 'playable',
      description:
        'The play status of the video:\n\nOption descriptions:\n * `playable` - The video is playable.\n * `purchase_required` - The video must be purchased.\n * `restricted` - Playback for the video is restricted.\n * `unavailable` - The video is unavailable.\n',
      default: undefined,
    }),
  },
  { title: 'Play' },
)

export const PortfolioSchema = t.Object(
  {
    created_time: t.String({
      example: '2017-05-16T19:56:07+00:00',
      description: 'The time in ISO 8601 format when the portfolio was created.',
    }),
    description: t.Union([
      t.String({
        example: 'The Vimeo Staff original productions.',
        description: "The portfolio's description.",
      }),
      t.Null(),
    ]),
    link: t.String({
      example: 'https://vimeopro.com/staff/originals',
      description: 'The link to the portfolio.',
    }),
    metadata: t.Object(
      {
        connections: t.Object(
          {
            videos: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 18,
                  description: 'The total number of videos on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/portfolios/12345/videos',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the videos contained within this portfolio.' },
            ),
          },
          { description: 'A list of resource URIs related to the album.' },
        ),
      },
      { description: 'Metadata about the album.' },
    ),
    modified_time: t.String({
      example: '2017-05-17T19:56:07+00:00',
      description: "The time in ISO 8601 format when the portfolio's data was last modified.",
    }),
    name: t.String({
      example: 'Vimeo Originals!',
      description: 'The display name of the portfolio.',
    }),
    sort: t.UnionEnum(['alphabetical', 'clips', 'modified', 'recent'], {
      example: 'alphabetical',
      description:
        'The default video sort order for the portfolio:\n\nOption descriptions:\n * `alphabetical` - The default sort order is alphabetical by name.\n * `clips` - The default sort order is video creation date.\n * `modified` - The default sort order is the order in which the videos were modified.\n * `recent` - The default sort order is the order in which the videos were added.\n',
      default: undefined,
    }),
    uri: t.String({
      example: '/users/152184/portfolios/12345',
      description: 'The canonical relative URI of the portfolio.',
    }),
  },
  { title: 'Portfolio' },
)

export const PresetsSchema = t.Object(
  {
    metadata: t.Object(
      {
        connections: t.Object(
          {
            videos: t.Object(
              {
                options: t.Array(t.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: t.Number({
                  example: 13,
                  description: 'The total number of videos on this connection.',
                }),
                uri: t.String({
                  example: '/users/152184/presets/12345/videos',
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about the videos in this preset.' },
            ),
          },
          { description: 'A list of resource URIs related to the album.' },
        ),
      },
      { description: 'Metadata about the album.' },
    ),
    name: t.String({
      example: 'Minimalism',
      description: 'The display name of the presets group.',
    }),
    settings: t.Object(
      {
        buttons: t.Object({
          embed: t.Boolean({
            example: true,
            description: 'Whether the preset includes Embed button settings.',
          }),
          hd: t.Boolean({
            example: true,
            description: 'Whether the preset includes HD button settings.',
          }),
          like: t.Boolean({
            example: true,
            description: 'Whether the preset includes Like button settings.',
          }),
          share: t.Boolean({
            example: true,
            description: 'Whether the present includes Share button settings.',
          }),
          vote: t.Boolean({
            example: true,
            description: 'Whether the preset includes Vote button settings.',
          }),
          watchlater: t.Boolean({
            example: true,
            description: 'Whether the preset includes Watch Later button settings.',
          }),
        }),
        logos: t.Object({
          custom: t.Boolean({
            example: true,
            description: 'Whether the preset includes custom logo settings.',
          }),
          sticky_custom: t.Boolean({
            example: true,
            description: 'Whether the present includes sticky custom logo settings.',
          }),
          vimeo: t.Boolean({
            example: true,
            description: 'Whether the preset includes Vimeo logo settings.',
          }),
        }),
        outro: t.Object({
          clips: t.Optional(
            t.Union([
              t.String({
                example: '/videos/258684937,/videos/273576296',
                description:
                  'A comma-separated list of video URIs. Present only if the type is `uploaded_clips`.',
              }),
              t.Null(),
            ]),
          ),
          link: t.Optional(
            t.Union([
              t.Object(
                {
                  name: t.Optional(
                    t.String({
                      example: 'Example Outro',
                      description: 'The name of the outro link.',
                    }),
                  ),
                  url: t.Optional(
                    t.String({
                      example: 'https://example.com',
                      description: 'The URL of the outro link.',
                    }),
                  ),
                },
                { description: 'The outro link settings. Present only if the type is `link`.' },
              ),
              t.Null(),
            ]),
          ),
          text: t.Optional(
            t.Union([
              t.String({
                example: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
                description: 'The outro text. Present only if the type is `text`.',
              }),
              t.Null(),
            ]),
          ),
          type: t.UnionEnum(['link', 'no idea', 'text', 'uploaded_clips', 'uploaded_videos'], {
            example: 'link',
            description: 'The preset outro type:',
            default: undefined,
          }),
          videos: t.Optional(
            t.Union([
              t.String({
                example: '/videos/258684937,/videos/273576296',
                description:
                  'A comma-separated list of video URIs. Present only if type is `no idea`.',
              }),
              t.Null(),
            ]),
          ),
        }),
      },
      { description: 'The contents of the presets group.' },
    ),
    uri: t.String({
      example: '/users/152184/presets/12345',
      description: 'The canonical relative URI of the presets object.',
    }),
    user: t.Union([UserSchema, t.Null()]),
  },
  { title: 'Presets' },
)

export const TextTrackSchema = t.Object(
  {
    active: t.Boolean({ example: true, description: 'Whether this text track is active.' }),
    hls_link: t.String({
      description: 'The read-only URL of the text track file, intended for use with HLS playback.',
    }),
    hls_link_expires_time: t.String({
      example: '1494888499',
      description:
        'The time in ISO 8601 format when the read-only HLS playback text track file expires.',
    }),
    language: t.Union([
      t.String({
        example: 'en-US',
        description:
          'The language code for this text track. To see a full list, request\n`/languages?filter=texttrack`.',
      }),
      t.Null(),
    ]),
    link: t.String({
      description:
        'The read-only URL of the text track file. You can upload to this link when you create it for the first time.',
    }),
    link_expires_time: t.String({
      example: '1494888499',
      description: 'The time in ISO 8601 format when the text track link expires.',
    }),
    name: t.Union([
      t.String({
        example: 'English Subtitles',
        description: 'The descriptive name of this text track.',
      }),
      t.Null(),
    ]),
    type: t.Union([
      t.UnionEnum(['captions', 'subtitles'], {
        example: 'captions',
        description:
          'The type of the text track:\n\nOption descriptions:\n * `captions` - The text track is for captions.\n * `subtitles` - The text track is for subtitles.\n',
        default: undefined,
      }),
      t.Null(),
    ]),
    uri: t.String({
      example: '/videos/258684937/texttracks/12345',
      description: 'The relative URI of the text track.',
    }),
  },
  { title: 'Text Track' },
)

export const UploadAttemptSchema = t.Object(
  {
    clip: t.Optional(VideoSchema),
    complete_uri: t.Optional(
      t.String({
        example:
          '/users/152184/uploads/12345?video_file_id=5678&upgrade=true&signature=r394y347ffefeff434',
        description: 'The completion URI of the upload.',
      }),
    ),
    form: t.Optional(t.String({ description: 'The HTML upload form.' })),
    ticket_id: t.String({
      example: '3da5dac09',
      description: 'The ticket identifier string for the upload.',
    }),
    upload_link: t.String({
      example: 'https://123456.cloud.vimeo.com/upload?ticket_id=1234asdf',
      description: 'The upload URL.',
    }),
    uri: t.String({ example: '/users/152184/uploads/12345', description: 'The upload URI.' }),
    user: UserSchema,
  },
  { title: 'Upload Attempt' },
)

export const VideoVersionsSchema = t.Object(
  {
    active: t.Boolean({
      example: true,
      description: 'Whether this video version is the currently active one.',
    }),
    app: ApiAppSchema,
    created_time: t.String({
      example: '2018-03-05T21:04:47+00:00',
      description: 'The time in ISO 8601 for when the video version was created.',
    }),
    duration: t.Union([
      t.Number({ example: 81, description: 'The duration of the video version in seconds.' }),
      t.Null(),
    ]),
    filename: t.String({ example: 'rev2.mp4', description: 'The file name of the video version.' }),
    filesize: t.Union([
      t.Number({ example: 4025322521, description: 'The size in byes of the video version file.' }),
      t.Null(),
    ]),
    metadata: t.Object(
      {
        connections: t.Object({
          video: t.Object(
            {
              options: t.Array(t.String(), {
                description: 'An array of HTTP methods permitted on this URI.',
              }),
              total: t.Number({
                example: 5,
                description: 'The total number of videos on this connection.',
              }),
              uri: t.String({
                example: '/videos/258684937',
                description: 'The API URI that resolves to the connection data.',
              }),
            },
            { description: 'Data from video associated with version' },
          ),
        }),
      },
      { description: "The video version's metadata." },
    ),
    modified_time: t.String({
      example: '2018-09-16T09:02:40+00:00',
      description: 'The time in ISO 8601 format when the video version was last modified.',
    }),
    play: PlaySchema,
    upload: t.Union([
      t.Object(
        {
          approach: t.Optional(
            t.UnionEnum(['post', 'pull', 'streaming', 'tus'], {
              example: 'post',
              description: 'The approach for uploading the video.',
              default: undefined,
            }),
          ),
          complete_uri: t.Optional(t.String({ description: 'The URI for completing the upload.' })),
          form: t.Optional(
            t.String({
              description: 'The HTML form for uploading a video through the post approach.',
            }),
          ),
          link: t.Optional(
            t.String({
              description: 'The link of the video to capture through the pull approach.',
            }),
          ),
          redirect_url: t.Optional(
            t.String({ description: 'The redirect URL for the upload app.' }),
          ),
          size: t.Optional(
            t.Number({
              example: 60000,
              description: 'The file size in bytes of the uploaded video.',
            }),
          ),
          status: t.UnionEnum(['complete', 'error', 'in_progress'], {
            example: 'complete',
            description:
              'The status code for the availability of the uploaded video:\n\nOption descriptions:\n * `complete` - The upload is complete.\n * `error` - The upload ended with an error.\n * `in_progress` - The upload is underway.\n',
            default: undefined,
          }),
          upload_link: t.Optional(
            t.String({ description: 'The link for sending video file data.' }),
          ),
        },
        { description: 'The upload information for this version.' },
      ),
      t.Null(),
    ]),
    upload_date: t.Union([
      t.String({
        example: '2018-09-16T09:02:40+00:00',
        description: 'The time in ISO 8601 format when the video version was uploaded.',
      }),
      t.Null(),
    ]),
    uri: t.String({
      example: '/videos/258684937/versions/12345',
      description: "The version's canonical relative URI.",
    }),
    user: t.Union([UserSchema, t.Null()]),
  },
  { title: 'Video Versions' },
)
