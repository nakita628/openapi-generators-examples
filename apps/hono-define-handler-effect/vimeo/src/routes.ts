import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const PictureSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description: 'Whether this picture is the active picture for its parent resource.',
    jsonSchemaExamples: [true],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The upload URL for the picture. This field appears when you create the picture resource for the first time.',
    }),
  ),
  resource_key: Schema.String.annotate({
    description: "The picture's resource key string.",
    jsonSchemaExamples: ['dc724af18fbdd4e59189f5fe768a5f8311527050'],
  }),
  sizes: Schema.Array(
    Schema.Struct({
      height: Schema.NullOr(Schema.Number).annotate({
        description: 'The height of the image.',
        jsonSchemaExamples: [720],
      }),
      link: Schema.String.annotate({
        description: 'The direct link to the image.',
        jsonSchemaExamples: ['https://i.vimeocdn.com/video/581495283_1280x720.jpg?r=pad'],
      }),
      link_with_play_button: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The direct link to the image with a play button overlay.',
          jsonSchemaExamples: [
            'https://i.vimeocdn.com/filter/overlay?src0=https%3A%2F%2Fi.vimeocdn.com%2Fvideo%2F581495283_1280x720.jpg&src1=http%3A%2F%2Ff.vimeocdn.com%2Fp%2Fimages%2Fcrawler_play.png',
          ],
        }),
      ),
      width: Schema.Number.annotate({
        description: 'The width of the image.',
        jsonSchemaExamples: [1280],
      }),
    }),
  ).annotate({
    description: 'An array containing reference information about all available image files.',
  }),
  type: Schema.Literals(['caution', 'custom', 'default']).annotate({
    description:
      'The type of the picture:\n\nOption descriptions:\n * `caution` - An image that is appropriate for all ages.\n * `custom` - A custom image for the video.\n * `default` - The default image for the video.\n',
    jsonSchemaExamples: ['caution'],
  }),
  uri: Schema.String.annotate({
    description: "The picture's URI.",
    jsonSchemaExamples: ['/users/152184/pictures/12345'],
  }),
})

export type Picture = Schema.Schema.Type<typeof PictureSchema>

export const CategorySchema = Schema.Struct({
  icon: Schema.optionalKey(
    PictureSchema.annotate({ description: 'The active icon for the category.' }),
  ),
  last_video_featured_time: Schema.String.annotate({
    description: 'The last time, in ISO 8601 format, that a video was featured.',
    jsonSchemaExamples: ['2017-05-17T17:46:09+00:00'],
  }),
  link: Schema.String.annotate({
    description: 'The URL to access the category in a browser.',
    jsonSchemaExamples: ['https://vimeo.com/categories/animation'],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      channels: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of channels on this connection.',
          jsonSchemaExamples: [90],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/categories/animation/channels'],
        }),
      }).annotate({ description: 'Information about the channels related to this category.' }),
      groups: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of groups on this connection.',
          jsonSchemaExamples: [15],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/categories/animation/groups'],
        }),
      }).annotate({ description: 'Information about the groups related to this category.' }),
      users: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of users on this connection.',
          jsonSchemaExamples: [140],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/categories/animation/videos'],
        }),
      }).annotate({ description: 'Information about the users related to this category.' }),
      videos: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of videos on this connection.',
          jsonSchemaExamples: [960],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/categories/animation/videos'],
        }),
      }).annotate({ description: 'Information about the videos related to this category.' }),
    }).annotate({ description: 'A collection of information that is connected to this resource.' }),
    interactions: Schema.Struct({
      follow: Schema.Struct({
        added: Schema.Boolean.annotate({
          description: 'Whether the authenticated user has followed this category.',
          jsonSchemaExamples: [true],
        }),
        added_time: Schema.NullOr(Schema.String).annotate({
          description:
            "The time in ISO 8601 format that the user followed this category, or the null value if the user hasn't followed this category.",
          jsonSchemaExamples: ['2017-05-17T17:46:09+00:00'],
        }),
        uri: Schema.String.annotate({
          description:
            'The URI for following or unfollowing this category: PUT to this URI to follow the category, or DELETE to this URI to unfollow the category.',
          jsonSchemaExamples: ['/users/152184/categories/animation'],
        }),
      }).annotate({
        description: 'An action indicating if the authenticated user has followed this category.',
      }),
    }).annotate({ description: 'The permissible actions related to the category.' }),
  }).annotate({ description: 'Metadata about the category.' }),
  name: Schema.String.annotate({
    description: 'The display name that identifies the category.',
    jsonSchemaExamples: ['Animation'],
  }),
  parent: Schema.NullOr(
    Schema.Struct({
      link: Schema.String.annotate({
        description: 'The URL to access the parent category in a browser.',
        jsonSchemaExamples: ['https://vimeo.com/categories/animation'],
      }),
      name: Schema.String.annotate({
        description: 'The display name that identifies the parent category.',
        jsonSchemaExamples: ['Animation'],
      }),
      uri: Schema.String.annotate({
        description: 'The unique identifier to access the parent of this category resource.',
        jsonSchemaExamples: ['/categories/animation'],
      }),
    }),
  ).annotate({
    description:
      "The container of this category's parent category, if the current category is a subcategory.",
  }),
  pictures: PictureSchema.annotate({
    description: 'The active picture for this category; defaults to vertical color bars.',
  }),
  resource_key: Schema.String.annotate({
    description: 'The resource key of the category.',
    jsonSchemaExamples: ['e5595241643259c658ed6c85ca82985a6341edc7'],
  }),
  subcategories: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        link: Schema.String.annotate({
          description: 'The URL to access the subcategory in a browser.',
          jsonSchemaExamples: ['https://vimeo.com/categories/animation/2d/videos'],
        }),
        name: Schema.String.annotate({
          description: 'The display name that identifies the subcategory.',
          jsonSchemaExamples: ['2D'],
        }),
        uri: Schema.String.annotate({
          description: 'The unique identifier to access the subcategory resource.',
          jsonSchemaExamples: ['/categories/animation/subcategories/2d'],
        }),
      }),
    ).annotate({
      description:
        'All the subcategories that belong to this category, if the current category is a top-level parent.',
    }),
  ),
  top_level: Schema.Boolean.annotate({
    description: "Whether the category isn't a subcategory of another category.",
    jsonSchemaExamples: [true],
  }),
  uri: Schema.String.annotate({
    description: 'The unique identifier to access the category resource.',
    jsonSchemaExamples: ['/categories/animation'],
  }),
})

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const TagSchema = Schema.Struct({
  canonical: Schema.String.annotate({
    description: 'The normalized canonical tag name.',
    jsonSchemaExamples: ['awesome'],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      videos: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of videos on this connection.',
          jsonSchemaExamples: [34371],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/tags/awesome/videos'],
        }),
      }).annotate({ description: 'Information about the videos related to this tag.' }),
    }).annotate({ description: 'A collection of information that is connected to this resource.' }),
  }).annotate({ description: 'Metadata about the group.' }),
  name: Schema.String.annotate({ description: 'The tag value.', jsonSchemaExamples: ['awesome'] }),
  resource_key: Schema.String.annotate({
    description: "The tag's resource key string.",
    jsonSchemaExamples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
  }),
  uri: Schema.String.annotate({
    description: 'The canonical relative URI of the tag.',
    jsonSchemaExamples: ['/videos/258684937/tags/awesome'],
  }),
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const UserSchema = Schema.Struct({
  account: Schema.Literals([
    'basic',
    'business',
    'live_business',
    'live_premium',
    'live_pro',
    'plus',
    'pro',
    'pro_unlimited',
    'producer',
  ]).annotate({
    description:
      "The user's account type:\n\nOption descriptions:\n * `basic` - The user has a Vimeo Basic subscription.\n * `business` - The user has a Vimeo Business subscription.\n * `live_business` - The user has a Vimeo Business Live subscription.\n * `live_premium` - The user has a Vimeo Premium subscription.\n * `live_pro` - The user has a Vimeo PRO Live subscription.\n * `plus` - The user has a Vimeo Plus subscription.\n * `pro` - The user has a Vimeo Pro subscription.\n * `pro_unlimited` - The user has a Vimeo PRO Unlimited subscription.\n * `producer` - The user has a Vimeo Producer subscription.\n",
    jsonSchemaExamples: ['basic'],
  }),
  bio: Schema.NullOr(Schema.String).annotate({
    description: "The user's bio.",
    jsonSchemaExamples: ['This is where you will find videos and news updates from the staff.'],
  }),
  content_filter: Schema.optionalKey(
    Schema.Union([
      Schema.Literal('drugs'),
      Schema.Literal('language'),
      Schema.Literal('nudity'),
      Schema.Literal('safe'),
      Schema.Literal('unrated'),
      Schema.Literal('violence'),
    ]).annotate({
      description:
        "The user's content filters:\n\nOption descriptions:\n * `drugs` - Drugs or alcohol use.\n * `language` - Profanity or sexually suggestive content.\n * `nudity` - Nudity.\n * `safe` - Suitable for all audiences.\n * `unrated` - No rating.\n * `violence` - Violent or graphic content.\n",
      jsonSchemaExamples: ['drugs'],
    }),
  ),
  created_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the user account was created.',
    jsonSchemaExamples: ['2007-01-18T16:40:11+00:00'],
  }),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user's email address. This data requires a bearer token with the `email` scope.",
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  link: Schema.String.annotate({
    description: "The absolute URL of this user's profile page.",
    jsonSchemaExamples: ['https://vimeo.com/staff'],
  }),
  location: Schema.NullOr(Schema.String).annotate({
    description: "The user's location.",
    jsonSchemaExamples: ['New York City'],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      albums: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of albums on this connection.',
          jsonSchemaExamples: [3],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/albums'],
        }),
      }).annotate({ description: 'Information about the albums created by this user.' }),
      appearances: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of appearances on this connection.',
          jsonSchemaExamples: [6],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/appearances'],
        }),
      }).annotate({
        description: 'Information about the appearances of this user in other videos.',
      }),
      block: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description:
            'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
        }),
        total: Schema.Number.annotate({
          description:
            'The total number of blocked users on this connection. This data requires a bearer token with the `private` scope.',
          jsonSchemaExamples: [73],
        }),
        uri: Schema.String.annotate({
          description:
            'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
          jsonSchemaExamples: ['/me/block'],
        }),
      }).annotate({
        description:
          'Information on the users that the current user has blocked. This data requires a bearer token with the `private` scope.',
      }),
      categories: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of categories on this connection.',
          jsonSchemaExamples: [5],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/categories'],
        }),
      }).annotate({ description: "Information about this user's followed categories." }),
      channels: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of channels on this connection.',
          jsonSchemaExamples: [4],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/channels'],
        }),
      }).annotate({ description: "Information about this user's subscribed channels." }),
      feed: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/feed'],
        }),
      }).annotate({ description: "Information about this user's feed." }),
      folders: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of folders on this connection.',
          jsonSchemaExamples: [9],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/me/folders'],
        }),
      }).annotate({ description: "Information about this user's folders." }),
      followers: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of followers on this connection.',
          jsonSchemaExamples: [12],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/followers'],
        }),
      }).annotate({ description: "Information about the user's followers." }),
      following: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of users on this connection.',
          jsonSchemaExamples: [47],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/following'],
        }),
      }).annotate({
        description: 'Information about the users that the current user is following.',
      }),
      groups: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of groups on this connection.',
          jsonSchemaExamples: [2],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/groups'],
        }),
      }).annotate({ description: 'Information about the groups created by this user.' }),
      likes: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of likes on this connection.',
          jsonSchemaExamples: [300],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/likes'],
        }),
      }).annotate({ description: 'Information about the videos that this user has liked.' }),
      moderated_channels: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of channels on this connection.',
          jsonSchemaExamples: [1],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/channels?filter=moderated'],
        }),
      }).annotate({ description: 'Information about the channels that this user moderates.' }),
      pictures: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of pictures on this connection.',
          jsonSchemaExamples: [3],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/pictures'],
        }),
      }).annotate({ description: "Information about this user's portraits." }),
      portfolios: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of portfolios on this connection.',
          jsonSchemaExamples: [5],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/portfolios'],
        }),
      }).annotate({ description: "Information about this user's portfolios." }),
      recommended_channels: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description:
            'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
        }),
        total: Schema.Number.annotate({
          description:
            'The total number of channels on this connection. This data requires a bearer token with the `private` scope.',
          jsonSchemaExamples: [4],
        }),
        uri: Schema.String.annotate({
          description:
            'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
          jsonSchemaExamples: ['/me/recommendations/channels'],
        }),
      }).annotate({
        description:
          'A collection of recommended channels for the current user to follow. This data requires a bearer token with the `private` scope.',
      }),
      recommended_users: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description:
            'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
        }),
        total: Schema.Number.annotate({
          description:
            'The total number of users on this connection. This data requires a bearer token with the `private` scope.',
          jsonSchemaExamples: [6],
        }),
        uri: Schema.String.annotate({
          description:
            'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
          jsonSchemaExamples: ['/me/recommendations/users'],
        }),
      }).annotate({
        description:
          'A Collection of recommended users for the current user to follow. This data requires a bearer token with the `private` scope.',
      }),
      shared: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of videos on this connection.',
          jsonSchemaExamples: [15],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/shared/videos'],
        }),
      }).annotate({
        description: 'Information about the videos that have been shared with this user.',
      }),
      videos: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of videos on this connection.',
          jsonSchemaExamples: [36],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/videos'],
        }),
      }).annotate({ description: 'Information about the videos uploaded by this user.' }),
      watched_videos: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of videos on this connection.',
          jsonSchemaExamples: [322],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/me/watched/videos'],
        }),
      }).annotate({ description: 'Information about the videos that this user has watched.' }),
      watchlater: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of videos on this connection.',
          jsonSchemaExamples: [14],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/watchlater'],
        }),
      }).annotate({
        description: 'Information about the videos that this user wants to watch later.',
      }),
    }).annotate({ description: 'The list of resource URIs related to the user.' }),
    interactions: Schema.Struct({
      add_privacy_user: Schema.optionalKey(
        Schema.Struct({
          options: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of the HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
            }),
          ),
          uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
              jsonSchemaExamples: ['/channels/152184/privacy/users'],
            }),
          ),
        }),
      ),
      block: Schema.Struct({
        added: Schema.Boolean.annotate({
          description: 'Whether a user is blocking the current user.',
          jsonSchemaExamples: [true],
        }),
        added_time: Schema.NullOr(Schema.String).annotate({
          description:
            'The time in ISO 8601 format when the block occurred, or the null value if no block exists.',
          jsonSchemaExamples: ['2017-05-16T15:05:43+00:00'],
        }),
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of the HTTP methods permitted on this URI.',
        }),
        uri: Schema.String.annotate({
          description: 'The URI to block or unblock the user.',
          jsonSchemaExamples: ['/me/block/3766357'],
        }),
      }).annotate({ description: 'Information related to the block status of this user.' }),
      follow: Schema.Struct({
        added: Schema.Boolean.annotate({
          description: 'Whether a user is following the current user.',
          jsonSchemaExamples: [true],
        }),
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of the HTTP methods permitted on this URI.',
        }),
        uri: Schema.String.annotate({
          description: 'The URI to follow the user.',
          jsonSchemaExamples: ['/users/152184/following/3766357'],
        }),
      }).annotate({ description: 'Information related to the followed status of this user.' }),
      report: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of the HTTP methods permitted on this URI.',
        }),
        reason: Schema.Array(Schema.String).annotate({
          description: 'List of valid reasons for reporting a video.',
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/report'],
        }),
      }).annotate({ description: 'Information regarding where and how to report a user.' }),
    }),
  }).annotate({ description: "The user's metadata." }),
  name: Schema.String.annotate({
    description: "The user's display name.",
    jsonSchemaExamples: ['Vimeo Staff'],
  }),
  pictures: PictureSchema.annotate({ description: 'The active portrait of this user.' }),
  preferences: Schema.optionalKey(
    Schema.Struct({
      videos: Schema.optionalKey(
        Schema.Struct({
          privacy: Schema.optionalKey(
            Schema.Struct({
              add: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "Whether other users can add the user's videos.",
                  jsonSchemaExamples: [true],
                }),
              ),
              comments: Schema.optionalKey(
                Schema.Literals(['anybody', 'contacts', 'nobody']).annotate({
                  description:
                    "The user's privacy preference for comments:\n\nOption descriptions:\n * `anybody` - Anyone can comment on the user's videos.\n * `contacts` - Only contacts can comment on the user's videos.\n * `nobody` - No one can comment on the user's videos.\n",
                  jsonSchemaExamples: ['anybody'],
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "Whether other users can download the user's videos.",
                  jsonSchemaExamples: [true],
                }),
              ),
              embed: Schema.optionalKey(
                Schema.Literals(['private', 'public', 'whitelist']).annotate({
                  description:
                    "The user's privacy preference for embeds:\n\nOption descriptions:\n * `private` - Only the user can embed their own videos.\n * `public` - Anyone can embed the user's videos.\n * `whitelist` - Only those on the whitelist can embed the user's videos.\n",
                  jsonSchemaExamples: ['private'],
                }),
              ),
              view: Schema.optionalKey(
                Schema.Literals([
                  'anybody',
                  'contacts',
                  'disable',
                  'nobody',
                  'password',
                  'unlisted',
                  'users',
                ]).annotate({
                  description:
                    "The user's privacy preference for views:\n\nOption descriptions:\n * `anybody` - Anyone can view the user's videos.\n * `contacts` - Only contacts can view the user's videos.\n * `disable` - Views are disabled for the user's videos.\n * `nobody` - No one except the user can view the user's videos.\n * `password` - Only those with the password can view the user's videos.\n * `unlisted` - Anybody can view the user's videos if they have a link.\n * `users` - Only other Vimeo members can view the user's videos.\n",
                  jsonSchemaExamples: ['anybody'],
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  resource_key: Schema.String.annotate({
    description: "The user's resource key string.",
    jsonSchemaExamples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
  }),
  upload_quota: Schema.Struct({
    lifetime: Schema.Struct({
      free: Schema.NullOr(Schema.Number).annotate({
        description: 'The number of bytes remaining in your lifetime maximum.',
        jsonSchemaExamples: [5000000],
      }),
      max: Schema.NullOr(Schema.Number).annotate({
        description:
          'The total number of bytes that you can upload across the lifetime of your account.',
        jsonSchemaExamples: [5368709120],
      }),
      used: Schema.NullOr(Schema.Number).annotate({
        description:
          "The number of bytes that you've already uploaded against your lifetime limit.",
        jsonSchemaExamples: [5368704120],
      }),
    }).annotate({ description: "Information about the user's lifetime upload usage." }),
    periodic: Schema.Struct({
      free: Schema.NullOr(Schema.Number).annotate({
        description: 'The number of bytes remaining in your upload quota for the current period.',
        jsonSchemaExamples: [5000000],
      }),
      max: Schema.NullOr(Schema.Number).annotate({
        description: 'The total number of bytes that you can upload per period.',
        jsonSchemaExamples: [5368709120],
      }),
      reset_date: Schema.NullOr(Schema.String).annotate({
        description: 'The time in ISO 8601 format when your upload quota resets.',
        jsonSchemaExamples: ['2029-03-13T02:35:13-04:00'],
      }),
      used: Schema.NullOr(Schema.Number).annotate({
        description:
          "The number of bytes that you've already uploaded against your quota in the current period.",
        jsonSchemaExamples: [5368704120],
      }),
    }).annotate({ description: "Information about the user's usage for the current period." }),
    space: Schema.Struct({
      free: Schema.Number.annotate({
        description: 'The number of bytes remaining in your upload quota.',
        jsonSchemaExamples: [5000000],
      }),
      max: Schema.NullOr(Schema.Number).annotate({
        description: 'The maximum number of bytes allotted to your upload quota.',
        jsonSchemaExamples: [5368709120],
      }),
      showing: Schema.Literals(['lifetime', 'periodic']).annotate({
        description:
          'Whether the values of the upload_quota.space fields are for the lifetime quota or the periodic quota.',
        jsonSchemaExamples: ['lifetime'],
      }),
      used: Schema.Number.annotate({
        description: "The number of bytes that you've already uploaded against your quota.",
        jsonSchemaExamples: [5368704120],
      }),
    }).annotate({
      description: "Information about the user's upload space remaining for the current period.",
    }),
  }).annotate({
    description:
      'Appears only when the user has upload access and is looking at their own user record.',
  }),
  uri: Schema.String.annotate({
    description: "The user's canonical relative URI.",
    jsonSchemaExamples: ['/users/152184'],
  }),
  websites: Schema.Array(
    Schema.Struct({
      description: Schema.NullOr(Schema.String).annotate({
        description: "The website's description.",
        jsonSchemaExamples: ['Follow us on Twitter!'],
      }),
      link: Schema.String.annotate({
        description: 'The URL of the website.',
        jsonSchemaExamples: ['https://twitter.com/vimeo'],
      }),
      name: Schema.NullOr(Schema.String).annotate({
        description: 'The name of the website.',
        jsonSchemaExamples: ['Twitter'],
      }),
    }),
  ).annotate({ description: "The user's websites." }),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const ChannelSchema = Schema.Struct({
  categories: Schema.Array(CategorySchema).annotate({
    description:
      'The categories to which this channel belongs as specified by the channel moderators.',
  }),
  created_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the channel was created.',
    jsonSchemaExamples: ['2007-10-23T17:00:43+00:00'],
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: "A brief explanation of the channel's content.",
    jsonSchemaExamples: ['We really love videos, and these are the videos we really, really love.'],
  }),
  header: PictureSchema.annotate({
    description: 'The banner that appears by default at the top of the channel page.',
  }),
  link: Schema.String.annotate({
    description: 'The URL to access the channel in a browser.',
    jsonSchemaExamples: ['https://vimeo.com/channels/staffpicks'],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      privacy_users: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description:
            'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
        }),
        total: Schema.Number.annotate({
          description:
            'The total number of users on this connection. This data requires a bearer token with the `private` scope.',
          jsonSchemaExamples: [36],
        }),
        uri: Schema.String.annotate({
          description:
            'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
          jsonSchemaExamples: ['/channels/927/privacy/users'],
        }),
      }).annotate({
        description:
          'Information provided to channel moderators about which users they have specifically permitted to access a private channel. This data requires a bearer token with the `private` scope.',
      }),
      users: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of users on this connection.',
          jsonSchemaExamples: [794634],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/channels/927/users'],
        }),
      }).annotate({
        description: 'Information about the users following or moderating this channel.',
      }),
      videos: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of videos on this connection.',
          jsonSchemaExamples: [12448],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/channels/927/videos'],
        }),
      }).annotate({ description: 'Information about the videos that belong to this channel.' }),
    }).annotate({ description: 'A collection of information that is connected to this resource.' }),
    interactions: Schema.NullOr(
      Schema.Struct({
        add_moderators: Schema.Struct({
          options: Schema.Array(Schema.String).annotate({
            description:
              'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
          }),
          uri: Schema.String.annotate({
            description:
              'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
            jsonSchemaExamples: ['/channels/1234/moderators'],
          }),
        }).annotate({
          description:
            'An action indicating that the authenticated user is the owner of the channel and may therefore add other users as channel moderators. This data requires a bearer token with the `private` scope.',
        }),
        add_to: Schema.NullOr(
          Schema.Struct({
            options: Schema.Array(Schema.String).annotate({
              description:
                'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
            }),
            uri: Schema.String.annotate({
              description:
                'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
              jsonSchemaExamples: ['/channels/1234/videos/5678'],
            }),
          }),
        ).annotate({
          description:
            'When a channel appears in the context of adding or removing a video from it (`/videos/{video_id}/available_channels`), include information about adding or removing the video. This data requires a bearer token with the `private` scope.',
        }),
        follow: Schema.Struct({
          added: Schema.Boolean.annotate({
            description:
              'Whether the authenticated user has followed this channel. This data requires a bearer token with the `private` scope.',
            jsonSchemaExamples: [true],
          }),
          added_time: Schema.NullOr(Schema.String).annotate({
            description:
              "The time in ISO 8601 format that the user followed this channel, or the null value if the user hasn't followed the channel. This data requires a bearer token with the `private` scope.",
            jsonSchemaExamples: ['2017-05-22T17:50:11+00:00'],
          }),
          type: Schema.NullOr(Schema.Literals(['moderator', 'subscriber'])).annotate({
            description:
              'Whether the authenticated user is a moderator or subscriber. This data requires a bearer token with the `private` scope.\n\nOption descriptions:\n * `moderator` - The authenticated user is a moderator.\n * `subscriber` - The authenticated user is a subscriber.\n',
            jsonSchemaExamples: ['moderator'],
          }),
          uri: Schema.String.annotate({
            description:
              'The URI for following or unfollowing this channel. PUT to this URI to follow the channel, or DELETE to this URI to unfollow the channel. This data requires a bearer token with the `private` scope.',
            jsonSchemaExamples: ['/users/1234/channels/927'],
          }),
        }).annotate({
          description:
            'An action indicating if the authenticated user has followed this channel. This data requires a bearer token with the `private` scope.',
        }),
        moderate_videos: Schema.Struct({
          options: Schema.Array(Schema.String).annotate({
            description:
              'An array of HTTP methods allowed on this URI. This data requires a bearer token with the `private` scope.',
          }),
          uri: Schema.String.annotate({
            description:
              'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
            jsonSchemaExamples: ['/channels/1234/videos'],
          }),
        }).annotate({
          description:
            'An action indicating that the authenticated user is a moderator of the channel and may therefore add or remove videos from the channel. This data requires a bearer token with the `private` scope.',
        }),
      }),
    ).annotate({ description: 'A list of resource URIs related to the channel.' }),
  }).annotate({ description: 'Metadata about the channel.' }),
  modified_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the album was last modified.',
    jsonSchemaExamples: ['2018-03-21T22:52:29+00:00'],
  }),
  name: Schema.String.annotate({
    description: 'The display name that identifies the channel.',
    jsonSchemaExamples: ['Vimeo Staff Picks'],
  }),
  pictures: PictureSchema.annotate({
    description:
      'The active image for the channel; defaults to the thumbnail of the last video added to the channel.',
  }),
  privacy: Schema.Struct({
    view: Schema.Literals(['anybody', 'moderators', 'users']).annotate({
      description:
        'Who can view the channel:\n\nOption descriptions:\n * `anybody` - Anyone can view the channel.\n * `moderators` - Only moderators can view the channel.\n * `users` - Only registered users can view the channel.\n',
      jsonSchemaExamples: ['anybody'],
    }),
  }).annotate({ description: 'The privacy settings of the channel.' }),
  resource_key: Schema.String.annotate({
    description: 'The channel resource key.',
    jsonSchemaExamples: ['e5595241643259c658ed6c85ca82985a6341edc7'],
  }),
  tags: Schema.Array(TagSchema).annotate({
    description: 'An array of all tags assigned to this channel.',
  }),
  uri: Schema.String.annotate({
    description: 'The unique identifier to access the channel resource.',
    jsonSchemaExamples: ['/channels/927'],
  }),
  user: UserSchema.annotate({ description: 'The Vimeo user who owns the channel.' }),
})

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const EmbedSettingsSchema = Schema.Struct({
  buttons: Schema.Struct({
    embed: Schema.Boolean.annotate({
      description: 'Whether the Embed button appears in the embeddable player for this video.',
      jsonSchemaExamples: [true],
    }),
    fullscreen: Schema.Boolean.annotate({
      description: 'Whether the Fullscreen button appears in the embeddable player for this video.',
      jsonSchemaExamples: [true],
    }),
    hd: Schema.Boolean.annotate({
      description: 'Whether the HD button appears in the embeddable player for this video.',
      jsonSchemaExamples: [true],
    }),
    like: Schema.Boolean.annotate({
      description: 'Whether the Like button appears in the embeddable player for this video.',
      jsonSchemaExamples: [true],
    }),
    scaling: Schema.Boolean.annotate({
      description: 'Whether the Scaling button appears in the embeddable player for this video.',
      jsonSchemaExamples: [true],
    }),
    share: Schema.Boolean.annotate({
      description: 'Whether the Share button appears in the embeddable player for this video.',
      jsonSchemaExamples: [true],
    }),
    watchlater: Schema.Boolean.annotate({
      description:
        'Whether the Watch Later button appears in the embeddable player for this video.',
      jsonSchemaExamples: [true],
    }),
  }).annotate({
    description:
      'A collection of information about the buttons that appear on the interface of the embeddable player.',
  }),
  color: Schema.String.annotate({
    description:
      'The primary player color, which controls the color of the progress bar, buttons, and more.',
    jsonSchemaExamples: ['#0a0808'],
  }),
  logos: Schema.Struct({
    custom: Schema.Struct({
      active: Schema.Boolean.annotate({
        description: 'Whether the custom logo appears in the embeddable player.',
        jsonSchemaExamples: [true],
      }),
      link: Schema.String.annotate({
        description: 'The URL that loads upon clicking the custom logo.',
        jsonSchemaExamples: ['http://example.com'],
      }),
      sticky: Schema.Boolean.annotate({
        description: 'Whether the custom logo appears even when the player interface is hidden.',
        jsonSchemaExamples: [true],
      }),
    }).annotate({
      description: 'A collection of information relating to custom logos in the embeddable player.',
    }),
    vimeo: Schema.Boolean.annotate({
      description: 'Whether the Vimeo logo appears in the embeddable player for this video.',
      jsonSchemaExamples: [true],
    }),
  }).annotate({
    description:
      'A collection of information about the logo in the corner of the embeddable player.',
  }),
  playbar: Schema.Boolean.annotate({
    description: 'Whether the playbar appears in the embeddable player for this video.',
    jsonSchemaExamples: [true],
  }),
  speed: Schema.Boolean.annotate({
    description: 'Whether the speed controls appear in the embeddable player for this video.',
    jsonSchemaExamples: [true],
  }),
  title: Schema.Struct({
    name: Schema.Literals(['hide', 'show', 'user']).annotate({
      description:
        'How the embeddable player handles the video title:\n\nOption descriptions:\n * `hide` - The title is hidden.\n * `show` - The title is shown.\n',
      jsonSchemaExamples: ['hide'],
    }),
    owner: Schema.Literals(['hide', 'show', 'user']).annotate({
      description:
        "How the embeddable player handles the video owner's information:\n\nOption descriptions:\n * `hide` - The owner's information is hidden.\n * `show` - The owner's information is shown.\n",
      jsonSchemaExamples: ['hide'],
    }),
    portrait: Schema.Literals(['hide', 'show', 'user']).annotate({
      description:
        "How the embeddable player handles the video owner's portrait:\n\nOption descriptions:\n * `hide` - The owner's portrait is hidden\n * `show` - The owner's portrait is shown.\n",
      jsonSchemaExamples: ['hide'],
    }),
  }).annotate({
    description: "A collection of information relating to the embeddable player's title bar.",
  }),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI of the embed preset.',
      jsonSchemaExamples: ['/videos/258684937/presets/12345'],
    }),
  ),
  volume: Schema.Boolean.annotate({
    description: 'Whether the volume controls appear in the embeddable player for this video.',
    jsonSchemaExamples: [true],
  }),
})

