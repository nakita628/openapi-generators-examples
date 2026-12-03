import { Type, type Static } from 'typebox'

export const PictureSchema = Type.Object(
  {
    active: Type.Boolean({
      description: 'Whether this picture is the active picture for its parent resource.',
      examples: [true],
    }),
    link: Type.Optional(
      Type.String({
        description:
          'The upload URL for the picture. This field appears when you create the picture resource for the first time.',
      }),
    ),
    resource_key: Type.String({
      description: "The picture's resource key string.",
      examples: ['dc724af18fbdd4e59189f5fe768a5f8311527050'],
    }),
    sizes: Type.Array(
      Type.Object({
        height: Type.Union([
          Type.Number({ description: 'The height of the image.', examples: [720] }),
          Type.Null(),
        ]),
        link: Type.String({
          description: 'The direct link to the image.',
          examples: ['https://i.vimeocdn.com/video/581495283_1280x720.jpg?r=pad'],
        }),
        link_with_play_button: Type.Optional(
          Type.String({
            description: 'The direct link to the image with a play button overlay.',
            examples: [
              'https://i.vimeocdn.com/filter/overlay?src0=https%3A%2F%2Fi.vimeocdn.com%2Fvideo%2F581495283_1280x720.jpg&src1=http%3A%2F%2Ff.vimeocdn.com%2Fp%2Fimages%2Fcrawler_play.png',
            ],
          }),
        ),
        width: Type.Number({ description: 'The width of the image.', examples: [1280] }),
      }),
      { description: 'An array containing reference information about all available image files.' },
    ),
    type: Type.Union([Type.Literal('caution'), Type.Literal('custom'), Type.Literal('default')], {
      description:
        'The type of the picture:\n\nOption descriptions:\n * `caution` - An image that is appropriate for all ages.\n * `custom` - A custom image for the video.\n * `default` - The default image for the video.\n',
      examples: ['caution'],
    }),
    uri: Type.String({
      description: "The picture's URI.",
      examples: ['/users/152184/pictures/12345'],
    }),
  },
  { ref: 'picture' },
)

export type Picture = Static<typeof PictureSchema>