export type EmbedSettings = Schema.Schema.Type<typeof EmbedSettingsSchema>

export const ProjectSchema = Schema.Struct({
  created_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the project was created.',
    jsonSchemaExamples: ['2017-05-23T14:36:22+00:00'],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      videos: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of videos on this connection.',
          jsonSchemaExamples: [12],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/projects/12345/videos'],
        }),
      }).annotate({
        description:
          'A standard connection object indicating how to get all the videos in this project.',
      }),
    }).annotate({ description: 'A list of resource URIs related to the project.' }),
  }).annotate({ description: "The project's metadata." }),
  modified_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the project was last modified.',
    jsonSchemaExamples: ['2017-05-23T14:36:22+00:00'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the folder.',
    jsonSchemaExamples: ['Rough cuts'],
  }),
  resource_key: Schema.String.annotate({
    description: 'The resource key string of the project.',
    jsonSchemaExamples: ['dc724af18fbdd4e59189f5fe768a5f8311527050'],
  }),
  uri: Schema.String.annotate({
    description: 'The URI of the project.',
    jsonSchemaExamples: ['/me/projects/12345'],
  }),
  user: UserSchema.annotate({ description: 'The owner of the project.' }),
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const VideoSchema = Schema.Struct({
  categories: Schema.Array(CategorySchema).annotate({
    description: 'The categories to which this video belongs.',
  }),
  content_rating: Schema.Array(Schema.String).annotate({
    description: 'The content ratings of this video.',
  }),
  context: Schema.Struct({
    action: Schema.Literals(['Added to', 'Appearance by', 'Liked by', 'Uploaded by']).annotate({
      description:
        'The contextual action:\n\nOption descriptions:\n * `Added to` - An Added To action.\n * `Appearance by` - An Appearance By action.\n * `Liked by` - A Liked By action.\n * `Uploaded by` - An Unloaded By action.\n',
      jsonSchemaExamples: ['Added to'],
    }),
    resource: Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'The contextual resource: a user, group, or channel representation, or an object of a tag.',
    }),
    resource_type: Schema.String.annotate({
      description: 'The contextual resource type.',
      jsonSchemaExamples: ['clip'],
    }),
  }).annotate({
    description:
      "The context of the video's subscription, if this video is part of a subscription.",
  }),
  created_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the video was created.',
    jsonSchemaExamples: ['2018-03-05T21:04:47+00:00'],
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: "A brief explanation of the video's content.",
    jsonSchemaExamples: ['A celebration of 10 years of Staff Picks.'],
  }),
  duration: Schema.Number.annotate({
    description: "The video's duration in seconds.",
    jsonSchemaExamples: [81],
  }),
  embed: EmbedSettingsSchema.annotate({ description: 'Information about embedding this video.' }),
  height: Schema.Number.annotate({
    description: "The video's height in pixels.",
    jsonSchemaExamples: [1080],
  }),
  language: Schema.NullOr(Schema.String).annotate({
    description: "The video's primary language.",
    jsonSchemaExamples: ['en-US'],
  }),
  last_user_action_event_date: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The time in ISO 8601 format when the user last modified the video.',
      jsonSchemaExamples: ['2018-03-21T23:08:22+00:00'],
    }),
  ),
  license: Schema.Literals([
    'by',
    'by-nc',
    'by-nc-nd',
    'by-nc-sa',
    'by-nd',
    'by-sa',
    'cc0',
  ]).annotate({
    description:
      'The [Creative Commons](http://creativecommons.org/licenses/) license used for the video:\n\nOption descriptions:\n * `by` - Attribution\n * `by-nc` - Attribution Non-Commercial\n * `by-nc-nd` - Attribution Non-Commercial No Derivatives\n * `by-nc-sa` - Attribution Non-Commercial Share Alike\n * `by-nd` - Attribution No Derivatives\n * `by-sa` - Attribution Share Alike\n * `cc0` - Public Domain Dedication\n',
    jsonSchemaExamples: ['by'],
  }),
  link: Schema.String.annotate({
    description: 'The link to the video.',
    jsonSchemaExamples: ['https://vimeo.com/258684937'],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      available_albums: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description:
            'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
        }),
        total: Schema.Number.annotate({
          description:
            'The total number of albums on this connection. This data requires a bearer token with the `private` scope.',
          jsonSchemaExamples: [14],
        }),
        uri: Schema.String.annotate({
          description:
            'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
          jsonSchemaExamples: ['/videos/258684937/videos/available_albums'],
        }),
      }).annotate({
        description:
          'Information about the albums to which this video may be added. This data requires a bearer token with the `private` scope.',
      }),
      available_channels: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description:
            'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
        }),
        total: Schema.Number.annotate({
          description:
            'The total number of channels on this connection. This data requires a bearer token with the `private` scope.',
          jsonSchemaExamples: [14],
        }),
        uri: Schema.String.annotate({
          description:
            'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
          jsonSchemaExamples: ['/videos/258684937/videos/available_channels'],
        }),
      }).annotate({
        description:
          'Information about the channels to which this video may be added. This data requires a bearer token with the `private` scope.',
      }),
      comments: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of comments on this connection.',
          jsonSchemaExamples: [14],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/videos/258684937/comments'],
        }),
      }).annotate({ description: 'Information about the comments on this video.' }),
      credits: Schema.NullOr(
        Schema.Struct({
          options: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'An array of HTTP methods permitted on this URI.',
            }),
          ),
          total: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The total number of users on this connection.',
              jsonSchemaExamples: [4],
            }),
          ),
          uri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The API URI that resolves to the connection data.',
              jsonSchemaExamples: ['/videos/258684937/credits'],
            }),
          ),
        }),
      ).annotate({ description: 'Information about the users credited in this video.' }),
      likes: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of likes on this connection.',
          jsonSchemaExamples: [230],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/videos/258684937/likes'],
        }),
      }).annotate({ description: 'Information about the users who have liked this video.' }),
      ondemand: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        resource_key: Schema.String.annotate({
          description: 'The On Demand connection resource key.',
          jsonSchemaExamples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/ondemand/pages/61326'],
        }),
      }).annotate({ description: "Information about this video's ondemand data." }),
      pictures: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods allowed on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'Total number of thumbnails on this connection.',
          jsonSchemaExamples: [1],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/videos/258684937/pictures'],
        }),
      }).annotate({ description: "Information about this video's thumbnails." }),
      playback: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/videos/258684937/playback'],
        }),
      }).annotate({ description: 'The DRM playback status connection for this video.' }),
      recommendations: Schema.NullOr(
        Schema.Struct({
          options: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'An array of HTTP methods allowed on this URI.',
            }),
          ),
          uri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The API URI that resolves to the connection data.',
              jsonSchemaExamples: ['/videos/258684937/recommendations'],
            }),
          ),
        }),
      ).annotate({ description: 'The recommendations for this video.' }),
      related: Schema.NullOr(
        Schema.Struct({
          options: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'An array of HTTP methods allowed on this URI.',
            }),
          ),
          uri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The API URI that resolves to the connection data.',
              jsonSchemaExamples: ['/videos/258684937?offset=10'],
            }),
          ),
        }),
      ).annotate({ description: 'Related content for this video.' }),
      season: Schema.Struct({
        name: Schema.String.annotate({
          description: 'The name of this season.',
          jsonSchemaExamples: ['Season 1'],
        }),
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/ondemand/pages/61326/season/12345'],
        }),
      }).annotate({ description: "Information about the video's season." }),
      texttracks: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of text tracks on this connection.',
          jsonSchemaExamples: [2],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/videos/258684937/texttracks'],
        }),
      }).annotate({ description: "Information about this video's text tracks." }),
      trailer: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        resource_key: Schema.String.annotate({
          description: 'The trailer connection resource key.',
          jsonSchemaExamples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/ondemand/pages/61326/videos/12345'],
        }),
      }).annotate({ description: "Information about this video's VOD trailer." }),
      users_with_access: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of users on this connection.',
          jsonSchemaExamples: [8],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/videos/258684937/privacy/users'],
        }),
      }).annotate({
        description:
          'Information about the user privacy of this video, if the video privacy is `users`.',
      }),
      versions: Schema.Struct({
        current_uri: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URI of the current version of the video.',
            jsonSchemaExamples: ['/videos/258684937/versions/12345'],
          }),
        ),
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        resource_key: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The resource key string of the current version of the video.',
            jsonSchemaExamples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
          }),
        ),
        total: Schema.Number.annotate({
          description: 'The total number of versions on this connection.',
          jsonSchemaExamples: [3],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/videos/258684937/versions'],
        }),
      }).annotate({ description: 'Information about the versions of this video.' }),
    }).annotate({ description: 'A list of resource URIs related to the video.' }),
    interactions: Schema.Struct({
      buy: Schema.NullOr(
        Schema.Struct({
          currency: Schema.NullOr(Schema.String).annotate({
            description: "The currency code for the current user's region.",
            jsonSchemaExamples: ['USD'],
          }),
          display_price: Schema.NullOr(Schema.String).annotate({
            description: 'Formatted price to display to buy an On Demand video.',
            jsonSchemaExamples: ['5.99'],
          }),
          download: Schema.Literals([
            'available',
            'purchased',
            'restricted',
            'unavailable',
          ]).annotate({
            description:
              "The user's download access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for download.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to download the video.\n * `unavailable` - The video isn't available for download.\n",
            jsonSchemaExamples: ['available'],
          }),
          drm: Schema.Boolean.annotate({
            description: 'Whether the video has DRM.',
            jsonSchemaExamples: [true],
          }),
          link: Schema.NullOr(Schema.String).annotate({
            description: 'The URL to buy the On Demand video on Vimeo.',
            jsonSchemaExamples: ['https://vimeo.com/ondemand/darbyforever'],
          }),
          price: Schema.NullOr(Schema.Number).annotate({
            description: 'The numeric value of the price for buying the On Demand video.',
            jsonSchemaExamples: [5.99],
          }),
          purchase_time: Schema.NullOr(Schema.String).annotate({
            description: 'The time in ISO 8601 format when the On Demand video was purchased.',
            jsonSchemaExamples: ['2018-03-05T21:04:47+00:00'],
          }),
          stream: Schema.Literals(['available', 'purchased', 'restricted', 'unavailable']).annotate(
            {
              description:
                "The user's streaming access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for streaming.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to stream the video.\n * `unavailable` - The video isn't available for streaming\n",
              jsonSchemaExamples: ['available'],
            },
          ),
          uri: Schema.NullOr(Schema.String).annotate({
            description: 'The product URI to purchase the On Demand video.',
            jsonSchemaExamples: ['/ondemand/pages/61326/products/12345'],
          }),
        }),
      ).annotate({ description: 'The Buy interaction for a On Demand video.' }),
      channel: Schema.NullOr(
        Schema.Struct({
          options: Schema.Array(Schema.String).annotate({
            description: 'An array of HTTP methods permitted on this URI.',
          }),
          uri: Schema.String.annotate({
            description: 'The API URI that resolves to the connection data.',
          }),
        }),
      ).annotate({
        description:
          'When a video is referenced by a channel URI, if the user is a moderator of the channel, include information about removing the video from the channel.',
      }),
      like: Schema.Struct({
        added: Schema.Boolean.annotate({
          description: 'Whether the user has liked the video.',
          jsonSchemaExamples: [true],
        }),
        added_time: Schema.String.annotate({
          description: 'The time in ISO 8601 format when the user liked the video.',
        }),
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
        }),
      }).annotate({
        description: 'Information about whether the authenticated user has liked this video.',
      }),
      rent: Schema.NullOr(
        Schema.Struct({
          currency: Schema.NullOr(Schema.String).annotate({
            description: "The currency code for the current user's region.",
            jsonSchemaExamples: ['USD'],
          }),
          display_price: Schema.NullOr(Schema.String).annotate({
            description: 'Formatted price to display to rent an On Demand video.',
            jsonSchemaExamples: ['5.99'],
          }),
          drm: Schema.Boolean.annotate({
            description: 'Whether the video has DRM.',
            jsonSchemaExamples: [true],
          }),
          expires_time: Schema.NullOr(Schema.String).annotate({
            description:
              'The time in ISO 8601 format when the rental period for the video expires.',
            jsonSchemaExamples: ['2018-03-05T21:04:47+00:00'],
          }),
          link: Schema.NullOr(Schema.String).annotate({
            description: 'The URL to rent the On Demand video on Vimeo.',
            jsonSchemaExamples: ['https://vimeo.com/ondemand/darbyforever'],
          }),
          price: Schema.NullOr(Schema.Number).annotate({
            description: 'The numeric value of the price for buying the On Demand video.',
            jsonSchemaExamples: [5.99],
          }),
          purchase_time: Schema.NullOr(Schema.String).annotate({
            description: 'The time in ISO 8601 format when the On Demand video was rented.',
            jsonSchemaExamples: ['2018-09-16T09:02:40+00:00'],
          }),
          stream: Schema.Literals(['available', 'purchased', 'restricted', 'unavailable']).annotate(
            {
              description:
                "The user's streaming access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for streaming.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to stream the video.\n * `unavailable` - The video isn't available for streaming.\n",
              jsonSchemaExamples: ['available'],
            },
          ),
          uri: Schema.NullOr(Schema.String).annotate({
            description: 'The product URI to rent the On Demand video.',
            jsonSchemaExamples: ['/ondemand/pages/61326/products/12345'],
          }),
        }),
      ).annotate({ description: 'The Rent interaction for an On Demand video.' }),
      report: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        reason: Schema.Array(Schema.String).annotate({
          description: 'A list of valid reasons for reporting a video.',
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
        }),
      }).annotate({ description: 'Information about where and how to report a video.' }),
      subscribe: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            drm: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the video has DRM.',
                jsonSchemaExamples: [true],
              }),
            ),
            expires_time: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The time in ISO 8601 format when the subscription expires.',
                jsonSchemaExamples: ['2018-03-05T21:04:47+00:00'],
              }),
            ),
            purchase_time: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The tine in ISO 8601 format when the subscription was purchased.',
                jsonSchemaExamples: ['2018-03-02T21:04:47+00:00'],
              }),
            ),
            stream: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The stream type.',
                jsonSchemaExamples: ['purchased'],
              }),
            ),
          }),
        ).annotate({ description: 'Subscription information for an On Demand video.' }),
      ),
      watched: Schema.Struct({
        added: Schema.Boolean.annotate({
          description: 'Whether the user has watched the video.',
          jsonSchemaExamples: [true],
        }),
        added_time: Schema.String.annotate({
          description: 'The time in ISO 8601 format when the user watched the video.',
        }),
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
        }),
      }).annotate({
        description:
          "Information about removing this video from the user's list of watched videos.",
      }),
      watchlater: Schema.Struct({
        added: Schema.Boolean.annotate({
          description: 'Whether the user has added the video to their Watch later list.',
          jsonSchemaExamples: [true],
        }),
        added_time: Schema.String.annotate({
          description:
            'The time in ISO 8601 format when the user added the video to their Watch Later list.',
        }),
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
        }),
      }).annotate({
        description:
          "Information about whether this video appears on the authenticated user's Watch Later list.",
      }),
    }).annotate({ description: 'A list of resource URIs related to the video.' }),
  }).annotate({ description: "The video's metadata." }),
  modified_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the video metadata was last modified.',
    jsonSchemaExamples: ['2018-09-16T09:02:40+00:00'],
  }),
  name: Schema.String.annotate({
    description: "The video's title.",
    jsonSchemaExamples: ['Celebrating 10 Years of Staff Picks'],
  }),
  parent_folder: Schema.optionalKey(
    Schema.NullOr(ProjectSchema).annotate({
      description: 'Information about the folder that contains this video.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The privacy-enabled password to watch this video. Only users can see their own video passwords. This data requires a bearer token with the `private` scope.',
      jsonSchemaExamples: ['hunter1'],
    }),
  ),
  pictures: PictureSchema.annotate({ description: 'The active picture for this video.' }),
  privacy: Schema.Struct({
    add: Schema.Boolean.annotate({
      description: 'Whether the video can be added to collections.',
      jsonSchemaExamples: [true],
    }),
    comments: Schema.Literals(['anybody', 'contacts', 'nobody']).annotate({
      description:
        'Who can comment on the video:\n\nOption descriptions:\n * `anybody` - Anyone can comment on the video.\n * `contacts` - Only contacts can comment on the video.\n * `nobody` - No one can comment on the video.\n',
      jsonSchemaExamples: ['anybody'],
    }),
    download: Schema.Boolean.annotate({
      description: "The video's download permission setting.",
      jsonSchemaExamples: [true],
    }),
    embed: Schema.Literals(['private', 'public']).annotate({
      description:
        "The video's embed permission setting:\n\nOption descriptions:\n * `private` - The video is private.\n * `public` - Anyone can embed the video.\n",
      jsonSchemaExamples: ['private'],
    }),
    view: Schema.Literals([
      'anybody',
      'contacts',
      'disable',
      'nobody',
      'password',
      'unlisted',
      'users',
    ]).annotate({
      description:
        "The general privacy setting for the video:\n\nOption descriptions:\n * `anybody` - Anyone can view the video.\n * `contacts` - Only contacts can view the video.\n * `disable` - Hide from vimeo\n * `nobody` - No one besides the owner can view the video.\n * `password` - Anyone with the video's password can view the video.\n * `unlisted` - Not searchable from vimeo.com\n * `users` - Only people with a Vimeo account can view the video.\n",
      jsonSchemaExamples: ['anybody'],
    }),
  }).annotate({ description: "The video's privacy setting." }),
  release_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the video was released.',
    jsonSchemaExamples: ['2018-03-05T21:04:47+00:00'],
  }),
  resource_key: Schema.String.annotate({
    description: 'The resource key string of the video.',
    jsonSchemaExamples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
  }),
  spatial: Schema.Struct({
    director_timeline: Schema.Array(
      Schema.Struct({
        pitch: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The director timeline pitch, from -90 (minimum) to 90 (maximum).',
            jsonSchemaExamples: [70],
          }),
        ),
        roll: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The director timeline roll.',
            jsonSchemaExamples: [0],
          }),
        ),
        time_code: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The director timeline time code.',
            jsonSchemaExamples: [300],
          }),
        ),
        yaw: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The director timeline yaw, from 0 (minimum) to 360 (maximum).',
            jsonSchemaExamples: [125],
          }),
        ),
      }),
    ).annotate({ description: '360 director timeline.' }),
    field_of_view: Schema.NullOr(Schema.Number).annotate({
      description: 'The 360 field of view, from 30 (minimum) to 90 (maximum). The default is 50.',
      jsonSchemaExamples: [50],
    }),
    projection: Schema.NullOr(
      Schema.Literals(['cubical', 'cylindrical', 'dome', 'equirectangular', 'pyramid']),
    ).annotate({
      description:
        'The 360 spatial projection:\n\nOption descriptions:\n * `cubical` - The spatial projection is cubical.\n * `cylindrical` - The spatial projection is cylindrical.\n * `dome` - The spatial projection is dome-shaped.\n * `equirectangular` - The spatial projection is equirectangular.\n * `pyramid` - The spatial projection is pyramid-shaped.\n',
      jsonSchemaExamples: ['cubical'],
    }),
    stereo_format: Schema.NullOr(Schema.Literals(['left-right', 'mono', 'top-bottom'])).annotate({
      description:
        'The 360 stereo format:\n\nOption descriptions:\n * `left-right` - The stereo format is left-right.\n * `mono` - The audio is monaural.\n * `top-bottom` - The stereo format is top-bottom.\n',
      jsonSchemaExamples: ['left-right'],
    }),
  }).annotate({ description: '360 spatial data.' }),
  stats: Schema.Struct({
    plays: Schema.NullOr(Schema.Number).annotate({
      description: 'The current total number of times that the video has been played.',
      jsonSchemaExamples: [20],
    }),
  }).annotate({ description: 'A collection of stats associated with this video.' }),
  status: Schema.NullOr(
    Schema.Literals([
      'available',
      'quota_exceeded',
      'total_cap_exceeded',
      'transcode_starting',
      'transcoding',
      'transcoding_error',
      'unavailable',
      'uploading',
      'uploading_error',
    ]),
  ).annotate({
    description:
      "The status code for the availability of the video. This field is deprecated in favor of `upload` and `transcode`.\n\nOption descriptions:\n * `available` - The video is available.\n * `quota_exceeded` - The user's quota is exceeded with this video.\n * `total_cap_exceeded` - The user has exceeded their total cap with this video.\n * `transcode_starting` - Transcoding is beginning for the video.\n * `transcoding` - Transcoding is underway for the video.\n * `transcoding_error` - There was an error in transcoding the video.\n * `unavailable` - The video is unavailable.\n * `uploading` - The video is being uploaded.\n * `uploading_error` - There was an error in uploading the video.\n",
    jsonSchemaExamples: ['available'],
  }),
  tags: Schema.Array(TagSchema).annotate({
    description: 'An array of all tags assigned to this video.',
  }),
  transcode: Schema.NullOr(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Literals(['complete', 'error', 'in_progress']).annotate({
          description: "Status code for this video's availability.",
          jsonSchemaExamples: ['complete'],
        }),
      ),
    }),
  ).annotate({ description: 'The transcode information for a video upload.' }),
  type: Schema.Literals(['live', 'stock', 'video']).annotate({
    description:
      'The type of the video.\n\nOption descriptions:\n * `live` - The video is or was a live event.\n * `stock` - The video is a Vimeo Stock video.\n * `video` - The video is a standard Vimeo video.\n',
    jsonSchemaExamples: ['video'],
  }),
  upload: Schema.NullOr(
    Schema.Struct({
      approach: Schema.optionalKey(
        Schema.Literals(['post', 'pull', 'streaming', 'tus']).annotate({
          description: 'The approach for uploading the video.',
          jsonSchemaExamples: ['post'],
        }),
      ),
      complete_uri: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URI for completing the upload.' }),
      ),
      form: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The HTML form for uploading a video through the post approach.',
        }),
      ),
      link: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The link of the video to capture through the pull approach.',
        }),
      ),
      redirect_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The redirect URL for the upload app.' }),
      ),
      size: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The file size in bytes of the uploaded video.',
          jsonSchemaExamples: [60000],
        }),
      ),
      status: Schema.Literals(['complete', 'error', 'in_progress']).annotate({
        description:
          'The status code for the availability of the uploaded video:\n\nOption descriptions:\n * `complete` - The upload is complete.\n * `error` - The upload ended with an error.\n * `in_progress` - The upload is underway.\n',
        jsonSchemaExamples: ['complete'],
      }),
      upload_link: Schema.optionalKey(
        Schema.String.annotate({ description: 'The link for sending video file data.' }),
      ),
    }),
  ).annotate({ description: 'The upload information for this video.' }),
  uri: Schema.String.annotate({
    description: "The video's canonical relative URI.",
    jsonSchemaExamples: ['/videos/258684937'],
  }),
  user: Schema.NullOr(UserSchema).annotate({ description: 'The video owner.' }),
  width: Schema.Number.annotate({
    description: "The video's width in pixels.",
    jsonSchemaExamples: [1920],
  }),
})

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const GroupSchema = Schema.Struct({
  created_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the group was created.',
    jsonSchemaExamples: ['2008-07-05T14:52:43+00:00'],
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: "The group's description.",
    jsonSchemaExamples: [
      'Want to participate in our weekly Challenges? Join the Group to receive messages and new Challenges!',
    ],
  }),
  link: Schema.String.annotate({
    description: 'The link to the group.',
    jsonSchemaExamples: ['https://vimeo.com/groups/weekendchallenge'],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      users: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of users on this connection.',
          jsonSchemaExamples: [25798],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/groups/1108/users'],
        }),
      }).annotate({ description: 'Information about the members or moderators of this group.' }),
      videos: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of videos on this connection.',
          jsonSchemaExamples: [7252],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/groups/1108/videos'],
        }),
      }).annotate({ description: 'Information about the videos contained within this group.' }),
    }).annotate({ description: 'A collection of information that is connected to this resource.' }),
    interactions: Schema.Struct({
      join: Schema.Struct({
        added: Schema.Boolean.annotate({
          description:
            'Whether the authenticated user has followed this group. This data requires a bearer token with the `private` scope.',
          jsonSchemaExamples: [true],
        }),
        added_time: Schema.NullOr(Schema.String).annotate({
          description:
            'The time in ISO 8601 format when the user joined this group. This data requires a bearer token with the `private` scope.',
        }),
        title: Schema.NullOr(Schema.String).annotate({
          description:
            "The user's title, or the null value if not applicable. This data requires a bearer token with the `private` scope.",
          jsonSchemaExamples: ['Vimeo Staff'],
        }),
        type: Schema.NullOr(Schema.Literals(['member', 'moderator'])).annotate({
          description:
            'Whether the authenticated user is a moderator or subscriber. This data requires a bearer token with the `private` scope.\n\nOption descriptions:\n * `member` - The authenticated user is a member.\n * `moderator` - The authenticated user is a moderator.\n',
          jsonSchemaExamples: ['member'],
        }),
        uri: Schema.String.annotate({
          description:
            'The URI for following. PUT to this URI to follow, or DELETE to this URI to unfollow. This data requires a bearer token with the `private` scope.',
          jsonSchemaExamples: ['/users/152184/groups/1108'],
        }),
      }).annotate({
        description:
          'An action indicating that someone has joined the group. This data requires a bearer token with the `private` scope.',
      }),
    }).annotate({
      description:
        'User actions that have involved the group. This data requires a bearer token with the `private` scope.',
    }),
  }).annotate({ description: 'Metadata about the group.' }),
  modified_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the group was last modified.',
    jsonSchemaExamples: ['2018-09-16T15:41:45+00:00'],
  }),
  name: Schema.String.annotate({
    description: "The group's display name.",
    jsonSchemaExamples: ['Vimeo Weekend Challenge'],
  }),
  pictures: PictureSchema.annotate({ description: 'The active picture for this group.' }),
  privacy: Schema.Struct({
    comment: Schema.Literals(['all', 'members']).annotate({
      description:
        'Who can comment on the group:\n\nOption descriptions:\n * `all` - Anyone can comment on the group.\n * `members` - Only members can comment on the group.\n',
      jsonSchemaExamples: ['all'],
    }),
    invite: Schema.Literals(['all', 'members']).annotate({
      description:
        'Who can invite new members to the group:\n\nOption descriptions:\n * `all` - Anyone can invite new members to join.\n * `members` - Only group members can invite new members to join.\n',
      jsonSchemaExamples: ['all'],
    }),
    join: Schema.Literals(['anybody', 'members']).annotate({
      description:
        'Who can join the group:\n\nOption descriptions:\n * `anybody` - Anyone can join the group.\n * `members` - Only people with a Vimeo account can join the group.\n',
      jsonSchemaExamples: ['anybody'],
    }),
    videos: Schema.Literals(['all', 'members']).annotate({
      description:
        'Who can add videos to the group:\n\nOption descriptions:\n * `all` - Anyone can add videos to the group.\n * `members` - Only group members can add videos to the group.\n',
      jsonSchemaExamples: ['all'],
    }),
    view: Schema.Literals(['anybody', 'members']).annotate({
      description:
        'Who can view the group:\n\nOption descriptions:\n * `anybody` - Anyone can view the group.\n * `members` - Only group members can view the group.\n',
      jsonSchemaExamples: ['anybody'],
    }),
  }).annotate({ description: "The group's privacy settings." }),
  resource_key: Schema.String.annotate({
    description: 'The resource key of the group.',
    jsonSchemaExamples: ['dc724af18fbdd4e59189f5fe768a5f8311527050'],
  }),
  uri: Schema.String.annotate({
    description: 'The canonical relative URI of this group.',
    jsonSchemaExamples: ['/groups/1108'],
  }),
  user: Schema.optionalKey(
    Schema.NullOr(UserSchema).annotate({ description: 'The owner of the group.' }),
  ),
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const Activity31Schema = Schema.Struct({
  category: Schema.optionalKey(
    CategorySchema.annotate({
      description:
        'The category that this event occurred for. This will be preset for only "category" activity types.',
    }),
  ),
  channel: Schema.optionalKey(
    ChannelSchema.annotate({
      description:
        'The channel that this event occurred for. This will be present for only "channel" activity types.',
    }),
  ),
  clip: VideoSchema.annotate({ description: 'Video associated with ths activity.' }),
  group: Schema.optionalKey(
    GroupSchema.annotate({
      description:
        'The group that this event occurred for. This will be present for only "group" activity types.',
    }),
  ),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      related: Schema.NullOr(
        Schema.Struct({
          options: Schema.Array(Schema.String).annotate({
            description: 'An array of HTTP methods permitted on this URI.',
          }),
          uri: Schema.String.annotate({
            description: 'The API URI that resolves to the connection data.',
            jsonSchemaExamples: ['/users/152184/activities?offset=20'],
          }),
        }),
      ).annotate({ description: 'Related content for this activity.' }),
    }).annotate({ description: 'A list of resource URIs related to the activity.' }),
  }).annotate({ description: "The activity's metadata." }),
  tag: Schema.optionalKey(
    TagSchema.annotate({
      description:
        'The tag that this event occurred for. This will be present for only "tag" activity types.',
    }),
  ),
  time: Schema.String.annotate({
    description: 'Time that the event occurred.',
    jsonSchemaExamples: ['2017-05-17T17:46:09+00:00'],
  }),
  type: Schema.Literals([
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
  ]).annotate({ description: 'Activity type', jsonSchemaExamples: ['appearance'] }),
  user: Schema.optionalKey(
    UserSchema.annotate({
      description:
        'The user that this event occurred for. This will be present for "like", "appearance", and "share" activity types.',
    }),
  ),
})

export type Activity31 = Schema.Schema.Type<typeof Activity31Schema>

export const AlbumSchema = Schema.Struct({
  allow_continuous_play: Schema.Boolean.annotate({
    description: 'Whether an album should allow continuous play.',
    jsonSchemaExamples: [true],
  }),
  allow_downloads: Schema.Boolean.annotate({
    description: 'Whether an album should allow downloads.',
    jsonSchemaExamples: [true],
  }),
  allow_share: Schema.Boolean.annotate({
    description: 'Whether an album should allow sharing.',
    jsonSchemaExamples: [true],
  }),
  autoplay: Schema.Boolean.annotate({
    description:
      "Whether to start playback of the next video in the album's embedded playlist immediately after the previous video finishes.",
    jsonSchemaExamples: [true],
  }),
  brand_color: Schema.NullOr(Schema.String).annotate({
    description:
      'Hexadecimal color code for the decorative color. For example, album videos use this color for player buttons.',
    jsonSchemaExamples: ['ff66ee'],
  }),
  created_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format that the album was created.',
    jsonSchemaExamples: ['2015-12-17T21:32:44+00:00'],
  }),
  custom_logo: Schema.NullOr(PictureSchema).annotate({
    description: 'The custom logo for this album.',
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: "A brief description of the album's content.",
    jsonSchemaExamples: ['Vimeo holiday videos!'],
  }),
  domain: Schema.NullOr(Schema.String).annotate({
    description: 'The custom domain a user has selected for their album.',
    jsonSchemaExamples: ['mycustomdomain.com'],
  }),
  duration: Schema.Number.annotate({
    description: 'The total duration in seconds of all the videos in the album.',
    jsonSchemaExamples: [1163],
  }),
  embed: Schema.Struct({
    html: Schema.NullOr(Schema.String).annotate({
      description:
        "The responsive HTML code to embed the playlist on a website. This is present only when `privacy.view` isn't password and when the album has embeddable videos.",
    }),
  }).annotate({ description: 'Embed data for the album.' }),
  embed_brand_color: Schema.NullOr(Schema.Boolean).annotate({
    description:
      "Whether to show the album's custom brand color in the player of the album's embedded playlist.",
    jsonSchemaExamples: [true],
  }),
  embed_custom_logo: Schema.NullOr(Schema.Boolean).annotate({
    description:
      "Whether to show the album's custom logo in the player of the album's embedded playlist.",
    jsonSchemaExamples: [true],
  }),
  hide_nav: Schema.Boolean.annotate({
    description: 'Whether to hide the Vimeo navigation when viewing the album.',
    jsonSchemaExamples: [true],
  }),
  hide_vimeo_logo: Schema.NullOr(Schema.Boolean).annotate({
    description: "Whether to hide the Vimeo logo in the player of the album's embedded playlist.",
    jsonSchemaExamples: [true],
  }),
  layout: Schema.Literals(['grid', 'player']).annotate({
    description: "The album's layout preference",
    jsonSchemaExamples: ['grid'],
  }),
  link: Schema.String.annotate({
    description: 'The URL to access the album.',
    jsonSchemaExamples: ['https://vimeo.com/album/Vimeo Holiday Videos!'],
  }),
  loop: Schema.Boolean.annotate({
    description:
      'Whether automatic playback will restart at the top of the embedded playlist after reaching the end of the last video in the playlist.',
    jsonSchemaExamples: [true],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      videos: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of the HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of videos on this connection.',
          jsonSchemaExamples: [6],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/albums/3706071/videos'],
        }),
      }).annotate({ description: 'Information about the videos that belong to this album.' }),
    }).annotate({ description: 'A collection of information that is connected to this resource.' }),
    interactions: Schema.NullOr(
      Schema.Struct({
        add_custom_thumbnails: Schema.Struct({
          options: Schema.Array(Schema.String).annotate({
            description:
              'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
          }),
          uri: Schema.String.annotate({
            description:
              'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
            jsonSchemaExamples: ['/users/123456/albums/654321/custom_thumbnails'],
          }),
        }).annotate({
          description:
            'An action indicating that the authenticated user is an admin of the album and may therefore add custom thumbnails. This data requires a bearer token with the `private` scope.',
        }),
        add_logos: Schema.Struct({
          options: Schema.Array(Schema.String).annotate({
            description:
              'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
          }),
          uri: Schema.String.annotate({
            description:
              'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
            jsonSchemaExamples: ['/users/123456/albums/654321/logos'],
          }),
        }).annotate({
          description:
            'An action indicating that the authenticated user is an admin of the album and may therefore add custom logos. This data requires a bearer token with the `private` scope.',
        }),
        add_to: Schema.NullOr(
          Schema.Struct({
            options: Schema.Array(Schema.String).annotate({
              description:
                'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
            }),
            uri: Schema.String.annotate({
              description:
                'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
              jsonSchemaExamples: ['/albums/1234/videos/5678'],
            }),
          }),
        ).annotate({
          description:
            'Information about adding or removing a video from the album. This data requires a bearer token with the `private` scope.',
        }),
        add_videos: Schema.Struct({
          options: Schema.Array(Schema.String).annotate({
            description:
              'An array of HTTP methods allowed on this URI. This data requires a bearer token with the `private` scope.',
          }),
          uri: Schema.String.annotate({
            description:
              'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
            jsonSchemaExamples: ['/users/123456/albums/654321/videos'],
          }),
        }).annotate({
          description:
            'An action indicating that the authenticated user is an admin of the album and may therefore add videos. This data requires a bearer token with the `private` scope.',
        }),
      }),
    ).annotate({ description: 'A list of resource URIs related to the album.' }),
  }).annotate({ description: 'Metadata about the album.' }),
  modified_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the album was last modified.',
    jsonSchemaExamples: ['2018-02-06T21:24:17+00:00'],
  }),
  name: Schema.String.annotate({
    description: "The album's display name.",
    jsonSchemaExamples: ['Vimeo Holiday Videos!'],
  }),
  pictures: PictureSchema.annotate({
    description:
      'The active image for the album; defaults to the thumbnail of the last video added to the album.',
  }),
  privacy: Schema.Struct({
    password: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The privacy-enabled password to see this album. Present only when `privacy.view` is `password`.',
        jsonSchemaExamples: ['hunter1'],
      }),
    ),
    view: Schema.Literals(['anybody', 'embed_only', 'password']).annotate({
      description:
        'Who can view the album:\n\nOption descriptions:\n * `anybody` - Anyone can view the album.\n * `embed_only` - Only owner can see album, can be embedded off-site\n * `password` - Only those with the password can view the album.\n',
      jsonSchemaExamples: ['anybody'],
    }),
  }).annotate({ description: 'The privacy settings of the album.' }),
  resource_key: Schema.String.annotate({
    description: 'The album resource key.',
    jsonSchemaExamples: ['e5595241643259c658ed6c85ca82985a6341edc7'],
  }),
  review_mode: Schema.Boolean.annotate({
    description: 'Whether album videos should use the review mode URL.',
    jsonSchemaExamples: [true],
  }),
  share_link: Schema.String.annotate({ description: 'The URL to share the showcase.' }),
  sort: Schema.Literals([
    'added_first',
    'added_last',
    'alphabetical',
    'arranged',
    'comments',
    'likes',
    'newest',
    'oldest',
    'plays',
  ]).annotate({ description: 'Sort type of the album.', jsonSchemaExamples: ['added_first'] }),
  theme: Schema.Literals(['dark', 'standard']).annotate({
    description: "The album's color theme preference",
    jsonSchemaExamples: ['dark'],
  }),
  uri: Schema.String.annotate({
    description: "The album's URI.",
    jsonSchemaExamples: ['/albums/3706071'],
  }),
  url: Schema.NullOr(Schema.String).annotate({
    description: 'The custom Vimeo URL a user has selected for their album.',
    jsonSchemaExamples: ['my-custom-url'],
  }),
  use_custom_domain: Schema.Boolean.annotate({
    description: 'Whether the user has opted in to use a custom domain for their album.',
    jsonSchemaExamples: [false],
  }),
  user: UserSchema.annotate({ description: 'The owner of the album.' }),
  web_brand_color: Schema.Boolean.annotate({
    description: 'Whether an album should show the brand color in the web layout.',
    jsonSchemaExamples: [true],
  }),
  web_custom_logo: Schema.Boolean.annotate({
    description: "Whether an album's custom logo should be shown in the web layout.",
    jsonSchemaExamples: [true],
  }),
})

export type Album = Schema.Schema.Type<typeof AlbumSchema>

export const ApiAppSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the API app.',
    jsonSchemaExamples: ['Vimeo Android'],
  }),
  uri: Schema.String.annotate({
    description: 'The canonical URI of the API app.',
    jsonSchemaExamples: ['/apps/12345'],
  }),
})

export type ApiApp = Schema.Schema.Type<typeof ApiAppSchema>

export const AuthSchema = Schema.Struct({
  access_token: Schema.String.annotate({
    description: 'The access token string.',
    jsonSchemaExamples: ['01019a4a62aec63db077317ab7bb429db75652401e'],
  }),
  app: ApiAppSchema.annotate({ description: 'The API application associated with the token.' }),
  expires_on: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time that the token expires.',
      jsonSchemaExamples: ['1495048954'],
    }),
  ),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The refresh token string.',
      jsonSchemaExamples: ['3d3bc8a9cb7debfd01b270e419b2d265983362f9'],
    }),
  ),
  scope: Schema.String.annotate({
    description: 'The scope or scopes that the token supports.',
    jsonSchemaExamples: ['private create edit upload public'],
  }),
  token_type: Schema.Literal('bearer').annotate({
    description:
      'The token type:\n\nOption descriptions:\n * `bearer` - The token is of the `bearer` type.\n',
    jsonSchemaExamples: ['bearer'],
  }),
  user: Schema.optionalKey(
    UserSchema.annotate({ description: 'The user associated with the token.' }),
  ),
})

export type Auth = Schema.Schema.Type<typeof AuthSchema>

export const AuthErrorSchema = Schema.Struct({
  error: Schema.String.annotate({
    description: 'The name of the error.',
    jsonSchemaExamples: ['server_error'],
  }),
  error_description: Schema.String.annotate({
    description: 'The description of the error.',
    jsonSchemaExamples: ["An error has occurred on Vimeo's servers. Please try again."],
  }),
})

export type AuthError = Schema.Schema.Type<typeof AuthErrorSchema>

export const CommentSchema = Schema.Struct({
  created_on: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the comment was posted.',
    jsonSchemaExamples: ['2018-03-05T21:04:47+00:00'],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      replies: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of replies on this connection.',
          jsonSchemaExamples: [42],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/videos/258684937/comments/12345/replies'],
        }),
      }).annotate({ description: "Information about this comment's replies." }),
    }),
  }),
  resource_key: Schema.String.annotate({
    description: 'The resource key string for the comment.',
    jsonSchemaExamples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
  }),
  text: Schema.String.annotate({
    description: 'The content of the comment.',
    jsonSchemaExamples: ['I love this!'],
  }),
  type: Schema.Literal('video').annotate({
    description:
      'The Vimeo content to which the comment relates:\n\nOption descriptions:\n * `video` - The comment is about a video.\n',
    jsonSchemaExamples: ['video'],
  }),
  uri: Schema.String.annotate({
    description: 'The unique identifier to access the comment resource.',
    jsonSchemaExamples: ['/videos/258684937/comments/12345'],
  }),
  user: Schema.NullOr(UserSchema).annotate({ description: 'The user who posted the comment.' }),
})

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const ContentRatingSchema = Schema.Struct({
  code: Schema.Literals(['drugs', 'language', 'nudity', 'safe', 'unrated', 'violence']).annotate({
    description:
      'The code that uniquely identifies this content rating:\n\nOption descriptions:\n * `drugs` - Drug or alcohol use.\n * `language` - Profanity or sexually suggestive content.\n * `nudity` - Nudity.\n * `safe` - Suitable for all audiences.\n * `unrated` - No rating.\n * `violence` - Violent or graphic content.\n',
    jsonSchemaExamples: ['violence'],
  }),
  name: Schema.String.annotate({
    description: 'The description of this content rating.',
    jsonSchemaExamples: ['Violence'],
  }),
  uri: Schema.NullOr(Schema.String).annotate({
    description: 'The canonical relative URI of the content rating.',
    jsonSchemaExamples: ['/contentrating/violence'],
  }),
})