export const CategorySchema = Type.Object(
  {
    icon: Type.Optional(PictureSchema),
    last_video_featured_time: Type.String({
      description: 'The last time, in ISO 8601 format, that a video was featured.',
      examples: ['2017-05-17T17:46:09+00:00'],
    }),
    link: Type.String({
      description: 'The URL to access the category in a browser.',
      examples: ['https://vimeo.com/categories/animation'],
    }),
    metadata: Type.Object(
      {
        connections: Type.Object(
          {
            channels: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of channels on this connection.',
                  examples: [90],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/categories/animation/channels'],
                }),
              },
              { description: 'Information about the channels related to this category.' },
            ),
            groups: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of groups on this connection.',
                  examples: [15],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/categories/animation/groups'],
                }),
              },
              { description: 'Information about the groups related to this category.' },
            ),
            users: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of users on this connection.',
                  examples: [140],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/categories/animation/videos'],
                }),
              },
              { description: 'Information about the users related to this category.' },
            ),
            videos: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of videos on this connection.',
                  examples: [960],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/categories/animation/videos'],
                }),
              },
              { description: 'Information about the videos related to this category.' },
            ),
          },
          { description: 'A collection of information that is connected to this resource.' },
        ),
        interactions: Type.Object(
          {
            follow: Type.Object(
              {
                added: Type.Boolean({
                  description: 'Whether the authenticated user has followed this category.',
                  examples: [true],
                }),
                added_time: Type.Union([
                  Type.String({
                    description:
                      "The time in ISO 8601 format that the user followed this category, or the null value if the user hasn't followed this category.",
                    examples: ['2017-05-17T17:46:09+00:00'],
                  }),
                  Type.Null(),
                ]),
                uri: Type.String({
                  description:
                    'The URI for following or unfollowing this category: PUT to this URI to follow the category, or DELETE to this URI to unfollow the category.',
                  examples: ['/users/152184/categories/animation'],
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
    name: Type.String({
      description: 'The display name that identifies the category.',
      examples: ['Animation'],
    }),
    parent: Type.Union([
      Type.Object(
        {
          link: Type.String({
            description: 'The URL to access the parent category in a browser.',
            examples: ['https://vimeo.com/categories/animation'],
          }),
          name: Type.String({
            description: 'The display name that identifies the parent category.',
            examples: ['Animation'],
          }),
          uri: Type.String({
            description: 'The unique identifier to access the parent of this category resource.',
            examples: ['/categories/animation'],
          }),
        },
        {
          description:
            "The container of this category's parent category, if the current category is a subcategory.",
        },
      ),
      Type.Null(),
    ]),
    pictures: PictureSchema,
    resource_key: Type.String({
      description: 'The resource key of the category.',
      examples: ['e5595241643259c658ed6c85ca82985a6341edc7'],
    }),
    subcategories: Type.Optional(
      Type.Array(
        Type.Object({
          link: Type.String({
            description: 'The URL to access the subcategory in a browser.',
            examples: ['https://vimeo.com/categories/animation/2d/videos'],
          }),
          name: Type.String({
            description: 'The display name that identifies the subcategory.',
            examples: ['2D'],
          }),
          uri: Type.String({
            description: 'The unique identifier to access the subcategory resource.',
            examples: ['/categories/animation/subcategories/2d'],
          }),
        }),
        {
          description:
            'All the subcategories that belong to this category, if the current category is a top-level parent.',
        },
      ),
    ),
    top_level: Type.Boolean({
      description: "Whether the category isn't a subcategory of another category.",
      examples: [true],
    }),
    uri: Type.String({
      description: 'The unique identifier to access the category resource.',
      examples: ['/categories/animation'],
    }),
  },
  { ref: 'category' },
)

export type Category = Static<typeof CategorySchema>

export const TagSchema = Type.Object(
  {
    canonical: Type.String({
      description: 'The normalized canonical tag name.',
      examples: ['awesome'],
    }),
    metadata: Type.Object(
      {
        connections: Type.Object(
          {
            videos: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of videos on this connection.',
                  examples: [34371],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/tags/awesome/videos'],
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
    name: Type.String({ description: 'The tag value.', examples: ['awesome'] }),
    resource_key: Type.String({
      description: "The tag's resource key string.",
      examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
    }),
    uri: Type.String({
      description: 'The canonical relative URI of the tag.',
      examples: ['/videos/258684937/tags/awesome'],
    }),
  },
  { ref: 'tag' },
)

export type Tag = Static<typeof TagSchema>

export const UserSchema = Type.Object(
  {
    account: Type.Union(
      [
        Type.Literal('basic'),
        Type.Literal('business'),
        Type.Literal('live_business'),
        Type.Literal('live_premium'),
        Type.Literal('live_pro'),
        Type.Literal('plus'),
        Type.Literal('pro'),
        Type.Literal('pro_unlimited'),
        Type.Literal('producer'),
      ],
      {
        description:
          "The user's account type:\n\nOption descriptions:\n * `basic` - The user has a Vimeo Basic subscription.\n * `business` - The user has a Vimeo Business subscription.\n * `live_business` - The user has a Vimeo Business Live subscription.\n * `live_premium` - The user has a Vimeo Premium subscription.\n * `live_pro` - The user has a Vimeo PRO Live subscription.\n * `plus` - The user has a Vimeo Plus subscription.\n * `pro` - The user has a Vimeo Pro subscription.\n * `pro_unlimited` - The user has a Vimeo PRO Unlimited subscription.\n * `producer` - The user has a Vimeo Producer subscription.\n",
        examples: ['basic'],
      },
    ),
    bio: Type.Union([
      Type.String({
        description: "The user's bio.",
        examples: ['This is where you will find videos and news updates from the staff.'],
      }),
      Type.Null(),
    ]),
    content_filter: Type.Optional(
      Type.Union(
        [
          Type.Literal('drugs'),
          Type.Literal('language'),
          Type.Literal('nudity'),
          Type.Literal('safe'),
          Type.Literal('unrated'),
          Type.Literal('violence'),
        ],
        {
          description:
            "The user's content filters:\n\nOption descriptions:\n * `drugs` - Drugs or alcohol use.\n * `language` - Profanity or sexually suggestive content.\n * `nudity` - Nudity.\n * `safe` - Suitable for all audiences.\n * `unrated` - No rating.\n * `violence` - Violent or graphic content.\n",
          examples: ['drugs'],
        },
      ),
    ),
    created_time: Type.String({
      description: 'The time in ISO 8601 format when the user account was created.',
      examples: ['2007-01-18T16:40:11+00:00'],
    }),
    email: Type.Optional(
      Type.String({
        description:
          "The user's email address. This data requires a bearer token with the `email` scope.",
        examples: ['user@example.com'],
      }),
    ),
    link: Type.String({
      description: "The absolute URL of this user's profile page.",
      examples: ['https://vimeo.com/staff'],
    }),
    location: Type.Union([
      Type.String({ description: "The user's location.", examples: ['New York City'] }),
      Type.Null(),
    ]),
    metadata: Type.Object(
      {
        connections: Type.Object(
          {
            albums: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of albums on this connection.',
                  examples: [3],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/albums'],
                }),
              },
              { description: 'Information about the albums created by this user.' },
            ),
            appearances: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of appearances on this connection.',
                  examples: [6],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/appearances'],
                }),
              },
              { description: 'Information about the appearances of this user in other videos.' },
            ),
            block: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description:
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                }),
                total: Type.Number({
                  description:
                    'The total number of blocked users on this connection. This data requires a bearer token with the `private` scope.',
                  examples: [73],
                }),
                uri: Type.String({
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  examples: ['/me/block'],
                }),
              },
              {
                description:
                  'Information on the users that the current user has blocked. This data requires a bearer token with the `private` scope.',
              },
            ),
            categories: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of categories on this connection.',
                  examples: [5],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/categories'],
                }),
              },
              { description: "Information about this user's followed categories." },
            ),
            channels: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of channels on this connection.',
                  examples: [4],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/channels'],
                }),
              },
              { description: "Information about this user's subscribed channels." },
            ),
            feed: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/feed'],
                }),
              },
              { description: "Information about this user's feed." },
            ),
            folders: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of folders on this connection.',
                  examples: [9],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/me/folders'],
                }),
              },
              { description: "Information about this user's folders." },
            ),
            followers: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of followers on this connection.',
                  examples: [12],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/followers'],
                }),
              },
              { description: "Information about the user's followers." },
            ),
            following: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of users on this connection.',
                  examples: [47],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/following'],
                }),
              },
              { description: 'Information about the users that the current user is following.' },
            ),
            groups: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of groups on this connection.',
                  examples: [2],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/groups'],
                }),
              },
              { description: 'Information about the groups created by this user.' },
            ),
            likes: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of likes on this connection.',
                  examples: [300],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/likes'],
                }),
              },
              { description: 'Information about the videos that this user has liked.' },
            ),
            moderated_channels: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of channels on this connection.',
                  examples: [1],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/channels?filter=moderated'],
                }),
              },
              { description: 'Information about the channels that this user moderates.' },
            ),
            pictures: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of pictures on this connection.',
                  examples: [3],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/pictures'],
                }),
              },
              { description: "Information about this user's portraits." },
            ),
            portfolios: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of portfolios on this connection.',
                  examples: [5],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/portfolios'],
                }),
              },
              { description: "Information about this user's portfolios." },
            ),
            recommended_channels: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description:
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                }),
                total: Type.Number({
                  description:
                    'The total number of channels on this connection. This data requires a bearer token with the `private` scope.',
                  examples: [4],
                }),
                uri: Type.String({
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  examples: ['/me/recommendations/channels'],
                }),
              },
              {
                description:
                  'A collection of recommended channels for the current user to follow. This data requires a bearer token with the `private` scope.',
              },
            ),
            recommended_users: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description:
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                }),
                total: Type.Number({
                  description:
                    'The total number of users on this connection. This data requires a bearer token with the `private` scope.',
                  examples: [6],
                }),
                uri: Type.String({
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  examples: ['/me/recommendations/users'],
                }),
              },
              {
                description:
                  'A Collection of recommended users for the current user to follow. This data requires a bearer token with the `private` scope.',
              },
            ),
            shared: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of videos on this connection.',
                  examples: [15],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/shared/videos'],
                }),
              },
              { description: 'Information about the videos that have been shared with this user.' },
            ),
            videos: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of videos on this connection.',
                  examples: [36],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/videos'],
                }),
              },
              { description: 'Information about the videos uploaded by this user.' },
            ),
            watched_videos: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of videos on this connection.',
                  examples: [322],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/me/watched/videos'],
                }),
              },
              { description: 'Information about the videos that this user has watched.' },
            ),
            watchlater: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of videos on this connection.',
                  examples: [14],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/watchlater'],
                }),
              },
              { description: 'Information about the videos that this user wants to watch later.' },
            ),
          },
          { description: 'The list of resource URIs related to the user.' },
        ),
        interactions: Type.Object({
          add_privacy_user: Type.Optional(
            Type.Object({
              options: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'An array of the HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                }),
              ),
              uri: Type.Optional(
                Type.String({
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  examples: ['/channels/152184/privacy/users'],
                }),
              ),
            }),
          ),
          block: Type.Object(
            {
              added: Type.Boolean({
                description: 'Whether a user is blocking the current user.',
                examples: [true],
              }),
              added_time: Type.Union([
                Type.String({
                  description:
                    'The time in ISO 8601 format when the block occurred, or the null value if no block exists.',
                  examples: ['2017-05-16T15:05:43+00:00'],
                }),
                Type.Null(),
              ]),
              options: Type.Array(Type.String(), {
                description: 'An array of the HTTP methods permitted on this URI.',
              }),
              uri: Type.String({
                description: 'The URI to block or unblock the user.',
                examples: ['/me/block/3766357'],
              }),
            },
            { description: 'Information related to the block status of this user.' },
          ),
          follow: Type.Object(
            {
              added: Type.Boolean({
                description: 'Whether a user is following the current user.',
                examples: [true],
              }),
              options: Type.Array(Type.String(), {
                description: 'An array of the HTTP methods permitted on this URI.',
              }),
              uri: Type.String({
                description: 'The URI to follow the user.',
                examples: ['/users/152184/following/3766357'],
              }),
            },
            { description: 'Information related to the followed status of this user.' },
          ),
          report: Type.Object(
            {
              options: Type.Array(Type.String(), {
                description: 'An array of the HTTP methods permitted on this URI.',
              }),
              reason: Type.Array(Type.String(), {
                description: 'List of valid reasons for reporting a video.',
              }),
              uri: Type.String({
                description: 'The API URI that resolves to the connection data.',
                examples: ['/users/152184/report'],
              }),
            },
            { description: 'Information regarding where and how to report a user.' },
          ),
        }),
      },
      { description: "The user's metadata." },
    ),
    name: Type.String({ description: "The user's display name.", examples: ['Vimeo Staff'] }),
    pictures: PictureSchema,
    preferences: Type.Optional(
      Type.Object({
        videos: Type.Optional(
          Type.Object({
            privacy: Type.Optional(
              Type.Object({
                add: Type.Optional(
                  Type.Boolean({
                    description: "Whether other users can add the user's videos.",
                    examples: [true],
                  }),
                ),
                comments: Type.Optional(
                  Type.Union(
                    [Type.Literal('anybody'), Type.Literal('contacts'), Type.Literal('nobody')],
                    {
                      description:
                        "The user's privacy preference for comments:\n\nOption descriptions:\n * `anybody` - Anyone can comment on the user's videos.\n * `contacts` - Only contacts can comment on the user's videos.\n * `nobody` - No one can comment on the user's videos.\n",
                      examples: ['anybody'],
                    },
                  ),
                ),
                download: Type.Optional(
                  Type.Boolean({
                    description: "Whether other users can download the user's videos.",
                    examples: [true],
                  }),
                ),
                embed: Type.Optional(
                  Type.Union(
                    [Type.Literal('private'), Type.Literal('public'), Type.Literal('whitelist')],
                    {
                      description:
                        "The user's privacy preference for embeds:\n\nOption descriptions:\n * `private` - Only the user can embed their own videos.\n * `public` - Anyone can embed the user's videos.\n * `whitelist` - Only those on the whitelist can embed the user's videos.\n",
                      examples: ['private'],
                    },
                  ),
                ),
                view: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('anybody'),
                      Type.Literal('contacts'),
                      Type.Literal('disable'),
                      Type.Literal('nobody'),
                      Type.Literal('password'),
                      Type.Literal('unlisted'),
                      Type.Literal('users'),
                    ],
                    {
                      description:
                        "The user's privacy preference for views:\n\nOption descriptions:\n * `anybody` - Anyone can view the user's videos.\n * `contacts` - Only contacts can view the user's videos.\n * `disable` - Views are disabled for the user's videos.\n * `nobody` - No one except the user can view the user's videos.\n * `password` - Only those with the password can view the user's videos.\n * `unlisted` - Anybody can view the user's videos if they have a link.\n * `users` - Only other Vimeo members can view the user's videos.\n",
                      examples: ['anybody'],
                    },
                  ),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    resource_key: Type.String({
      description: "The user's resource key string.",
      examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
    }),
    upload_quota: Type.Object(
      {
        lifetime: Type.Object(
          {
            free: Type.Union([
              Type.Number({
                description: 'The number of bytes remaining in your lifetime maximum.',
                examples: [5000000],
              }),
              Type.Null(),
            ]),
            max: Type.Union([
              Type.Number({
                description:
                  'The total number of bytes that you can upload across the lifetime of your account.',
                examples: [5368709120],
              }),
              Type.Null(),
            ]),
            used: Type.Union([
              Type.Number({
                description:
                  "The number of bytes that you've already uploaded against your lifetime limit.",
                examples: [5368704120],
              }),
              Type.Null(),
            ]),
          },
          { description: "Information about the user's lifetime upload usage." },
        ),
        periodic: Type.Object(
          {
            free: Type.Union([
              Type.Number({
                description:
                  'The number of bytes remaining in your upload quota for the current period.',
                examples: [5000000],
              }),
              Type.Null(),
            ]),
            max: Type.Union([
              Type.Number({
                description: 'The total number of bytes that you can upload per period.',
                examples: [5368709120],
              }),
              Type.Null(),
            ]),
            reset_date: Type.Union([
              Type.String({
                description: 'The time in ISO 8601 format when your upload quota resets.',
                examples: ['2029-03-13T02:35:13-04:00'],
              }),
              Type.Null(),
            ]),
            used: Type.Union([
              Type.Number({
                description:
                  "The number of bytes that you've already uploaded against your quota in the current period.",
                examples: [5368704120],
              }),
              Type.Null(),
            ]),
          },
          { description: "Information about the user's usage for the current period." },
        ),
        space: Type.Object(
          {
            free: Type.Number({
              description: 'The number of bytes remaining in your upload quota.',
              examples: [5000000],
            }),
            max: Type.Union([
              Type.Number({
                description: 'The maximum number of bytes allotted to your upload quota.',
                examples: [5368709120],
              }),
              Type.Null(),
            ]),
            showing: Type.Union([Type.Literal('lifetime'), Type.Literal('periodic')], {
              description:
                'Whether the values of the upload_quota.space fields are for the lifetime quota or the periodic quota.',
              examples: ['lifetime'],
            }),
            used: Type.Number({
              description: "The number of bytes that you've already uploaded against your quota.",
              examples: [5368704120],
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
    uri: Type.String({
      description: "The user's canonical relative URI.",
      examples: ['/users/152184'],
    }),
    websites: Type.Array(
      Type.Object({
        description: Type.Union([
          Type.String({
            description: "The website's description.",
            examples: ['Follow us on Twitter!'],
          }),
          Type.Null(),
        ]),
        link: Type.String({
          description: 'The URL of the website.',
          examples: ['https://twitter.com/vimeo'],
        }),
        name: Type.Union([
          Type.String({ description: 'The name of the website.', examples: ['Twitter'] }),
          Type.Null(),
        ]),
      }),
      { description: "The user's websites." },
    ),
  },
  { ref: 'user' },
)

export type User = Static<typeof UserSchema>

export const ChannelSchema = Type.Object(
  {
    categories: Type.Array(CategorySchema, {
      description:
        'The categories to which this channel belongs as specified by the channel moderators.',
    }),
    created_time: Type.String({
      description: 'The time in ISO 8601 format when the channel was created.',
      examples: ['2007-10-23T17:00:43+00:00'],
    }),
    description: Type.Union([
      Type.String({
        description: "A brief explanation of the channel's content.",
        examples: ['We really love videos, and these are the videos we really, really love.'],
      }),
      Type.Null(),
    ]),
    header: PictureSchema,
    link: Type.String({
      description: 'The URL to access the channel in a browser.',
      examples: ['https://vimeo.com/channels/staffpicks'],
    }),
    metadata: Type.Object(
      {
        connections: Type.Object(
          {
            privacy_users: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description:
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                }),
                total: Type.Number({
                  description:
                    'The total number of users on this connection. This data requires a bearer token with the `private` scope.',
                  examples: [36],
                }),
                uri: Type.String({
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  examples: ['/channels/927/privacy/users'],
                }),
              },
              {
                description:
                  'Information provided to channel moderators about which users they have specifically permitted to access a private channel. This data requires a bearer token with the `private` scope.',
              },
            ),
            users: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of users on this connection.',
                  examples: [794634],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/channels/927/users'],
                }),
              },
              { description: 'Information about the users following or moderating this channel.' },
            ),
            videos: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of videos on this connection.',
                  examples: [12448],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/channels/927/videos'],
                }),
              },
              { description: 'Information about the videos that belong to this channel.' },
            ),
          },
          { description: 'A collection of information that is connected to this resource.' },
        ),
        interactions: Type.Union([
          Type.Object(
            {
              add_moderators: Type.Object(
                {
                  options: Type.Array(Type.String(), {
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                  uri: Type.String({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/channels/1234/moderators'],
                  }),
                },
                {
                  description:
                    'An action indicating that the authenticated user is the owner of the channel and may therefore add other users as channel moderators. This data requires a bearer token with the `private` scope.',
                },
              ),
              add_to: Type.Union([
                Type.Object(
                  {
                    options: Type.Array(Type.String(), {
                      description:
                        'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                    }),
                    uri: Type.String({
                      description:
                        'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                      examples: ['/channels/1234/videos/5678'],
                    }),
                  },
                  {
                    description:
                      'When a channel appears in the context of adding or removing a video from it (`/videos/{video_id}/available_channels`), include information about adding or removing the video. This data requires a bearer token with the `private` scope.',
                  },
                ),
                Type.Null(),
              ]),
              follow: Type.Object(
                {
                  added: Type.Boolean({
                    description:
                      'Whether the authenticated user has followed this channel. This data requires a bearer token with the `private` scope.',
                    examples: [true],
                  }),
                  added_time: Type.Union([
                    Type.String({
                      description:
                        "The time in ISO 8601 format that the user followed this channel, or the null value if the user hasn't followed the channel. This data requires a bearer token with the `private` scope.",
                      examples: ['2017-05-22T17:50:11+00:00'],
                    }),
                    Type.Null(),
                  ]),
                  type: Type.Union([
                    Type.Union([Type.Literal('moderator'), Type.Literal('subscriber')], {
                      description:
                        'Whether the authenticated user is a moderator or subscriber. This data requires a bearer token with the `private` scope.\n\nOption descriptions:\n * `moderator` - The authenticated user is a moderator.\n * `subscriber` - The authenticated user is a subscriber.\n',
                      examples: ['moderator'],
                    }),
                    Type.Null(),
                  ]),
                  uri: Type.String({
                    description:
                      'The URI for following or unfollowing this channel. PUT to this URI to follow the channel, or DELETE to this URI to unfollow the channel. This data requires a bearer token with the `private` scope.',
                    examples: ['/users/1234/channels/927'],
                  }),
                },
                {
                  description:
                    'An action indicating if the authenticated user has followed this channel. This data requires a bearer token with the `private` scope.',
                },
              ),
              moderate_videos: Type.Object(
                {
                  options: Type.Array(Type.String(), {
                    description:
                      'An array of HTTP methods allowed on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                  uri: Type.String({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/channels/1234/videos'],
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
          Type.Null(),
        ]),
      },
      { description: 'Metadata about the channel.' },
    ),
    modified_time: Type.String({
      description: 'The time in ISO 8601 format when the album was last modified.',
      examples: ['2018-03-21T22:52:29+00:00'],
    }),
    name: Type.String({
      description: 'The display name that identifies the channel.',
      examples: ['Vimeo Staff Picks'],
    }),
    pictures: PictureSchema,
    privacy: Type.Object(
      {
        view: Type.Union(
          [Type.Literal('anybody'), Type.Literal('moderators'), Type.Literal('users')],
          {
            description:
              'Who can view the channel:\n\nOption descriptions:\n * `anybody` - Anyone can view the channel.\n * `moderators` - Only moderators can view the channel.\n * `users` - Only registered users can view the channel.\n',
            examples: ['anybody'],
          },
        ),
      },
      { description: 'The privacy settings of the channel.' },
    ),
    resource_key: Type.String({
      description: 'The channel resource key.',
      examples: ['e5595241643259c658ed6c85ca82985a6341edc7'],
    }),
    tags: Type.Array(TagSchema, { description: 'An array of all tags assigned to this channel.' }),
    uri: Type.String({
      description: 'The unique identifier to access the channel resource.',
      examples: ['/channels/927'],
    }),
    user: UserSchema,
  },
  { ref: 'channel' },
)

export type Channel = Static<typeof ChannelSchema>

export const EmbedSettingsSchema = Type.Object(
  {
    buttons: Type.Object(
      {
        embed: Type.Boolean({
          description: 'Whether the Embed button appears in the embeddable player for this video.',
          examples: [true],
        }),
        fullscreen: Type.Boolean({
          description:
            'Whether the Fullscreen button appears in the embeddable player for this video.',
          examples: [true],
        }),
        hd: Type.Boolean({
          description: 'Whether the HD button appears in the embeddable player for this video.',
          examples: [true],
        }),
        like: Type.Boolean({
          description: 'Whether the Like button appears in the embeddable player for this video.',
          examples: [true],
        }),
        scaling: Type.Boolean({
          description:
            'Whether the Scaling button appears in the embeddable player for this video.',
          examples: [true],
        }),
        share: Type.Boolean({
          description: 'Whether the Share button appears in the embeddable player for this video.',
          examples: [true],
        }),
        watchlater: Type.Boolean({
          description:
            'Whether the Watch Later button appears in the embeddable player for this video.',
          examples: [true],
        }),
      },
      {
        description:
          'A collection of information about the buttons that appear on the interface of the embeddable player.',
      },
    ),
    color: Type.String({
      description:
        'The primary player color, which controls the color of the progress bar, buttons, and more.',
      examples: ['#0a0808'],
    }),
    logos: Type.Object(
      {
        custom: Type.Object(
          {
            active: Type.Boolean({
              description: 'Whether the custom logo appears in the embeddable player.',
              examples: [true],
            }),
            link: Type.String({
              description: 'The URL that loads upon clicking the custom logo.',
              examples: ['http://example.com'],
            }),
            sticky: Type.Boolean({
              description:
                'Whether the custom logo appears even when the player interface is hidden.',
              examples: [true],
            }),
          },
          {
            description:
              'A collection of information relating to custom logos in the embeddable player.',
          },
        ),
        vimeo: Type.Boolean({
          description: 'Whether the Vimeo logo appears in the embeddable player for this video.',
          examples: [true],
        }),
      },
      {
        description:
          'A collection of information about the logo in the corner of the embeddable player.',
      },
    ),
    playbar: Type.Boolean({
      description: 'Whether the playbar appears in the embeddable player for this video.',
      examples: [true],
    }),
    speed: Type.Boolean({
      description: 'Whether the speed controls appear in the embeddable player for this video.',
      examples: [true],
    }),
    title: Type.Object(
      {
        name: Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
          description:
            'How the embeddable player handles the video title:\n\nOption descriptions:\n * `hide` - The title is hidden.\n * `show` - The title is shown.\n',
          examples: ['hide'],
        }),
        owner: Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
          description:
            "How the embeddable player handles the video owner's information:\n\nOption descriptions:\n * `hide` - The owner's information is hidden.\n * `show` - The owner's information is shown.\n",
          examples: ['hide'],
        }),
        portrait: Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
          description:
            "How the embeddable player handles the video owner's portrait:\n\nOption descriptions:\n * `hide` - The owner's portrait is hidden\n * `show` - The owner's portrait is shown.\n",
          examples: ['hide'],
        }),
      },
      { description: "A collection of information relating to the embeddable player's title bar." },
    ),
    uri: Type.Optional(
      Type.String({
        description: 'The URI of the embed preset.',
        examples: ['/videos/258684937/presets/12345'],
      }),
    ),
    volume: Type.Boolean({
      description: 'Whether the volume controls appear in the embeddable player for this video.',
      examples: [true],
    }),
  },
  { ref: 'embed-settings' },
)

export type EmbedSettings = Static<typeof EmbedSettingsSchema>

export const ProjectSchema = Type.Object(
  {
    created_time: Type.String({
      description: 'The time in ISO 8601 format when the project was created.',
      examples: ['2017-05-23T14:36:22+00:00'],
    }),
    metadata: Type.Object(
      {
        connections: Type.Object(
          {
            videos: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of videos on this connection.',
                  examples: [12],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/projects/12345/videos'],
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
    modified_time: Type.String({
      description: 'The time in ISO 8601 format when the project was last modified.',
      examples: ['2017-05-23T14:36:22+00:00'],
    }),
    name: Type.String({ description: 'The name of the folder.', examples: ['Rough cuts'] }),
    resource_key: Type.String({
      description: 'The resource key string of the project.',
      examples: ['dc724af18fbdd4e59189f5fe768a5f8311527050'],
    }),
    uri: Type.String({ description: 'The URI of the project.', examples: ['/me/projects/12345'] }),
    user: UserSchema,
  },
  { ref: 'project' },
)

export type Project = Static<typeof ProjectSchema>

export const VideoSchema = Type.Object(
  {
    categories: Type.Array(CategorySchema, {
      description: 'The categories to which this video belongs.',
    }),
    content_rating: Type.Array(Type.String(), {
      description: 'The content ratings of this video.',
    }),
    context: Type.Object(
      {
        action: Type.Union(
          [
            Type.Literal('Added to'),
            Type.Literal('Appearance by'),
            Type.Literal('Liked by'),
            Type.Literal('Uploaded by'),
          ],
          {
            description:
              'The contextual action:\n\nOption descriptions:\n * `Added to` - An Added To action.\n * `Appearance by` - An Appearance By action.\n * `Liked by` - A Liked By action.\n * `Uploaded by` - An Unloaded By action.\n',
            examples: ['Added to'],
          },
        ),
        resource: Type.Union([
          Type.Object(
            {},
            {
              description:
                'The contextual resource: a user, group, or channel representation, or an object of a tag.',
            },
          ),
          Type.Null(),
        ]),
        resource_type: Type.String({
          description: 'The contextual resource type.',
          examples: ['clip'],
        }),
      },
      {
        description:
          "The context of the video's subscription, if this video is part of a subscription.",
      },
    ),
    created_time: Type.String({
      description: 'The time in ISO 8601 format when the video was created.',
      examples: ['2018-03-05T21:04:47+00:00'],
    }),
    description: Type.Union([
      Type.String({
        description: "A brief explanation of the video's content.",
        examples: ['A celebration of 10 years of Staff Picks.'],
      }),
      Type.Null(),
    ]),
    duration: Type.Number({ description: "The video's duration in seconds.", examples: [81] }),
    embed: EmbedSettingsSchema,
    height: Type.Number({ description: "The video's height in pixels.", examples: [1080] }),
    language: Type.Union([
      Type.String({ description: "The video's primary language.", examples: ['en-US'] }),
      Type.Null(),
    ]),
    last_user_action_event_date: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The time in ISO 8601 format when the user last modified the video.',
          examples: ['2018-03-21T23:08:22+00:00'],
        }),
        Type.Null(),
      ]),
    ),
    license: Type.Union(
      [
        Type.Literal('by'),
        Type.Literal('by-nc'),
        Type.Literal('by-nc-nd'),
        Type.Literal('by-nc-sa'),
        Type.Literal('by-nd'),
        Type.Literal('by-sa'),
        Type.Literal('cc0'),
      ],
      {
        description:
          'The [Creative Commons](http://creativecommons.org/licenses/) license used for the video:\n\nOption descriptions:\n * `by` - Attribution\n * `by-nc` - Attribution Non-Commercial\n * `by-nc-nd` - Attribution Non-Commercial No Derivatives\n * `by-nc-sa` - Attribution Non-Commercial Share Alike\n * `by-nd` - Attribution No Derivatives\n * `by-sa` - Attribution Share Alike\n * `cc0` - Public Domain Dedication\n',
        examples: ['by'],
      },
    ),
    link: Type.String({
      description: 'The link to the video.',
      examples: ['https://vimeo.com/258684937'],
    }),
    metadata: Type.Object(
      {
        connections: Type.Object(
          {
            available_albums: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description:
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                }),
                total: Type.Number({
                  description:
                    'The total number of albums on this connection. This data requires a bearer token with the `private` scope.',
                  examples: [14],
                }),
                uri: Type.String({
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  examples: ['/videos/258684937/videos/available_albums'],
                }),
              },
              {
                description:
                  'Information about the albums to which this video may be added. This data requires a bearer token with the `private` scope.',
              },
            ),
            available_channels: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description:
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                }),
                total: Type.Number({
                  description:
                    'The total number of channels on this connection. This data requires a bearer token with the `private` scope.',
                  examples: [14],
                }),
                uri: Type.String({
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  examples: ['/videos/258684937/videos/available_channels'],
                }),
              },
              {
                description:
                  'Information about the channels to which this video may be added. This data requires a bearer token with the `private` scope.',
              },
            ),
            comments: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of comments on this connection.',
                  examples: [14],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/videos/258684937/comments'],
                }),
              },
              { description: 'Information about the comments on this video.' },
            ),
            credits: Type.Union([
              Type.Object(
                {
                  options: Type.Optional(
                    Type.Array(Type.String(), {
                      description: 'An array of HTTP methods permitted on this URI.',
                    }),
                  ),
                  total: Type.Optional(
                    Type.Number({
                      description: 'The total number of users on this connection.',
                      examples: [4],
                    }),
                  ),
                  uri: Type.Optional(
                    Type.String({
                      description: 'The API URI that resolves to the connection data.',
                      examples: ['/videos/258684937/credits'],
                    }),
                  ),
                },
                { description: 'Information about the users credited in this video.' },
              ),
              Type.Null(),
            ]),
            likes: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of likes on this connection.',
                  examples: [230],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/videos/258684937/likes'],
                }),
              },
              { description: 'Information about the users who have liked this video.' },
            ),
            ondemand: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                resource_key: Type.String({
                  description: 'The On Demand connection resource key.',
                  examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/ondemand/pages/61326'],
                }),
              },
              { description: "Information about this video's ondemand data." },
            ),
            pictures: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods allowed on this URI.',
                }),
                total: Type.Number({
                  description: 'Total number of thumbnails on this connection.',
                  examples: [1],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/videos/258684937/pictures'],
                }),
              },
              { description: "Information about this video's thumbnails." },
            ),
            playback: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/videos/258684937/playback'],
                }),
              },
              { description: 'The DRM playback status connection for this video.' },
            ),
            recommendations: Type.Union([
              Type.Object(
                {
                  options: Type.Optional(
                    Type.Array(Type.String(), {
                      description: 'An array of HTTP methods allowed on this URI.',
                    }),
                  ),
                  uri: Type.Optional(
                    Type.String({
                      description: 'The API URI that resolves to the connection data.',
                      examples: ['/videos/258684937/recommendations'],
                    }),
                  ),
                },
                { description: 'The recommendations for this video.' },
              ),
              Type.Null(),
            ]),
            related: Type.Union([
              Type.Object(
                {
                  options: Type.Optional(
                    Type.Array(Type.String(), {
                      description: 'An array of HTTP methods allowed on this URI.',
                    }),
                  ),
                  uri: Type.Optional(
                    Type.String({
                      description: 'The API URI that resolves to the connection data.',
                      examples: ['/videos/258684937?offset=10'],
                    }),
                  ),
                },
                { description: 'Related content for this video.' },
              ),
              Type.Null(),
            ]),
            season: Type.Object(
              {
                name: Type.String({
                  description: 'The name of this season.',
                  examples: ['Season 1'],
                }),
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/ondemand/pages/61326/season/12345'],
                }),
              },
              { description: "Information about the video's season." },
            ),
            texttracks: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of text tracks on this connection.',
                  examples: [2],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/videos/258684937/texttracks'],
                }),
              },
              { description: "Information about this video's text tracks." },
            ),
            trailer: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                resource_key: Type.String({
                  description: 'The trailer connection resource key.',
                  examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/ondemand/pages/61326/videos/12345'],
                }),
              },
              { description: "Information about this video's VOD trailer." },
            ),
            users_with_access: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of users on this connection.',
                  examples: [8],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/videos/258684937/privacy/users'],
                }),
              },
              {
                description:
                  'Information about the user privacy of this video, if the video privacy is `users`.',
              },
            ),
            versions: Type.Object(
              {
                current_uri: Type.Optional(
                  Type.String({
                    description: 'The URI of the current version of the video.',
                    examples: ['/videos/258684937/versions/12345'],
                  }),
                ),
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                resource_key: Type.Optional(
                  Type.String({
                    description: 'The resource key string of the current version of the video.',
                    examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
                  }),
                ),
                total: Type.Number({
                  description: 'The total number of versions on this connection.',
                  examples: [3],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/videos/258684937/versions'],
                }),
              },
              { description: 'Information about the versions of this video.' },
            ),
          },
          { description: 'A list of resource URIs related to the video.' },
        ),
        interactions: Type.Object(
          {
            buy: Type.Union([
              Type.Object(
                {
                  currency: Type.Union([
                    Type.String({
                      description: "The currency code for the current user's region.",
                      examples: ['USD'],
                    }),
                    Type.Null(),
                  ]),
                  display_price: Type.Union([
                    Type.String({
                      description: 'Formatted price to display to buy an On Demand video.',
                      examples: ['5.99'],
                    }),
                    Type.Null(),
                  ]),
                  download: Type.Union(
                    [
                      Type.Literal('available'),
                      Type.Literal('purchased'),
                      Type.Literal('restricted'),
                      Type.Literal('unavailable'),
                    ],
                    {
                      description:
                        "The user's download access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for download.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to download the video.\n * `unavailable` - The video isn't available for download.\n",
                      examples: ['available'],
                    },
                  ),
                  drm: Type.Boolean({
                    description: 'Whether the video has DRM.',
                    examples: [true],
                  }),
                  link: Type.Union([
                    Type.String({
                      description: 'The URL to buy the On Demand video on Vimeo.',
                      examples: ['https://vimeo.com/ondemand/darbyforever'],
                    }),
                    Type.Null(),
                  ]),
                  price: Type.Union([
                    Type.Number({
                      description: 'The numeric value of the price for buying the On Demand video.',
                      examples: [5.99],
                    }),
                    Type.Null(),
                  ]),
                  purchase_time: Type.Union([
                    Type.String({
                      description:
                        'The time in ISO 8601 format when the On Demand video was purchased.',
                      examples: ['2018-03-05T21:04:47+00:00'],
                    }),
                    Type.Null(),
                  ]),
                  stream: Type.Union(
                    [
                      Type.Literal('available'),
                      Type.Literal('purchased'),
                      Type.Literal('restricted'),
                      Type.Literal('unavailable'),
                    ],
                    {
                      description:
                        "The user's streaming access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for streaming.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to stream the video.\n * `unavailable` - The video isn't available for streaming\n",
                      examples: ['available'],
                    },
                  ),
                  uri: Type.Union([
                    Type.String({
                      description: 'The product URI to purchase the On Demand video.',
                      examples: ['/ondemand/pages/61326/products/12345'],
                    }),
                    Type.Null(),
                  ]),
                },
                { description: 'The Buy interaction for a On Demand video.' },
              ),
              Type.Null(),
            ]),
            channel: Type.Union([
              Type.Object(
                {
                  options: Type.Array(Type.String(), {
                    description: 'An array of HTTP methods permitted on this URI.',
                  }),
                  uri: Type.String({
                    description: 'The API URI that resolves to the connection data.',
                  }),
                },
                {
                  description:
                    'When a video is referenced by a channel URI, if the user is a moderator of the channel, include information about removing the video from the channel.',
                },
              ),
              Type.Null(),
            ]),
            like: Type.Object(
              {
                added: Type.Boolean({
                  description: 'Whether the user has liked the video.',
                  examples: [true],
                }),
                added_time: Type.String({
                  description: 'The time in ISO 8601 format when the user liked the video.',
                }),
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              {
                description:
                  'Information about whether the authenticated user has liked this video.',
              },
            ),
            rent: Type.Union([
              Type.Object(
                {
                  currency: Type.Union([
                    Type.String({
                      description: "The currency code for the current user's region.",
                      examples: ['USD'],
                    }),
                    Type.Null(),
                  ]),
                  display_price: Type.Union([
                    Type.String({
                      description: 'Formatted price to display to rent an On Demand video.',
                      examples: ['5.99'],
                    }),
                    Type.Null(),
                  ]),
                  drm: Type.Boolean({
                    description: 'Whether the video has DRM.',
                    examples: [true],
                  }),
                  expires_time: Type.Union([
                    Type.String({
                      description:
                        'The time in ISO 8601 format when the rental period for the video expires.',
                      examples: ['2018-03-05T21:04:47+00:00'],
                    }),
                    Type.Null(),
                  ]),
                  link: Type.Union([
                    Type.String({
                      description: 'The URL to rent the On Demand video on Vimeo.',
                      examples: ['https://vimeo.com/ondemand/darbyforever'],
                    }),
                    Type.Null(),
                  ]),
                  price: Type.Union([
                    Type.Number({
                      description: 'The numeric value of the price for buying the On Demand video.',
                      examples: [5.99],
                    }),
                    Type.Null(),
                  ]),
                  purchase_time: Type.Union([
                    Type.String({
                      description:
                        'The time in ISO 8601 format when the On Demand video was rented.',
                      examples: ['2018-09-16T09:02:40+00:00'],
                    }),
                    Type.Null(),
                  ]),
                  stream: Type.Union(
                    [
                      Type.Literal('available'),
                      Type.Literal('purchased'),
                      Type.Literal('restricted'),
                      Type.Literal('unavailable'),
                    ],
                    {
                      description:
                        "The user's streaming access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for streaming.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to stream the video.\n * `unavailable` - The video isn't available for streaming.\n",
                      examples: ['available'],
                    },
                  ),
                  uri: Type.Union([
                    Type.String({
                      description: 'The product URI to rent the On Demand video.',
                      examples: ['/ondemand/pages/61326/products/12345'],
                    }),
                    Type.Null(),
                  ]),
                },
                { description: 'The Rent interaction for an On Demand video.' },
              ),
              Type.Null(),
            ]),
            report: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                reason: Type.Array(Type.String(), {
                  description: 'A list of valid reasons for reporting a video.',
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              { description: 'Information about where and how to report a video.' },
            ),
            subscribe: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    drm: Type.Optional(
                      Type.Boolean({ description: 'Whether the video has DRM.', examples: [true] }),
                    ),
                    expires_time: Type.Optional(
                      Type.String({
                        description: 'The time in ISO 8601 format when the subscription expires.',
                        examples: ['2018-03-05T21:04:47+00:00'],
                      }),
                    ),
                    purchase_time: Type.Optional(
                      Type.String({
                        description:
                          'The tine in ISO 8601 format when the subscription was purchased.',
                        examples: ['2018-03-02T21:04:47+00:00'],
                      }),
                    ),
                    stream: Type.Optional(
                      Type.String({ description: 'The stream type.', examples: ['purchased'] }),
                    ),
                  },
                  { description: 'Subscription information for an On Demand video.' },
                ),
                Type.Null(),
              ]),
            ),
            watched: Type.Object(
              {
                added: Type.Boolean({
                  description: 'Whether the user has watched the video.',
                  examples: [true],
                }),
                added_time: Type.String({
                  description: 'The time in ISO 8601 format when the user watched the video.',
                }),
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                }),
              },
              {
                description:
                  "Information about removing this video from the user's list of watched videos.",
              },
            ),
            watchlater: Type.Object(
              {
                added: Type.Boolean({
                  description: 'Whether the user has added the video to their Watch later list.',
                  examples: [true],
                }),
                added_time: Type.String({
                  description:
                    'The time in ISO 8601 format when the user added the video to their Watch Later list.',
                }),
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                }),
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
    modified_time: Type.String({
      description: 'The time in ISO 8601 format when the video metadata was last modified.',
      examples: ['2018-09-16T09:02:40+00:00'],
    }),
    name: Type.String({
      description: "The video's title.",
      examples: ['Celebrating 10 Years of Staff Picks'],
    }),
    parent_folder: Type.Optional(Type.Union([ProjectSchema, Type.Null()])),
    password: Type.Optional(
      Type.String({
        description:
          'The privacy-enabled password to watch this video. Only users can see their own video passwords. This data requires a bearer token with the `private` scope.',
        examples: ['hunter1'],
      }),
    ),
    pictures: PictureSchema,
    privacy: Type.Object(
      {
        add: Type.Boolean({
          description: 'Whether the video can be added to collections.',
          examples: [true],
        }),
        comments: Type.Union(
          [Type.Literal('anybody'), Type.Literal('contacts'), Type.Literal('nobody')],
          {
            description:
              'Who can comment on the video:\n\nOption descriptions:\n * `anybody` - Anyone can comment on the video.\n * `contacts` - Only contacts can comment on the video.\n * `nobody` - No one can comment on the video.\n',
            examples: ['anybody'],
          },
        ),
        download: Type.Boolean({
          description: "The video's download permission setting.",
          examples: [true],
        }),
        embed: Type.Union([Type.Literal('private'), Type.Literal('public')], {
          description:
            "The video's embed permission setting:\n\nOption descriptions:\n * `private` - The video is private.\n * `public` - Anyone can embed the video.\n",
          examples: ['private'],
        }),
        view: Type.Union(
          [
            Type.Literal('anybody'),
            Type.Literal('contacts'),
            Type.Literal('disable'),
            Type.Literal('nobody'),
            Type.Literal('password'),
            Type.Literal('unlisted'),
            Type.Literal('users'),
          ],
          {
            description:
              "The general privacy setting for the video:\n\nOption descriptions:\n * `anybody` - Anyone can view the video.\n * `contacts` - Only contacts can view the video.\n * `disable` - Hide from vimeo\n * `nobody` - No one besides the owner can view the video.\n * `password` - Anyone with the video's password can view the video.\n * `unlisted` - Not searchable from vimeo.com\n * `users` - Only people with a Vimeo account can view the video.\n",
            examples: ['anybody'],
          },
        ),
      },
      { description: "The video's privacy setting." },
    ),
    release_time: Type.String({
      description: 'The time in ISO 8601 format when the video was released.',
      examples: ['2018-03-05T21:04:47+00:00'],
    }),
    resource_key: Type.String({
      description: 'The resource key string of the video.',
      examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
    }),
    spatial: Type.Object(
      {
        director_timeline: Type.Array(
          Type.Object({
            pitch: Type.Optional(
              Type.Number({
                description: 'The director timeline pitch, from -90 (minimum) to 90 (maximum).',
                examples: [70],
              }),
            ),
            roll: Type.Optional(
              Type.Number({ description: 'The director timeline roll.', examples: [0] }),
            ),
            time_code: Type.Optional(
              Type.Number({ description: 'The director timeline time code.', examples: [300] }),
            ),
            yaw: Type.Optional(
              Type.Number({
                description: 'The director timeline yaw, from 0 (minimum) to 360 (maximum).',
                examples: [125],
              }),
            ),
          }),
          { description: '360 director timeline.' },
        ),
        field_of_view: Type.Union([
          Type.Number({
            description:
              'The 360 field of view, from 30 (minimum) to 90 (maximum). The default is 50.',
            examples: [50],
          }),
          Type.Null(),
        ]),
        projection: Type.Union([
          Type.Union(
            [
              Type.Literal('cubical'),
              Type.Literal('cylindrical'),
              Type.Literal('dome'),
              Type.Literal('equirectangular'),
              Type.Literal('pyramid'),
            ],
            {
              description:
                'The 360 spatial projection:\n\nOption descriptions:\n * `cubical` - The spatial projection is cubical.\n * `cylindrical` - The spatial projection is cylindrical.\n * `dome` - The spatial projection is dome-shaped.\n * `equirectangular` - The spatial projection is equirectangular.\n * `pyramid` - The spatial projection is pyramid-shaped.\n',
              examples: ['cubical'],
            },
          ),
          Type.Null(),
        ]),
        stereo_format: Type.Union([
          Type.Union(
            [Type.Literal('left-right'), Type.Literal('mono'), Type.Literal('top-bottom')],
            {
              description:
                'The 360 stereo format:\n\nOption descriptions:\n * `left-right` - The stereo format is left-right.\n * `mono` - The audio is monaural.\n * `top-bottom` - The stereo format is top-bottom.\n',
              examples: ['left-right'],
            },
          ),
          Type.Null(),
        ]),
      },
      { description: '360 spatial data.' },
    ),
    stats: Type.Object(
      {
        plays: Type.Union([
          Type.Number({
            description: 'The current total number of times that the video has been played.',
            examples: [20],
          }),
          Type.Null(),
        ]),
      },
      { description: 'A collection of stats associated with this video.' },
    ),
    status: Type.Union([
      Type.Union(
        [
          Type.Literal('available'),
          Type.Literal('quota_exceeded'),
          Type.Literal('total_cap_exceeded'),
          Type.Literal('transcode_starting'),
          Type.Literal('transcoding'),
          Type.Literal('transcoding_error'),
          Type.Literal('unavailable'),
          Type.Literal('uploading'),
          Type.Literal('uploading_error'),
        ],
        {
          description:
            "The status code for the availability of the video. This field is deprecated in favor of `upload` and `transcode`.\n\nOption descriptions:\n * `available` - The video is available.\n * `quota_exceeded` - The user's quota is exceeded with this video.\n * `total_cap_exceeded` - The user has exceeded their total cap with this video.\n * `transcode_starting` - Transcoding is beginning for the video.\n * `transcoding` - Transcoding is underway for the video.\n * `transcoding_error` - There was an error in transcoding the video.\n * `unavailable` - The video is unavailable.\n * `uploading` - The video is being uploaded.\n * `uploading_error` - There was an error in uploading the video.\n",
          examples: ['available'],
        },
      ),
      Type.Null(),
    ]),
    tags: Type.Array(TagSchema, { description: 'An array of all tags assigned to this video.' }),
    transcode: Type.Union([
      Type.Object(
        {
          status: Type.Optional(
            Type.Union(
              [Type.Literal('complete'), Type.Literal('error'), Type.Literal('in_progress')],
              { description: "Status code for this video's availability.", examples: ['complete'] },
            ),
          ),
        },
        { description: 'The transcode information for a video upload.' },
      ),
      Type.Null(),
    ]),
    type: Type.Union([Type.Literal('live'), Type.Literal('stock'), Type.Literal('video')], {
      description:
        'The type of the video.\n\nOption descriptions:\n * `live` - The video is or was a live event.\n * `stock` - The video is a Vimeo Stock video.\n * `video` - The video is a standard Vimeo video.\n',
      examples: ['video'],
    }),
    upload: Type.Union([
      Type.Object(
        {
          approach: Type.Optional(
            Type.Union(
              [
                Type.Literal('post'),
                Type.Literal('pull'),
                Type.Literal('streaming'),
                Type.Literal('tus'),
              ],
              { description: 'The approach for uploading the video.', examples: ['post'] },
            ),
          ),
          complete_uri: Type.Optional(
            Type.String({ description: 'The URI for completing the upload.' }),
          ),
          form: Type.Optional(
            Type.String({
              description: 'The HTML form for uploading a video through the post approach.',
            }),
          ),
          link: Type.Optional(
            Type.String({
              description: 'The link of the video to capture through the pull approach.',
            }),
          ),
          redirect_url: Type.Optional(
            Type.String({ description: 'The redirect URL for the upload app.' }),
          ),
          size: Type.Optional(
            Type.Number({
              description: 'The file size in bytes of the uploaded video.',
              examples: [60000],
            }),
          ),
          status: Type.Union(
            [Type.Literal('complete'), Type.Literal('error'), Type.Literal('in_progress')],
            {
              description:
                'The status code for the availability of the uploaded video:\n\nOption descriptions:\n * `complete` - The upload is complete.\n * `error` - The upload ended with an error.\n * `in_progress` - The upload is underway.\n',
              examples: ['complete'],
            },
          ),
          upload_link: Type.Optional(
            Type.String({ description: 'The link for sending video file data.' }),
          ),
        },
        { description: 'The upload information for this video.' },
      ),
      Type.Null(),
    ]),
    uri: Type.String({
      description: "The video's canonical relative URI.",
      examples: ['/videos/258684937'],
    }),
    user: Type.Union([UserSchema, Type.Null()]),
    width: Type.Number({ description: "The video's width in pixels.", examples: [1920] }),
  },
  { ref: 'video' },
)