export type ContentRating = Schema.Schema.Type<typeof ContentRatingSchema>

export const CreativeCommonsSchema = Schema.Struct({
  code: Schema.Literals(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0']).annotate({
    description:
      'The code that uniquely identifies this Creative Commons license:\n\nOption descriptions:\n * `by` - Attribution\n * `by-nc` - Attribution Non-Commercial\n * `by-nc-nd` - Attribution Non-Commercial No Derivatives\n * `by-nc-sa` - Attribution Non-Commercial Share Alike\n * `by-nd` - Attribution No Derivatives\n * `by-sa` - Attribution Share Alike\n * `cc0` - Public Domain Dedication\n',
    jsonSchemaExamples: ['by-sa'],
  }),
  name: Schema.String.annotate({
    description: 'The description of this Creative Commons license.',
    jsonSchemaExamples: ['Attribution Share Alike'],
  }),
  uri: Schema.NullOr(Schema.String).annotate({
    description: 'The canonical relative URI of the Creative Commons license.',
    jsonSchemaExamples: ['/creativecommons/by-sa'],
  }),
})

export type CreativeCommons = Schema.Schema.Type<typeof CreativeCommonsSchema>

export const CreditSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the person credited.',
    jsonSchemaExamples: ['Sam Doe'],
  }),
  role: Schema.String.annotate({
    description: 'The character that this person portrayed, or the job that this person performed.',
    jsonSchemaExamples: ['Themselves'],
  }),
  uri: Schema.String.annotate({
    description: 'The unique identifier to access the credits resource.',
    jsonSchemaExamples: ['/videos/258684937/credits/1234'],
  }),
  user: Schema.optionalKey(
    UserSchema.annotate({ description: 'The Vimeo user associated with this credit.' }),
  ),
  video: Schema.optionalKey(
    VideoSchema.annotate({ description: 'The video associated with this credit.' }),
  ),
})

export type Credit = Schema.Schema.Type<typeof CreditSchema>

export const DomainSchema = Schema.Struct({
  allow_hd: Schema.Boolean.annotate({
    description: 'Whether to permit HD embeds on this domain.',
    jsonSchemaExamples: [true],
  }),
  domain: Schema.String.annotate({
    description: 'The domain name.',
    jsonSchemaExamples: ['example.com'],
  }),
  uri: Schema.String.annotate({
    description: 'The URI of the domain.',
    jsonSchemaExamples: ['/videos/258684937/privacy/domains/example.com'],
  }),
})

export type Domain = Schema.Schema.Type<typeof DomainSchema>

export const EndpointSchema = Schema.Struct({
  methods: Schema.Array(Schema.String).annotate({
    description: 'All HTTP methods permitted on this endpoint.',
  }),
  path: Schema.String.annotate({
    description:
      'The path section of the URL, which, when appended to the API host `https:///api.vimeo.com`, builds a full API endpoint.',
    jsonSchemaExamples: ['/me'],
  }),
})

export type Endpoint = Schema.Schema.Type<typeof EndpointSchema>

export const ErrorSchema = Schema.Struct({
  developer_message: Schema.String.annotate({
    description: 'The error message that developers receive.',
    jsonSchemaExamples: ['The specified resource does not exist.'],
  }),
  error: Schema.String.annotate({
    description: 'The error message that non-developer users receive.',
    jsonSchemaExamples: ['Something strange occurred. Please try again.'],
  }),
  error_code: Schema.Number.annotate({
    description: 'The error code.',
    jsonSchemaExamples: [5000],
  }),
  link: Schema.String.annotate({ description: 'A link to more information about the error.' }),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const LanguageSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'The code that represents this language.',
    jsonSchemaExamples: ['en-US'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the language.',
    jsonSchemaExamples: ['English (United States)'],
  }),
})

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const LegacyErrorSchema = Schema.Struct({
  error: Schema.String.annotate({
    description: 'User-friendly error message',
    jsonSchemaExamples: ['Something strange occurred. Please try again.'],
  }),
})

export type LegacyError = Schema.Schema.Type<typeof LegacyErrorSchema>

export const OnDemandGenreSchema = Schema.Struct({
  canonical: Schema.String.annotate({
    description: 'The canonical name or URL slug of the genre.',
    jsonSchemaExamples: ['horror'],
  }),
  interactions: Schema.Struct({
    page: Schema.Struct({
      added: Schema.Boolean.annotate({
        description: 'Whether this On Demand genre was added.',
        jsonSchemaExamples: [true],
      }),
      options: Schema.Array(Schema.String).annotate({
        description: 'An array of HTTP methods permitted on this URI.',
      }),
      uri: Schema.String.annotate({
        description: 'The URI to access the On Demand page.',
        jsonSchemaExamples: ['/ondemand/genres/horror/pages/12345'],
      }),
    }).annotate({ description: 'Interactions for On Demand pages that are in this genre.' }),
  }),
  link: Schema.String.annotate({
    description: 'The Vimeo URL for this genre.',
    jsonSchemaExamples: ['http://vimeo.com/ondemand/browse/horror'],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      pages: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/ondemand/genres/horror/pages'],
        }),
      }).annotate({ description: 'Information about the On Demand pages related to this group.' }),
    }).annotate({ description: 'A collection of information connected to this resource.' }),
  }),
  name: Schema.String.annotate({
    description: 'The descriptive name of the genre.',
    jsonSchemaExamples: ['Horror'],
  }),
  uri: Schema.String.annotate({
    description: 'The relative URI of the On Demand genre.',
    jsonSchemaExamples: ['/ondemand/genres/horror'],
  }),
})

export type OnDemandGenre = Schema.Schema.Type<typeof OnDemandGenreSchema>

export const PurchaseInteractionSchema = Schema.Struct({
  buy: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        drm: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the On Demand video for purchase has DRM.',
            jsonSchemaExamples: [true],
          }),
        ),
      }),
    ).annotate({ description: 'Information on purchasing this video.' }),
  ),
  rent: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Information on renting this video.',
    }),
  ),
  subscribe: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        drm: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the On Demand subscription has DRM.',
            jsonSchemaExamples: [true],
          }),
        ),
        expires_time: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The time in ISO 8601 format when the On Demand video will expire.',
            jsonSchemaExamples: ['2018-03-05T21:04:47+00:00'],
          }),
        ),
        link: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The URL to purchase this On Demand subscription on Vimeo.',
            jsonSchemaExamples: ['https://vimeo.com/ondemand/darbyforever'],
          }),
        ),
        purchase_time: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The time in ISO 8601 format when the On Demand was purchased.',
            jsonSchemaExamples: ['2018-03-05T21:04:47+00:00'],
          }),
        ),
        stream: Schema.optionalKey(
          Schema.Literals(['available', 'purchased', 'restricted', 'unavailable']).annotate({
            description:
              "The user's streaming access to this On Demand subscription:\n\nOption descriptions:\n * `available` - The On Demand subscription is available for streaming.\n * `purchased` - The On Demand subscription has been purchased.\n * `restricted` - Streaming for the On Demand subscription is restricted.\n * `unavailable` - The On Demand subscription is unavailable.\n",
            jsonSchemaExamples: ['available'],
          }),
        ),
        uri: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: "The On Demand subscription's product URI.",
            jsonSchemaExamples: ['/ondemand/pages/61326/products/12345'],
          }),
        ),
      }),
    ).annotate({ description: 'Information on subscribing to this video.' }),
  ),
})

export type PurchaseInteraction = Schema.Schema.Type<typeof PurchaseInteractionSchema>

export const OnDemandPageSchema = Schema.Struct({
  background: Schema.NullOr(PictureSchema).annotate({
    description: 'The background image for the On Demand page on Vimeo.',
  }),
  colors: Schema.Struct({
    primary: Schema.String.annotate({
      description: "The hexadecimal color code for the page's primary color.",
      jsonSchemaExamples: ['#0a0808'],
    }),
    secondary: Schema.String.annotate({
      description: "The hexadecimal color code for the page's secondary color.",
      jsonSchemaExamples: ['#ba4a17'],
    }),
  }).annotate({
    description: 'The primary and secondary colors used for rendering this On Demand page.',
  }),
  content_rating: Schema.Array(Schema.String).annotate({
    description: "An array of the page's content ratings.",
  }),
  created_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time in ISO 8601 format when the page was created.',
      jsonSchemaExamples: ['2017-05-15T13:42:25+00:00'],
    }),
  ),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'The description of this On Demand page.',
    jsonSchemaExamples: [
      'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions"',
    ],
  }),
  domain_link: Schema.NullOr(Schema.String).annotate({
    description: 'The link to this page on its own domain.',
    jsonSchemaExamples: ['https://example.com'],
  }),
  episodes: Schema.Struct({
    buy: Schema.Struct({
      active: Schema.Boolean.annotate({
        description: 'Whether all the videos on this On Demand page can be purchased as a whole.',
        jsonSchemaExamples: [true],
      }),
      price: Schema.NullOr(Schema.Number).annotate({
        description: 'The default price to buy an episode.',
        jsonSchemaExamples: [9.99],
      }),
    }),
    rent: Schema.Struct({
      active: Schema.Boolean.annotate({
        description: 'Whether all the videos on this On Demand page can be rented as a whole.',
        jsonSchemaExamples: [true],
      }),
      period: Schema.NullOr(
        Schema.Literals([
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
        ]),
      ).annotate({
        description:
          'The rental period for the video:\n\nOption descriptions:\n * `1 day` - The rental period is one day.\n * `1 month` - The rental period is one month.\n * `1 week` - The rental period is one week.\n * `1 year` - The rental period is one year.\n * `2 day` - The rental period is two days.\n * `24 hour` - The rental period is 24 hours.\n * `3 day` - The rental period is three days.\n * `3 month` - The rental period is three months.\n * `30 day` - The rental period is 30 days.\n * `48 hour` - The rental period is 48 hours.\n * `6 month` - The rental period is six months.\n * `60 day` - The rental period is 60 days.\n * `7 day` - The rental period is 7 days.\n * `72 hour` - The rental period is 72 hours.\n',
        jsonSchemaExamples: ['1 day'],
      }),
      price: Schema.NullOr(Schema.Number).annotate({
        description: 'The default price to rent an episode.',
        jsonSchemaExamples: [2.99],
      }),
    }),
  }).annotate({
    description: "Information about this On Demand page's episodes, if the page is for a series.",
  }),
  film: Schema.optionalKey(
    VideoSchema.annotate({ description: "This On Demand page's film, if it is a film." }),
  ),
  genres: Schema.Array(OnDemandGenreSchema).annotate({
    description: 'All the genres assigned to this page.',
  }),
  link: Schema.String.annotate({
    description: 'The link to the page on Vimeo.',
    jsonSchemaExamples: ['https://vimeo.com/ondemand/darbyforever'],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      metadata: Schema.Struct({
        connections: Schema.Struct({
          comments: Schema.Struct({
            options: Schema.Array(Schema.String).annotate({
              description: 'An array of HTTP methods permitted on this URI.',
            }),
            total: Schema.Number.annotate({
              description: 'The total number of comments on this connection.',
              jsonSchemaExamples: [4],
            }),
            uri: Schema.String.annotate({
              description: 'The API URI that resolves to the connection data.',
              jsonSchemaExamples: ['/ondemand/pages/61326/comments'],
            }),
          }).annotate({ description: 'Information about the comments associated with this page.' }),
          genres: Schema.Struct({
            options: Schema.Array(Schema.String).annotate({
              description: 'An array of HTTP methods permitted on this URI.',
            }),
            total: Schema.Number.annotate({
              description: 'The total number of genres on this connection.',
              jsonSchemaExamples: [9],
            }),
            uri: Schema.String.annotate({
              description: 'The API URI that resolves to the connection data.',
              jsonSchemaExamples: ['/ondemand/pages/61326/genres'],
            }),
          }).annotate({ description: 'Information about the genres associated with this page.' }),
          likes: Schema.Struct({
            options: Schema.Array(Schema.String).annotate({
              description: 'An array of HTTP methods permitted on this URI.',
            }),
            total: Schema.Number.annotate({
              description: 'The total number of likes on this connection.',
              jsonSchemaExamples: [15],
            }),
            uri: Schema.String.annotate({
              description: 'The API URI that resolves to the connection data.',
              jsonSchemaExamples: ['/ondemand/pages/61326/likes'],
            }),
          }).annotate({ description: 'Information about the likes associated with this page.' }),
          pictures: Schema.Struct({
            options: Schema.Array(Schema.String).annotate({
              description: 'An array of HTTP methods permitted on this URI.',
            }),
            total: Schema.Number.annotate({
              description: 'The total number of pictures on this connection.',
              jsonSchemaExamples: [3],
            }),
            uri: Schema.String.annotate({
              description: 'The API URI that resolves to the connection data.',
              jsonSchemaExamples: ['/ondemand/pages/61326/pictures'],
            }),
          }).annotate({ description: 'Information about the pictures associated with this page.' }),
          seasons: Schema.Struct({
            options: Schema.Array(Schema.String).annotate({
              description: 'An array of HTTP methods permitted on this URI.',
            }),
            total: Schema.Number.annotate({
              description: 'The total number of seasons on this connection.',
              jsonSchemaExamples: [3],
            }),
            uri: Schema.String.annotate({
              description: 'The API URI that resolves to the connection data.',
              jsonSchemaExamples: ['/ondemand/pages/61326/seasons'],
            }),
          }).annotate({ description: 'Information about the seasons associated with this page.' }),
          videos: Schema.Struct({
            extra_total: Schema.Number.annotate({
              description: 'The total number of extra videos.',
              jsonSchemaExamples: [14],
            }),
            main_total: Schema.Number.annotate({
              description: 'The total number of main videos.',
              jsonSchemaExamples: [36],
            }),
            options: Schema.Array(Schema.String).annotate({
              description: 'An array of HTTP methods permitted on this URI.',
            }),
            total: Schema.Number.annotate({
              description: 'The total number of videos on this connection.',
              jsonSchemaExamples: [50],
            }),
            uri: Schema.String.annotate({
              description: 'The API URI that resolves to the connection data.',
              jsonSchemaExamples: ['/ondemand/pages/61326/videos'],
            }),
            viewable_total: Schema.Number.annotate({
              description: 'The total number of viewable videos.',
              jsonSchemaExamples: [50],
            }),
          }).annotate({ description: 'Information about the videos associated with this page.' }),
        }),
      }),
    }).annotate({
      description:
        'A collection of information that is connected to this resource, including videos, genres, and pictures connections.',
    }),
    interactions: PurchaseInteractionSchema.annotate({
      description: "The user's available purchase interactions.",
    }),
  }).annotate({ description: 'Metadata about the On Demand page.' }),
  modified_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'he time in ISO 8601 format when the page was last modified.',
      jsonSchemaExamples: ['2017-05-15T13:42:25+00:00'],
    }),
  ),
  name: Schema.String.annotate({
    description: 'A descriptive title of this On Demand page.',
    jsonSchemaExamples: ['Darby Forever'],
  }),
  pictures: Schema.NullOr(PictureSchema).annotate({
    description: 'The active poster for this On Demand page.',
  }),
  preorder: Schema.Struct({
    active: Schema.Boolean.annotate({
      description: 'Whether this page is available for preorder.',
      jsonSchemaExamples: [true],
    }),
    cancel_time: Schema.String.annotate({
      description: 'The time in ISO 8601 format when the preorder was cancelled.',
      jsonSchemaExamples: ['2017-05-16T13:13:46+00:00'],
    }),
    publish_time: Schema.String.annotate({
      description: 'The time in ISO 8601 format when the preorder was released to the public.',
      jsonSchemaExamples: ['2017-05-15T13:12:52+00:00'],
    }),
    time: Schema.String.annotate({
      description: 'The time in ISO 8601 format when the preorder started.',
      jsonSchemaExamples: ['2017-05-15T13:13:31+00:00'],
    }),
  }),
  published: Schema.Struct({
    enabled: Schema.Boolean.annotate({
      description: 'Whether this On Demand page has been published.',
      jsonSchemaExamples: [true],
    }),
    time: Schema.String.annotate({
      description: 'The time in IS 8601 format when this page was published.',
      jsonSchemaExamples: ['2017-05-15T13:12:52+00:00'],
    }),
  }),
  rating: Schema.NullOr(Schema.Number).annotate({
    description: 'The rating of this page.',
    jsonSchemaExamples: [7],
  }),
  resource_key: Schema.String.annotate({
    description: 'The VOD resource key.',
    jsonSchemaExamples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
  }),
  sku: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The creator-designated SKU for this On Demand page.',
      jsonSchemaExamples: ['VIME0001'],
    }),
  ),
  subscription: Schema.NullOr(
    Schema.Struct({
      active: Schema.Boolean.annotate({
        description: 'Whether this product is active.',
        jsonSchemaExamples: [true],
      }),
      link: Schema.NullOr(Schema.String).annotate({
        description: 'The link to this product on Vimeo.',
        jsonSchemaExamples: ['https://vimeo.com/ondemand/darbyforever'],
      }),
      period: Schema.optionalKey(
        Schema.String.annotate({ description: "The product's rental period." }),
      ),
      price: Schema.Struct({}).annotate({
        description: 'The accepted currencies and respective pricing for this product.',
      }),
    }),
  ).annotate({ description: 'Information about subscribing to this On Demand page, if enabled.' }),
  theme: Schema.String.annotate({
    description: 'The graphical theme for this On Demand page.',
    jsonSchemaExamples: ['vader'],
  }),
  thumbnail: Schema.NullOr(PictureSchema).annotate({
    description: 'The thumbnail image for the On Demand page on Vimeo.',
  }),
  trailer: Schema.NullOr(VideoSchema).annotate({
    description: 'The trailer for this On Demand page.',
  }),
  type: Schema.Literals(['film', 'series']).annotate({
    description:
      'Whether this On Demand page is for a film or a series.\n\nOption descriptions:\n * `film` - The On Demand page is for a film.\n * `series` - The On Demand page is for a series.\n',
    jsonSchemaExamples: ['film'],
  }),
  uri: Schema.String.annotate({
    description: 'The relative URI of the On Demand page.',
    jsonSchemaExamples: ['/ondemand/pages/61326'],
  }),
  user: Schema.NullOr(UserSchema).annotate({
    description: 'The user who created this On Demand page.',
  }),
})

export type OnDemandPage = Schema.Schema.Type<typeof OnDemandPageSchema>

export const OnDemandPromotionSchema = Schema.Struct({
  access_type: Schema.Literals(['default', 'vip']).annotate({
    description:
      "The type of access that this promotion grants:\n\nOption descriptions:\n * `default` - Grants discounts on existing product offerings.\n * `vip` - Grants free access either to VOD content before it is released or to access types that aren't part of the existing product offerings.\n",
    jsonSchemaExamples: ['default'],
  }),
  discount_type: Schema.Literals(['dollars', 'free', 'percent']).annotate({
    description:
      'The type of discount for which this promotion can be used.\n\nOption descriptions:\n * `dollars` - The discount is a certain fixed amount.\n * `free` - The discount is the full purchase price. VIP access promotions always use this discount type.\n * `percent` - The discount is a certain percentage of the full price.\n',
    jsonSchemaExamples: ['free'],
  }),
  download: Schema.Boolean.annotate({
    description: 'Whether this promotion grants download access to On Demand content.',
    jsonSchemaExamples: [true],
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description: 'The prefix string for batch codes, or the null value for single codes.',
    jsonSchemaExamples: ['8jgaieumbzstujhn8k304iwwezawkvwm'],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      codes: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of uses on this connection.',
          jsonSchemaExamples: [1],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/ondemand/pages/61326/promotion/12345/codes'],
        }),
      }).annotate({ description: 'Information about the codes associated with this promotion.' }),
    }).annotate({ description: 'A list of resource URIs related to the On Demand promotion.' }),
  }).annotate({ description: "The video's metadata." }),
  percent_off: Schema.Number.annotate({
    description: 'The percentage amount that is deducted from the product price.',
    jsonSchemaExamples: [100],
  }),
  product_type: Schema.Literals([
    'any',
    'buy',
    'buy_episode',
    'rent',
    'rent_episode',
    'subscribe',
  ]).annotate({
    description:
      'The type of product to which this promotion can be applied. Only `buy` and `rent` are available for the VIP access type:\n\nOption descriptions:\n * `any` - The promotion can be applied to any product.\n * `buy` - The promotion can be applied to a buyable single video.\n * `buy_episode` - The promotion can be applied to a buyable single episode.\n * `rent` - The promotion can be applied to a rentable single video.\n * `rent_episode` - The promotion can be applied to a rentable single episode.\n * `subscribe` - The promotion can be applied to a subscription.\n',
    jsonSchemaExamples: ['any'],
  }),
  stream_period: Schema.NullOr(
    Schema.Literals([
      '1_week',
      '1_year',
      '24_hour',
      '30_days',
      '3_month',
      '48_hour',
      '6_month',
      '72_hour',
    ]),
  ).annotate({
    description:
      'The amount of time that the user has access to the VOD content after redeeming a promo code.\n\nOption descriptions:\n * `1_week` - Access lasts for one week.\n * `1_year` - Access lasts for one year.\n * `24_hour` - Access lasts for 24 hours.\n * `30_days` - Access lasts for 30 days.\n * `3_month` - Access lasts for 3 months.\n * `48_hour` - Access lasts for 48 hours.\n * `6_month` - Access lasts for 6 months.\n * `72_hour` - Access lasts for 72 hours.\n',
    jsonSchemaExamples: ['1_week'],
  }),
  total: Schema.Number.annotate({
    description: 'The total amount of times that this promotion can be used.',
    jsonSchemaExamples: [1],
  }),
  type: Schema.Literals(['batch', 'batch_prefix', 'single']).annotate({
    description:
      'The way in which this promotion can generate promo codes:\n\nOption descriptions:\n * `batch` - Provides many unique promo codes that can only be used once each.\n * `batch_prefix` - Similar to `batch`, except that all codes have a similar prefix string. This mode is deprecated, yet it may still appear for some users.\n * `single` - Provides a single promo code with many uses.\n',
    jsonSchemaExamples: ['batch'],
  }),
  uri: Schema.String.annotate({
    description: "The promotion's canonical relative URI.",
    jsonSchemaExamples: ['/ondemand/pages/61326/promotions/12345'],
  }),
})

export type OnDemandPromotion = Schema.Schema.Type<typeof OnDemandPromotionSchema>

export const OnDemandPromotionCodeSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'A promotion code that can be redeemed on Vimeo.',
    jsonSchemaExamples: ['8jgaieumbzstujhn8k304iwwezawkvwm'],
  }),
  link: Schema.String.annotate({
    description: 'A link to redeem the promotion code instantly.',
    jsonSchemaExamples: ['https://vimeo.com/r/0trBLg/OGpnYWlldW'],
  }),
  max_uses: Schema.Number.annotate({
    description: 'The total amount of times this code can be used.',
    jsonSchemaExamples: [1],
  }),
  uses: Schema.Number.annotate({
    description: 'The number of times that this code has been used.',
    jsonSchemaExamples: [0],
  }),
})

export type OnDemandPromotionCode = Schema.Schema.Type<typeof OnDemandPromotionCodeSchema>

export const OnDemandRegionSchema = Schema.Struct({
  country_code: Schema.String.annotate({
    description: 'The ISO 3166-1 alpha-2 code for this country.',
    jsonSchemaExamples: ['US'],
  }),
  country_name: Schema.String.annotate({
    description: 'The descriptive name of this country.',
    jsonSchemaExamples: ['United States'],
  }),
  uri: Schema.String.annotate({
    description: "The region container's relative URI.",
    jsonSchemaExamples: ['/ondemand/pages/61326/regions/US'],
  }),
})

export type OnDemandRegion = Schema.Schema.Type<typeof OnDemandRegionSchema>

export const OnDemandSeasonSchema = Schema.Struct({
  description: Schema.String.annotate({
    description: 'The description for this season.',
    jsonSchemaExamples: ['Season 1'],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      videos: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of videos on this connection.',
          jsonSchemaExamples: [13],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection ∂data.',
          jsonSchemaExamples: ['/ondemand/pages/61326/season/12345/videos'],
        }),
      }).annotate({ description: 'The Videos connection.' }),
    }),
  }),
  name: Schema.String.annotate({
    description: 'The descriptive name of the season.',
    jsonSchemaExamples: ['Season 1'],
  }),
  position: Schema.Number.annotate({
    description: 'The position of the season relative to other seasons in the series.',
    jsonSchemaExamples: [1],
  }),
  resource_key: Schema.String.annotate({
    description: 'The unique identifier for this On Demand season.',
    jsonSchemaExamples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
  }),
  type: Schema.String.annotate({
    description: 'The type of season.',
    jsonSchemaExamples: ['main'],
  }),
  uri: Schema.String.annotate({
    description: "The season container's relative URI.",
    jsonSchemaExamples: ['/ondemand/pages/61326/seasons/12345'],
  }),
  user: Schema.NullOr(UserSchema).annotate({ description: 'The creator of this On Demand page.' }),
})

export type OnDemandSeason = Schema.Schema.Type<typeof OnDemandSeasonSchema>

export const OnDemandVideoSchema = Schema.Struct({
  buy: Schema.NullOr(
    Schema.Struct({
      active: Schema.Boolean.annotate({
        description: 'Whether this On Demand video can be purchased.',
        jsonSchemaExamples: [true],
      }),
      price: Schema.Struct({}).annotate({ description: 'A map of currency type to price.' }),
      purchased: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether this On Demand video has been purchased.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ).annotate({ description: 'Information about purchasing this video.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the On Demand video.',
      jsonSchemaExamples: [
        'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
      ],
    }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The duration of the On Demand video.',
      jsonSchemaExamples: ['1197'],
    }),
  ),
  episode: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The episode number of the On Demand video.',
      jsonSchemaExamples: [1],
    }),
  ),
  interactions: Schema.Struct({
    page: Schema.Struct({
      added: Schema.Boolean.annotate({
        description: 'Whether this On Demand page was added.',
        jsonSchemaExamples: [true],
      }),
      options: Schema.Array(Schema.String).annotate({
        description: 'An array of HTTP methods permitted on this URI.',
      }),
      uri: Schema.String.annotate({
        description: 'The URI to access the On Demand page.',
        jsonSchemaExamples: ['/ondemand/pages/61326'],
      }),
    }).annotate({
      description:
        "Information about how the authenticated user can interact with the connection to the video's On Demand page.",
    }),
  }).annotate({
    description:
      'An object containing information about how the authenticated user can interact with this On Demand page.',
  }),
  link: Schema.String.annotate({
    description: 'The link to this video on Vimeo.',
    jsonSchemaExamples: ['https://vimeo.com/ondemand/darbyforever/12345'],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      season: Schema.Struct({
        name: Schema.String.annotate({
          description: 'The name of the season on this connection.',
          jsonSchemaExamples: ['Season 1'],
        }),
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/ondemand/pages/61326/seasons/12345'],
        }),
      }).annotate({ description: 'Information about this season.' }),
    }),
    interactions: Schema.Struct({
      likes: Schema.Struct({
        added: Schema.Boolean.annotate({
          description: 'Whether the user has liked this video.',
          jsonSchemaExamples: [true],
        }),
        added_time: Schema.String.annotate({
          description: 'The time in ISO 8601 format when the user liked this video.',
          jsonSchemaExamples: ['2017-05-12T21:42:42+00:00'],
        }),
        uri: Schema.String.annotate({
          description: 'The URI for the user to like this video.',
          jsonSchemaExamples: ['/users/152184/likes/12345'],
        }),
      }).annotate({
        description: "Information about the user's Like interactions with this video.",
      }),
      watchlater: Schema.Struct({
        added: Schema.Boolean.annotate({
          description: 'Whether the user has added this video to their Watch Later queue.',
          jsonSchemaExamples: [true],
        }),
        added_time: Schema.String.annotate({
          description:
            'The time in ISO 8601 format when the user added this video to their Watch Later queue.',
          jsonSchemaExamples: ['2017-05-12T21:42:42+00:00'],
        }),
        uri: Schema.String.annotate({
          description: 'The URI for the user to add this video to their Watch Later queue.',
          jsonSchemaExamples: ['/users/152184/watchlater/12345'],
        }),
      }).annotate({
        description: "Information about the user's Watch Later interactions with this video.",
      }),
    }),
  }).annotate({ description: 'Metadata information about this video.' }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the On Demand video.',
      jsonSchemaExamples: ['Darby Forever'],
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of HTTP methods permitted on this URI.',
    }),
  ),
  pictures: Schema.optionalKey(
    PictureSchema.annotate({ description: 'The active picture for this video.' }),
  ),
  play_progress: Schema.Number.annotate({
    description: "The user's most recent play position in seconds for this video.",
    jsonSchemaExamples: [30],
  }),
  position: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Describes the manual position of this video relative to the other videos owned by this On Demand page.',
      jsonSchemaExamples: [1],
    }),
  ),
  release_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time in ISO 8601 format when the On Demand video was created or published.',
      jsonSchemaExamples: ['2017-05-12T21:06:42+00:00'],
    }),
  ),
  release_year: Schema.NullOr(Schema.Number).annotate({
    description: 'The year that this On Demand video was released.',
    jsonSchemaExamples: [2016],
  }),
  rent: Schema.NullOr(
    Schema.Struct({
      active: Schema.Boolean.annotate({
        description: 'Whether this On Demand video can be rented.',
        jsonSchemaExamples: [true],
      }),
      price: Schema.Struct({}).annotate({ description: 'A map of currency type to price.' }),
      purchased: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether this On Demand video has been rented.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ).annotate({ description: 'Information about renting this video.' }),
  type: Schema.Literals(['extra', 'main', 'trailer']).annotate({
    description:
      'The type of the On Demand video:\n\nOption descriptions:\n * `extra` - The On Demand video is an extra feature.\n * `main` - The On Demand video is a main feature.\n * `trailer` - The On Demand video is a trailer.\n',
    jsonSchemaExamples: ['main'],
  }),
  uri: Schema.String.annotate({
    description: "The video container's relative URI.",
    jsonSchemaExamples: ['/ondemand/pages/61326/videos/12345'],
  }),
  user: Schema.optionalKey(UserSchema.annotate({ description: 'The owner of the video.' })),
})

export type OnDemandVideo = Schema.Schema.Type<typeof OnDemandVideoSchema>

export const PlaySchema = Schema.Struct({
  progressive: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        created_time: Schema.String.annotate({
          description: 'The time in ISO 8601 format when this video file was created.',
          jsonSchemaExamples: ['2017-05-16T17:21:51+00:00'],
        }),
        fps: Schema.Number.annotate({
          description: 'The FPS of the video file.',
          jsonSchemaExamples: [30],
        }),
        height: Schema.NullOr(Schema.Number).annotate({
          description: 'The height in pixels of the video.',
          jsonSchemaExamples: [720],
        }),
        link: Schema.String.annotate({ description: 'The direct link to this video file.' }),
        link_expiration_time: Schema.String.annotate({
          description: 'The time in ISO 8601 format when the link to this video file expires.',
          jsonSchemaExamples: ['2017-05-16T17:21:51+00:00'],
        }),
        log: Schema.optionalKey(
          Schema.Struct({}).annotate({ description: 'The URLs for logging events.' }),
        ),
        md5: Schema.String.annotate({
          description: 'The MD5 hash of the video file.',
          jsonSchemaExamples: ['1bc29b36f623ba82aaf6724fd3b16718'],
        }),
        size: Schema.NullOr(Schema.Number).annotate({
          description: 'The file size in bytes of this video.',
          jsonSchemaExamples: [5000000],
        }),
        type: Schema.NullOr(
          Schema.Literals(['source', 'video/mp4', 'video/webm', 'vp6/x-video']),
        ).annotate({
          description:
            'The type of the video file:\n\nOption descriptions:\n * `source` - The video is a source file.\n * `video/mp4` - The video is in MP4 format.\n * `video/webm` - The video is in WebM format.\n * `vp6/x-video` - The video is in VP6 format.\n',
          jsonSchemaExamples: ['source'],
        }),
        width: Schema.NullOr(Schema.Number).annotate({
          description: 'The width in pixels of the video.',
          jsonSchemaExamples: [1280],
        }),
      }),
    ).annotate({ description: 'Progressive files.' }),
  ),
  status: Schema.Literals(['playable', 'purchase_required', 'restricted', 'unavailable']).annotate({
    description:
      'The play status of the video:\n\nOption descriptions:\n * `playable` - The video is playable.\n * `purchase_required` - The video must be purchased.\n * `restricted` - Playback for the video is restricted.\n * `unavailable` - The video is unavailable.\n',
    jsonSchemaExamples: ['playable'],
  }),
})

export type Play = Schema.Schema.Type<typeof PlaySchema>

export const PortfolioSchema = Schema.Struct({
  created_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the portfolio was created.',
    jsonSchemaExamples: ['2017-05-16T19:56:07+00:00'],
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: "The portfolio's description.",
    jsonSchemaExamples: ['The Vimeo Staff original productions.'],
  }),
  link: Schema.String.annotate({
    description: 'The link to the portfolio.',
    jsonSchemaExamples: ['https://vimeopro.com/staff/originals'],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      videos: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of videos on this connection.',
          jsonSchemaExamples: [18],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/portfolios/12345/videos'],
        }),
      }).annotate({ description: 'Information about the videos contained within this portfolio.' }),
    }).annotate({ description: 'A list of resource URIs related to the album.' }),
  }).annotate({ description: 'Metadata about the album.' }),
  modified_time: Schema.String.annotate({
    description: "The time in ISO 8601 format when the portfolio's data was last modified.",
    jsonSchemaExamples: ['2017-05-17T19:56:07+00:00'],
  }),
  name: Schema.String.annotate({
    description: 'The display name of the portfolio.',
    jsonSchemaExamples: ['Vimeo Originals!'],
  }),
  sort: Schema.Literals(['alphabetical', 'clips', 'modified', 'recent']).annotate({
    description:
      'The default video sort order for the portfolio:\n\nOption descriptions:\n * `alphabetical` - The default sort order is alphabetical by name.\n * `clips` - The default sort order is video creation date.\n * `modified` - The default sort order is the order in which the videos were modified.\n * `recent` - The default sort order is the order in which the videos were added.\n',
    jsonSchemaExamples: ['alphabetical'],
  }),
  uri: Schema.String.annotate({
    description: 'The canonical relative URI of the portfolio.',
    jsonSchemaExamples: ['/users/152184/portfolios/12345'],
  }),
})

export type Portfolio = Schema.Schema.Type<typeof PortfolioSchema>

export const PresetsSchema = Schema.Struct({
  metadata: Schema.Struct({
    connections: Schema.Struct({
      videos: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of videos on this connection.',
          jsonSchemaExamples: [13],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/users/152184/presets/12345/videos'],
        }),
      }).annotate({ description: 'Information about the videos in this preset.' }),
    }).annotate({ description: 'A list of resource URIs related to the album.' }),
  }).annotate({ description: 'Metadata about the album.' }),
  name: Schema.String.annotate({
    description: 'The display name of the presets group.',
    jsonSchemaExamples: ['Minimalism'],
  }),
  settings: Schema.Struct({
    buttons: Schema.Struct({
      embed: Schema.Boolean.annotate({
        description: 'Whether the preset includes Embed button settings.',
        jsonSchemaExamples: [true],
      }),
      hd: Schema.Boolean.annotate({
        description: 'Whether the preset includes HD button settings.',
        jsonSchemaExamples: [true],
      }),
      like: Schema.Boolean.annotate({
        description: 'Whether the preset includes Like button settings.',
        jsonSchemaExamples: [true],
      }),
      share: Schema.Boolean.annotate({
        description: 'Whether the present includes Share button settings.',
        jsonSchemaExamples: [true],
      }),
      vote: Schema.Boolean.annotate({
        description: 'Whether the preset includes Vote button settings.',
        jsonSchemaExamples: [true],
      }),
      watchlater: Schema.Boolean.annotate({
        description: 'Whether the preset includes Watch Later button settings.',
        jsonSchemaExamples: [true],
      }),
    }),
    logos: Schema.Struct({
      custom: Schema.Boolean.annotate({
        description: 'Whether the preset includes custom logo settings.',
        jsonSchemaExamples: [true],
      }),
      sticky_custom: Schema.Boolean.annotate({
        description: 'Whether the present includes sticky custom logo settings.',
        jsonSchemaExamples: [true],
      }),
      vimeo: Schema.Boolean.annotate({
        description: 'Whether the preset includes Vimeo logo settings.',
        jsonSchemaExamples: [true],
      }),
    }),
    outro: Schema.Struct({
      clips: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'A comma-separated list of video URIs. Present only if the type is `uploaded_clips`.',
          jsonSchemaExamples: ['/videos/258684937,/videos/273576296'],
        }),
      ),
      link: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the outro link.',
                jsonSchemaExamples: ['Example Outro'],
              }),
            ),
            url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The URL of the outro link.',
                jsonSchemaExamples: ['https://example.com'],
              }),
            ),
          }),
        ).annotate({ description: 'The outro link settings. Present only if the type is `link`.' }),
      ),
      text: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The outro text. Present only if the type is `text`.',
          jsonSchemaExamples: ['Lorem ipsum dolor sit amet, consectetur adipiscing elit.'],
        }),
      ),
      type: Schema.Literals([
        'link',
        'no idea',
        'text',
        'uploaded_clips',
        'uploaded_videos',
      ]).annotate({ description: 'The preset outro type:', jsonSchemaExamples: ['link'] }),
      videos: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'A comma-separated list of video URIs. Present only if type is `no idea`.',
          jsonSchemaExamples: ['/videos/258684937,/videos/273576296'],
        }),
      ),
    }),
  }).annotate({ description: 'The contents of the presets group.' }),
  uri: Schema.String.annotate({
    description: 'The canonical relative URI of the presets object.',
    jsonSchemaExamples: ['/users/152184/presets/12345'],
  }),
  user: Schema.NullOr(UserSchema).annotate({ description: 'The owner of the preset.' }),
})

export type Presets = Schema.Schema.Type<typeof PresetsSchema>

export const TextTrackSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description: 'Whether this text track is active.',
    jsonSchemaExamples: [true],
  }),
  hls_link: Schema.String.annotate({
    description: 'The read-only URL of the text track file, intended for use with HLS playback.',
  }),
  hls_link_expires_time: Schema.String.annotate({
    description:
      'The time in ISO 8601 format when the read-only HLS playback text track file expires.',
    jsonSchemaExamples: ['1494888499'],
  }),
  language: Schema.NullOr(Schema.String).annotate({
    description:
      'The language code for this text track. To see a full list, request\n`/languages?filter=texttrack`.',
    jsonSchemaExamples: ['en-US'],
  }),
  link: Schema.String.annotate({
    description:
      'The read-only URL of the text track file. You can upload to this link when you create it for the first time.',
  }),
  link_expires_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the text track link expires.',
    jsonSchemaExamples: ['1494888499'],
  }),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'The descriptive name of this text track.',
    jsonSchemaExamples: ['English Subtitles'],
  }),
  type: Schema.NullOr(Schema.Literals(['captions', 'subtitles'])).annotate({
    description:
      'The type of the text track:\n\nOption descriptions:\n * `captions` - The text track is for captions.\n * `subtitles` - The text track is for subtitles.\n',
    jsonSchemaExamples: ['captions'],
  }),
  uri: Schema.String.annotate({
    description: 'The relative URI of the text track.',
    jsonSchemaExamples: ['/videos/258684937/texttracks/12345'],
  }),
})

export type TextTrack = Schema.Schema.Type<typeof TextTrackSchema>

export const UploadAttemptSchema = Schema.Struct({
  clip: Schema.optionalKey(VideoSchema.annotate({ description: 'The video to upload.' })),
  complete_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The completion URI of the upload.',
      jsonSchemaExamples: [
        '/users/152184/uploads/12345?video_file_id=5678&upgrade=true&signature=r394y347ffefeff434',
      ],
    }),
  ),
  form: Schema.optionalKey(Schema.String.annotate({ description: 'The HTML upload form.' })),
  ticket_id: Schema.String.annotate({
    description: 'The ticket identifier string for the upload.',
    jsonSchemaExamples: ['3da5dac09'],
  }),
  upload_link: Schema.String.annotate({
    description: 'The upload URL.',
    jsonSchemaExamples: ['https://123456.cloud.vimeo.com/upload?ticket_id=1234asdf'],
  }),
  uri: Schema.String.annotate({
    description: 'The upload URI.',
    jsonSchemaExamples: ['/users/152184/uploads/12345'],
  }),
  user: UserSchema.annotate({ description: 'The owner of the uploaded video.' }),
})

export type UploadAttempt = Schema.Schema.Type<typeof UploadAttemptSchema>

export const VideoVersionsSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description: 'Whether this video version is the currently active one.',
    jsonSchemaExamples: [true],
  }),
  app: ApiAppSchema.annotate({ description: 'The API app associated with the video version.' }),
  created_time: Schema.String.annotate({
    description: 'The time in ISO 8601 for when the video version was created.',
    jsonSchemaExamples: ['2018-03-05T21:04:47+00:00'],
  }),
  duration: Schema.NullOr(Schema.Number).annotate({
    description: 'The duration of the video version in seconds.',
    jsonSchemaExamples: [81],
  }),
  filename: Schema.String.annotate({
    description: 'The file name of the video version.',
    jsonSchemaExamples: ['rev2.mp4'],
  }),
  filesize: Schema.NullOr(Schema.Number).annotate({
    description: 'The size in byes of the video version file.',
    jsonSchemaExamples: [4025322521],
  }),
  metadata: Schema.Struct({
    connections: Schema.Struct({
      video: Schema.Struct({
        options: Schema.Array(Schema.String).annotate({
          description: 'An array of HTTP methods permitted on this URI.',
        }),
        total: Schema.Number.annotate({
          description: 'The total number of videos on this connection.',
          jsonSchemaExamples: [5],
        }),
        uri: Schema.String.annotate({
          description: 'The API URI that resolves to the connection data.',
          jsonSchemaExamples: ['/videos/258684937'],
        }),
      }).annotate({ description: 'Data from video associated with version' }),
    }),
  }).annotate({ description: "The video version's metadata." }),
  modified_time: Schema.String.annotate({
    description: 'The time in ISO 8601 format when the video version was last modified.',
    jsonSchemaExamples: ['2018-09-16T09:02:40+00:00'],
  }),
  play: PlaySchema.annotate({ description: 'The Play representation.' }),
  upload: Schema.NullOr(
    Schema.Struct({
      approach: Schema.optionalKey(
        Schema.Literals(['post', 'pull', 'streaming', 'tus']).annotate({
          description: 'The approach for uploading the video.',
          jsonSchemaExamples: ['post'],
        }),
      ),
      complete_uri: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URI for completing the upload.' }),
      ),
      form: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The HTML form for uploading a video through the post approach.',
        }),
      ),
      link: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The link of the video to capture through the pull approach.',
        }),
      ),
      redirect_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The redirect URL for the upload app.' }),
      ),
      size: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The file size in bytes of the uploaded video.',
          jsonSchemaExamples: [60000],
        }),
      ),
      status: Schema.Literals(['complete', 'error', 'in_progress']).annotate({
        description:
          'The status code for the availability of the uploaded video:\n\nOption descriptions:\n * `complete` - The upload is complete.\n * `error` - The upload ended with an error.\n * `in_progress` - The upload is underway.\n',
        jsonSchemaExamples: ['complete'],
      }),
      upload_link: Schema.optionalKey(
        Schema.String.annotate({ description: 'The link for sending video file data.' }),
      ),
    }),
  ).annotate({ description: 'The upload information for this version.' }),
  upload_date: Schema.NullOr(Schema.String).annotate({
    description: 'The time in ISO 8601 format when the video version was uploaded.',
    jsonSchemaExamples: ['2018-09-16T09:02:40+00:00'],
  }),
  uri: Schema.String.annotate({
    description: "The version's canonical relative URI.",
    jsonSchemaExamples: ['/videos/258684937/versions/12345'],
  }),
  user: Schema.NullOr(UserSchema).annotate({ description: 'The owner of the video version.' }),
})

export type VideoVersions = Schema.Schema.Type<typeof VideoVersionsSchema>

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

export const getHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      openapi: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointSchema),
})

export const getCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(Schema.Literals(['last_video_featured_time', 'name'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CategorySchema)),
})

export const getCategoriesCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }) }),
  ),
  response: Schema.toStandardSchemaV1(CategorySchema),
})

export const getCategoriesCategoryChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'followers', 'videos'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ChannelSchema)),
})

export const getCategoriesCategoryGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'members', 'videos'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupSchema)),
})

export const getCategoriesCategoryVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literals(['conditional_featured', 'embeddable'])),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals([
          'alphabetical',
          'comments',
          'date',
          'duration',
          'featured',
          'likes',
          'plays',
          'relevant',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getCategoriesCategoryVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [273576296] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const getChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('featured')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals(['alphabetical', 'date', 'followers', 'relevant', 'videos']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ChannelSchema)),
})

export const postChannelsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the channel.',
          jsonSchemaExamples: [
            'We really love videos, and these are the videos we really, really love.',
          ],
        }),
      ),
      link: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`.',
          jsonSchemaExamples: ['staffpicks'],
        }),
      ),
      name: Schema.String.annotate({
        description: 'The name of the channel.',
        jsonSchemaExamples: ['Vimeo Staff Picks'],
      }),
      privacy: Schema.Literals(['anybody', 'moderators', 'user']).annotate({
        description: 'The privacy level of the channel.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const deleteChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
})

export const patchChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the channel.',
          jsonSchemaExamples: [
            'We really love videos, and these are the videos we really, really love.',
          ],
        }),
      ),
      link: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`. Submitting `""` for this field removes the link alias.',
          jsonSchemaExamples: ['staffpicks'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the channel.',
          jsonSchemaExamples: ['Vimeo Staff Picks'],
        }),
      ),
      privacy: Schema.optionalKey(
        Schema.Literals(['anybody', 'moderators', 'users']).annotate({
          description: 'The privacy level of the channel.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getChannelsChannelIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CategorySchema)),
})

export const putChannelsChannelIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      channels: Schema.Array(Schema.String).annotate({
        description: 'The array of category URIs to add.',
      }),
    }),
  ),
})

export const putChannelsChannelIdCategoriesCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
})

export const deleteChannelsChannelIdCategoriesCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
})

export const getChannelsChannelIdModeratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const putChannelsChannelIdModeratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_uri: Schema.String.annotate({
        description: 'The URI of a user to add as a moderator.',
        jsonSchemaExamples: ['/users/152184'],
      }),
    }),
  ),
})

export const deleteChannelsChannelIdModeratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_uri: Schema.String.annotate({
        description: 'The URI of a user to remove as a moderator.',
        jsonSchemaExamples: ['/users/152184'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const patchChannelsChannelIdModeratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_uri: Schema.String.annotate({
        description: 'The URI of the user to add as a moderator.',
        jsonSchemaExamples: ['/users/152184'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getChannelsChannelIdModeratorsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putChannelsChannelIdModeratorsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const deleteChannelsChannelIdModeratorsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const getChannelsChannelIdPrivacyUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const putChannelsChannelIdPrivacyUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.Array(Schema.String).annotate({
        description:
          'The array of either the user URIs or the user IDs to permit to view the private channel.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const putChannelsChannelIdPrivacyUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const deleteChannelsChannelIdPrivacyUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const getChannelsChannelIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TagSchema)),
})

export const putChannelsChannelIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag: Schema.Array(Schema.String).annotate({ description: 'An array of tags to assign.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TagSchema)),
})

export const getChannelsChannelIdTagsWordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }),
    }),
  ),
})

export const putChannelsChannelIdTagsWordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }),
    }),
  ),
})

export const deleteChannelsChannelIdTagsWordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }),
    }),
  ),
})

export const getChannelsChannelIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.Literal('moderators'),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getChannelsChannelIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      containing_uri: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937'] }),
      ),
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('embeddable')),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals([
          'added',
          'alphabetical',
          'comments',
          'date',
          'default',
          'duration',
          'likes',
          'manual',
          'modified_time',
          'plays',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const putChannelsChannelIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_uri: Schema.String.annotate({
        description: 'The URI of a video to add.',
        jsonSchemaExamples: ['/videos/258684937'],
      }),
    }),
  ),
})

export const deleteChannelsChannelIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_uri: Schema.String.annotate({
        description: 'The URI of a video to remove.',
        jsonSchemaExamples: ['/videos/258684937'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const getChannelsChannelIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const putChannelsChannelIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const deleteChannelsChannelIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const getChannelsChannelIdVideosVideoIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommentSchema)),
})

export const postChannelsChannelIdVideosVideoIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.String.annotate({
        description: 'The text of the comment.',
        jsonSchemaExamples: ['I love this!'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const getChannelsChannelIdVideosVideoIdCreditsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CreditSchema)),
})

export const postChannelsChannelIdVideosVideoIdCreditsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({
        description: 'The email address of the credited person.',
        jsonSchemaExamples: ['user@example.com'],
      }),
      name: Schema.String.annotate({
        description: 'The name of the credited person.',
        jsonSchemaExamples: ['Sam Doe'],
      }),
      role: Schema.String.annotate({
        description: 'The role of the credited person.',
        jsonSchemaExamples: ['Producer'],
      }),
      user_uri: Schema.String.annotate({
        description: 'The Vimeo URI of the credited person.',
        jsonSchemaExamples: ['/users/152184'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreditSchema),
})

export const getChannelsChannelIdVideosVideoIdLikesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getChannelsChannelIdVideosVideoIdPicturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PictureSchema)),
})

export const postChannelsChannelIdVideosVideoIdPicturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the image created by the **time** field should be the default thumbnail for the video.',
          jsonSchemaExamples: [true],
        }),
      ),
      time: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Creates an image of the video from the given time offset.',
          jsonSchemaExamples: [300],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getChannelsChannelIdVideosVideoIdPrivacyUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const putChannelsChannelIdVideosVideoIdPrivacyUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getChannelsChannelIdVideosVideoIdTexttracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TextTrackSchema)),
})

export const postChannelsChannelIdVideosVideoIdTexttracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current text track is the *active text track*, or the one that appears in the player. Only one text track per language and type can be active.',
          jsonSchemaExamples: [true],
        }),
      ),
      language: Schema.String.annotate({
        description:
          'The language of the text track. For a full list of supported language, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
        jsonSchemaExamples: ['en-US'],
      }),
      name: Schema.String.annotate({
        description: 'The name of the text track.',
        jsonSchemaExamples: ['Commentary'],
      }),
      type: Schema.Literals([
        'captions',
        'chapters',
        'descriptions',
        'metadata',
        'subtitles',
      ]).annotate({ description: 'The type of the text track.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TextTrackSchema),
})

export const getContentratingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ContentRatingSchema)),
})

export const getCreativecommonsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CreativeCommonsSchema)),
})

export const getGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('featured')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals(['alphabetical', 'date', 'followers', 'relevant', 'videos']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupSchema)),
})

export const postGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the new group.',
          jsonSchemaExamples: [
            'Want to participate in our weekly Challenges? Join the Group to receive messages and new Challenges!',
          ],
        }),
      ),
      name: Schema.String.annotate({
        description: 'The name of the new group.',
        jsonSchemaExamples: ['Vimeo Weekend Challenge'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const getGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1108] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const deleteGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1108] }),
    }),
  ),
})

export const getGroupsGroupIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1108] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('moderators')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getGroupsGroupIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1108] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('embeddable')),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getGroupsGroupIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1108] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const putGroupsGroupIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1108] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const deleteGroupsGroupIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1108] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const getLanguagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ filter: Schema.optionalKey(Schema.Literal('texttracks')) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LanguageSchema)),
})

export const getMeHandler = defineHandler({ response: Schema.toStandardSchemaV1(UserSchema) })

export const patchMeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      bio: Schema.optionalKey(
        Schema.String.annotate({
          description: "The user's bio.",
          jsonSchemaExamples: [
            'This is where you will find videos and news updates from the staff',
          ],
        }),
      ),
      content_filter: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint. You must provide a comma-separated list if you're using a query string or an array if you're using JSON.",
        }),
      ),
      link: Schema.optionalKey(
        Schema.String.annotate({
          description: "The user's custom Vimeo URL.",
          jsonSchemaExamples: ['staff'],
        }),
      ),
      location: Schema.optionalKey(
        Schema.String.annotate({
          description: "The user's location.",
          jsonSchemaExamples: ['New York City'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: "The user's display name.",
          jsonSchemaExamples: ['Vimeo Staff'],
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The default password for all future videos that this user uploads. To use this field, the **videos.privacy.view** field must be `password`.',
          jsonSchemaExamples: ['hunter1'],
        }),
      ),
      videos: Schema.optionalKey(
        Schema.Struct({
          privacy: Schema.optionalKey(
            Schema.Struct({
              add: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether a user can add the video to an album, channel, or group. This value becomes the default add setting for all future videos that this user uploads.',
                  jsonSchemaExamples: [true],
                }),
              ),
              comments: Schema.optionalKey(
                Schema.Literals(['anybody', 'contacts', 'nobody']).annotate({
                  description:
                    'Who can comment on the video. This value becomes the default comment setting for all future videos that this user uploads.',
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether a user can download the video. This value becomes the default download setting for all future videos that this user uploads.',
                  jsonSchemaExamples: [true],
                }),
              ),
              embed: Schema.optionalKey(
                Schema.Literals(['private', 'public', 'whitelist']).annotate({
                  description:
                    'The privacy for embedded videos. The whitelist value enables you to define all valid embeddable domains. See our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for details on adding and removing domains.',
                }),
              ),
              view: Schema.optionalKey(
                Schema.Literals([
                  'anybody',
                  'contacts',
                  'disable',
                  'nobody',
                  'password',
                  'unlisted',
                  'users',
                ]).annotate({
                  description:
                    'Who can view the video. This value becomes the default view setting for all future videos that this user uploads.',
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getMeAlbumsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'duration', 'videos'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AlbumSchema)),
})

export const postMeAlbumsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      brand_color: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The hexadecimal code for the color of the player buttons.',
          jsonSchemaExamples: ['ff66ee'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the album.',
          jsonSchemaExamples: ['Vimeo holiday videos!'],
        }),
      ),
      hide_nav: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to hide Vimeo navigation when displaying the album.',
          jsonSchemaExamples: [true],
        }),
      ),
      layout: Schema.optionalKey(
        Schema.Literals(['grid', 'player']).annotate({
          description: 'The type of layout for presenting the album.',
        }),
      ),
      name: Schema.String.annotate({
        description: 'The name of the album.',
        jsonSchemaExamples: ['Vimeo Holiday Videos!'],
      }),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: "The album's password. Required only if **privacy** is `password`.",
          jsonSchemaExamples: ['hunter1'],
        }),
      ),
      privacy: Schema.optionalKey(
        Schema.Literals(['anybody', 'embed_only', 'password']).annotate({
          description: 'The privacy level of the album.',
        }),
      ),
      review_mode: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether album videos should use the review mode URL.',
          jsonSchemaExamples: [true],
        }),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'added_first',
          'added_last',
          'alphabetical',
          'arranged',
          'comments',
          'likes',
          'newest',
          'oldest',
          'plays',
        ]).annotate({ description: "The default sort order of the album's videos." }),
      ),
      theme: Schema.optionalKey(
        Schema.Literals(['dark', 'standard']).annotate({
          description: 'The color theme of the album.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlbumSchema),
})

export const getMeAlbumsAlbumIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlbumSchema),
})

export const deleteMeAlbumsAlbumIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
    }),
  ),
})

export const patchMeAlbumsAlbumIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      brand_color: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The hexadecimal code for the color of the player buttons.',
          jsonSchemaExamples: ['ff66ee'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the album.',
          jsonSchemaExamples: ['Vimeo holiday videos!'],
        }),
      ),
      domain: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The custom domain a user has selected for their album.',
          jsonSchemaExamples: ['mycustomdomain.com'],
        }),
      ),
      hide_nav: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to hide Vimeo navigation when displaying the album.',
          jsonSchemaExamples: [true],
        }),
      ),
      layout: Schema.optionalKey(
        Schema.Literals(['grid', 'player']).annotate({
          description: 'The type of layout for presenting the album.',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the album.',
          jsonSchemaExamples: ['Vimeo Holiday Videos!'],
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: "The album's password. Required only if **privacy** is `password`.",
          jsonSchemaExamples: ['hunter1'],
        }),
      ),
      privacy: Schema.optionalKey(
        Schema.Literals(['anybody', 'embed_only', 'password']).annotate({
          description: 'The privacy level of the album.',
        }),
      ),
      review_mode: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether album videos should use the review mode URL.',
          jsonSchemaExamples: [true],
        }),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'added_first',
          'added_last',
          'alphabetical',
          'arranged',
          'comments',
          'likes',
          'newest',
          'oldest',
          'plays',
        ]).annotate({ description: "The default sort order of the album's videos." }),
      ),
      theme: Schema.optionalKey(
        Schema.Literals(['dark', 'standard']).annotate({
          description: 'The color theme of the album.',
        }),
      ),
      url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The custom Vimeo URL a user has selected for their album.',
          jsonSchemaExamples: ['my-custom-url'],
        }),
      ),
      use_custom_domain: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the user has opted in to use a custom domain for their album.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlbumSchema),
})

export const getMeAlbumsAlbumIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      containing_uri: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937'] }),
      ),
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('embeddable')),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hunter1'] })),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals([
          'alphabetical',
          'comments',
          'date',
          'default',
          'duration',
          'likes',
          'manual',
          'modified_time',
          'plays',
        ]),
      ),
      weak_search: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const putMeAlbumsAlbumIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      videos: Schema.String.annotate({
        description: 'A comma-separated list of video URIs.',
        jsonSchemaExamples: ['/videos/258684937,/videos/273576296'],
      }),
    }),
  ),
})

export const getMeAlbumsAlbumIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [196367152] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hunter1'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const putMeAlbumsAlbumIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [196367152] }),
    }),
  ),
})

export const deleteMeAlbumsAlbumIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [196367152] }),
    }),
  ),
})

export const postMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [196367152] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      time_code: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The video frame time in seconds to use as the album thumbnail.',
          jsonSchemaExamples: [300],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlbumSchema),
})

export const getMeAppearancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('embeddable')),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getMeCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'name'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CategorySchema)),
})

export const getMeCategoriesCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }) }),
  ),
})

export const putMeCategoriesCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
})

export const deleteMeCategoriesCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }) }),
  ),
})

export const getMeChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('moderated')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'followers', 'videos'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ChannelSchema)),
})

export const getMeChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
})

export const putMeChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
})

export const deleteMeChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
    }),
  ),
})

export const getMeCustomlogosHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PictureSchema)),
})

export const postMeCustomlogosHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getMeCustomlogosLogoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      logo_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getMeFeedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['280'] })),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      type: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Activity31Schema)),
})

export const getMeFollowersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getMeFollowingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('online')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const postMeFollowingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.Array(Schema.String).annotate({
        description: 'An array of user IDs for the authenticated user to follow.',
      }),
    }),
  ),
})

export const getMeFollowingFollowUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      follow_user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3766357] }),
    }),
  ),
})

export const putMeFollowingFollowUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      follow_user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3766357] }),
    }),
  ),
})

export const deleteMeFollowingFollowUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      follow_user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3766357] }),
    }),
  ),
})

export const getMeGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('moderated')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'members', 'videos'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupSchema)),
})

export const getMeGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1108] }),
    }),
  ),
})

export const putMeGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1108] }),
    }),
  ),
})

export const deleteMeGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1108] }),
    }),
  ),
})

export const getMeLikesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.Literal('embeddable')),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getMeLikesVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const putMeLikesVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const deleteMeLikesVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const getMeOndemandPagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literals(['film', 'series'])),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'added',
          'alphabetical',
          'date',
          'modified_time',
          'name',
          'publish.time',
          'rating',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OnDemandPageSchema)),
})

export const postMeOndemandPagesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      accepted_currencies: Schema.optionalKey(
        Schema.Literals([
          'AUD',
          'CAD',
          'CHF',
          'DKK',
          'EUR',
          'GBP',
          'JPY',
          'KRW',
          'NOK',
          'PLN',
          'SEK',
          'USD',
        ]).annotate({
          description:
            'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
        }),
      ),
      buy: Schema.optionalKey(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the Buy action is active. *Required if `rent.active` is false.',
              jsonSchemaExamples: [true],
            }),
          ),
          download: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
              jsonSchemaExamples: [true],
            }),
          ),
          price: Schema.optionalKey(
            Schema.Struct({
              AUD: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in AUD.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              CAD: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in CAD.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              CHF: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in CHF.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              DKK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in DKK.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              EUR: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in EUR.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              GBP: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in GBP.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              JPY: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in JPY.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              KRW: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in KRW.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              NOK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in NOK.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              PLN: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in PLN.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              SEK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in SEK.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              USD: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
            }),
          ),
        }),
      ),
      content_rating: Schema.Literals([
        'drugs',
        'language',
        'nudity',
        'safe',
        'unrated',
        'violence',
      ]).annotate({
        description:
          'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
      }),
      description: Schema.String.annotate({
        description: 'The description of the On Demand page.',
        jsonSchemaExamples: [
          'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
        ],
      }),
      domain_link: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The custom domain of the On Demand page.',
          jsonSchemaExamples: ['https://example.com'],
        }),
      ),
      episodes: Schema.optionalKey(
        Schema.Struct({
          buy: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether episodes can be bought.',
                  jsonSchemaExamples: [true],
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                  jsonSchemaExamples: [true],
                }),
              ),
              price: Schema.optionalKey(
                Schema.Struct({
                  USD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The purchase price per episode. *Required if `episodes.buy.active` is true.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
          rent: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether episodes can be rented',
                  jsonSchemaExamples: [true],
                }),
              ),
              period: Schema.optionalKey(
                Schema.Literals([
                  '1 week',
                  '1 year',
                  '24 hour',
                  '3 month',
                  '30 day',
                  '48 hour',
                  '6 month',
                  '72 hour',
                ]).annotate({ description: 'The period in which this episode can be rented for.' }),
              ),
              price: Schema.optionalKey(
                Schema.Struct({
                  USD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
      link: Schema.optionalKey(
        Schema.String.annotate({
          description: "The custom string to use in this On Demand page's Vimeo URL.",
          jsonSchemaExamples: ['darbyforever'],
        }),
      ),
      name: Schema.String.annotate({
        description: 'The name of the On Demand page.',
        jsonSchemaExamples: ['Darby Forever'],
      }),
      rent: Schema.optionalKey(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the video can be rented. *Required if `buy.active` is false.',
              jsonSchemaExamples: [true],
            }),
          ),
          period: Schema.optionalKey(
            Schema.Literals([
              '1 week',
              '1 year',
              '24 hour',
              '3 month',
              '30 day',
              '48 hour',
              '6 month',
              '72 hour',
            ]).annotate({ description: 'The period in which this can be rented for.' }),
          ),
          price: Schema.optionalKey(
            Schema.Struct({
              AUD: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in AUD.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              CAD: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in CAD.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              CHF: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in CHF.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              DKK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in DKK.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              EUR: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in EUR.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              GBP: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in GBP.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              JPY: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in JPY.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              KRW: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in KRW.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              NOK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in NOK.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              PLN: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in PLN.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              SEK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in SEK.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              USD: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
            }),
          ),
        }),
      ),
      subscription: Schema.optionalKey(
        Schema.Struct({
          monthly: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
                  jsonSchemaExamples: [true],
                }),
              ),
              price: Schema.optionalKey(
                Schema.Struct({
                  USD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The monthly subscription price in USD. *Required if `subscription.active` is true.',
                      jsonSchemaExamples: [9.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
      type: Schema.Literals(['film', 'series']).annotate({
        description: 'The type of On Demand page.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandPageSchema),
})

export const getMeOndemandPurchasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(
        Schema.Literals([
          'all',
          'expiring_soon',
          'film',
          'important',
          'purchased',
          'rented',
          'series',
          'subscription',
          'unwatched',
          'watched',
        ]),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'added',
          'alphabetical',
          'date',
          'name',
          'purchase_time',
          'rating',
          'release_date',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OnDemandPageSchema)),
})

export const getMeOndemandPurchasesOndemandIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandPageSchema),
})

export const getMePicturesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PictureSchema)),
})

export const postMePicturesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getMePicturesPortraitsetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portraitset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const deleteMePicturesPortraitsetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portraitset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
})

export const patchMePicturesPortraitsetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portraitset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Whether the picture is the authenticated user's active portrait.",
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getMePortfoliosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PortfolioSchema)),
})

export const getMePortfoliosPortfolioIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolio_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortfolioSchema),
})

export const getMePortfoliosPortfolioIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolio_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      containing_uri: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('embeddable')),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'alphabetical',
          'comments',
          'date',
          'default',
          'likes',
          'manual',
          'plays',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getMePortfoliosPortfolioIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolio_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const putMePortfoliosPortfolioIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolio_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const deleteMePortfoliosPortfolioIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolio_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const getMePresetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PresetsSchema)),
})

export const getMePresetsPresetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      preset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PresetsSchema),
})

export const patchMePresetsPresetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      preset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      outro: Schema.optionalKey(
        Schema.Literal('nothing').annotate({ description: 'Disable the outro.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PresetsSchema),
})

export const getMePresetsPresetIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      preset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getMeProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(Schema.Literals(['date', 'default', 'modified_time', 'name'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectSchema)),
})

export const postMeProjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the project.',
        jsonSchemaExamples: ['Rough cuts'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getMeProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const deleteMeProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      should_delete_clips: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
    }),
  ),
})

export const patchMeProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the project.',
        jsonSchemaExamples: ['Rough cuts'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getMeProjectsProjectIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'alphabetical',
          'date',
          'default',
          'duration',
          'last_user_action_event_date',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const putMeProjectsProjectIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uris: Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937,/videos/273576296'] }),
    }),
  ),
})

export const deleteMeProjectsProjectIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      should_delete_clips: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [false] }),
      ),
      uris: Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937,/videos/273576296'] }),
    }),
  ),
})