export type Video = Static<typeof VideoSchema>

export const GroupSchema = Type.Object(
  {
    created_time: Type.String({
      description: 'The time in ISO 8601 format when the group was created.',
      examples: ['2008-07-05T14:52:43+00:00'],
    }),
    description: Type.Union([
      Type.String({
        description: "The group's description.",
        examples: [
          'Want to participate in our weekly Challenges? Join the Group to receive messages and new Challenges!',
        ],
      }),
      Type.Null(),
    ]),
    link: Type.String({
      description: 'The link to the group.',
      examples: ['https://vimeo.com/groups/weekendchallenge'],
    }),
    metadata: Type.Object(
      {
        connections: Type.Object(
          {
            users: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of users on this connection.',
                  examples: [25798],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/groups/1108/users'],
                }),
              },
              { description: 'Information about the members or moderators of this group.' },
            ),
            videos: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of videos on this connection.',
                  examples: [7252],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/groups/1108/videos'],
                }),
              },
              { description: 'Information about the videos contained within this group.' },
            ),
          },
          { description: 'A collection of information that is connected to this resource.' },
        ),
        interactions: Type.Object(
          {
            join: Type.Object(
              {
                added: Type.Boolean({
                  description:
                    'Whether the authenticated user has followed this group. This data requires a bearer token with the `private` scope.',
                  examples: [true],
                }),
                added_time: Type.Union([
                  Type.String({
                    description:
                      'The time in ISO 8601 format when the user joined this group. This data requires a bearer token with the `private` scope.',
                  }),
                  Type.Null(),
                ]),
                title: Type.Union([
                  Type.String({
                    description:
                      "The user's title, or the null value if not applicable. This data requires a bearer token with the `private` scope.",
                    examples: ['Vimeo Staff'],
                  }),
                  Type.Null(),
                ]),
                type: Type.Union([
                  Type.Union([Type.Literal('member'), Type.Literal('moderator')], {
                    description:
                      'Whether the authenticated user is a moderator or subscriber. This data requires a bearer token with the `private` scope.\n\nOption descriptions:\n * `member` - The authenticated user is a member.\n * `moderator` - The authenticated user is a moderator.\n',
                    examples: ['member'],
                  }),
                  Type.Null(),
                ]),
                uri: Type.String({
                  description:
                    'The URI for following. PUT to this URI to follow, or DELETE to this URI to unfollow. This data requires a bearer token with the `private` scope.',
                  examples: ['/users/152184/groups/1108'],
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
    modified_time: Type.String({
      description: 'The time in ISO 8601 format when the group was last modified.',
      examples: ['2018-09-16T15:41:45+00:00'],
    }),
    name: Type.String({
      description: "The group's display name.",
      examples: ['Vimeo Weekend Challenge'],
    }),
    pictures: PictureSchema,
    privacy: Type.Object(
      {
        comment: Type.Union([Type.Literal('all'), Type.Literal('members')], {
          description:
            'Who can comment on the group:\n\nOption descriptions:\n * `all` - Anyone can comment on the group.\n * `members` - Only members can comment on the group.\n',
          examples: ['all'],
        }),
        invite: Type.Union([Type.Literal('all'), Type.Literal('members')], {
          description:
            'Who can invite new members to the group:\n\nOption descriptions:\n * `all` - Anyone can invite new members to join.\n * `members` - Only group members can invite new members to join.\n',
          examples: ['all'],
        }),
        join: Type.Union([Type.Literal('anybody'), Type.Literal('members')], {
          description:
            'Who can join the group:\n\nOption descriptions:\n * `anybody` - Anyone can join the group.\n * `members` - Only people with a Vimeo account can join the group.\n',
          examples: ['anybody'],
        }),
        videos: Type.Union([Type.Literal('all'), Type.Literal('members')], {
          description:
            'Who can add videos to the group:\n\nOption descriptions:\n * `all` - Anyone can add videos to the group.\n * `members` - Only group members can add videos to the group.\n',
          examples: ['all'],
        }),
        view: Type.Union([Type.Literal('anybody'), Type.Literal('members')], {
          description:
            'Who can view the group:\n\nOption descriptions:\n * `anybody` - Anyone can view the group.\n * `members` - Only group members can view the group.\n',
          examples: ['anybody'],
        }),
      },
      { description: "The group's privacy settings." },
    ),
    resource_key: Type.String({
      description: 'The resource key of the group.',
      examples: ['dc724af18fbdd4e59189f5fe768a5f8311527050'],
    }),
    uri: Type.String({
      description: 'The canonical relative URI of this group.',
      examples: ['/groups/1108'],
    }),
    user: Type.Optional(Type.Union([UserSchema, Type.Null()])),
  },
  { ref: 'group' },
)

export type Group = Static<typeof GroupSchema>

export const Activity31Schema = Type.Object(
  {
    category: Type.Optional(CategorySchema),
    channel: Type.Optional(ChannelSchema),
    clip: VideoSchema,
    group: Type.Optional(GroupSchema),
    metadata: Type.Object(
      {
        connections: Type.Object(
          {
            related: Type.Union([
              Type.Object(
                {
                  options: Type.Array(Type.String(), {
                    description: 'An array of HTTP methods permitted on this URI.',
                  }),
                  uri: Type.String({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/activities?offset=20'],
                  }),
                },
                { description: 'Related content for this activity.' },
              ),
              Type.Null(),
            ]),
          },
          { description: 'A list of resource URIs related to the activity.' },
        ),
      },
      { description: "The activity's metadata." },
    ),
    tag: Type.Optional(TagSchema),
    time: Type.String({
      description: 'Time that the event occurred.',
      examples: ['2017-05-17T17:46:09+00:00'],
    }),
    type: Type.Union(
      [
        Type.Literal('appearance'),
        Type.Literal('category'),
        Type.Literal('channel'),
        Type.Literal('facebook_feed'),
        Type.Literal('group'),
        Type.Literal('like'),
        Type.Literal('ondemand'),
        Type.Literal('share'),
        Type.Literal('tag'),
        Type.Literal('twitter_timeline'),
        Type.Literal('upload'),
      ],
      { description: 'Activity type', examples: ['appearance'] },
    ),
    user: Type.Optional(UserSchema),
  },
  { ref: 'activity-3-1' },
)

export type Activity31 = Static<typeof Activity31Schema>

export const AlbumSchema = Type.Object(
  {
    allow_continuous_play: Type.Boolean({
      description: 'Whether an album should allow continuous play.',
      examples: [true],
    }),
    allow_downloads: Type.Boolean({
      description: 'Whether an album should allow downloads.',
      examples: [true],
    }),
    allow_share: Type.Boolean({
      description: 'Whether an album should allow sharing.',
      examples: [true],
    }),
    autoplay: Type.Boolean({
      description:
        "Whether to start playback of the next video in the album's embedded playlist immediately after the previous video finishes.",
      examples: [true],
    }),
    brand_color: Type.Union([
      Type.String({
        description:
          'Hexadecimal color code for the decorative color. For example, album videos use this color for player buttons.',
        examples: ['ff66ee'],
      }),
      Type.Null(),
    ]),
    created_time: Type.String({
      description: 'The time in ISO 8601 format that the album was created.',
      examples: ['2015-12-17T21:32:44+00:00'],
    }),
    custom_logo: Type.Union([PictureSchema, Type.Null()]),
    description: Type.Union([
      Type.String({
        description: "A brief description of the album's content.",
        examples: ['Vimeo holiday videos!'],
      }),
      Type.Null(),
    ]),
    domain: Type.Union([
      Type.String({
        description: 'The custom domain a user has selected for their album.',
        examples: ['mycustomdomain.com'],
      }),
      Type.Null(),
    ]),
    duration: Type.Number({
      description: 'The total duration in seconds of all the videos in the album.',
      examples: [1163],
    }),
    embed: Type.Object(
      {
        html: Type.Union([
          Type.String({
            description:
              "The responsive HTML code to embed the playlist on a website. This is present only when `privacy.view` isn't password and when the album has embeddable videos.",
          }),
          Type.Null(),
        ]),
      },
      { description: 'Embed data for the album.' },
    ),
    embed_brand_color: Type.Union([
      Type.Boolean({
        description:
          "Whether to show the album's custom brand color in the player of the album's embedded playlist.",
        examples: [true],
      }),
      Type.Null(),
    ]),
    embed_custom_logo: Type.Union([
      Type.Boolean({
        description:
          "Whether to show the album's custom logo in the player of the album's embedded playlist.",
        examples: [true],
      }),
      Type.Null(),
    ]),
    hide_nav: Type.Boolean({
      description: 'Whether to hide the Vimeo navigation when viewing the album.',
      examples: [true],
    }),
    hide_vimeo_logo: Type.Union([
      Type.Boolean({
        description:
          "Whether to hide the Vimeo logo in the player of the album's embedded playlist.",
        examples: [true],
      }),
      Type.Null(),
    ]),
    layout: Type.Union([Type.Literal('grid'), Type.Literal('player')], {
      description: "The album's layout preference",
      examples: ['grid'],
    }),
    link: Type.String({
      description: 'The URL to access the album.',
      examples: ['https://vimeo.com/album/Vimeo Holiday Videos!'],
    }),
    loop: Type.Boolean({
      description:
        'Whether automatic playback will restart at the top of the embedded playlist after reaching the end of the last video in the playlist.',
      examples: [true],
    }),
    metadata: Type.Object(
      {
        connections: Type.Object(
          {
            videos: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of the HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of videos on this connection.',
                  examples: [6],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/albums/3706071/videos'],
                }),
              },
              { description: 'Information about the videos that belong to this album.' },
            ),
          },
          { description: 'A collection of information that is connected to this resource.' },
        ),
        interactions: Type.Union([
          Type.Object(
            {
              add_custom_thumbnails: Type.Object(
                {
                  options: Type.Array(Type.String(), {
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                  uri: Type.String({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/users/123456/albums/654321/custom_thumbnails'],
                  }),
                },
                {
                  description:
                    'An action indicating that the authenticated user is an admin of the album and may therefore add custom thumbnails. This data requires a bearer token with the `private` scope.',
                },
              ),
              add_logos: Type.Object(
                {
                  options: Type.Array(Type.String(), {
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                  uri: Type.String({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/users/123456/albums/654321/logos'],
                  }),
                },
                {
                  description:
                    'An action indicating that the authenticated user is an admin of the album and may therefore add custom logos. This data requires a bearer token with the `private` scope.',
                },
              ),
              add_to: Type.Union([
                Type.Object(
                  {
                    options: Type.Array(Type.String(), {
                      description:
                        'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                    }),
                    uri: Type.String({
                      description:
                        'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                      examples: ['/albums/1234/videos/5678'],
                    }),
                  },
                  {
                    description:
                      'Information about adding or removing a video from the album. This data requires a bearer token with the `private` scope.',
                  },
                ),
                Type.Null(),
              ]),
              add_videos: Type.Object(
                {
                  options: Type.Array(Type.String(), {
                    description:
                      'An array of HTTP methods allowed on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                  uri: Type.String({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/users/123456/albums/654321/videos'],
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
          Type.Null(),
        ]),
      },
      { description: 'Metadata about the album.' },
    ),
    modified_time: Type.String({
      description: 'The time in ISO 8601 format when the album was last modified.',
      examples: ['2018-02-06T21:24:17+00:00'],
    }),
    name: Type.String({
      description: "The album's display name.",
      examples: ['Vimeo Holiday Videos!'],
    }),
    pictures: PictureSchema,
    privacy: Type.Object(
      {
        password: Type.Optional(
          Type.String({
            description:
              'The privacy-enabled password to see this album. Present only when `privacy.view` is `password`.',
            examples: ['hunter1'],
          }),
        ),
        view: Type.Union(
          [Type.Literal('anybody'), Type.Literal('embed_only'), Type.Literal('password')],
          {
            description:
              'Who can view the album:\n\nOption descriptions:\n * `anybody` - Anyone can view the album.\n * `embed_only` - Only owner can see album, can be embedded off-site\n * `password` - Only those with the password can view the album.\n',
            examples: ['anybody'],
          },
        ),
      },
      { description: 'The privacy settings of the album.' },
    ),
    resource_key: Type.String({
      description: 'The album resource key.',
      examples: ['e5595241643259c658ed6c85ca82985a6341edc7'],
    }),
    review_mode: Type.Boolean({
      description: 'Whether album videos should use the review mode URL.',
      examples: [true],
    }),
    share_link: Type.String({ description: 'The URL to share the showcase.' }),
    sort: Type.Union(
      [
        Type.Literal('added_first'),
        Type.Literal('added_last'),
        Type.Literal('alphabetical'),
        Type.Literal('arranged'),
        Type.Literal('comments'),
        Type.Literal('likes'),
        Type.Literal('newest'),
        Type.Literal('oldest'),
        Type.Literal('plays'),
      ],
      { description: 'Sort type of the album.', examples: ['added_first'] },
    ),
    theme: Type.Union([Type.Literal('dark'), Type.Literal('standard')], {
      description: "The album's color theme preference",
      examples: ['dark'],
    }),
    uri: Type.String({ description: "The album's URI.", examples: ['/albums/3706071'] }),
    url: Type.Union([
      Type.String({
        description: 'The custom Vimeo URL a user has selected for their album.',
        examples: ['my-custom-url'],
      }),
      Type.Null(),
    ]),
    use_custom_domain: Type.Boolean({
      description: 'Whether the user has opted in to use a custom domain for their album.',
      examples: [false],
    }),
    user: UserSchema,
    web_brand_color: Type.Boolean({
      description: 'Whether an album should show the brand color in the web layout.',
      examples: [true],
    }),
    web_custom_logo: Type.Boolean({
      description: "Whether an album's custom logo should be shown in the web layout.",
      examples: [true],
    }),
  },
  { ref: 'album' },
)

export type Album = Static<typeof AlbumSchema>

export const ApiAppSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the API app.', examples: ['Vimeo Android'] }),
    uri: Type.String({
      description: 'The canonical URI of the API app.',
      examples: ['/apps/12345'],
    }),
  },
  { ref: 'api-app' },
)

export type ApiApp = Static<typeof ApiAppSchema>

export const AuthSchema = Type.Object(
  {
    access_token: Type.String({
      description: 'The access token string.',
      examples: ['01019a4a62aec63db077317ab7bb429db75652401e'],
    }),
    app: ApiAppSchema,
    expires_on: Type.Optional(
      Type.String({
        description: 'The date and time that the token expires.',
        examples: ['1495048954'],
      }),
    ),
    refresh_token: Type.Optional(
      Type.String({
        description: 'The refresh token string.',
        examples: ['3d3bc8a9cb7debfd01b270e419b2d265983362f9'],
      }),
    ),
    scope: Type.String({
      description: 'The scope or scopes that the token supports.',
      examples: ['private create edit upload public'],
    }),
    token_type: Type.Literal('bearer', {
      description:
        'The token type:\n\nOption descriptions:\n * `bearer` - The token is of the `bearer` type.\n',
      examples: ['bearer'],
    }),
    user: Type.Optional(UserSchema),
  },
  { ref: 'auth' },
)

export type Auth = Static<typeof AuthSchema>

export const AuthErrorSchema = Type.Object(
  {
    error: Type.String({ description: 'The name of the error.', examples: ['server_error'] }),
    error_description: Type.String({
      description: 'The description of the error.',
      examples: ["An error has occurred on Vimeo's servers. Please try again."],
    }),
  },
  { ref: 'auth-error' },
)

export type AuthError = Static<typeof AuthErrorSchema>

export const CommentSchema = Type.Object(
  {
    created_on: Type.String({
      description: 'The time in ISO 8601 format when the comment was posted.',
      examples: ['2018-03-05T21:04:47+00:00'],
    }),
    metadata: Type.Object({
      connections: Type.Object({
        replies: Type.Object(
          {
            options: Type.Array(Type.String(), {
              description: 'An array of HTTP methods permitted on this URI.',
            }),
            total: Type.Number({
              description: 'The total number of replies on this connection.',
              examples: [42],
            }),
            uri: Type.String({
              description: 'The API URI that resolves to the connection data.',
              examples: ['/videos/258684937/comments/12345/replies'],
            }),
          },
          { description: "Information about this comment's replies." },
        ),
      }),
    }),
    resource_key: Type.String({
      description: 'The resource key string for the comment.',
      examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
    }),
    text: Type.String({ description: 'The content of the comment.', examples: ['I love this!'] }),
    type: Type.Literal('video', {
      description:
        'The Vimeo content to which the comment relates:\n\nOption descriptions:\n * `video` - The comment is about a video.\n',
      examples: ['video'],
    }),
    uri: Type.String({
      description: 'The unique identifier to access the comment resource.',
      examples: ['/videos/258684937/comments/12345'],
    }),
    user: Type.Union([UserSchema, Type.Null()]),
  },
  { ref: 'comment' },
)

export type Comment = Static<typeof CommentSchema>

export const ContentRatingSchema = Type.Object(
  {
    code: Type.Union(
      [
        Type.Literal('drugs'),
        Type.Literal('language'),
        Type.Literal('nudity'),
        Type.Literal('safe'),
        Type.Literal('unrated'),
        Type.Literal('violence'),
      ],
      {
        description:
          'The code that uniquely identifies this content rating:\n\nOption descriptions:\n * `drugs` - Drug or alcohol use.\n * `language` - Profanity or sexually suggestive content.\n * `nudity` - Nudity.\n * `safe` - Suitable for all audiences.\n * `unrated` - No rating.\n * `violence` - Violent or graphic content.\n',
        examples: ['violence'],
      },
    ),
    name: Type.String({
      description: 'The description of this content rating.',
      examples: ['Violence'],
    }),
    uri: Type.Union([
      Type.String({
        description: 'The canonical relative URI of the content rating.',
        examples: ['/contentrating/violence'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'content-rating' },
)

export type ContentRating = Static<typeof ContentRatingSchema>

export const CreativeCommonsSchema = Type.Object(
  {
    code: Type.Union(
      [
        Type.Literal('by'),
        Type.Literal('by-nc'),
        Type.Literal('by-nc-nd'),
        Type.Literal('by-nc-sa'),
        Type.Literal('by-nd'),
        Type.Literal('by-sa'),
        Type.Literal('cc0'),
      ],
      {
        description:
          'The code that uniquely identifies this Creative Commons license:\n\nOption descriptions:\n * `by` - Attribution\n * `by-nc` - Attribution Non-Commercial\n * `by-nc-nd` - Attribution Non-Commercial No Derivatives\n * `by-nc-sa` - Attribution Non-Commercial Share Alike\n * `by-nd` - Attribution No Derivatives\n * `by-sa` - Attribution Share Alike\n * `cc0` - Public Domain Dedication\n',
        examples: ['by-sa'],
      },
    ),
    name: Type.String({
      description: 'The description of this Creative Commons license.',
      examples: ['Attribution Share Alike'],
    }),
    uri: Type.Union([
      Type.String({
        description: 'The canonical relative URI of the Creative Commons license.',
        examples: ['/creativecommons/by-sa'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'creative-commons' },
)

export type CreativeCommons = Static<typeof CreativeCommonsSchema>

export const CreditSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the person credited.', examples: ['Sam Doe'] }),
    role: Type.String({
      description:
        'The character that this person portrayed, or the job that this person performed.',
      examples: ['Themselves'],
    }),
    uri: Type.String({
      description: 'The unique identifier to access the credits resource.',
      examples: ['/videos/258684937/credits/1234'],
    }),
    user: Type.Optional(UserSchema),
    video: Type.Optional(VideoSchema),
  },
  { ref: 'credit' },
)

export type Credit = Static<typeof CreditSchema>

export const DomainSchema = Type.Object(
  {
    allow_hd: Type.Boolean({
      description: 'Whether to permit HD embeds on this domain.',
      examples: [true],
    }),
    domain: Type.String({ description: 'The domain name.', examples: ['example.com'] }),
    uri: Type.String({
      description: 'The URI of the domain.',
      examples: ['/videos/258684937/privacy/domains/example.com'],
    }),
  },
  { ref: 'domain' },
)

export type Domain = Static<typeof DomainSchema>

export const EndpointSchema = Type.Object(
  {
    methods: Type.Array(Type.String(), {
      description: 'All HTTP methods permitted on this endpoint.',
    }),
    path: Type.String({
      description:
        'The path section of the URL, which, when appended to the API host `https:///api.vimeo.com`, builds a full API endpoint.',
      examples: ['/me'],
    }),
  },
  { ref: 'endpoint' },
)

export type Endpoint = Static<typeof EndpointSchema>

export const ErrorSchema = Type.Object(
  {
    developer_message: Type.String({
      description: 'The error message that developers receive.',
      examples: ['The specified resource does not exist.'],
    }),
    error: Type.String({
      description: 'The error message that non-developer users receive.',
      examples: ['Something strange occurred. Please try again.'],
    }),
    error_code: Type.Number({ description: 'The error code.', examples: [5000] }),
    link: Type.String({ description: 'A link to more information about the error.' }),
  },
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const LanguageSchema = Type.Object(
  {
    code: Type.String({
      description: 'The code that represents this language.',
      examples: ['en-US'],
    }),
    name: Type.String({
      description: 'The name of the language.',
      examples: ['English (United States)'],
    }),
  },
  { ref: 'language' },
)

export type Language = Static<typeof LanguageSchema>

export const LegacyErrorSchema = Type.Object(
  {
    error: Type.String({
      description: 'User-friendly error message',
      examples: ['Something strange occurred. Please try again.'],
    }),
  },
  { ref: 'legacy-error' },
)

export type LegacyError = Static<typeof LegacyErrorSchema>

export const OnDemandGenreSchema = Type.Object(
  {
    canonical: Type.String({
      description: 'The canonical name or URL slug of the genre.',
      examples: ['horror'],
    }),
    interactions: Type.Object({
      page: Type.Object(
        {
          added: Type.Boolean({
            description: 'Whether this On Demand genre was added.',
            examples: [true],
          }),
          options: Type.Array(Type.String(), {
            description: 'An array of HTTP methods permitted on this URI.',
          }),
          uri: Type.String({
            description: 'The URI to access the On Demand page.',
            examples: ['/ondemand/genres/horror/pages/12345'],
          }),
        },
        { description: 'Interactions for On Demand pages that are in this genre.' },
      ),
    }),
    link: Type.String({
      description: 'The Vimeo URL for this genre.',
      examples: ['http://vimeo.com/ondemand/browse/horror'],
    }),
    metadata: Type.Object({
      connections: Type.Object(
        {
          pages: Type.Object(
            {
              options: Type.Array(Type.String(), {
                description: 'An array of HTTP methods permitted on this URI.',
              }),
              uri: Type.String({
                description: 'The API URI that resolves to the connection data.',
                examples: ['/ondemand/genres/horror/pages'],
              }),
            },
            { description: 'Information about the On Demand pages related to this group.' },
          ),
        },
        { description: 'A collection of information connected to this resource.' },
      ),
    }),
    name: Type.String({ description: 'The descriptive name of the genre.', examples: ['Horror'] }),
    uri: Type.String({
      description: 'The relative URI of the On Demand genre.',
      examples: ['/ondemand/genres/horror'],
    }),
  },
  { ref: 'on-demand-genre' },
)

export type OnDemandGenre = Static<typeof OnDemandGenreSchema>

export const PurchaseInteractionSchema = Type.Object(
  {
    buy: Type.Optional(
      Type.Union([
        Type.Object(
          {
            drm: Type.Optional(
              Type.Boolean({
                description: 'Whether the On Demand video for purchase has DRM.',
                examples: [true],
              }),
            ),
          },
          { description: 'Information on purchasing this video.' },
        ),
        Type.Null(),
      ]),
    ),
    rent: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'Information on renting this video.' }),
        Type.Null(),
      ]),
    ),
    subscribe: Type.Optional(
      Type.Union([
        Type.Object(
          {
            drm: Type.Optional(
              Type.Boolean({
                description: 'Whether the On Demand subscription has DRM.',
                examples: [true],
              }),
            ),
            expires_time: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The time in ISO 8601 format when the On Demand video will expire.',
                  examples: ['2018-03-05T21:04:47+00:00'],
                }),
                Type.Null(),
              ]),
            ),
            link: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The URL to purchase this On Demand subscription on Vimeo.',
                  examples: ['https://vimeo.com/ondemand/darbyforever'],
                }),
                Type.Null(),
              ]),
            ),
            purchase_time: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The time in ISO 8601 format when the On Demand was purchased.',
                  examples: ['2018-03-05T21:04:47+00:00'],
                }),
                Type.Null(),
              ]),
            ),
            stream: Type.Optional(
              Type.Union(
                [
                  Type.Literal('available'),
                  Type.Literal('purchased'),
                  Type.Literal('restricted'),
                  Type.Literal('unavailable'),
                ],
                {
                  description:
                    "The user's streaming access to this On Demand subscription:\n\nOption descriptions:\n * `available` - The On Demand subscription is available for streaming.\n * `purchased` - The On Demand subscription has been purchased.\n * `restricted` - Streaming for the On Demand subscription is restricted.\n * `unavailable` - The On Demand subscription is unavailable.\n",
                  examples: ['available'],
                },
              ),
            ),
            uri: Type.Optional(
              Type.Union([
                Type.String({
                  description: "The On Demand subscription's product URI.",
                  examples: ['/ondemand/pages/61326/products/12345'],
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Information on subscribing to this video.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'purchase-interaction' },
)

export type PurchaseInteraction = Static<typeof PurchaseInteractionSchema>

export const OnDemandPageSchema = Type.Object(
  {
    background: Type.Union([PictureSchema, Type.Null()]),
    colors: Type.Object(
      {
        primary: Type.String({
          description: "The hexadecimal color code for the page's primary color.",
          examples: ['#0a0808'],
        }),
        secondary: Type.String({
          description: "The hexadecimal color code for the page's secondary color.",
          examples: ['#ba4a17'],
        }),
      },
      { description: 'The primary and secondary colors used for rendering this On Demand page.' },
    ),
    content_rating: Type.Array(Type.String(), {
      description: "An array of the page's content ratings.",
    }),
    created_time: Type.Optional(
      Type.String({
        description: 'The time in ISO 8601 format when the page was created.',
        examples: ['2017-05-15T13:42:25+00:00'],
      }),
    ),
    description: Type.Union([
      Type.String({
        description: 'The description of this On Demand page.',
        examples: [
          'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions"',
        ],
      }),
      Type.Null(),
    ]),
    domain_link: Type.Union([
      Type.String({
        description: 'The link to this page on its own domain.',
        examples: ['https://example.com'],
      }),
      Type.Null(),
    ]),
    episodes: Type.Object(
      {
        buy: Type.Object({
          active: Type.Boolean({
            description:
              'Whether all the videos on this On Demand page can be purchased as a whole.',
            examples: [true],
          }),
          price: Type.Union([
            Type.Number({ description: 'The default price to buy an episode.', examples: [9.99] }),
            Type.Null(),
          ]),
        }),
        rent: Type.Object({
          active: Type.Boolean({
            description: 'Whether all the videos on this On Demand page can be rented as a whole.',
            examples: [true],
          }),
          period: Type.Union([
            Type.Union(
              [
                Type.Literal('1 day'),
                Type.Literal('1 month'),
                Type.Literal('1 week'),
                Type.Literal('1 year'),
                Type.Literal('2 day'),
                Type.Literal('24 hour'),
                Type.Literal('3 day'),
                Type.Literal('3 month'),
                Type.Literal('30 day'),
                Type.Literal('48 hour'),
                Type.Literal('6 month'),
                Type.Literal('60 day'),
                Type.Literal('7 day'),
                Type.Literal('72 hour'),
              ],
              {
                description:
                  'The rental period for the video:\n\nOption descriptions:\n * `1 day` - The rental period is one day.\n * `1 month` - The rental period is one month.\n * `1 week` - The rental period is one week.\n * `1 year` - The rental period is one year.\n * `2 day` - The rental period is two days.\n * `24 hour` - The rental period is 24 hours.\n * `3 day` - The rental period is three days.\n * `3 month` - The rental period is three months.\n * `30 day` - The rental period is 30 days.\n * `48 hour` - The rental period is 48 hours.\n * `6 month` - The rental period is six months.\n * `60 day` - The rental period is 60 days.\n * `7 day` - The rental period is 7 days.\n * `72 hour` - The rental period is 72 hours.\n',
                examples: ['1 day'],
              },
            ),
            Type.Null(),
          ]),
          price: Type.Union([
            Type.Number({ description: 'The default price to rent an episode.', examples: [2.99] }),
            Type.Null(),
          ]),
        }),
      },
      {
        description:
          "Information about this On Demand page's episodes, if the page is for a series.",
      },
    ),
    film: Type.Optional(VideoSchema),
    genres: Type.Array(OnDemandGenreSchema, {
      description: 'All the genres assigned to this page.',
    }),
    link: Type.String({
      description: 'The link to the page on Vimeo.',
      examples: ['https://vimeo.com/ondemand/darbyforever'],
    }),
    metadata: Type.Object(
      {
        connections: Type.Object(
          {
            metadata: Type.Object({
              connections: Type.Object({
                comments: Type.Object(
                  {
                    options: Type.Array(Type.String(), {
                      description: 'An array of HTTP methods permitted on this URI.',
                    }),
                    total: Type.Number({
                      description: 'The total number of comments on this connection.',
                      examples: [4],
                    }),
                    uri: Type.String({
                      description: 'The API URI that resolves to the connection data.',
                      examples: ['/ondemand/pages/61326/comments'],
                    }),
                  },
                  { description: 'Information about the comments associated with this page.' },
                ),
                genres: Type.Object(
                  {
                    options: Type.Array(Type.String(), {
                      description: 'An array of HTTP methods permitted on this URI.',
                    }),
                    total: Type.Number({
                      description: 'The total number of genres on this connection.',
                      examples: [9],
                    }),
                    uri: Type.String({
                      description: 'The API URI that resolves to the connection data.',
                      examples: ['/ondemand/pages/61326/genres'],
                    }),
                  },
                  { description: 'Information about the genres associated with this page.' },
                ),
                likes: Type.Object(
                  {
                    options: Type.Array(Type.String(), {
                      description: 'An array of HTTP methods permitted on this URI.',
                    }),
                    total: Type.Number({
                      description: 'The total number of likes on this connection.',
                      examples: [15],
                    }),
                    uri: Type.String({
                      description: 'The API URI that resolves to the connection data.',
                      examples: ['/ondemand/pages/61326/likes'],
                    }),
                  },
                  { description: 'Information about the likes associated with this page.' },
                ),
                pictures: Type.Object(
                  {
                    options: Type.Array(Type.String(), {
                      description: 'An array of HTTP methods permitted on this URI.',
                    }),
                    total: Type.Number({
                      description: 'The total number of pictures on this connection.',
                      examples: [3],
                    }),
                    uri: Type.String({
                      description: 'The API URI that resolves to the connection data.',
                      examples: ['/ondemand/pages/61326/pictures'],
                    }),
                  },
                  { description: 'Information about the pictures associated with this page.' },
                ),
                seasons: Type.Object(
                  {
                    options: Type.Array(Type.String(), {
                      description: 'An array of HTTP methods permitted on this URI.',
                    }),
                    total: Type.Number({
                      description: 'The total number of seasons on this connection.',
                      examples: [3],
                    }),
                    uri: Type.String({
                      description: 'The API URI that resolves to the connection data.',
                      examples: ['/ondemand/pages/61326/seasons'],
                    }),
                  },
                  { description: 'Information about the seasons associated with this page.' },
                ),
                videos: Type.Object(
                  {
                    extra_total: Type.Number({
                      description: 'The total number of extra videos.',
                      examples: [14],
                    }),
                    main_total: Type.Number({
                      description: 'The total number of main videos.',
                      examples: [36],
                    }),
                    options: Type.Array(Type.String(), {
                      description: 'An array of HTTP methods permitted on this URI.',
                    }),
                    total: Type.Number({
                      description: 'The total number of videos on this connection.',
                      examples: [50],
                    }),
                    uri: Type.String({
                      description: 'The API URI that resolves to the connection data.',
                      examples: ['/ondemand/pages/61326/videos'],
                    }),
                    viewable_total: Type.Number({
                      description: 'The total number of viewable videos.',
                      examples: [50],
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
    modified_time: Type.Optional(
      Type.String({
        description: 'he time in ISO 8601 format when the page was last modified.',
        examples: ['2017-05-15T13:42:25+00:00'],
      }),
    ),
    name: Type.String({
      description: 'A descriptive title of this On Demand page.',
      examples: ['Darby Forever'],
    }),
    pictures: Type.Union([PictureSchema, Type.Null()]),
    preorder: Type.Object({
      active: Type.Boolean({
        description: 'Whether this page is available for preorder.',
        examples: [true],
      }),
      cancel_time: Type.String({
        description: 'The time in ISO 8601 format when the preorder was cancelled.',
        examples: ['2017-05-16T13:13:46+00:00'],
      }),
      publish_time: Type.String({
        description: 'The time in ISO 8601 format when the preorder was released to the public.',
        examples: ['2017-05-15T13:12:52+00:00'],
      }),
      time: Type.String({
        description: 'The time in ISO 8601 format when the preorder started.',
        examples: ['2017-05-15T13:13:31+00:00'],
      }),
    }),
    published: Type.Object({
      enabled: Type.Boolean({
        description: 'Whether this On Demand page has been published.',
        examples: [true],
      }),
      time: Type.String({
        description: 'The time in IS 8601 format when this page was published.',
        examples: ['2017-05-15T13:12:52+00:00'],
      }),
    }),
    rating: Type.Union([
      Type.Number({ description: 'The rating of this page.', examples: [7] }),
      Type.Null(),
    ]),
    resource_key: Type.String({
      description: 'The VOD resource key.',
      examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
    }),
    sku: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The creator-designated SKU for this On Demand page.',
          examples: ['VIME0001'],
        }),
        Type.Null(),
      ]),
    ),
    subscription: Type.Union([
      Type.Object(
        {
          active: Type.Boolean({
            description: 'Whether this product is active.',
            examples: [true],
          }),
          link: Type.Union([
            Type.String({
              description: 'The link to this product on Vimeo.',
              examples: ['https://vimeo.com/ondemand/darbyforever'],
            }),
            Type.Null(),
          ]),
          period: Type.Optional(Type.String({ description: "The product's rental period." })),
          price: Type.Object(
            {},
            { description: 'The accepted currencies and respective pricing for this product.' },
          ),
        },
        { description: 'Information about subscribing to this On Demand page, if enabled.' },
      ),
      Type.Null(),
    ]),
    theme: Type.String({
      description: 'The graphical theme for this On Demand page.',
      examples: ['vader'],
    }),
    thumbnail: Type.Union([PictureSchema, Type.Null()]),
    trailer: Type.Union([VideoSchema, Type.Null()]),
    type: Type.Union([Type.Literal('film'), Type.Literal('series')], {
      description:
        'Whether this On Demand page is for a film or a series.\n\nOption descriptions:\n * `film` - The On Demand page is for a film.\n * `series` - The On Demand page is for a series.\n',
      examples: ['film'],
    }),
    uri: Type.String({
      description: 'The relative URI of the On Demand page.',
      examples: ['/ondemand/pages/61326'],
    }),
    user: Type.Union([UserSchema, Type.Null()]),
  },
  { ref: 'on-demand-page' },
)

export type OnDemandPage = Static<typeof OnDemandPageSchema>

export const OnDemandPromotionSchema = Type.Object(
  {
    access_type: Type.Union([Type.Literal('default'), Type.Literal('vip')], {
      description:
        "The type of access that this promotion grants:\n\nOption descriptions:\n * `default` - Grants discounts on existing product offerings.\n * `vip` - Grants free access either to VOD content before it is released or to access types that aren't part of the existing product offerings.\n",
      examples: ['default'],
    }),
    discount_type: Type.Union(
      [Type.Literal('dollars'), Type.Literal('free'), Type.Literal('percent')],
      {
        description:
          'The type of discount for which this promotion can be used.\n\nOption descriptions:\n * `dollars` - The discount is a certain fixed amount.\n * `free` - The discount is the full purchase price. VIP access promotions always use this discount type.\n * `percent` - The discount is a certain percentage of the full price.\n',
        examples: ['free'],
      },
    ),
    download: Type.Boolean({
      description: 'Whether this promotion grants download access to On Demand content.',
      examples: [true],
    }),
    label: Type.Union([
      Type.String({
        description: 'The prefix string for batch codes, or the null value for single codes.',
        examples: ['8jgaieumbzstujhn8k304iwwezawkvwm'],
      }),
      Type.Null(),
    ]),
    metadata: Type.Object(
      {
        connections: Type.Object(
          {
            codes: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of uses on this connection.',
                  examples: [1],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/ondemand/pages/61326/promotion/12345/codes'],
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
    percent_off: Type.Number({
      description: 'The percentage amount that is deducted from the product price.',
      examples: [100],
    }),
    product_type: Type.Union(
      [
        Type.Literal('any'),
        Type.Literal('buy'),
        Type.Literal('buy_episode'),
        Type.Literal('rent'),
        Type.Literal('rent_episode'),
        Type.Literal('subscribe'),
      ],
      {
        description:
          'The type of product to which this promotion can be applied. Only `buy` and `rent` are available for the VIP access type:\n\nOption descriptions:\n * `any` - The promotion can be applied to any product.\n * `buy` - The promotion can be applied to a buyable single video.\n * `buy_episode` - The promotion can be applied to a buyable single episode.\n * `rent` - The promotion can be applied to a rentable single video.\n * `rent_episode` - The promotion can be applied to a rentable single episode.\n * `subscribe` - The promotion can be applied to a subscription.\n',
        examples: ['any'],
      },
    ),
    stream_period: Type.Union([
      Type.Union(
        [
          Type.Literal('1_week'),
          Type.Literal('1_year'),
          Type.Literal('24_hour'),
          Type.Literal('30_days'),
          Type.Literal('3_month'),
          Type.Literal('48_hour'),
          Type.Literal('6_month'),
          Type.Literal('72_hour'),
        ],
        {
          description:
            'The amount of time that the user has access to the VOD content after redeeming a promo code.\n\nOption descriptions:\n * `1_week` - Access lasts for one week.\n * `1_year` - Access lasts for one year.\n * `24_hour` - Access lasts for 24 hours.\n * `30_days` - Access lasts for 30 days.\n * `3_month` - Access lasts for 3 months.\n * `48_hour` - Access lasts for 48 hours.\n * `6_month` - Access lasts for 6 months.\n * `72_hour` - Access lasts for 72 hours.\n',
          examples: ['1_week'],
        },
      ),
      Type.Null(),
    ]),
    total: Type.Number({
      description: 'The total amount of times that this promotion can be used.',
      examples: [1],
    }),
    type: Type.Union(
      [Type.Literal('batch'), Type.Literal('batch_prefix'), Type.Literal('single')],
      {
        description:
          'The way in which this promotion can generate promo codes:\n\nOption descriptions:\n * `batch` - Provides many unique promo codes that can only be used once each.\n * `batch_prefix` - Similar to `batch`, except that all codes have a similar prefix string. This mode is deprecated, yet it may still appear for some users.\n * `single` - Provides a single promo code with many uses.\n',
        examples: ['batch'],
      },
    ),
    uri: Type.String({
      description: "The promotion's canonical relative URI.",
      examples: ['/ondemand/pages/61326/promotions/12345'],
    }),
  },
  { ref: 'on-demand-promotion' },
)

export type OnDemandPromotion = Static<typeof OnDemandPromotionSchema>

export const OnDemandPromotionCodeSchema = Type.Object(
  {
    code: Type.String({
      description: 'A promotion code that can be redeemed on Vimeo.',
      examples: ['8jgaieumbzstujhn8k304iwwezawkvwm'],
    }),
    link: Type.String({
      description: 'A link to redeem the promotion code instantly.',
      examples: ['https://vimeo.com/r/0trBLg/OGpnYWlldW'],
    }),
    max_uses: Type.Number({
      description: 'The total amount of times this code can be used.',
      examples: [1],
    }),
    uses: Type.Number({
      description: 'The number of times that this code has been used.',
      examples: [0],
    }),
  },
  { ref: 'on-demand-promotion-code' },
)

export type OnDemandPromotionCode = Static<typeof OnDemandPromotionCodeSchema>

export const OnDemandRegionSchema = Type.Object(
  {
    country_code: Type.String({
      description: 'The ISO 3166-1 alpha-2 code for this country.',
      examples: ['US'],
    }),
    country_name: Type.String({
      description: 'The descriptive name of this country.',
      examples: ['United States'],
    }),
    uri: Type.String({
      description: "The region container's relative URI.",
      examples: ['/ondemand/pages/61326/regions/US'],
    }),
  },
  { ref: 'on-demand-region' },
)

export type OnDemandRegion = Static<typeof OnDemandRegionSchema>

export const OnDemandSeasonSchema = Type.Object(
  {
    description: Type.String({
      description: 'The description for this season.',
      examples: ['Season 1'],
    }),
    metadata: Type.Object({
      connections: Type.Object({
        videos: Type.Object(
          {
            options: Type.Array(Type.String(), {
              description: 'An array of HTTP methods permitted on this URI.',
            }),
            total: Type.Number({
              description: 'The total number of videos on this connection.',
              examples: [13],
            }),
            uri: Type.String({
              description: 'The API URI that resolves to the connection ∂data.',
              examples: ['/ondemand/pages/61326/season/12345/videos'],
            }),
          },
          { description: 'The Videos connection.' },
        ),
      }),
    }),
    name: Type.String({
      description: 'The descriptive name of the season.',
      examples: ['Season 1'],
    }),
    position: Type.Number({
      description: 'The position of the season relative to other seasons in the series.',
      examples: [1],
    }),
    resource_key: Type.String({
      description: 'The unique identifier for this On Demand season.',
      examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
    }),
    type: Type.String({ description: 'The type of season.', examples: ['main'] }),
    uri: Type.String({
      description: "The season container's relative URI.",
      examples: ['/ondemand/pages/61326/seasons/12345'],
    }),
    user: Type.Union([UserSchema, Type.Null()]),
  },
  { ref: 'on-demand-season' },
)

export type OnDemandSeason = Static<typeof OnDemandSeasonSchema>

export const OnDemandVideoSchema = Type.Object(
  {
    buy: Type.Union([
      Type.Object(
        {
          active: Type.Boolean({
            description: 'Whether this On Demand video can be purchased.',
            examples: [true],
          }),
          price: Type.Object({}, { description: 'A map of currency type to price.' }),
          purchased: Type.Optional(
            Type.Boolean({
              description: 'Whether this On Demand video has been purchased.',
              examples: [true],
            }),
          ),
        },
        { description: 'Information about purchasing this video.' },
      ),
      Type.Null(),
    ]),
    description: Type.Optional(
      Type.String({
        description: 'Description of the On Demand video.',
        examples: [
          'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
        ],
      }),
    ),
    duration: Type.Optional(
      Type.String({ description: 'The duration of the On Demand video.', examples: ['1197'] }),
    ),
    episode: Type.Optional(
      Type.Number({ description: 'The episode number of the On Demand video.', examples: [1] }),
    ),
    interactions: Type.Object(
      {
        page: Type.Object(
          {
            added: Type.Boolean({
              description: 'Whether this On Demand page was added.',
              examples: [true],
            }),
            options: Type.Array(Type.String(), {
              description: 'An array of HTTP methods permitted on this URI.',
            }),
            uri: Type.String({
              description: 'The URI to access the On Demand page.',
              examples: ['/ondemand/pages/61326'],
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
    link: Type.String({
      description: 'The link to this video on Vimeo.',
      examples: ['https://vimeo.com/ondemand/darbyforever/12345'],
    }),
    metadata: Type.Object(
      {
        connections: Type.Object({
          season: Type.Object(
            {
              name: Type.String({
                description: 'The name of the season on this connection.',
                examples: ['Season 1'],
              }),
              options: Type.Array(Type.String(), {
                description: 'An array of HTTP methods permitted on this URI.',
              }),
              uri: Type.String({
                description: 'The API URI that resolves to the connection data.',
                examples: ['/ondemand/pages/61326/seasons/12345'],
              }),
            },
            { description: 'Information about this season.' },
          ),
        }),
        interactions: Type.Object({
          likes: Type.Object(
            {
              added: Type.Boolean({
                description: 'Whether the user has liked this video.',
                examples: [true],
              }),
              added_time: Type.String({
                description: 'The time in ISO 8601 format when the user liked this video.',
                examples: ['2017-05-12T21:42:42+00:00'],
              }),
              uri: Type.String({
                description: 'The URI for the user to like this video.',
                examples: ['/users/152184/likes/12345'],
              }),
            },
            { description: "Information about the user's Like interactions with this video." },
          ),
          watchlater: Type.Object(
            {
              added: Type.Boolean({
                description: 'Whether the user has added this video to their Watch Later queue.',
                examples: [true],
              }),
              added_time: Type.String({
                description:
                  'The time in ISO 8601 format when the user added this video to their Watch Later queue.',
                examples: ['2017-05-12T21:42:42+00:00'],
              }),
              uri: Type.String({
                description: 'The URI for the user to add this video to their Watch Later queue.',
                examples: ['/users/152184/watchlater/12345'],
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
    name: Type.Optional(
      Type.String({
        description: 'The title of the On Demand video.',
        examples: ['Darby Forever'],
      }),
    ),
    options: Type.Optional(
      Type.Array(Type.String(), { description: 'An array of HTTP methods permitted on this URI.' }),
    ),
    pictures: Type.Optional(PictureSchema),
    play_progress: Type.Number({
      description: "The user's most recent play position in seconds for this video.",
      examples: [30],
    }),
    position: Type.Optional(
      Type.Number({
        description:
          'Describes the manual position of this video relative to the other videos owned by this On Demand page.',
        examples: [1],
      }),
    ),
    release_date: Type.Optional(
      Type.String({
        description:
          'The time in ISO 8601 format when the On Demand video was created or published.',
        examples: ['2017-05-12T21:06:42+00:00'],
      }),
    ),
    release_year: Type.Union([
      Type.Number({
        description: 'The year that this On Demand video was released.',
        examples: [2016],
      }),
      Type.Null(),
    ]),
    rent: Type.Union([
      Type.Object(
        {
          active: Type.Boolean({
            description: 'Whether this On Demand video can be rented.',
            examples: [true],
          }),
          price: Type.Object({}, { description: 'A map of currency type to price.' }),
          purchased: Type.Optional(
            Type.Boolean({
              description: 'Whether this On Demand video has been rented.',
              examples: [true],
            }),
          ),
        },
        { description: 'Information about renting this video.' },
      ),
      Type.Null(),
    ]),
    type: Type.Union([Type.Literal('extra'), Type.Literal('main'), Type.Literal('trailer')], {
      description:
        'The type of the On Demand video:\n\nOption descriptions:\n * `extra` - The On Demand video is an extra feature.\n * `main` - The On Demand video is a main feature.\n * `trailer` - The On Demand video is a trailer.\n',
      examples: ['main'],
    }),
    uri: Type.String({
      description: "The video container's relative URI.",
      examples: ['/ondemand/pages/61326/videos/12345'],
    }),
    user: Type.Optional(UserSchema),
  },
  { ref: 'on-demand-video' },
)

export type OnDemandVideo = Static<typeof OnDemandVideoSchema>

export const PlaySchema = Type.Object(
  {
    progressive: Type.Optional(
      Type.Array(
        Type.Object({
          created_time: Type.String({
            description: 'The time in ISO 8601 format when this video file was created.',
            examples: ['2017-05-16T17:21:51+00:00'],
          }),
          fps: Type.Number({ description: 'The FPS of the video file.', examples: [30] }),
          height: Type.Union([
            Type.Number({ description: 'The height in pixels of the video.', examples: [720] }),
            Type.Null(),
          ]),
          link: Type.String({ description: 'The direct link to this video file.' }),
          link_expiration_time: Type.String({
            description: 'The time in ISO 8601 format when the link to this video file expires.',
            examples: ['2017-05-16T17:21:51+00:00'],
          }),
          log: Type.Optional(Type.Object({}, { description: 'The URLs for logging events.' })),
          md5: Type.String({
            description: 'The MD5 hash of the video file.',
            examples: ['1bc29b36f623ba82aaf6724fd3b16718'],
          }),
          size: Type.Union([
            Type.Number({
              description: 'The file size in bytes of this video.',
              examples: [5000000],
            }),
            Type.Null(),
          ]),
          type: Type.Union([
            Type.Union(
              [
                Type.Literal('source'),
                Type.Literal('video/mp4'),
                Type.Literal('video/webm'),
                Type.Literal('vp6/x-video'),
              ],
              {
                description:
                  'The type of the video file:\n\nOption descriptions:\n * `source` - The video is a source file.\n * `video/mp4` - The video is in MP4 format.\n * `video/webm` - The video is in WebM format.\n * `vp6/x-video` - The video is in VP6 format.\n',
                examples: ['source'],
              },
            ),
            Type.Null(),
          ]),
          width: Type.Union([
            Type.Number({ description: 'The width in pixels of the video.', examples: [1280] }),
            Type.Null(),
          ]),
        }),
        { description: 'Progressive files.' },
      ),
    ),
    status: Type.Union(
      [
        Type.Literal('playable'),
        Type.Literal('purchase_required'),
        Type.Literal('restricted'),
        Type.Literal('unavailable'),
      ],
      {
        description:
          'The play status of the video:\n\nOption descriptions:\n * `playable` - The video is playable.\n * `purchase_required` - The video must be purchased.\n * `restricted` - Playback for the video is restricted.\n * `unavailable` - The video is unavailable.\n',
        examples: ['playable'],
      },
    ),
  },
  { ref: 'play' },
)

export type Play = Static<typeof PlaySchema>

export const PortfolioSchema = Type.Object(
  {
    created_time: Type.String({
      description: 'The time in ISO 8601 format when the portfolio was created.',
      examples: ['2017-05-16T19:56:07+00:00'],
    }),
    description: Type.Union([
      Type.String({
        description: "The portfolio's description.",
        examples: ['The Vimeo Staff original productions.'],
      }),
      Type.Null(),
    ]),
    link: Type.String({
      description: 'The link to the portfolio.',
      examples: ['https://vimeopro.com/staff/originals'],
    }),
    metadata: Type.Object(
      {
        connections: Type.Object(
          {
            videos: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of videos on this connection.',
                  examples: [18],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/portfolios/12345/videos'],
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
    modified_time: Type.String({
      description: "The time in ISO 8601 format when the portfolio's data was last modified.",
      examples: ['2017-05-17T19:56:07+00:00'],
    }),
    name: Type.String({
      description: 'The display name of the portfolio.',
      examples: ['Vimeo Originals!'],
    }),
    sort: Type.Union(
      [
        Type.Literal('alphabetical'),
        Type.Literal('clips'),
        Type.Literal('modified'),
        Type.Literal('recent'),
      ],
      {
        description:
          'The default video sort order for the portfolio:\n\nOption descriptions:\n * `alphabetical` - The default sort order is alphabetical by name.\n * `clips` - The default sort order is video creation date.\n * `modified` - The default sort order is the order in which the videos were modified.\n * `recent` - The default sort order is the order in which the videos were added.\n',
        examples: ['alphabetical'],
      },
    ),
    uri: Type.String({
      description: 'The canonical relative URI of the portfolio.',
      examples: ['/users/152184/portfolios/12345'],
    }),
  },
  { ref: 'portfolio' },
)

export type Portfolio = Static<typeof PortfolioSchema>

export const PresetsSchema = Type.Object(
  {
    metadata: Type.Object(
      {
        connections: Type.Object(
          {
            videos: Type.Object(
              {
                options: Type.Array(Type.String(), {
                  description: 'An array of HTTP methods permitted on this URI.',
                }),
                total: Type.Number({
                  description: 'The total number of videos on this connection.',
                  examples: [13],
                }),
                uri: Type.String({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/presets/12345/videos'],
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
    name: Type.String({
      description: 'The display name of the presets group.',
      examples: ['Minimalism'],
    }),
    settings: Type.Object(
      {
        buttons: Type.Object({
          embed: Type.Boolean({
            description: 'Whether the preset includes Embed button settings.',
            examples: [true],
          }),
          hd: Type.Boolean({
            description: 'Whether the preset includes HD button settings.',
            examples: [true],
          }),
          like: Type.Boolean({
            description: 'Whether the preset includes Like button settings.',
            examples: [true],
          }),
          share: Type.Boolean({
            description: 'Whether the present includes Share button settings.',
            examples: [true],
          }),
          vote: Type.Boolean({
            description: 'Whether the preset includes Vote button settings.',
            examples: [true],
          }),
          watchlater: Type.Boolean({
            description: 'Whether the preset includes Watch Later button settings.',
            examples: [true],
          }),
        }),
        logos: Type.Object({
          custom: Type.Boolean({
            description: 'Whether the preset includes custom logo settings.',
            examples: [true],
          }),
          sticky_custom: Type.Boolean({
            description: 'Whether the present includes sticky custom logo settings.',
            examples: [true],
          }),
          vimeo: Type.Boolean({
            description: 'Whether the preset includes Vimeo logo settings.',
            examples: [true],
          }),
        }),
        outro: Type.Object({
          clips: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'A comma-separated list of video URIs. Present only if the type is `uploaded_clips`.',
                examples: ['/videos/258684937,/videos/273576296'],
              }),
              Type.Null(),
            ]),
          ),
          link: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  name: Type.Optional(
                    Type.String({
                      description: 'The name of the outro link.',
                      examples: ['Example Outro'],
                    }),
                  ),
                  url: Type.Optional(
                    Type.String({
                      description: 'The URL of the outro link.',
                      examples: ['https://example.com'],
                    }),
                  ),
                },
                { description: 'The outro link settings. Present only if the type is `link`.' },
              ),
              Type.Null(),
            ]),
          ),
          text: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The outro text. Present only if the type is `text`.',
                examples: ['Lorem ipsum dolor sit amet, consectetur adipiscing elit.'],
              }),
              Type.Null(),
            ]),
          ),
          type: Type.Union(
            [
              Type.Literal('link'),
              Type.Literal('no idea'),
              Type.Literal('text'),
              Type.Literal('uploaded_clips'),
              Type.Literal('uploaded_videos'),
            ],
            { description: 'The preset outro type:', examples: ['link'] },
          ),
          videos: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'A comma-separated list of video URIs. Present only if type is `no idea`.',
                examples: ['/videos/258684937,/videos/273576296'],
              }),
              Type.Null(),
            ]),
          ),
        }),
      },
      { description: 'The contents of the presets group.' },
    ),
    uri: Type.String({
      description: 'The canonical relative URI of the presets object.',
      examples: ['/users/152184/presets/12345'],
    }),
    user: Type.Union([UserSchema, Type.Null()]),
  },
  { ref: 'presets' },
)

export type Presets = Static<typeof PresetsSchema>

export const TextTrackSchema = Type.Object(
  {
    active: Type.Boolean({ description: 'Whether this text track is active.', examples: [true] }),
    hls_link: Type.String({
      description: 'The read-only URL of the text track file, intended for use with HLS playback.',
    }),
    hls_link_expires_time: Type.String({
      description:
        'The time in ISO 8601 format when the read-only HLS playback text track file expires.',
      examples: ['1494888499'],
    }),
    language: Type.Union([
      Type.String({
        description:
          'The language code for this text track. To see a full list, request\n`/languages?filter=texttrack`.',
        examples: ['en-US'],
      }),
      Type.Null(),
    ]),
    link: Type.String({
      description:
        'The read-only URL of the text track file. You can upload to this link when you create it for the first time.',
    }),
    link_expires_time: Type.String({
      description: 'The time in ISO 8601 format when the text track link expires.',
      examples: ['1494888499'],
    }),
    name: Type.Union([
      Type.String({
        description: 'The descriptive name of this text track.',
        examples: ['English Subtitles'],
      }),
      Type.Null(),
    ]),
    type: Type.Union([
      Type.Union([Type.Literal('captions'), Type.Literal('subtitles')], {
        description:
          'The type of the text track:\n\nOption descriptions:\n * `captions` - The text track is for captions.\n * `subtitles` - The text track is for subtitles.\n',
        examples: ['captions'],
      }),
      Type.Null(),
    ]),
    uri: Type.String({
      description: 'The relative URI of the text track.',
      examples: ['/videos/258684937/texttracks/12345'],
    }),
  },
  { ref: 'text-track' },
)

export type TextTrack = Static<typeof TextTrackSchema>

export const UploadAttemptSchema = Type.Object(
  {
    clip: Type.Optional(VideoSchema),
    complete_uri: Type.Optional(
      Type.String({
        description: 'The completion URI of the upload.',
        examples: [
          '/users/152184/uploads/12345?video_file_id=5678&upgrade=true&signature=r394y347ffefeff434',
        ],
      }),
    ),
    form: Type.Optional(Type.String({ description: 'The HTML upload form.' })),
    ticket_id: Type.String({
      description: 'The ticket identifier string for the upload.',
      examples: ['3da5dac09'],
    }),
    upload_link: Type.String({
      description: 'The upload URL.',
      examples: ['https://123456.cloud.vimeo.com/upload?ticket_id=1234asdf'],
    }),
    uri: Type.String({ description: 'The upload URI.', examples: ['/users/152184/uploads/12345'] }),
    user: UserSchema,
  },
  { ref: 'upload-attempt' },
)

export type UploadAttempt = Static<typeof UploadAttemptSchema>

export const VideoVersionsSchema = Type.Object(
  {
    active: Type.Boolean({
      description: 'Whether this video version is the currently active one.',
      examples: [true],
    }),
    app: ApiAppSchema,
    created_time: Type.String({
      description: 'The time in ISO 8601 for when the video version was created.',
      examples: ['2018-03-05T21:04:47+00:00'],
    }),
    duration: Type.Union([
      Type.Number({ description: 'The duration of the video version in seconds.', examples: [81] }),
      Type.Null(),
    ]),
    filename: Type.String({
      description: 'The file name of the video version.',
      examples: ['rev2.mp4'],
    }),
    filesize: Type.Union([
      Type.Number({
        description: 'The size in byes of the video version file.',
        examples: [4025322521],
      }),
      Type.Null(),
    ]),
    metadata: Type.Object(
      {
        connections: Type.Object({
          video: Type.Object(
            {
              options: Type.Array(Type.String(), {
                description: 'An array of HTTP methods permitted on this URI.',
              }),
              total: Type.Number({
                description: 'The total number of videos on this connection.',
                examples: [5],
              }),
              uri: Type.String({
                description: 'The API URI that resolves to the connection data.',
                examples: ['/videos/258684937'],
              }),
            },
            { description: 'Data from video associated with version' },
          ),
        }),
      },
      { description: "The video version's metadata." },
    ),
    modified_time: Type.String({
      description: 'The time in ISO 8601 format when the video version was last modified.',
      examples: ['2018-09-16T09:02:40+00:00'],
    }),
    play: PlaySchema,
    upload: Type.Union([
      Type.Object(
        {
          approach: Type.Optional(
            Type.Union(
              [
                Type.Literal('post'),
                Type.Literal('pull'),
                Type.Literal('streaming'),
                Type.Literal('tus'),
              ],
              { description: 'The approach for uploading the video.', examples: ['post'] },
            ),
          ),
          complete_uri: Type.Optional(
            Type.String({ description: 'The URI for completing the upload.' }),
          ),
          form: Type.Optional(
            Type.String({
              description: 'The HTML form for uploading a video through the post approach.',
            }),
          ),
          link: Type.Optional(
            Type.String({
              description: 'The link of the video to capture through the pull approach.',
            }),
          ),
          redirect_url: Type.Optional(
            Type.String({ description: 'The redirect URL for the upload app.' }),
          ),
          size: Type.Optional(
            Type.Number({
              description: 'The file size in bytes of the uploaded video.',
              examples: [60000],
            }),
          ),
          status: Type.Union(
            [Type.Literal('complete'), Type.Literal('error'), Type.Literal('in_progress')],
            {
              description:
                'The status code for the availability of the uploaded video:\n\nOption descriptions:\n * `complete` - The upload is complete.\n * `error` - The upload ended with an error.\n * `in_progress` - The upload is underway.\n',
              examples: ['complete'],
            },
          ),
          upload_link: Type.Optional(
            Type.String({ description: 'The link for sending video file data.' }),
          ),
        },
        { description: 'The upload information for this version.' },
      ),
      Type.Null(),
    ]),
    upload_date: Type.Union([
      Type.String({
        description: 'The time in ISO 8601 format when the video version was uploaded.',
        examples: ['2018-09-16T09:02:40+00:00'],
      }),
      Type.Null(),
    ]),
    uri: Type.String({
      description: "The version's canonical relative URI.",
      examples: ['/videos/258684937/versions/12345'],
    }),
    user: Type.Union([UserSchema, Type.Null()]),
  },
  { ref: 'video-versions' },
)

export type VideoVersions = Static<typeof VideoVersionsSchema>

export const BearerSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'bearer' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: '/oauth/authorize',
      tokenUrl: '/oauth/access_token',
      scopes: {
        create: 'Create new albums, channels, and so on',
        delete: 'Delete videos, albums, channels, and so on',
        edit: 'Edit existing videos, albums, channels, and so on',
        email: 'Access to email addresses',
        interact:
          "Interact with Vimeo resources on a member's behalf, such as liking a video or following another member",
        private: 'Access private member data',
        promo_codes: 'Add, remove, and review Vimeo On Demand promotions',
        public: 'Access public member data',
        purchase: 'Purchase content',
        purchased: "Access a member's Vimeo On Demand purchase history",
        stats: 'Access video stats',
        upload: 'Upload videos',
        video_files: 'Access video files belonging to members with a PRO subscription or higher',
      },
    },
    clientCredentials: {
      tokenUrl: '/oauth/authorize/client',
      scopes: {
        create: 'Create new albums, channels, and so on',
        delete: 'Delete videos, albums, channels, and so on',
        edit: 'Edit existing videos, albums, channels, and so on',
        email: 'Access to email addresses',
        interact:
          "Interact with Vimeo resources on a member's behalf, such as liking a video or following another member",
        private: 'Access private member data',
        promo_codes: 'Add, remove, and review Vimeo On Demand promotions',
        public: 'Access public member data',
        purchase: 'Purchase content',
        purchased: "Access a member's Vimeo On Demand purchase history",
        stats: 'Access video stats',
        upload: 'Upload videos',
        video_files: 'Access video files belonging to members with a PRO subscription or higher',
      },
    },
  },
}