export const putMeProjectsProjectIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const deleteMeProjectsProjectIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const getMeVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      containing_uri: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937'] }),
      ),
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(
        Schema.Literals(['app_only', 'embeddable', 'featured', 'playable']),
      ),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      filter_playable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals([
          'alphabetical',
          'comments',
          'date',
          'default',
          'duration',
          'last_user_action_event_date',
          'likes',
          'modified_time',
          'plays',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const postMeVideosHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      content_rating: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of values describing the content in this video. Find the full list in the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint.',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the video.',
          jsonSchemaExamples: ['A celebration of 10 years of Staff Picks.'],
        }),
      ),
      embed: Schema.optionalKey(
        Schema.Struct({
          buttons: Schema.optionalKey(
            Schema.Struct({
              embed: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the embed button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              fullscreen: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the fullscreen button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              hd: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the HD button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              like: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Show or hide the Like button.',
                  jsonSchemaExamples: [true],
                }),
              ),
              scaling: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether to show the scaling button on the embeddable player in fullscreen mode.',
                  jsonSchemaExamples: [true],
                }),
              ),
              share: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the share button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              watchlater: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the watch later button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The main color of the embeddable player.',
              jsonSchemaExamples: ['#1ab7ea'],
            }),
          ),
          logos: Schema.optionalKey(
            Schema.Struct({
              custom: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether to show the active custom logo on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  link: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The URL that loads when the user clicks the custom logo.',
                      jsonSchemaExamples: ['https://example.com'],
                    }),
                  ),
                  sticky: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`).',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              vimeo: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the Vimeo logo on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }),
          ),
          playbar: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to show the playbar on the embeddable player.',
              jsonSchemaExamples: [true],
            }),
          ),
          title: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.Literals(['hide', 'show', 'user']).annotate({
                  description:
                    'How to handle the video title in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the video title.\n * `show` - Show the video title.\n * `user` - Enable the user to decide.\n',
                }),
              ),
              owner: Schema.optionalKey(
                Schema.Literals(['hide', 'show', 'user']).annotate({
                  description:
                    'How to handle the owner information in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the owner info.\n * `show` - Show the owner info.\n * `user` - Enable the user to decide.\n',
                }),
              ),
              portrait: Schema.optionalKey(
                Schema.Literals(['hide', 'show', 'user']).annotate({
                  description:
                    'How to handle the owner portrait in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the portrait.\n * `show` - Show the portrait.\n * `user` - Enable the user to decide.\n',
                }),
              ),
            }),
          ),
          volume: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to show the volume selector on the embeddable player.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
      license: Schema.optionalKey(
        Schema.Literals(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0']).annotate({
          description: 'The Creative Commons license under which the video is offered.',
        }),
      ),
      locale: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.",
          jsonSchemaExamples: ['en_US'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The title of the video.',
          jsonSchemaExamples: ['Celebrating 10 Years of Staff Picks'],
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter.',
          jsonSchemaExamples: ['hunter1'],
        }),
      ),
      privacy: Schema.optionalKey(
        Schema.Struct({
          add: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether a user can add the video to an album, channel, or group.',
              jsonSchemaExamples: [true],
            }),
          ),
          comments: Schema.optionalKey(
            Schema.Literals(['anybody', 'contacts', 'nobody']).annotate({
              description: 'The privacy level required to comment on the video.',
            }),
          ),
          download: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether a user can download the video. Not available to Vimeo Basic members.',
              jsonSchemaExamples: [true],
            }),
          ),
          embed: Schema.optionalKey(
            Schema.Literals(['private', 'public', 'whitelist']).annotate({
              description:
                "The video's embed setting. Specify the `whitelist` value if you want to provide a list of all valid embed domains; see our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for more information.",
            }),
          ),
          view: Schema.optionalKey(
            Schema.Literals([
              'anybody',
              'contacts',
              'disable',
              'nobody',
              'password',
              'unlisted',
              'users',
            ]).annotate({
              description:
                "The video's privacy setting. When this value is `users`, `application/json` is the only valid content type. Also, Vimeo Basic members can't set this value to `disable` or `unlisted`.",
            }),
          ),
        }),
      ),
      review_page: Schema.optionalKey(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to enable video review.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
      spatial: Schema.optionalKey(
        Schema.Struct({
          director_timeline: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                pitch: Schema.Number.annotate({
                  description:
                    'The 360 director timeline pitch. This value must be between −90 and 90. Required only when **spatial.director_timeline** is defined.',
                  jsonSchemaExamples: [70],
                }),
                roll: Schema.optionalKey(
                  Schema.Number.annotate({ description: 'The 360 director timeline roll.' }),
                ),
                time_code: Schema.Number.annotate({
                  description:
                    'The 360 director timeline time code. Required only when **spatial.director_timeline** is defined.',
                  jsonSchemaExamples: [5],
                }),
                yaw: Schema.Number.annotate({
                  description:
                    'The 360 director timeline yaw. This value must be between 0 and 360. Required only when **spatial.director_timeline** is defined.',
                  jsonSchemaExamples: [125],
                }),
              }),
            ).annotate({ description: 'An array representing the 360 director timeline.' }),
          ),
          field_of_view: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The 360 field of view. This value must be between 30 and 90. The default is 50.',
              jsonSchemaExamples: [50],
            }),
          ),
          projection: Schema.optionalKey(
            Schema.Literals([
              'cubical',
              'cylindrical',
              'dome',
              'equirectangular',
              'pyramid',
            ]).annotate({ description: 'The 360 spatial projection.' }),
          ),
          stereo_format: Schema.optionalKey(
            Schema.Literals(['left-right', 'mono', 'top-bottom']).annotate({
              description: 'The 360 spatial stereo format.',
            }),
          ),
        }),
      ),
      upload: Schema.Struct({
        approach: Schema.Literals(['post', 'pull', 'streaming', 'tus']).annotate({
          description: 'The upload approach.',
        }),
        link: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The public URL at which the video is hosted. The URL must be valid for at least 24 hours. Use this parameter when `approach` is `pull`.',
            jsonSchemaExamples: ['https://example.com/video.mp4'],
          }),
        ),
        redirect_url: Schema.optionalKey(
          Schema.String.annotate({
            description: "The app's redirect URL. Use this parameter when `approach` is `post`.",
            jsonSchemaExamples: ['https://example.com'],
          }),
        ),
        size: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The size in bytes of the video to upload.',
            jsonSchemaExamples: ['13623861'],
          }),
        ),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const getMeVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const getMeWatchedVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const deleteMeWatchedVideosHandler = defineHandler({})

export const deleteMeWatchedVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const getMeWatchlaterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('embeddable')),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getMeWatchlaterVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const putMeWatchlaterVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const deleteMeWatchlaterVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const postOauthAccessTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.String.annotate({
        description: 'The authorization code received from the authorization server.',
        jsonSchemaExamples: ['1234abcd'],
      }),
      grant_type: Schema.Literal('authorization_code').annotate({
        description: 'The grant type. Must be set to `authorization_code`.',
      }),
      redirect_uri: Schema.String.annotate({
        description: 'The redirect URI. Must match the URI from `/oauth/authorize`.',
        jsonSchemaExamples: ['https://example.com'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthSchema),
})

export const postOauthAuthorizeClientHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      grant_type: Schema.Literal('client_credentials').annotate({
        description: 'The grant type. Must be set to `client_credentials`.',
      }),
      scope: Schema.String.annotate({
        description:
          'A space-separated list of the authentication [scopes](https://developer.vimeo.com/api/authentication#table-1) that you want to access. The default is `public`.',
        jsonSchemaExamples: ['public'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthSchema),
})

export const postOauthAuthorizeVimeoOauth1Handler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      grant_type: Schema.Literal('vimeo_oauth1').annotate({
        description: 'The grant type. Must be set to `vimeo_oauth1`.',
      }),
      token: Schema.String.annotate({
        description: 'The OAuth 1 token.',
        jsonSchemaExamples: ['58037c0078d5f54e15e638cc0dd882a570b13c50'],
      }),
      token_secret: Schema.String.annotate({
        description: 'The OAuth 1 token secret.',
        jsonSchemaExamples: ['NTgwMzdjMDA3OGQ1ZjU0ZTE1ZTYzOGNjMGRkODgyYTU3MGIxM2M1MA=='],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthSchema),
})

export const getOauthVerifyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AuthSchema),
})

export const getOndemandGenresHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(OnDemandGenreSchema)),
})

export const getOndemandGenresGenreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandGenreSchema),
})

export const getOndemandGenresGenreIdPagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literals(['country', 'my_region'])),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals(['alphabetical', 'date', 'name', 'publish.time', 'videos']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OnDemandPageSchema)),
})

export const getOndemandGenresGenreIdPagesOndemandIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandPageSchema),
})

export const getOndemandPagesOndemandIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandPageSchema),
})

export const deleteOndemandPagesOndemandIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
})

export const patchOndemandPagesOndemandIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      link: Schema.optionalKey(
        Schema.String.annotate({
          description: "The custom string to use in this On Demand page's Vimeo URL.",
          jsonSchemaExamples: ['darbyforever'],
        }),
      ),
      preorder: Schema.optionalKey(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If set to true, you will enable pre-orders on the On Demand page.',
              jsonSchemaExamples: [true],
            }),
          ),
          publish_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time that the On Demand page will be published. *Required if `preorder.active` is `true`.',
              jsonSchemaExamples: ['2017-05-16T15:05:43+00:00'],
            }),
          ),
        }),
      ),
      publish: Schema.optionalKey(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to publish the On Demand page.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
      publish_when_ready: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to publish the On Demand page automatically after all videos are finished transcoding.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandPageSchema),
})

export const getOndemandPagesOndemandIdBackgroundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PictureSchema)),
})

export const postOndemandPagesOndemandIdBackgroundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getOndemandPagesOndemandIdBackgroundsBackgroundIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      background_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const deleteOndemandPagesOndemandIdBackgroundsBackgroundIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      background_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const patchOndemandPagesOndemandIdBackgroundsBackgroundIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      background_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to make this background the active background.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getOndemandPagesOndemandIdGenresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OnDemandGenreSchema)),
})

export const getOndemandPagesOndemandIdGenresGenreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandGenreSchema),
})

export const putOndemandPagesOndemandIdGenresGenreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandGenreSchema),
})

export const deleteOndemandPagesOndemandIdGenresGenreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
})

export const getOndemandPagesOndemandIdLikesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literals(['extra', 'main', 'trailer'])),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getOndemandPagesOndemandIdPicturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PictureSchema)),
})

export const postOndemandPagesOndemandIdPicturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getOndemandPagesOndemandIdPicturesPosterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
      poster_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const patchOndemandPagesOndemandIdPicturesPosterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
      poster_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to make this picture the active picture.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getOndemandPagesOndemandIdPromotionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.Literals(['batch', 'default', 'single', 'vip']),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandPromotionSchema),
})

export const postOndemandPagesOndemandIdPromotionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_type: Schema.optionalKey(
        Schema.Literals(['default', 'vip']).annotate({
          description:
            'The promotion access type, which is a purchase option that isn\'t available on the container. VIP promotions always make the content free of charge. If you use this type, you must further define the promotion with the `download` or `stream_period` fields.\n\nOption descriptions:\n * `default` - Promotions grant discount on the existing purchase options for an On Demand Container.\n * `vip` - Promotions can be used to grant free access to VOD content before it is released, or to offer a purchase option that isn\'t available on the container. "vip" promotions will always make the content free, and must be further defined with the `download` or `stream_period` fields.\n',
        }),
      ),
      code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The promotion code. This field is ignored for batch promotions.',
          jsonSchemaExamples: ['sxsw2018'],
        }),
      ),
      discount_type: Schema.optionalKey(
        Schema.Literals(['free', 'percent']).annotate({
          description:
            'The type of discount offered by the promo code. When `access_type` is `vip`, the value of this field must be `free`.\n\nOption descriptions:\n * `free` - Reduces the price to zero.\n * `percent` - Reduces the price by an amount defined in the "percent_off" field.\n',
        }),
      ),
      download: Schema.Boolean.annotate({
        description:
          'Whether the promotion grants download access to VOD content. This is necessary only when not previously defined in the On Demand container or when `access_type` is `vip` or `product_type` is `buy`.',
        jsonSchemaExamples: [true],
      }),
      end_time: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The end of the promotion period. If you don't specify a value, the promotion will never expire.",
          jsonSchemaExamples: ['1526089920'],
        }),
      ),
      label: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The description of a batch promotion. This field is ignored for single promotions.',
          jsonSchemaExamples: ['sxsw'],
        }),
      ),
      percent_off: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The percentage of the discount by using this promo code. This field is applicable only when `discount_type` is `percent`.',
          jsonSchemaExamples: [50],
        }),
      ),
      product_type: Schema.optionalKey(
        Schema.Literals([
          'any',
          'buy',
          'buy_episode',
          'rent',
          'rent_episode',
          'subscribe',
        ]).annotate({
          description:
            'The type of transaction to which the promotion applies. When `access_type` is `default`, the default value is `any`, but the default value is `rent` when `access_type` is `vip`. Also, when `access_type` is `vip`, the only valid product types are `buy` and `rent`.',
        }),
      ),
      start_time: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The start of the promotion period. If you don't specify a value, the start time defaults to the time that the promotion was created.",
          jsonSchemaExamples: ['1526089920'],
        }),
      ),
      stream_period: Schema.Literals([
        '1_week',
        '1_year',
        '24_hour',
        '30_day',
        '3_month',
        '48_hour',
        '6_month',
        '72_hour',
      ]).annotate({
        description:
          'The amount of time that a user has access to the VOD content upon redeeming a promo code. This field is necessary only when not defined in the On Demand container or when creating promotions when `access_type` is `vip` or `product_type` is `rent`.',
      }),
      total: Schema.Number.annotate({
        description:
          'The number of promotions to generate when `type` is `batch`, or the number of uses of the promotion when `type` is `single`.',
        jsonSchemaExamples: [9],
      }),
      type: Schema.Literals(['batch', 'single']).annotate({
        description:
          'The type of promotion. When `access_type` is `vip`, the value for this field must be `batch`.\n\nOption descriptions:\n * `batch` - Generates many random promo codes with one use each.\n * `single` - Generates one promo code that can be used many times.\n',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandPromotionSchema),
})

export const getOndemandPagesOndemandIdPromotionsPromotionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
      promotion_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandPromotionSchema),
})

export const deleteOndemandPagesOndemandIdPromotionsPromotionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
      promotion_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
})

export const getOndemandPagesOndemandIdPromotionsPromotionIdCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
      promotion_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandPromotionCodeSchema),
})

export const getOndemandPagesOndemandIdRegionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OnDemandRegionSchema)),
})

export const putOndemandPagesOndemandIdRegionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      countries: Schema.Array(Schema.String).annotate({
        description: 'An array of country codes.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandRegionSchema),
})

export const deleteOndemandPagesOndemandIdRegionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      countries: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'An array of country codes.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OnDemandRegionSchema)),
})

export const getOndemandPagesOndemandIdRegionsCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandRegionSchema),
})

export const putOndemandPagesOndemandIdRegionsCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandRegionSchema),
})

export const deleteOndemandPagesOndemandIdRegionsCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
})

export const getOndemandPagesOndemandIdSeasonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('viewable')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(Schema.Literals(['date', 'manual'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OnDemandSeasonSchema)),
})

export const getOndemandPagesOndemandIdSeasonsSeasonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
      season_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandSeasonSchema),
})

export const getOndemandPagesOndemandIdSeasonsSeasonIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
      season_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.Literal('viewable')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(
        Schema.Literals(['date', 'default', 'manual', 'name', 'purchase_time', 'release_date']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getOndemandPagesOndemandIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(
        Schema.Literals([
          'all',
          'buy',
          'expiring_soon',
          'extra',
          'main',
          'main.viewable',
          'rent',
          'trailer',
          'unwatched',
          'viewable',
          'watched',
        ]),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'date',
          'default',
          'episode',
          'manual',
          'name',
          'purchase_time',
          'release_date',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getOndemandPagesOndemandIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const putOndemandPagesOndemandIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      buy: Schema.optionalKey(
        Schema.Struct({
          price: Schema.optionalKey(
            Schema.Struct({
              AUD: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in AUD.',
                  jsonSchemaExamples: [1.99],
                }),
              ),
              CAD: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in CAD.',
                  jsonSchemaExamples: [1.99],
                }),
              ),
              CHF: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in CHF.',
                  jsonSchemaExamples: [1.99],
                }),
              ),
              DKK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in DKK.',
                  jsonSchemaExamples: [1.99],
                }),
              ),
              EUR: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in EUR.',
                  jsonSchemaExamples: [1.99],
                }),
              ),
              GBP: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in GBP.',
                  jsonSchemaExamples: [1.99],
                }),
              ),
              JPY: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in JPY.',
                  jsonSchemaExamples: [1.99],
                }),
              ),
              KRW: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in KRW.',
                  jsonSchemaExamples: [1.99],
                }),
              ),
              NOK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in NOK.',
                  jsonSchemaExamples: [1.99],
                }),
              ),
              PLN: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in PLN.',
                  jsonSchemaExamples: [1.99],
                }),
              ),
              SEK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in SEK.',
                  jsonSchemaExamples: [1.99],
                }),
              ),
              USD: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The purchase price of this video in USD. *Required if `buy.active` is true.',
                  jsonSchemaExamples: [1.99],
                }),
              ),
            }),
          ),
        }),
      ),
      position: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The position of this video in the On Demand collection.',
          jsonSchemaExamples: [10],
        }),
      ),
      release_year: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The video release year.',
          jsonSchemaExamples: [2018],
        }),
      ),
      rent: Schema.optionalKey(
        Schema.Struct({
          price: Schema.optionalKey(
            Schema.Struct({
              AUD: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in AUD.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              CAD: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in CAD.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              CHF: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in CHF.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              DKK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in DKK.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              EUR: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in EUR.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              GBP: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in GBP.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              JPY: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in JPY.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              KRW: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in KRW.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              NOK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in NOK.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              PLN: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in PLN.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              SEK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in SEK.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              USD: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The rental price of this video in USD. *Required if `rent.active` is true.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
            }),
          ),
        }),
      ),
      type: Schema.Literals(['extra', 'main', 'trailer']).annotate({
        description: 'The type of video that you are adding to the On Demand page.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandVideoSchema),
})

export const deleteOndemandPagesOndemandIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ondemand_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [61326] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
    }),
  ),
})

export const getOndemandRegionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(OnDemandRegionSchema)),
})

export const getOndemandRegionsCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ country: Schema.String.annotate({ jsonSchemaExamples: ['US'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandRegionSchema),
})

export const getTagsWordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }) }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getTagsWordVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(Schema.Literals(['created_time', 'duration', 'name'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const deleteTokensHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AuthSchema),
})

export const getTutorialHandler = defineHandler({})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals(['alphabetical', 'date', 'followers', 'relevant', 'videos']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const patchUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      bio: Schema.optionalKey(
        Schema.String.annotate({
          description: "The user's bio.",
          jsonSchemaExamples: [
            'This is where you will find videos and news updates from the staff',
          ],
        }),
      ),
      content_filter: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint. You must provide a comma-separated list if you're using a query string or an array if you're using JSON.",
        }),
      ),
      link: Schema.optionalKey(
        Schema.String.annotate({
          description: "The user's custom Vimeo URL.",
          jsonSchemaExamples: ['staff'],
        }),
      ),
      location: Schema.optionalKey(
        Schema.String.annotate({
          description: "The user's location.",
          jsonSchemaExamples: ['New York City'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: "The user's display name.",
          jsonSchemaExamples: ['Vimeo Staff'],
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The default password for all future videos that this user uploads. To use this field, the **videos.privacy.view** field must be `password`.',
          jsonSchemaExamples: ['hunter1'],
        }),
      ),
      videos: Schema.optionalKey(
        Schema.Struct({
          privacy: Schema.optionalKey(
            Schema.Struct({
              add: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether a user can add the video to an album, channel, or group. This value becomes the default add setting for all future videos that this user uploads.',
                  jsonSchemaExamples: [true],
                }),
              ),
              comments: Schema.optionalKey(
                Schema.Literals(['anybody', 'contacts', 'nobody']).annotate({
                  description:
                    'Who can comment on the video. This value becomes the default comment setting for all future videos that this user uploads.',
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether a user can download the video. This value becomes the default download setting for all future videos that this user uploads.',
                  jsonSchemaExamples: [true],
                }),
              ),
              embed: Schema.optionalKey(
                Schema.Literals(['private', 'public', 'whitelist']).annotate({
                  description:
                    'The privacy for embedded videos. The whitelist value enables you to define all valid embeddable domains. See our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for details on adding and removing domains.',
                }),
              ),
              view: Schema.optionalKey(
                Schema.Literals([
                  'anybody',
                  'contacts',
                  'disable',
                  'nobody',
                  'password',
                  'unlisted',
                  'users',
                ]).annotate({
                  description:
                    'Who can view the video. This value becomes the default view setting for all future videos that this user uploads.',
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersUserIdAlbumsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'duration', 'videos'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AlbumSchema)),
})

export const postUsersUserIdAlbumsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      brand_color: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The hexadecimal code for the color of the player buttons.',
          jsonSchemaExamples: ['ff66ee'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the album.',
          jsonSchemaExamples: ['Vimeo holiday videos!'],
        }),
      ),
      hide_nav: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to hide Vimeo navigation when displaying the album.',
          jsonSchemaExamples: [true],
        }),
      ),
      layout: Schema.optionalKey(
        Schema.Literals(['grid', 'player']).annotate({
          description: 'The type of layout for presenting the album.',
        }),
      ),
      name: Schema.String.annotate({
        description: 'The name of the album.',
        jsonSchemaExamples: ['Vimeo Holiday Videos!'],
      }),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: "The album's password. Required only if **privacy** is `password`.",
          jsonSchemaExamples: ['hunter1'],
        }),
      ),
      privacy: Schema.optionalKey(
        Schema.Literals(['anybody', 'embed_only', 'password']).annotate({
          description: 'The privacy level of the album.',
        }),
      ),
      review_mode: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether album videos should use the review mode URL.',
          jsonSchemaExamples: [true],
        }),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'added_first',
          'added_last',
          'alphabetical',
          'arranged',
          'comments',
          'likes',
          'newest',
          'oldest',
          'plays',
        ]).annotate({ description: "The default sort order of the album's videos." }),
      ),
      theme: Schema.optionalKey(
        Schema.Literals(['dark', 'standard']).annotate({
          description: 'The color theme of the album.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlbumSchema),
})

export const getUsersUserIdAlbumsAlbumIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlbumSchema),
})

export const deleteUsersUserIdAlbumsAlbumIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const patchUsersUserIdAlbumsAlbumIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      brand_color: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The hexadecimal code for the color of the player buttons.',
          jsonSchemaExamples: ['ff66ee'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the album.',
          jsonSchemaExamples: ['Vimeo holiday videos!'],
        }),
      ),
      domain: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The custom domain a user has selected for their album.',
          jsonSchemaExamples: ['mycustomdomain.com'],
        }),
      ),
      hide_nav: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to hide Vimeo navigation when displaying the album.',
          jsonSchemaExamples: [true],
        }),
      ),
      layout: Schema.optionalKey(
        Schema.Literals(['grid', 'player']).annotate({
          description: 'The type of layout for presenting the album.',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the album.',
          jsonSchemaExamples: ['Vimeo Holiday Videos!'],
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: "The album's password. Required only if **privacy** is `password`.",
          jsonSchemaExamples: ['hunter1'],
        }),
      ),
      privacy: Schema.optionalKey(
        Schema.Literals(['anybody', 'embed_only', 'password']).annotate({
          description: 'The privacy level of the album.',
        }),
      ),
      review_mode: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether album videos should use the review mode URL.',
          jsonSchemaExamples: [true],
        }),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'added_first',
          'added_last',
          'alphabetical',
          'arranged',
          'comments',
          'likes',
          'newest',
          'oldest',
          'plays',
        ]).annotate({ description: "The default sort order of the album's videos." }),
      ),
      theme: Schema.optionalKey(
        Schema.Literals(['dark', 'standard']).annotate({
          description: 'The color theme of the album.',
        }),
      ),
      url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The custom Vimeo URL a user has selected for their album.',
          jsonSchemaExamples: ['my-custom-url'],
        }),
      ),
      use_custom_domain: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the user has opted in to use a custom domain for their album.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlbumSchema),
})

export const getUsersUserIdAlbumsAlbumIdCustomThumbnailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PictureSchema)),
})

export const postUsersUserIdAlbumsAlbumIdCustomThumbnailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      thumbnail_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const deleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      thumbnail_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const patchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      thumbnail_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to make this the active album thumbnail.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getUsersUserIdAlbumsAlbumIdLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PictureSchema)),
})

export const postUsersUserIdAlbumsAlbumIdLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getUsersUserIdAlbumsAlbumIdLogosLogoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      logo_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const deleteUsersUserIdAlbumsAlbumIdLogosLogoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      logo_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const patchUsersUserIdAlbumsAlbumIdLogosLogoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      logo_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to make this the active album logo.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getUsersUserIdAlbumsAlbumIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      containing_uri: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937'] }),
      ),
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('embeddable')),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hunter1'] })),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals([
          'alphabetical',
          'comments',
          'date',
          'default',
          'duration',
          'likes',
          'manual',
          'modified_time',
          'plays',
        ]),
      ),
      weak_search: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const putUsersUserIdAlbumsAlbumIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      videos: Schema.String.annotate({
        description: 'A comma-separated list of video URIs.',
        jsonSchemaExamples: ['/videos/258684937,/videos/273576296'],
      }),
    }),
  ),
})

export const getUsersUserIdAlbumsAlbumIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3706071] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [196367152] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hunter1'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const putUsersUserIdAlbumsAlbumIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [196367152] }),
    }),
  ),
})

export const deleteUsersUserIdAlbumsAlbumIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [196367152] }),
    }),
  ),
})

export const postUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      album_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [196367152] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      time_code: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The video frame time in seconds to use as the album thumbnail.',
          jsonSchemaExamples: [300],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlbumSchema),
})

export const getUsersUserIdAppearancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('embeddable')),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getUsersUserIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'name'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CategorySchema)),
})

export const getUsersUserIdCategoriesCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const putUsersUserIdCategoriesCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [0] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const deleteUsersUserIdCategoriesCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const getUsersUserIdChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('moderated')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'followers', 'videos'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ChannelSchema)),
})

export const getUsersUserIdChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const putUsersUserIdChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const deleteUsersUserIdChannelsChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [927] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const getUsersUserIdCustomlogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PictureSchema)),
})

export const postUsersUserIdCustomlogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getUsersUserIdCustomlogosLogoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      logo_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getUsersUserIdFeedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['280'] })),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      type: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Activity31Schema)),
})

export const getUsersUserIdFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getUsersUserIdFollowingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('online')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const postUsersUserIdFollowingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.Array(Schema.String).annotate({
        description: 'An array of user IDs for the authenticated user to follow.',
      }),
    }),
  ),
})

export const getUsersUserIdFollowingFollowUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      follow_user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3766357] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const putUsersUserIdFollowingFollowUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      follow_user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3766357] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const deleteUsersUserIdFollowingFollowUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      follow_user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [3766357] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const getUsersUserIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('moderated')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'members', 'videos'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupSchema)),
})

export const getUsersUserIdGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1108] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const putUsersUserIdGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1108] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const deleteUsersUserIdGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1108] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const getUsersUserIdLikesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.Literal('embeddable')),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getUsersUserIdLikesVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const putUsersUserIdLikesVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const deleteUsersUserIdLikesVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const getUsersUserIdOndemandPagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literals(['film', 'series'])),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'added',
          'alphabetical',
          'date',
          'modified_time',
          'name',
          'publish.time',
          'rating',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OnDemandPageSchema)),
})

export const postUsersUserIdOndemandPagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      accepted_currencies: Schema.optionalKey(
        Schema.Literals([
          'AUD',
          'CAD',
          'CHF',
          'DKK',
          'EUR',
          'GBP',
          'JPY',
          'KRW',
          'NOK',
          'PLN',
          'SEK',
          'USD',
        ]).annotate({
          description:
            'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
        }),
      ),
      buy: Schema.optionalKey(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the Buy action is active. *Required if `rent.active` is false.',
              jsonSchemaExamples: [true],
            }),
          ),
          download: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
              jsonSchemaExamples: [true],
            }),
          ),
          price: Schema.optionalKey(
            Schema.Struct({
              AUD: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in AUD.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              CAD: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in CAD.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              CHF: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in CHF.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              DKK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in DKK.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              EUR: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in EUR.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              GBP: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in GBP.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              JPY: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in JPY.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              KRW: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in KRW.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              NOK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in NOK.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              PLN: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in PLN.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              SEK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The purchase price of this video in SEK.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
              USD: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
                  jsonSchemaExamples: [2.99],
                }),
              ),
            }),
          ),
        }),
      ),
      content_rating: Schema.Literals([
        'drugs',
        'language',
        'nudity',
        'safe',
        'unrated',
        'violence',
      ]).annotate({
        description:
          'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
      }),
      description: Schema.String.annotate({
        description: 'The description of the On Demand page.',
        jsonSchemaExamples: [
          'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
        ],
      }),
      domain_link: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The custom domain of the On Demand page.',
          jsonSchemaExamples: ['https://example.com'],
        }),
      ),
      episodes: Schema.optionalKey(
        Schema.Struct({
          buy: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether episodes can be bought.',
                  jsonSchemaExamples: [true],
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                  jsonSchemaExamples: [true],
                }),
              ),
              price: Schema.optionalKey(
                Schema.Struct({
                  USD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The purchase price per episode. *Required if `episodes.buy.active` is true.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
          rent: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether episodes can be rented',
                  jsonSchemaExamples: [true],
                }),
              ),
              period: Schema.optionalKey(
                Schema.Literals([
                  '1 week',
                  '1 year',
                  '24 hour',
                  '3 month',
                  '30 day',
                  '48 hour',
                  '6 month',
                  '72 hour',
                ]).annotate({ description: 'The period in which this episode can be rented for.' }),
              ),
              price: Schema.optionalKey(
                Schema.Struct({
                  USD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
      link: Schema.optionalKey(
        Schema.String.annotate({
          description: "The custom string to use in this On Demand page's Vimeo URL.",
          jsonSchemaExamples: ['darbyforever'],
        }),
      ),
      name: Schema.String.annotate({
        description: 'The name of the On Demand page.',
        jsonSchemaExamples: ['Darby Forever'],
      }),
      rent: Schema.optionalKey(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the video can be rented. *Required if `buy.active` is false.',
              jsonSchemaExamples: [true],
            }),
          ),
          period: Schema.optionalKey(
            Schema.Literals([
              '1 week',
              '1 year',
              '24 hour',
              '3 month',
              '30 day',
              '48 hour',
              '6 month',
              '72 hour',
            ]).annotate({ description: 'The period in which this can be rented for.' }),
          ),
          price: Schema.optionalKey(
            Schema.Struct({
              AUD: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in AUD.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              CAD: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in CAD.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              CHF: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in CHF.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              DKK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in DKK.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              EUR: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in EUR.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              GBP: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in GBP.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              JPY: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in JPY.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              KRW: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in KRW.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              NOK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in NOK.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              PLN: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in PLN.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              SEK: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The rental price of this video in SEK.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
              USD: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
                  jsonSchemaExamples: [0.99],
                }),
              ),
            }),
          ),
        }),
      ),
      subscription: Schema.optionalKey(
        Schema.Struct({
          monthly: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
                  jsonSchemaExamples: [true],
                }),
              ),
              price: Schema.optionalKey(
                Schema.Struct({
                  USD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The monthly subscription price in USD. *Required if `subscription.active` is true.',
                      jsonSchemaExamples: [9.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
      type: Schema.Literals(['film', 'series']).annotate({
        description: 'The type of On Demand page.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandPageSchema),
})

export const getUsersUserIdOndemandPurchasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OnDemandPageSchema),
})

export const getUsersUserIdPicturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PictureSchema)),
})

export const postUsersUserIdPicturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getUsersUserIdPicturesPortraitsetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portraitset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const deleteUsersUserIdPicturesPortraitsetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portraitset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
})

export const patchUsersUserIdPicturesPortraitsetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portraitset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Whether the picture is the authenticated user's active portrait.",
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getUsersUserIdPortfoliosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PortfolioSchema)),
})

export const getUsersUserIdPortfoliosPortfolioIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolio_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortfolioSchema),
})

export const getUsersUserIdPortfoliosPortfolioIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolio_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      containing_uri: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('embeddable')),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'alphabetical',
          'comments',
          'date',
          'default',
          'likes',
          'manual',
          'plays',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getUsersUserIdPortfoliosPortfolioIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolio_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const putUsersUserIdPortfoliosPortfolioIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolio_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const deleteUsersUserIdPortfoliosPortfolioIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolio_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const getUsersUserIdPresetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PresetsSchema)),
})

export const getUsersUserIdPresetsPresetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      preset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PresetsSchema),
})

export const patchUsersUserIdPresetsPresetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      preset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      outro: Schema.optionalKey(
        Schema.Literal('nothing').annotate({ description: 'Disable the outro.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PresetsSchema),
})

export const getUsersUserIdPresetsPresetIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      preset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getUsersUserIdProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(Schema.Literals(['date', 'default', 'modified_time', 'name'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectSchema)),
})

export const postUsersUserIdProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the project.',
        jsonSchemaExamples: ['Rough cuts'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getUsersUserIdProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const deleteUsersUserIdProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      should_delete_clips: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
    }),
  ),
})

export const patchUsersUserIdProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the project.',
        jsonSchemaExamples: ['Rough cuts'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getUsersUserIdProjectsProjectIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'alphabetical',
          'date',
          'default',
          'duration',
          'last_user_action_event_date',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const putUsersUserIdProjectsProjectIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uris: Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937,/videos/273576296'] }),
    }),
  ),
})

export const deleteUsersUserIdProjectsProjectIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      should_delete_clips: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [false] }),
      ),
      uris: Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937,/videos/273576296'] }),
    }),
  ),
})

export const putUsersUserIdProjectsProjectIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const deleteUsersUserIdProjectsProjectIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const getUsersUserIdUploadsUploadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      upload_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UploadAttemptSchema),
})

export const deleteUsersUserIdUploadsUploadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      upload_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      signature: Schema.String.annotate({
        jsonSchemaExamples: ['cd89a20adde7a608f3331e71c37bdfa087bacbf3'],
      }),
      video_file_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1234] }),
    }),
  ),
})

export const getUsersUserIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      containing_uri: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937'] }),
      ),
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(
        Schema.Literals(['app_only', 'embeddable', 'featured', 'playable']),
      ),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      filter_playable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals([
          'alphabetical',
          'comments',
          'date',
          'default',
          'duration',
          'last_user_action_event_date',
          'likes',
          'modified_time',
          'plays',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const postUsersUserIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      content_rating: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of values describing the content in this video. Find the full list in the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint.',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the video.',
          jsonSchemaExamples: ['A celebration of 10 years of Staff Picks.'],
        }),
      ),
      embed: Schema.optionalKey(
        Schema.Struct({
          buttons: Schema.optionalKey(
            Schema.Struct({
              embed: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the embed button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              fullscreen: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the fullscreen button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              hd: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the HD button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              like: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Show or hide the Like button.',
                  jsonSchemaExamples: [true],
                }),
              ),
              scaling: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether to show the scaling button on the embeddable player in fullscreen mode.',
                  jsonSchemaExamples: [true],
                }),
              ),
              share: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the share button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              watchlater: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the watch later button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The main color of the embeddable player.',
              jsonSchemaExamples: ['#1ab7ea'],
            }),
          ),
          logos: Schema.optionalKey(
            Schema.Struct({
              custom: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether to show the active custom logo on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  link: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The URL that loads when the user clicks the custom logo.',
                      jsonSchemaExamples: ['https://example.com'],
                    }),
                  ),
                  sticky: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`).',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              vimeo: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the Vimeo logo on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }),
          ),
          playbar: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to show the playbar on the embeddable player.',
              jsonSchemaExamples: [true],
            }),
          ),
          title: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.Literals(['hide', 'show', 'user']).annotate({
                  description:
                    'How to handle the video title in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the video title.\n * `show` - Show the video title.\n * `user` - Enable the user to decide.\n',
                }),
              ),
              owner: Schema.optionalKey(
                Schema.Literals(['hide', 'show', 'user']).annotate({
                  description:
                    'How to handle the owner information in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the owner info.\n * `show` - Show the owner info.\n * `user` - Enable the user to decide.\n',
                }),
              ),
              portrait: Schema.optionalKey(
                Schema.Literals(['hide', 'show', 'user']).annotate({
                  description:
                    'How to handle the owner portrait in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the portrait.\n * `show` - Show the portrait.\n * `user` - Enable the user to decide.\n',
                }),
              ),
            }),
          ),
          volume: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to show the volume selector on the embeddable player.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
      license: Schema.optionalKey(
        Schema.Literals(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0']).annotate({
          description: 'The Creative Commons license under which the video is offered.',
        }),
      ),
      locale: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.",
          jsonSchemaExamples: ['en_US'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The title of the video.',
          jsonSchemaExamples: ['Celebrating 10 Years of Staff Picks'],
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter.',
          jsonSchemaExamples: ['hunter1'],
        }),
      ),
      privacy: Schema.optionalKey(
        Schema.Struct({
          add: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether a user can add the video to an album, channel, or group.',
              jsonSchemaExamples: [true],
            }),
          ),
          comments: Schema.optionalKey(
            Schema.Literals(['anybody', 'contacts', 'nobody']).annotate({
              description: 'The privacy level required to comment on the video.',
            }),
          ),
          download: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether a user can download the video. Not available to Vimeo Basic members.',
              jsonSchemaExamples: [true],
            }),
          ),
          embed: Schema.optionalKey(
            Schema.Literals(['private', 'public', 'whitelist']).annotate({
              description:
                "The video's embed setting. Specify the `whitelist` value if you want to provide a list of all valid embed domains; see our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for more information.",
            }),
          ),
          view: Schema.optionalKey(
            Schema.Literals([
              'anybody',
              'contacts',
              'disable',
              'nobody',
              'password',
              'unlisted',
              'users',
            ]).annotate({
              description:
                "The video's privacy setting. When this value is `users`, `application/json` is the only valid content type. Also, Vimeo Basic members can't set this value to `disable` or `unlisted`.",
            }),
          ),
        }),
      ),
      review_page: Schema.optionalKey(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to enable video review.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
      spatial: Schema.optionalKey(
        Schema.Struct({
          director_timeline: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                pitch: Schema.Number.annotate({
                  description:
                    'The 360 director timeline pitch. This value must be between −90 and 90. Required only when **spatial.director_timeline** is defined.',
                  jsonSchemaExamples: [70],
                }),
                roll: Schema.optionalKey(
                  Schema.Number.annotate({ description: 'The 360 director timeline roll.' }),
                ),
                time_code: Schema.Number.annotate({
                  description:
                    'The 360 director timeline time code. Required only when **spatial.director_timeline** is defined.',
                  jsonSchemaExamples: [5],
                }),
                yaw: Schema.Number.annotate({
                  description:
                    'The 360 director timeline yaw. This value must be between 0 and 360. Required only when **spatial.director_timeline** is defined.',
                  jsonSchemaExamples: [125],
                }),
              }),
            ).annotate({ description: 'An array representing the 360 director timeline.' }),
          ),
          field_of_view: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The 360 field of view. This value must be between 30 and 90. The default is 50.',
              jsonSchemaExamples: [50],
            }),
          ),
          projection: Schema.optionalKey(
            Schema.Literals([
              'cubical',
              'cylindrical',
              'dome',
              'equirectangular',
              'pyramid',
            ]).annotate({ description: 'The 360 spatial projection.' }),
          ),
          stereo_format: Schema.optionalKey(
            Schema.Literals(['left-right', 'mono', 'top-bottom']).annotate({
              description: 'The 360 spatial stereo format.',
            }),
          ),
        }),
      ),
      upload: Schema.Struct({
        approach: Schema.Literals(['post', 'pull', 'streaming', 'tus']).annotate({
          description: 'The upload approach.',
        }),
        link: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The public URL at which the video is hosted. The URL must be valid for at least 24 hours. Use this parameter when `approach` is `pull`.',
            jsonSchemaExamples: ['https://example.com/video.mp4'],
          }),
        ),
        redirect_url: Schema.optionalKey(
          Schema.String.annotate({
            description: "The app's redirect URL. Use this parameter when `approach` is `post`.",
            jsonSchemaExamples: ['https://example.com'],
          }),
        ),
        size: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The size in bytes of the video to upload.',
            jsonSchemaExamples: ['13623861'],
          }),
        ),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const getUsersUserIdVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const getUsersUserIdWatchlaterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(Schema.Literal('embeddable')),
      filter_embeddable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(
        Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getUsersUserIdWatchlaterVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const putUsersUserIdWatchlaterVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const deleteUsersUserIdWatchlaterVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const getVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      filter: Schema.optionalKey(
        Schema.Literals([
          'CC',
          'CC-BY',
          'CC-BY-NC',
          'CC-BY-NC-ND',
          'CC-BY-NC-SA',
          'CC-BY-ND',
          'CC-BY-SA',
          'CC0',
          'categories',
          'duration',
          'in-progress',
          'minimum_likes',
          'trending',
          'upload_date',
        ]),
      ),
      links: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['https://vimeo.com/122375452,https://vimeo.com/273576296'],
        }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.String.annotate({ jsonSchemaExamples: ['staff picks'] }),
      sort: Schema.optionalKey(
        Schema.Literals([
          'alphabetical',
          'comments',
          'date',
          'duration',
          'likes',
          'plays',
          'relevant',
        ]),
      ),
      uris: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/videos/122375452,/videos/273576296'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})

export const getVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const deleteVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const patchVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      content_rating: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of values describing the content in this video. Find the full list in the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint.',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The description of the video.',
          jsonSchemaExamples: ['A celebration of 10 years of Staff Picks.'],
        }),
      ),
      embed: Schema.optionalKey(
        Schema.Struct({
          buttons: Schema.optionalKey(
            Schema.Struct({
              embed: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the embed button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              fullscreen: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the fullscreen button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              hd: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the fullscreen button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              like: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the like button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              scaling: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether to show the scaling button on the embeddable player in fullscreen mode.',
                  jsonSchemaExamples: [true],
                }),
              ),
              share: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the share button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              watchlater: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the watch later button on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The main color of the embeddable player.',
              jsonSchemaExamples: ['#1ab7ea'],
            }),
          ),
          logos: Schema.optionalKey(
            Schema.Struct({
              custom: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether to show the active custom logo on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  link: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The URL that loads when the user clicks the custom logo.',
                      jsonSchemaExamples: ['https://example.com'],
                    }),
                  ),
                  sticky: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`).',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              vimeo: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the Vimeo logo on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }),
          ),
          playbar: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to show the playbar on the embeddable player.',
              jsonSchemaExamples: [true],
            }),
          ),
          title: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.Literals(['hide', 'show', 'user']).annotate({
                  description:
                    'How to handle the video title in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the video title.\n * `show` - Show the video title.\n * `user` - Enable the user to decide.\n',
                }),
              ),
              owner: Schema.optionalKey(
                Schema.Literals(['hide', 'show', 'user']).annotate({
                  description:
                    'How to handle the owner information in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the owner info.\n * `show` - Show the owner info.\n * `user` - Enable the user to decide.\n',
                }),
              ),
              portrait: Schema.optionalKey(
                Schema.Literals(['hide', 'show', 'user']).annotate({
                  description:
                    'How to handle the owner portrait in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the portrait.\n * `show` - Show the portrait.\n * `user` - Enable the user to decide.\n',
                }),
              ),
            }),
          ),
          volume: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to show the volume selector on the embeddable player.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
      license: Schema.optionalKey(
        Schema.Literals(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0']).annotate({
          description: 'The Creative Commons license under which the video is offered.',
        }),
      ),
      locale: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.",
          jsonSchemaExamples: ['en-US'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The title of the video.',
          jsonSchemaExamples: ['Celebrating 10 Years of Staff Picks'],
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter.',
          jsonSchemaExamples: ['hunter1'],
        }),
      ),
      privacy: Schema.optionalKey(
        Schema.Struct({
          add: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether a user can add the video to an album, channel, or group.',
              jsonSchemaExamples: [true],
            }),
          ),
          comments: Schema.optionalKey(
            Schema.Literals(['anybody', 'contacts', 'nobody']).annotate({
              description: 'The privacy level required to comment on the video.',
            }),
          ),
          download: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether a user can download the video. Not available to Vimeo Basic members.',
              jsonSchemaExamples: [true],
            }),
          ),
          embed: Schema.optionalKey(
            Schema.Literals(['private', 'public', 'whitelist']).annotate({
              description:
                "The video's embed setting. Specify the `whitelist` value if you want to provide a list of all valid embed domains; see our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for more information.",
            }),
          ),
          view: Schema.optionalKey(
            Schema.Literals([
              'anybody',
              'contacts',
              'disable',
              'nobody',
              'password',
              'unlisted',
              'users',
            ]).annotate({
              description:
                "The video's privacy setting. When this value is `users`, `application/json` is the only valid content type. Also, Vimeo Basic members can't set this value to `disable` or `unlisted`.",
            }),
          ),
        }),
      ),
      review_page: Schema.optionalKey(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to enable video review.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
      spatial: Schema.optionalKey(
        Schema.Struct({
          director_timeline: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                pitch: Schema.Number.annotate({
                  description:
                    'The 360 director timeline pitch. This value must be between −90 and 90. Required only when **spatial.director_timeline** is defined.',
                  jsonSchemaExamples: [70],
                }),
                roll: Schema.optionalKey(
                  Schema.Number.annotate({ description: 'The 360 director timeline roll.' }),
                ),
                time_code: Schema.Number.annotate({
                  description:
                    'The 360 director timeline time code. Required only when **spatial.director_timeline** is defined.',
                  jsonSchemaExamples: [5],
                }),
                yaw: Schema.Number.annotate({
                  description:
                    'The 360 director timeline yaw. This value must be between 0 and 360. Required only when **spatial.director_timeline** is defined.',
                  jsonSchemaExamples: [125],
                }),
              }),
            ).annotate({ description: 'An array representing the 360 director timeline.' }),
          ),
          field_of_view: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The 360 field of view. This value must be between 30 and 90. The default is 50.',
              jsonSchemaExamples: [50],
            }),
          ),
          projection: Schema.optionalKey(
            Schema.Literals([
              'cubical',
              'cylindrical',
              'dome',
              'equirectangular',
              'pyramid',
            ]).annotate({ description: 'The 360 spatial projection.' }),
          ),
          stereo_format: Schema.optionalKey(
            Schema.Literals(['left-right', 'mono', 'top-bottom']).annotate({
              description: 'The 360 spatial stereo format.',
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const getVideosVideoIdAvailableAlbumsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AlbumSchema)),
})

export const getVideosVideoIdAvailableChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ChannelSchema)),
})

export const getVideosVideoIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CategorySchema)),
})

export const putVideosVideoIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.Array(Schema.String).annotate({
        description: "The array of the names of the categories that you're suggesting.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CategorySchema),
})

export const getVideosVideoIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommentSchema)),
})

export const postVideosVideoIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.String.annotate({
        description: 'The text of the comment.',
        jsonSchemaExamples: ['I love this!'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const getVideosVideoIdCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const deleteVideosVideoIdCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const patchVideosVideoIdCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.String.annotate({
        description: 'The new comment text.',
        jsonSchemaExamples: ['I love this!'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const getVideosVideoIdCommentsCommentIdRepliesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommentSchema)),
})

export const postVideosVideoIdCommentsCommentIdRepliesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.String.annotate({
        description: 'The reply to the comment.',
        jsonSchemaExamples: ['I love this!'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const getVideosVideoIdCreditsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] })),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CreditSchema)),
})

export const postVideosVideoIdCreditsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({
        description: 'The email address of the credited person.',
        jsonSchemaExamples: ['user@example.com'],
      }),
      name: Schema.String.annotate({
        description: 'The name of the credited person.',
        jsonSchemaExamples: ['Sam Doe'],
      }),
      role: Schema.String.annotate({
        description: 'The role of the credited person.',
        jsonSchemaExamples: ['Producer'],
      }),
      user_uri: Schema.String.annotate({
        description: 'The Vimeo URI of the credited person.',
        jsonSchemaExamples: ['/users/152184'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreditSchema),
})

export const getVideosVideoIdCreditsCreditIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      credit_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreditSchema),
})

export const deleteVideosVideoIdCreditsCreditIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      credit_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const patchVideosVideoIdCreditsCreditIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      credit_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the credited person.',
          jsonSchemaExamples: ['Sam Doe'],
        }),
      ),
      role: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The role of the credited person.',
          jsonSchemaExamples: ['Producer'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreditSchema),
})

export const getVideosVideoIdLikesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getVideosVideoIdPicturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PictureSchema)),
})

export const postVideosVideoIdPicturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the image created by the **time** field should be the default thumbnail for the video.',
          jsonSchemaExamples: [true],
        }),
      ),
      time: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Creates an image of the video from the given time offset.',
          jsonSchemaExamples: [300],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getVideosVideoIdPicturesPictureIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      picture_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const deleteVideosVideoIdPicturesPictureIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      picture_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const patchVideosVideoIdPicturesPictureIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      picture_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether this thumbnail is the default.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getVideosVideoIdPresetsPresetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      preset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const putVideosVideoIdPresetsPresetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      preset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const deleteVideosVideoIdPresetsPresetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      preset_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const getVideosVideoIdPrivacyDomainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DomainSchema)),
})

export const putVideosVideoIdPrivacyDomainsDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const deleteVideosVideoIdPrivacyDomainsDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const getVideosVideoIdPrivacyUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const putVideosVideoIdPrivacyUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const putVideosVideoIdPrivacyUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteVideosVideoIdPrivacyUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [152184] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const getVideosVideoIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TagSchema)),
})

export const putVideosVideoIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description:
          'The name of the tag to apply. Specify multiple tag names as a batch request; see [Using Common Formats and Parameters](https://developer.vimeo.com/api/common-formats#working-with-batch-requests) for details.',
        jsonSchemaExamples: ['awesome'],
      }),
      page: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The page number of the results to show.',
          jsonSchemaExamples: [1],
        }),
      ),
      per_page: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The number of items to show on each page of results, up to a maximum of 100.',
          jsonSchemaExamples: [10],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TagSchema)),
})

export const getVideosVideoIdTagsWordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
      word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const putVideosVideoIdTagsWordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
      word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteVideosVideoIdTagsWordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
      word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }),
    }),
  ),
})

export const getVideosVideoIdTexttracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TextTrackSchema)),
})

export const postVideosVideoIdTexttracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current text track is the *active text track*, or the one that appears in the player. Only one text track per language and type can be active.',
          jsonSchemaExamples: [true],
        }),
      ),
      language: Schema.String.annotate({
        description:
          'The language of the text track. For a full list of supported language, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
        jsonSchemaExamples: ['en-US'],
      }),
      name: Schema.String.annotate({
        description: 'The name of the text track.',
        jsonSchemaExamples: ['Commentary'],
      }),
      type: Schema.Literals([
        'captions',
        'chapters',
        'descriptions',
        'metadata',
        'subtitles',
      ]).annotate({ description: 'The type of the text track.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TextTrackSchema),
})

export const getVideosVideoIdTexttracksTexttrackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      texttrack_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TextTrackSchema),
})

export const deleteVideosVideoIdTexttracksTexttrackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      texttrack_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
})

export const patchVideosVideoIdTexttracksTexttrackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      texttrack_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current text track is the active text track, or the one that appears in the player. Only one text track per language and per type can be active.',
          jsonSchemaExamples: [true],
        }),
      ),
      language: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The language of the text track. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
          jsonSchemaExamples: ['en-US'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the text track.',
          jsonSchemaExamples: ['Commentary'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals(['captions', 'chapters', 'descriptions', 'metadata', 'subtitles']).annotate(
          { description: 'The type of the text track.' },
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TextTrackSchema),
})

export const postVideosVideoIdTimelinethumbnailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const getVideosVideoIdTimelinethumbnailsThumbnailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      thumbnail_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [12345] }),
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PictureSchema),
})

export const postVideosVideoIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      file_name: Schema.String.annotate({
        description: 'The name of the version',
        jsonSchemaExamples: ['untitled.mp4'],
      }),
      upload: Schema.Struct({
        approach: Schema.Literals(['post', 'pull', 'streaming', 'tus']).annotate({
          description: 'The approach by which to upload the version.',
        }),
        link: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'When **upload.approach** is `pull`, the public URL from which to download the version. This URL must be valid for at least 24 hours.',
            jsonSchemaExamples: ['https://example.com'],
          }),
        ),
        redirect_url: Schema.optionalKey(
          Schema.String.annotate({
            description: "When **upload.approach** is `post`, the app's redirect URL.",
            jsonSchemaExamples: ['https://example.com'],
          }),
        ),
        size: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The upload size of the version.',
            jsonSchemaExamples: ['13623861'],
          }),
        ),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoVersionsSchema),
})

export const getVideosVideoIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [258684937] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.Literal('related')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VideoSchema)),
})
