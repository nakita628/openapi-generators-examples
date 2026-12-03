import * as z from 'zod'

export const PictureSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description: 'Whether this picture is the active picture for its parent resource.',
        examples: [true],
      }),
    link: z
      .string()
      .meta({
        description:
          'The upload URL for the picture. This field appears when you create the picture resource for the first time.',
      })
      .exactOptional(),
    resource_key: z
      .string()
      .meta({
        description: "The picture's resource key string.",
        examples: ['dc724af18fbdd4e59189f5fe768a5f8311527050'],
      }),
    sizes: z
      .array(
        z.object({
          height: z
            .number()
            .nullable()
            .meta({ description: 'The height of the image.', examples: [720] }),
          link: z
            .string()
            .meta({
              description: 'The direct link to the image.',
              examples: ['https://i.vimeocdn.com/video/581495283_1280x720.jpg?r=pad'],
            }),
          link_with_play_button: z
            .string()
            .meta({
              description: 'The direct link to the image with a play button overlay.',
              examples: [
                'https://i.vimeocdn.com/filter/overlay?src0=https%3A%2F%2Fi.vimeocdn.com%2Fvideo%2F581495283_1280x720.jpg&src1=http%3A%2F%2Ff.vimeocdn.com%2Fp%2Fimages%2Fcrawler_play.png',
              ],
            })
            .exactOptional(),
          width: z.number().meta({ description: 'The width of the image.', examples: [1280] }),
        }),
      )
      .meta({
        description: 'An array containing reference information about all available image files.',
      }),
    type: z
      .enum(['caution', 'custom', 'default'])
      .meta({
        description:
          'The type of the picture:\n\nOption descriptions:\n * `caution` - An image that is appropriate for all ages.\n * `custom` - A custom image for the video.\n * `default` - The default image for the video.\n',
        examples: ['caution'],
      }),
    uri: z
      .string()
      .meta({ description: "The picture's URI.", examples: ['/users/152184/pictures/12345'] }),
  })
  .meta({ ref: 'picture' })

export type Picture = z.infer<typeof PictureSchema>

export const CategorySchema = z
  .object({
    icon: PictureSchema.meta({ description: 'The active icon for the category.' }).exactOptional(),
    last_video_featured_time: z
      .string()
      .meta({
        description: 'The last time, in ISO 8601 format, that a video was featured.',
        examples: ['2017-05-17T17:46:09+00:00'],
      }),
    link: z
      .string()
      .meta({
        description: 'The URL to access the category in a browser.',
        examples: ['https://vimeo.com/categories/animation'],
      }),
    metadata: z
      .object({
        connections: z
          .object({
            channels: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of channels on this connection.',
                    examples: [90],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/categories/animation/channels'],
                  }),
              })
              .meta({ description: 'Information about the channels related to this category.' }),
            groups: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of groups on this connection.',
                    examples: [15],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/categories/animation/groups'],
                  }),
              })
              .meta({ description: 'Information about the groups related to this category.' }),
            users: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of users on this connection.',
                    examples: [140],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/categories/animation/videos'],
                  }),
              })
              .meta({ description: 'Information about the users related to this category.' }),
            videos: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of videos on this connection.',
                    examples: [960],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/categories/animation/videos'],
                  }),
              })
              .meta({ description: 'Information about the videos related to this category.' }),
          })
          .meta({ description: 'A collection of information that is connected to this resource.' }),
        interactions: z
          .object({
            follow: z
              .object({
                added: z
                  .boolean()
                  .meta({
                    description: 'Whether the authenticated user has followed this category.',
                    examples: [true],
                  }),
                added_time: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      "The time in ISO 8601 format that the user followed this category, or the null value if the user hasn't followed this category.",
                    examples: ['2017-05-17T17:46:09+00:00'],
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The URI for following or unfollowing this category: PUT to this URI to follow the category, or DELETE to this URI to unfollow the category.',
                    examples: ['/users/152184/categories/animation'],
                  }),
              })
              .meta({
                description:
                  'An action indicating if the authenticated user has followed this category.',
              }),
          })
          .meta({ description: 'The permissible actions related to the category.' }),
      })
      .meta({ description: 'Metadata about the category.' }),
    name: z
      .string()
      .meta({
        description: 'The display name that identifies the category.',
        examples: ['Animation'],
      }),
    parent: z
      .object({
        link: z
          .string()
          .meta({
            description: 'The URL to access the parent category in a browser.',
            examples: ['https://vimeo.com/categories/animation'],
          }),
        name: z
          .string()
          .meta({
            description: 'The display name that identifies the parent category.',
            examples: ['Animation'],
          }),
        uri: z
          .string()
          .meta({
            description: 'The unique identifier to access the parent of this category resource.',
            examples: ['/categories/animation'],
          }),
      })
      .nullable()
      .meta({
        description:
          "The container of this category's parent category, if the current category is a subcategory.",
      }),
    pictures: PictureSchema.meta({
      description: 'The active picture for this category; defaults to vertical color bars.',
    }),
    resource_key: z
      .string()
      .meta({
        description: 'The resource key of the category.',
        examples: ['e5595241643259c658ed6c85ca82985a6341edc7'],
      }),
    subcategories: z
      .array(
        z.object({
          link: z
            .string()
            .meta({
              description: 'The URL to access the subcategory in a browser.',
              examples: ['https://vimeo.com/categories/animation/2d/videos'],
            }),
          name: z
            .string()
            .meta({
              description: 'The display name that identifies the subcategory.',
              examples: ['2D'],
            }),
          uri: z
            .string()
            .meta({
              description: 'The unique identifier to access the subcategory resource.',
              examples: ['/categories/animation/subcategories/2d'],
            }),
        }),
      )
      .meta({
        description:
          'All the subcategories that belong to this category, if the current category is a top-level parent.',
      })
      .exactOptional(),
    top_level: z
      .boolean()
      .meta({
        description: "Whether the category isn't a subcategory of another category.",
        examples: [true],
      }),
    uri: z
      .string()
      .meta({
        description: 'The unique identifier to access the category resource.',
        examples: ['/categories/animation'],
      }),
  })
  .meta({ ref: 'category' })

export type Category = z.infer<typeof CategorySchema>

export const TagSchema = z
  .object({
    canonical: z
      .string()
      .meta({ description: 'The normalized canonical tag name.', examples: ['awesome'] }),
    metadata: z
      .object({
        connections: z
          .object({
            videos: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of videos on this connection.',
                    examples: [34371],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/tags/awesome/videos'],
                  }),
              })
              .meta({ description: 'Information about the videos related to this tag.' }),
          })
          .meta({ description: 'A collection of information that is connected to this resource.' }),
      })
      .meta({ description: 'Metadata about the group.' }),
    name: z.string().meta({ description: 'The tag value.', examples: ['awesome'] }),
    resource_key: z
      .string()
      .meta({
        description: "The tag's resource key string.",
        examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
      }),
    uri: z
      .string()
      .meta({
        description: 'The canonical relative URI of the tag.',
        examples: ['/videos/258684937/tags/awesome'],
      }),
  })
  .meta({ ref: 'tag' })

export type Tag = z.infer<typeof TagSchema>

export const UserSchema = z
  .object({
    account: z
      .enum([
        'basic',
        'business',
        'live_business',
        'live_premium',
        'live_pro',
        'plus',
        'pro',
        'pro_unlimited',
        'producer',
      ])
      .meta({
        description:
          "The user's account type:\n\nOption descriptions:\n * `basic` - The user has a Vimeo Basic subscription.\n * `business` - The user has a Vimeo Business subscription.\n * `live_business` - The user has a Vimeo Business Live subscription.\n * `live_premium` - The user has a Vimeo Premium subscription.\n * `live_pro` - The user has a Vimeo PRO Live subscription.\n * `plus` - The user has a Vimeo Plus subscription.\n * `pro` - The user has a Vimeo Pro subscription.\n * `pro_unlimited` - The user has a Vimeo PRO Unlimited subscription.\n * `producer` - The user has a Vimeo Producer subscription.\n",
        examples: ['basic'],
      }),
    bio: z
      .string()
      .nullable()
      .meta({
        description: "The user's bio.",
        examples: ['This is where you will find videos and news updates from the staff.'],
      }),
    content_filter: z
      .union([
        z.literal('drugs'),
        z.literal('language'),
        z.literal('nudity'),
        z.literal('safe'),
        z.literal('unrated'),
        z.literal('violence'),
      ])
      .meta({
        description:
          "The user's content filters:\n\nOption descriptions:\n * `drugs` - Drugs or alcohol use.\n * `language` - Profanity or sexually suggestive content.\n * `nudity` - Nudity.\n * `safe` - Suitable for all audiences.\n * `unrated` - No rating.\n * `violence` - Violent or graphic content.\n",
        examples: ['drugs'],
      })
      .exactOptional(),
    created_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the user account was created.',
        examples: ['2007-01-18T16:40:11+00:00'],
      }),
    email: z
      .string()
      .meta({
        description:
          "The user's email address. This data requires a bearer token with the `email` scope.",
        examples: ['user@example.com'],
      })
      .exactOptional(),
    link: z
      .string()
      .meta({
        description: "The absolute URL of this user's profile page.",
        examples: ['https://vimeo.com/staff'],
      }),
    location: z
      .string()
      .nullable()
      .meta({ description: "The user's location.", examples: ['New York City'] }),
    metadata: z
      .object({
        connections: z
          .object({
            albums: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of albums on this connection.',
                    examples: [3],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/albums'],
                  }),
              })
              .meta({ description: 'Information about the albums created by this user.' }),
            appearances: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of appearances on this connection.',
                    examples: [6],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/appearances'],
                  }),
              })
              .meta({
                description: 'Information about the appearances of this user in other videos.',
              }),
            block: z
              .object({
                options: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                total: z
                  .number()
                  .meta({
                    description:
                      'The total number of blocked users on this connection. This data requires a bearer token with the `private` scope.',
                    examples: [73],
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/me/block'],
                  }),
              })
              .meta({
                description:
                  'Information on the users that the current user has blocked. This data requires a bearer token with the `private` scope.',
              }),
            categories: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of categories on this connection.',
                    examples: [5],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/categories'],
                  }),
              })
              .meta({ description: "Information about this user's followed categories." }),
            channels: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of channels on this connection.',
                    examples: [4],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/channels'],
                  }),
              })
              .meta({ description: "Information about this user's subscribed channels." }),
            feed: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/feed'],
                  }),
              })
              .meta({ description: "Information about this user's feed." }),
            folders: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of folders on this connection.',
                    examples: [9],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/me/folders'],
                  }),
              })
              .meta({ description: "Information about this user's folders." }),
            followers: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of followers on this connection.',
                    examples: [12],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/followers'],
                  }),
              })
              .meta({ description: "Information about the user's followers." }),
            following: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of users on this connection.',
                    examples: [47],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/following'],
                  }),
              })
              .meta({
                description: 'Information about the users that the current user is following.',
              }),
            groups: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of groups on this connection.',
                    examples: [2],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/groups'],
                  }),
              })
              .meta({ description: 'Information about the groups created by this user.' }),
            likes: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of likes on this connection.',
                    examples: [300],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/likes'],
                  }),
              })
              .meta({ description: 'Information about the videos that this user has liked.' }),
            moderated_channels: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of channels on this connection.',
                    examples: [1],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/channels?filter=moderated'],
                  }),
              })
              .meta({ description: 'Information about the channels that this user moderates.' }),
            pictures: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of pictures on this connection.',
                    examples: [3],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/pictures'],
                  }),
              })
              .meta({ description: "Information about this user's portraits." }),
            portfolios: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of portfolios on this connection.',
                    examples: [5],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/portfolios'],
                  }),
              })
              .meta({ description: "Information about this user's portfolios." }),
            recommended_channels: z
              .object({
                options: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                total: z
                  .number()
                  .meta({
                    description:
                      'The total number of channels on this connection. This data requires a bearer token with the `private` scope.',
                    examples: [4],
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/me/recommendations/channels'],
                  }),
              })
              .meta({
                description:
                  'A collection of recommended channels for the current user to follow. This data requires a bearer token with the `private` scope.',
              }),
            recommended_users: z
              .object({
                options: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                total: z
                  .number()
                  .meta({
                    description:
                      'The total number of users on this connection. This data requires a bearer token with the `private` scope.',
                    examples: [6],
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/me/recommendations/users'],
                  }),
              })
              .meta({
                description:
                  'A Collection of recommended users for the current user to follow. This data requires a bearer token with the `private` scope.',
              }),
            shared: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of videos on this connection.',
                    examples: [15],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/shared/videos'],
                  }),
              })
              .meta({
                description: 'Information about the videos that have been shared with this user.',
              }),
            videos: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of videos on this connection.',
                    examples: [36],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/videos'],
                  }),
              })
              .meta({ description: 'Information about the videos uploaded by this user.' }),
            watched_videos: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of videos on this connection.',
                    examples: [322],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/me/watched/videos'],
                  }),
              })
              .meta({ description: 'Information about the videos that this user has watched.' }),
            watchlater: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of videos on this connection.',
                    examples: [14],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/watchlater'],
                  }),
              })
              .meta({
                description: 'Information about the videos that this user wants to watch later.',
              }),
          })
          .meta({ description: 'The list of resource URIs related to the user.' }),
        interactions: z.object({
          add_privacy_user: z
            .object({
              options: z
                .array(z.string())
                .meta({
                  description:
                    'An array of the HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                })
                .exactOptional(),
              uri: z
                .string()
                .meta({
                  description:
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  examples: ['/channels/152184/privacy/users'],
                })
                .exactOptional(),
            })
            .exactOptional(),
          block: z
            .object({
              added: z
                .boolean()
                .meta({
                  description: 'Whether a user is blocking the current user.',
                  examples: [true],
                }),
              added_time: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The time in ISO 8601 format when the block occurred, or the null value if no block exists.',
                  examples: ['2017-05-16T15:05:43+00:00'],
                }),
              options: z
                .array(z.string())
                .meta({ description: 'An array of the HTTP methods permitted on this URI.' }),
              uri: z
                .string()
                .meta({
                  description: 'The URI to block or unblock the user.',
                  examples: ['/me/block/3766357'],
                }),
            })
            .meta({ description: 'Information related to the block status of this user.' }),
          follow: z
            .object({
              added: z
                .boolean()
                .meta({
                  description: 'Whether a user is following the current user.',
                  examples: [true],
                }),
              options: z
                .array(z.string())
                .meta({ description: 'An array of the HTTP methods permitted on this URI.' }),
              uri: z
                .string()
                .meta({
                  description: 'The URI to follow the user.',
                  examples: ['/users/152184/following/3766357'],
                }),
            })
            .meta({ description: 'Information related to the followed status of this user.' }),
          report: z
            .object({
              options: z
                .array(z.string())
                .meta({ description: 'An array of the HTTP methods permitted on this URI.' }),
              reason: z
                .array(z.string())
                .meta({ description: 'List of valid reasons for reporting a video.' }),
              uri: z
                .string()
                .meta({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/users/152184/report'],
                }),
            })
            .meta({ description: 'Information regarding where and how to report a user.' }),
        }),
      })
      .meta({ description: "The user's metadata." }),
    name: z.string().meta({ description: "The user's display name.", examples: ['Vimeo Staff'] }),
    pictures: PictureSchema.meta({ description: 'The active portrait of this user.' }),
    preferences: z
      .object({
        videos: z
          .object({
            privacy: z
              .object({
                add: z
                  .boolean()
                  .meta({
                    description: "Whether other users can add the user's videos.",
                    examples: [true],
                  })
                  .exactOptional(),
                comments: z
                  .enum(['anybody', 'contacts', 'nobody'])
                  .meta({
                    description:
                      "The user's privacy preference for comments:\n\nOption descriptions:\n * `anybody` - Anyone can comment on the user's videos.\n * `contacts` - Only contacts can comment on the user's videos.\n * `nobody` - No one can comment on the user's videos.\n",
                    examples: ['anybody'],
                  })
                  .exactOptional(),
                download: z
                  .boolean()
                  .meta({
                    description: "Whether other users can download the user's videos.",
                    examples: [true],
                  })
                  .exactOptional(),
                embed: z
                  .enum(['private', 'public', 'whitelist'])
                  .meta({
                    description:
                      "The user's privacy preference for embeds:\n\nOption descriptions:\n * `private` - Only the user can embed their own videos.\n * `public` - Anyone can embed the user's videos.\n * `whitelist` - Only those on the whitelist can embed the user's videos.\n",
                    examples: ['private'],
                  })
                  .exactOptional(),
                view: z
                  .enum([
                    'anybody',
                    'contacts',
                    'disable',
                    'nobody',
                    'password',
                    'unlisted',
                    'users',
                  ])
                  .meta({
                    description:
                      "The user's privacy preference for views:\n\nOption descriptions:\n * `anybody` - Anyone can view the user's videos.\n * `contacts` - Only contacts can view the user's videos.\n * `disable` - Views are disabled for the user's videos.\n * `nobody` - No one except the user can view the user's videos.\n * `password` - Only those with the password can view the user's videos.\n * `unlisted` - Anybody can view the user's videos if they have a link.\n * `users` - Only other Vimeo members can view the user's videos.\n",
                    examples: ['anybody'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    resource_key: z
      .string()
      .meta({
        description: "The user's resource key string.",
        examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
      }),
    upload_quota: z
      .object({
        lifetime: z
          .object({
            free: z
              .number()
              .nullable()
              .meta({
                description: 'The number of bytes remaining in your lifetime maximum.',
                examples: [5000000],
              }),
            max: z
              .number()
              .nullable()
              .meta({
                description:
                  'The total number of bytes that you can upload across the lifetime of your account.',
                examples: [5368709120],
              }),
            used: z
              .number()
              .nullable()
              .meta({
                description:
                  "The number of bytes that you've already uploaded against your lifetime limit.",
                examples: [5368704120],
              }),
          })
          .meta({ description: "Information about the user's lifetime upload usage." }),
        periodic: z
          .object({
            free: z
              .number()
              .nullable()
              .meta({
                description:
                  'The number of bytes remaining in your upload quota for the current period.',
                examples: [5000000],
              }),
            max: z
              .number()
              .nullable()
              .meta({
                description: 'The total number of bytes that you can upload per period.',
                examples: [5368709120],
              }),
            reset_date: z
              .string()
              .nullable()
              .meta({
                description: 'The time in ISO 8601 format when your upload quota resets.',
                examples: ['2029-03-13T02:35:13-04:00'],
              }),
            used: z
              .number()
              .nullable()
              .meta({
                description:
                  "The number of bytes that you've already uploaded against your quota in the current period.",
                examples: [5368704120],
              }),
          })
          .meta({ description: "Information about the user's usage for the current period." }),
        space: z
          .object({
            free: z
              .number()
              .meta({
                description: 'The number of bytes remaining in your upload quota.',
                examples: [5000000],
              }),
            max: z
              .number()
              .nullable()
              .meta({
                description: 'The maximum number of bytes allotted to your upload quota.',
                examples: [5368709120],
              }),
            showing: z
              .enum(['lifetime', 'periodic'])
              .meta({
                description:
                  'Whether the values of the upload_quota.space fields are for the lifetime quota or the periodic quota.',
                examples: ['lifetime'],
              }),
            used: z
              .number()
              .meta({
                description: "The number of bytes that you've already uploaded against your quota.",
                examples: [5368704120],
              }),
          })
          .meta({
            description:
              "Information about the user's upload space remaining for the current period.",
          }),
      })
      .meta({
        description:
          'Appears only when the user has upload access and is looking at their own user record.',
      }),
    uri: z
      .string()
      .meta({ description: "The user's canonical relative URI.", examples: ['/users/152184'] }),
    websites: z
      .array(
        z.object({
          description: z
            .string()
            .nullable()
            .meta({
              description: "The website's description.",
              examples: ['Follow us on Twitter!'],
            }),
          link: z
            .string()
            .meta({
              description: 'The URL of the website.',
              examples: ['https://twitter.com/vimeo'],
            }),
          name: z
            .string()
            .nullable()
            .meta({ description: 'The name of the website.', examples: ['Twitter'] }),
        }),
      )
      .meta({ description: "The user's websites." }),
  })
  .meta({ ref: 'user' })

export type User = z.infer<typeof UserSchema>

export const ChannelSchema = z
  .object({
    categories: z
      .array(CategorySchema)
      .meta({
        description:
          'The categories to which this channel belongs as specified by the channel moderators.',
      }),
    created_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the channel was created.',
        examples: ['2007-10-23T17:00:43+00:00'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: "A brief explanation of the channel's content.",
        examples: ['We really love videos, and these are the videos we really, really love.'],
      }),
    header: PictureSchema.meta({
      description: 'The banner that appears by default at the top of the channel page.',
    }),
    link: z
      .string()
      .meta({
        description: 'The URL to access the channel in a browser.',
        examples: ['https://vimeo.com/channels/staffpicks'],
      }),
    metadata: z
      .object({
        connections: z
          .object({
            privacy_users: z
              .object({
                options: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                total: z
                  .number()
                  .meta({
                    description:
                      'The total number of users on this connection. This data requires a bearer token with the `private` scope.',
                    examples: [36],
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/channels/927/privacy/users'],
                  }),
              })
              .meta({
                description:
                  'Information provided to channel moderators about which users they have specifically permitted to access a private channel. This data requires a bearer token with the `private` scope.',
              }),
            users: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of users on this connection.',
                    examples: [794634],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/channels/927/users'],
                  }),
              })
              .meta({
                description: 'Information about the users following or moderating this channel.',
              }),
            videos: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of videos on this connection.',
                    examples: [12448],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/channels/927/videos'],
                  }),
              })
              .meta({ description: 'Information about the videos that belong to this channel.' }),
          })
          .meta({ description: 'A collection of information that is connected to this resource.' }),
        interactions: z
          .object({
            add_moderators: z
              .object({
                options: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/channels/1234/moderators'],
                  }),
              })
              .meta({
                description:
                  'An action indicating that the authenticated user is the owner of the channel and may therefore add other users as channel moderators. This data requires a bearer token with the `private` scope.',
              }),
            add_to: z
              .object({
                options: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/channels/1234/videos/5678'],
                  }),
              })
              .nullable()
              .meta({
                description:
                  'When a channel appears in the context of adding or removing a video from it (`/videos/{video_id}/available_channels`), include information about adding or removing the video. This data requires a bearer token with the `private` scope.',
              }),
            follow: z
              .object({
                added: z
                  .boolean()
                  .meta({
                    description:
                      'Whether the authenticated user has followed this channel. This data requires a bearer token with the `private` scope.',
                    examples: [true],
                  }),
                added_time: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      "The time in ISO 8601 format that the user followed this channel, or the null value if the user hasn't followed the channel. This data requires a bearer token with the `private` scope.",
                    examples: ['2017-05-22T17:50:11+00:00'],
                  }),
                type: z
                  .enum(['moderator', 'subscriber'])
                  .nullable()
                  .meta({
                    description:
                      'Whether the authenticated user is a moderator or subscriber. This data requires a bearer token with the `private` scope.\n\nOption descriptions:\n * `moderator` - The authenticated user is a moderator.\n * `subscriber` - The authenticated user is a subscriber.\n',
                    examples: ['moderator'],
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The URI for following or unfollowing this channel. PUT to this URI to follow the channel, or DELETE to this URI to unfollow the channel. This data requires a bearer token with the `private` scope.',
                    examples: ['/users/1234/channels/927'],
                  }),
              })
              .meta({
                description:
                  'An action indicating if the authenticated user has followed this channel. This data requires a bearer token with the `private` scope.',
              }),
            moderate_videos: z
              .object({
                options: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of HTTP methods allowed on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/channels/1234/videos'],
                  }),
              })
              .meta({
                description:
                  'An action indicating that the authenticated user is a moderator of the channel and may therefore add or remove videos from the channel. This data requires a bearer token with the `private` scope.',
              }),
          })
          .nullable()
          .meta({ description: 'A list of resource URIs related to the channel.' }),
      })
      .meta({ description: 'Metadata about the channel.' }),
    modified_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the album was last modified.',
        examples: ['2018-03-21T22:52:29+00:00'],
      }),
    name: z
      .string()
      .meta({
        description: 'The display name that identifies the channel.',
        examples: ['Vimeo Staff Picks'],
      }),
    pictures: PictureSchema.meta({
      description:
        'The active image for the channel; defaults to the thumbnail of the last video added to the channel.',
    }),
    privacy: z
      .object({
        view: z
          .enum(['anybody', 'moderators', 'users'])
          .meta({
            description:
              'Who can view the channel:\n\nOption descriptions:\n * `anybody` - Anyone can view the channel.\n * `moderators` - Only moderators can view the channel.\n * `users` - Only registered users can view the channel.\n',
            examples: ['anybody'],
          }),
      })
      .meta({ description: 'The privacy settings of the channel.' }),
    resource_key: z
      .string()
      .meta({
        description: 'The channel resource key.',
        examples: ['e5595241643259c658ed6c85ca82985a6341edc7'],
      }),
    tags: z
      .array(TagSchema)
      .meta({ description: 'An array of all tags assigned to this channel.' }),
    uri: z
      .string()
      .meta({
        description: 'The unique identifier to access the channel resource.',
        examples: ['/channels/927'],
      }),
    user: UserSchema.meta({ description: 'The Vimeo user who owns the channel.' }),
  })
  .meta({ ref: 'channel' })

export type Channel = z.infer<typeof ChannelSchema>

export const EmbedSettingsSchema = z
  .object({
    buttons: z
      .object({
        embed: z
          .boolean()
          .meta({
            description:
              'Whether the Embed button appears in the embeddable player for this video.',
            examples: [true],
          }),
        fullscreen: z
          .boolean()
          .meta({
            description:
              'Whether the Fullscreen button appears in the embeddable player for this video.',
            examples: [true],
          }),
        hd: z
          .boolean()
          .meta({
            description: 'Whether the HD button appears in the embeddable player for this video.',
            examples: [true],
          }),
        like: z
          .boolean()
          .meta({
            description: 'Whether the Like button appears in the embeddable player for this video.',
            examples: [true],
          }),
        scaling: z
          .boolean()
          .meta({
            description:
              'Whether the Scaling button appears in the embeddable player for this video.',
            examples: [true],
          }),
        share: z
          .boolean()
          .meta({
            description:
              'Whether the Share button appears in the embeddable player for this video.',
            examples: [true],
          }),
        watchlater: z
          .boolean()
          .meta({
            description:
              'Whether the Watch Later button appears in the embeddable player for this video.',
            examples: [true],
          }),
      })
      .meta({
        description:
          'A collection of information about the buttons that appear on the interface of the embeddable player.',
      }),
    color: z
      .string()
      .meta({
        description:
          'The primary player color, which controls the color of the progress bar, buttons, and more.',
        examples: ['#0a0808'],
      }),
    logos: z
      .object({
        custom: z
          .object({
            active: z
              .boolean()
              .meta({
                description: 'Whether the custom logo appears in the embeddable player.',
                examples: [true],
              }),
            link: z
              .string()
              .meta({
                description: 'The URL that loads upon clicking the custom logo.',
                examples: ['http://example.com'],
              }),
            sticky: z
              .boolean()
              .meta({
                description:
                  'Whether the custom logo appears even when the player interface is hidden.',
                examples: [true],
              }),
          })
          .meta({
            description:
              'A collection of information relating to custom logos in the embeddable player.',
          }),
        vimeo: z
          .boolean()
          .meta({
            description: 'Whether the Vimeo logo appears in the embeddable player for this video.',
            examples: [true],
          }),
      })
      .meta({
        description:
          'A collection of information about the logo in the corner of the embeddable player.',
      }),
    playbar: z
      .boolean()
      .meta({
        description: 'Whether the playbar appears in the embeddable player for this video.',
        examples: [true],
      }),
    speed: z
      .boolean()
      .meta({
        description: 'Whether the speed controls appear in the embeddable player for this video.',
        examples: [true],
      }),
    title: z
      .object({
        name: z
          .enum(['hide', 'show', 'user'])
          .meta({
            description:
              'How the embeddable player handles the video title:\n\nOption descriptions:\n * `hide` - The title is hidden.\n * `show` - The title is shown.\n',
            examples: ['hide'],
          }),
        owner: z
          .enum(['hide', 'show', 'user'])
          .meta({
            description:
              "How the embeddable player handles the video owner's information:\n\nOption descriptions:\n * `hide` - The owner's information is hidden.\n * `show` - The owner's information is shown.\n",
            examples: ['hide'],
          }),
        portrait: z
          .enum(['hide', 'show', 'user'])
          .meta({
            description:
              "How the embeddable player handles the video owner's portrait:\n\nOption descriptions:\n * `hide` - The owner's portrait is hidden\n * `show` - The owner's portrait is shown.\n",
            examples: ['hide'],
          }),
      })
      .meta({
        description: "A collection of information relating to the embeddable player's title bar.",
      }),
    uri: z
      .string()
      .meta({
        description: 'The URI of the embed preset.',
        examples: ['/videos/258684937/presets/12345'],
      })
      .exactOptional(),
    volume: z
      .boolean()
      .meta({
        description: 'Whether the volume controls appear in the embeddable player for this video.',
        examples: [true],
      }),
  })
  .meta({ ref: 'embed-settings' })

export type EmbedSettings = z.infer<typeof EmbedSettingsSchema>

export const ProjectSchema = z
  .object({
    created_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the project was created.',
        examples: ['2017-05-23T14:36:22+00:00'],
      }),
    metadata: z
      .object({
        connections: z
          .object({
            videos: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of videos on this connection.',
                    examples: [12],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/projects/12345/videos'],
                  }),
              })
              .meta({
                description:
                  'A standard connection object indicating how to get all the videos in this project.',
              }),
          })
          .meta({ description: 'A list of resource URIs related to the project.' }),
      })
      .meta({ description: "The project's metadata." }),
    modified_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the project was last modified.',
        examples: ['2017-05-23T14:36:22+00:00'],
      }),
    name: z.string().meta({ description: 'The name of the folder.', examples: ['Rough cuts'] }),
    resource_key: z
      .string()
      .meta({
        description: 'The resource key string of the project.',
        examples: ['dc724af18fbdd4e59189f5fe768a5f8311527050'],
      }),
    uri: z
      .string()
      .meta({ description: 'The URI of the project.', examples: ['/me/projects/12345'] }),
    user: UserSchema.meta({ description: 'The owner of the project.' }),
  })
  .meta({ ref: 'project' })

export type Project = z.infer<typeof ProjectSchema>

export const VideoSchema = z
  .object({
    categories: z
      .array(CategorySchema)
      .meta({ description: 'The categories to which this video belongs.' }),
    content_rating: z.array(z.string()).meta({ description: 'The content ratings of this video.' }),
    context: z
      .object({
        action: z
          .enum(['Added to', 'Appearance by', 'Liked by', 'Uploaded by'])
          .meta({
            description:
              'The contextual action:\n\nOption descriptions:\n * `Added to` - An Added To action.\n * `Appearance by` - An Appearance By action.\n * `Liked by` - A Liked By action.\n * `Uploaded by` - An Unloaded By action.\n',
            examples: ['Added to'],
          }),
        resource: z
          .object({})
          .nullable()
          .meta({
            description:
              'The contextual resource: a user, group, or channel representation, or an object of a tag.',
          }),
        resource_type: z
          .string()
          .meta({ description: 'The contextual resource type.', examples: ['clip'] }),
      })
      .meta({
        description:
          "The context of the video's subscription, if this video is part of a subscription.",
      }),
    created_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the video was created.',
        examples: ['2018-03-05T21:04:47+00:00'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: "A brief explanation of the video's content.",
        examples: ['A celebration of 10 years of Staff Picks.'],
      }),
    duration: z.number().meta({ description: "The video's duration in seconds.", examples: [81] }),
    embed: EmbedSettingsSchema.meta({ description: 'Information about embedding this video.' }),
    height: z.number().meta({ description: "The video's height in pixels.", examples: [1080] }),
    language: z
      .string()
      .nullable()
      .meta({ description: "The video's primary language.", examples: ['en-US'] }),
    last_user_action_event_date: z
      .string()
      .nullable()
      .meta({
        description: 'The time in ISO 8601 format when the user last modified the video.',
        examples: ['2018-03-21T23:08:22+00:00'],
      })
      .exactOptional(),
    license: z
      .enum(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0'])
      .meta({
        description:
          'The [Creative Commons](http://creativecommons.org/licenses/) license used for the video:\n\nOption descriptions:\n * `by` - Attribution\n * `by-nc` - Attribution Non-Commercial\n * `by-nc-nd` - Attribution Non-Commercial No Derivatives\n * `by-nc-sa` - Attribution Non-Commercial Share Alike\n * `by-nd` - Attribution No Derivatives\n * `by-sa` - Attribution Share Alike\n * `cc0` - Public Domain Dedication\n',
        examples: ['by'],
      }),
    link: z
      .string()
      .meta({ description: 'The link to the video.', examples: ['https://vimeo.com/258684937'] }),
    metadata: z
      .object({
        connections: z
          .object({
            available_albums: z
              .object({
                options: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                total: z
                  .number()
                  .meta({
                    description:
                      'The total number of albums on this connection. This data requires a bearer token with the `private` scope.',
                    examples: [14],
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/videos/258684937/videos/available_albums'],
                  }),
              })
              .meta({
                description:
                  'Information about the albums to which this video may be added. This data requires a bearer token with the `private` scope.',
              }),
            available_channels: z
              .object({
                options: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                total: z
                  .number()
                  .meta({
                    description:
                      'The total number of channels on this connection. This data requires a bearer token with the `private` scope.',
                    examples: [14],
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/videos/258684937/videos/available_channels'],
                  }),
              })
              .meta({
                description:
                  'Information about the channels to which this video may be added. This data requires a bearer token with the `private` scope.',
              }),
            comments: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of comments on this connection.',
                    examples: [14],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/videos/258684937/comments'],
                  }),
              })
              .meta({ description: 'Information about the comments on this video.' }),
            credits: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' })
                  .exactOptional(),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of users on this connection.',
                    examples: [4],
                  })
                  .exactOptional(),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/videos/258684937/credits'],
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'Information about the users credited in this video.' }),
            likes: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of likes on this connection.',
                    examples: [230],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/videos/258684937/likes'],
                  }),
              })
              .meta({ description: 'Information about the users who have liked this video.' }),
            ondemand: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                resource_key: z
                  .string()
                  .meta({
                    description: 'The On Demand connection resource key.',
                    examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/ondemand/pages/61326'],
                  }),
              })
              .meta({ description: "Information about this video's ondemand data." }),
            pictures: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods allowed on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'Total number of thumbnails on this connection.',
                    examples: [1],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/videos/258684937/pictures'],
                  }),
              })
              .meta({ description: "Information about this video's thumbnails." }),
            playback: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/videos/258684937/playback'],
                  }),
              })
              .meta({ description: 'The DRM playback status connection for this video.' }),
            recommendations: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods allowed on this URI.' })
                  .exactOptional(),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/videos/258684937/recommendations'],
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'The recommendations for this video.' }),
            related: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods allowed on this URI.' })
                  .exactOptional(),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/videos/258684937?offset=10'],
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'Related content for this video.' }),
            season: z
              .object({
                name: z
                  .string()
                  .meta({ description: 'The name of this season.', examples: ['Season 1'] }),
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/ondemand/pages/61326/season/12345'],
                  }),
              })
              .meta({ description: "Information about the video's season." }),
            texttracks: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of text tracks on this connection.',
                    examples: [2],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/videos/258684937/texttracks'],
                  }),
              })
              .meta({ description: "Information about this video's text tracks." }),
            trailer: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                resource_key: z
                  .string()
                  .meta({
                    description: 'The trailer connection resource key.',
                    examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/ondemand/pages/61326/videos/12345'],
                  }),
              })
              .meta({ description: "Information about this video's VOD trailer." }),
            users_with_access: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of users on this connection.',
                    examples: [8],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/videos/258684937/privacy/users'],
                  }),
              })
              .meta({
                description:
                  'Information about the user privacy of this video, if the video privacy is `users`.',
              }),
            versions: z
              .object({
                current_uri: z
                  .string()
                  .meta({
                    description: 'The URI of the current version of the video.',
                    examples: ['/videos/258684937/versions/12345'],
                  })
                  .exactOptional(),
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                resource_key: z
                  .string()
                  .meta({
                    description: 'The resource key string of the current version of the video.',
                    examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
                  })
                  .exactOptional(),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of versions on this connection.',
                    examples: [3],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/videos/258684937/versions'],
                  }),
              })
              .meta({ description: 'Information about the versions of this video.' }),
          })
          .meta({ description: 'A list of resource URIs related to the video.' }),
        interactions: z
          .object({
            buy: z
              .object({
                currency: z
                  .string()
                  .nullable()
                  .meta({
                    description: "The currency code for the current user's region.",
                    examples: ['USD'],
                  }),
                display_price: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Formatted price to display to buy an On Demand video.',
                    examples: ['5.99'],
                  }),
                download: z
                  .enum(['available', 'purchased', 'restricted', 'unavailable'])
                  .meta({
                    description:
                      "The user's download access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for download.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to download the video.\n * `unavailable` - The video isn't available for download.\n",
                    examples: ['available'],
                  }),
                drm: z
                  .boolean()
                  .meta({ description: 'Whether the video has DRM.', examples: [true] }),
                link: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'The URL to buy the On Demand video on Vimeo.',
                    examples: ['https://vimeo.com/ondemand/darbyforever'],
                  }),
                price: z
                  .number()
                  .nullable()
                  .meta({
                    description: 'The numeric value of the price for buying the On Demand video.',
                    examples: [5.99],
                  }),
                purchase_time: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The time in ISO 8601 format when the On Demand video was purchased.',
                    examples: ['2018-03-05T21:04:47+00:00'],
                  }),
                stream: z
                  .enum(['available', 'purchased', 'restricted', 'unavailable'])
                  .meta({
                    description:
                      "The user's streaming access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for streaming.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to stream the video.\n * `unavailable` - The video isn't available for streaming\n",
                    examples: ['available'],
                  }),
                uri: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'The product URI to purchase the On Demand video.',
                    examples: ['/ondemand/pages/61326/products/12345'],
                  }),
              })
              .nullable()
              .meta({ description: 'The Buy interaction for a On Demand video.' }),
            channel: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                uri: z
                  .string()
                  .meta({ description: 'The API URI that resolves to the connection data.' }),
              })
              .nullable()
              .meta({
                description:
                  'When a video is referenced by a channel URI, if the user is a moderator of the channel, include information about removing the video from the channel.',
              }),
            like: z
              .object({
                added: z
                  .boolean()
                  .meta({ description: 'Whether the user has liked the video.', examples: [true] }),
                added_time: z
                  .string()
                  .meta({
                    description: 'The time in ISO 8601 format when the user liked the video.',
                  }),
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                uri: z
                  .string()
                  .meta({ description: 'The API URI that resolves to the connection data.' }),
              })
              .meta({
                description:
                  'Information about whether the authenticated user has liked this video.',
              }),
            rent: z
              .object({
                currency: z
                  .string()
                  .nullable()
                  .meta({
                    description: "The currency code for the current user's region.",
                    examples: ['USD'],
                  }),
                display_price: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Formatted price to display to rent an On Demand video.',
                    examples: ['5.99'],
                  }),
                drm: z
                  .boolean()
                  .meta({ description: 'Whether the video has DRM.', examples: [true] }),
                expires_time: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The time in ISO 8601 format when the rental period for the video expires.',
                    examples: ['2018-03-05T21:04:47+00:00'],
                  }),
                link: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'The URL to rent the On Demand video on Vimeo.',
                    examples: ['https://vimeo.com/ondemand/darbyforever'],
                  }),
                price: z
                  .number()
                  .nullable()
                  .meta({
                    description: 'The numeric value of the price for buying the On Demand video.',
                    examples: [5.99],
                  }),
                purchase_time: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'The time in ISO 8601 format when the On Demand video was rented.',
                    examples: ['2018-09-16T09:02:40+00:00'],
                  }),
                stream: z
                  .enum(['available', 'purchased', 'restricted', 'unavailable'])
                  .meta({
                    description:
                      "The user's streaming access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for streaming.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to stream the video.\n * `unavailable` - The video isn't available for streaming.\n",
                    examples: ['available'],
                  }),
                uri: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'The product URI to rent the On Demand video.',
                    examples: ['/ondemand/pages/61326/products/12345'],
                  }),
              })
              .nullable()
              .meta({ description: 'The Rent interaction for an On Demand video.' }),
            report: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                reason: z
                  .array(z.string())
                  .meta({ description: 'A list of valid reasons for reporting a video.' }),
                uri: z
                  .string()
                  .meta({ description: 'The API URI that resolves to the connection data.' }),
              })
              .meta({ description: 'Information about where and how to report a video.' }),
            subscribe: z
              .object({
                drm: z
                  .boolean()
                  .meta({ description: 'Whether the video has DRM.', examples: [true] })
                  .exactOptional(),
                expires_time: z
                  .string()
                  .meta({
                    description: 'The time in ISO 8601 format when the subscription expires.',
                    examples: ['2018-03-05T21:04:47+00:00'],
                  })
                  .exactOptional(),
                purchase_time: z
                  .string()
                  .meta({
                    description: 'The tine in ISO 8601 format when the subscription was purchased.',
                    examples: ['2018-03-02T21:04:47+00:00'],
                  })
                  .exactOptional(),
                stream: z
                  .string()
                  .meta({ description: 'The stream type.', examples: ['purchased'] })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'Subscription information for an On Demand video.' })
              .exactOptional(),
            watched: z
              .object({
                added: z
                  .boolean()
                  .meta({
                    description: 'Whether the user has watched the video.',
                    examples: [true],
                  }),
                added_time: z
                  .string()
                  .meta({
                    description: 'The time in ISO 8601 format when the user watched the video.',
                  }),
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                uri: z
                  .string()
                  .meta({ description: 'The API URI that resolves to the connection data.' }),
              })
              .meta({
                description:
                  "Information about removing this video from the user's list of watched videos.",
              }),
            watchlater: z
              .object({
                added: z
                  .boolean()
                  .meta({
                    description: 'Whether the user has added the video to their Watch later list.',
                    examples: [true],
                  }),
                added_time: z
                  .string()
                  .meta({
                    description:
                      'The time in ISO 8601 format when the user added the video to their Watch Later list.',
                  }),
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                uri: z
                  .string()
                  .meta({ description: 'The API URI that resolves to the connection data.' }),
              })
              .meta({
                description:
                  "Information about whether this video appears on the authenticated user's Watch Later list.",
              }),
          })
          .meta({ description: 'A list of resource URIs related to the video.' }),
      })
      .meta({ description: "The video's metadata." }),
    modified_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the video metadata was last modified.',
        examples: ['2018-09-16T09:02:40+00:00'],
      }),
    name: z
      .string()
      .meta({
        description: "The video's title.",
        examples: ['Celebrating 10 Years of Staff Picks'],
      }),
    parent_folder: ProjectSchema.nullable()
      .meta({ description: 'Information about the folder that contains this video.' })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'The privacy-enabled password to watch this video. Only users can see their own video passwords. This data requires a bearer token with the `private` scope.',
        examples: ['hunter1'],
      })
      .exactOptional(),
    pictures: PictureSchema.meta({ description: 'The active picture for this video.' }),
    privacy: z
      .object({
        add: z
          .boolean()
          .meta({
            description: 'Whether the video can be added to collections.',
            examples: [true],
          }),
        comments: z
          .enum(['anybody', 'contacts', 'nobody'])
          .meta({
            description:
              'Who can comment on the video:\n\nOption descriptions:\n * `anybody` - Anyone can comment on the video.\n * `contacts` - Only contacts can comment on the video.\n * `nobody` - No one can comment on the video.\n',
            examples: ['anybody'],
          }),
        download: z
          .boolean()
          .meta({ description: "The video's download permission setting.", examples: [true] }),
        embed: z
          .enum(['private', 'public'])
          .meta({
            description:
              "The video's embed permission setting:\n\nOption descriptions:\n * `private` - The video is private.\n * `public` - Anyone can embed the video.\n",
            examples: ['private'],
          }),
        view: z
          .enum(['anybody', 'contacts', 'disable', 'nobody', 'password', 'unlisted', 'users'])
          .meta({
            description:
              "The general privacy setting for the video:\n\nOption descriptions:\n * `anybody` - Anyone can view the video.\n * `contacts` - Only contacts can view the video.\n * `disable` - Hide from vimeo\n * `nobody` - No one besides the owner can view the video.\n * `password` - Anyone with the video's password can view the video.\n * `unlisted` - Not searchable from vimeo.com\n * `users` - Only people with a Vimeo account can view the video.\n",
            examples: ['anybody'],
          }),
      })
      .meta({ description: "The video's privacy setting." }),
    release_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the video was released.',
        examples: ['2018-03-05T21:04:47+00:00'],
      }),
    resource_key: z
      .string()
      .meta({
        description: 'The resource key string of the video.',
        examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
      }),
    spatial: z
      .object({
        director_timeline: z
          .array(
            z.object({
              pitch: z
                .number()
                .meta({
                  description: 'The director timeline pitch, from -90 (minimum) to 90 (maximum).',
                  examples: [70],
                })
                .exactOptional(),
              roll: z
                .number()
                .meta({ description: 'The director timeline roll.', examples: [0] })
                .exactOptional(),
              time_code: z
                .number()
                .meta({ description: 'The director timeline time code.', examples: [300] })
                .exactOptional(),
              yaw: z
                .number()
                .meta({
                  description: 'The director timeline yaw, from 0 (minimum) to 360 (maximum).',
                  examples: [125],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: '360 director timeline.' }),
        field_of_view: z
          .number()
          .nullable()
          .meta({
            description:
              'The 360 field of view, from 30 (minimum) to 90 (maximum). The default is 50.',
            examples: [50],
          }),
        projection: z
          .enum(['cubical', 'cylindrical', 'dome', 'equirectangular', 'pyramid'])
          .nullable()
          .meta({
            description:
              'The 360 spatial projection:\n\nOption descriptions:\n * `cubical` - The spatial projection is cubical.\n * `cylindrical` - The spatial projection is cylindrical.\n * `dome` - The spatial projection is dome-shaped.\n * `equirectangular` - The spatial projection is equirectangular.\n * `pyramid` - The spatial projection is pyramid-shaped.\n',
            examples: ['cubical'],
          }),
        stereo_format: z
          .enum(['left-right', 'mono', 'top-bottom'])
          .nullable()
          .meta({
            description:
              'The 360 stereo format:\n\nOption descriptions:\n * `left-right` - The stereo format is left-right.\n * `mono` - The audio is monaural.\n * `top-bottom` - The stereo format is top-bottom.\n',
            examples: ['left-right'],
          }),
      })
      .meta({ description: '360 spatial data.' }),
    stats: z
      .object({
        plays: z
          .number()
          .nullable()
          .meta({
            description: 'The current total number of times that the video has been played.',
            examples: [20],
          }),
      })
      .meta({ description: 'A collection of stats associated with this video.' }),
    status: z
      .enum([
        'available',
        'quota_exceeded',
        'total_cap_exceeded',
        'transcode_starting',
        'transcoding',
        'transcoding_error',
        'unavailable',
        'uploading',
        'uploading_error',
      ])
      .nullable()
      .meta({
        description:
          "The status code for the availability of the video. This field is deprecated in favor of `upload` and `transcode`.\n\nOption descriptions:\n * `available` - The video is available.\n * `quota_exceeded` - The user's quota is exceeded with this video.\n * `total_cap_exceeded` - The user has exceeded their total cap with this video.\n * `transcode_starting` - Transcoding is beginning for the video.\n * `transcoding` - Transcoding is underway for the video.\n * `transcoding_error` - There was an error in transcoding the video.\n * `unavailable` - The video is unavailable.\n * `uploading` - The video is being uploaded.\n * `uploading_error` - There was an error in uploading the video.\n",
        examples: ['available'],
      }),
    tags: z.array(TagSchema).meta({ description: 'An array of all tags assigned to this video.' }),
    transcode: z
      .object({
        status: z
          .enum(['complete', 'error', 'in_progress'])
          .meta({
            description: "Status code for this video's availability.",
            examples: ['complete'],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'The transcode information for a video upload.' }),
    type: z
      .enum(['live', 'stock', 'video'])
      .meta({
        description:
          'The type of the video.\n\nOption descriptions:\n * `live` - The video is or was a live event.\n * `stock` - The video is a Vimeo Stock video.\n * `video` - The video is a standard Vimeo video.\n',
        examples: ['video'],
      }),
    upload: z
      .object({
        approach: z
          .enum(['post', 'pull', 'streaming', 'tus'])
          .meta({ description: 'The approach for uploading the video.', examples: ['post'] })
          .exactOptional(),
        complete_uri: z
          .string()
          .meta({ description: 'The URI for completing the upload.' })
          .exactOptional(),
        form: z
          .string()
          .meta({ description: 'The HTML form for uploading a video through the post approach.' })
          .exactOptional(),
        link: z
          .string()
          .meta({ description: 'The link of the video to capture through the pull approach.' })
          .exactOptional(),
        redirect_url: z
          .string()
          .meta({ description: 'The redirect URL for the upload app.' })
          .exactOptional(),
        size: z
          .number()
          .meta({ description: 'The file size in bytes of the uploaded video.', examples: [60000] })
          .exactOptional(),
        status: z
          .enum(['complete', 'error', 'in_progress'])
          .meta({
            description:
              'The status code for the availability of the uploaded video:\n\nOption descriptions:\n * `complete` - The upload is complete.\n * `error` - The upload ended with an error.\n * `in_progress` - The upload is underway.\n',
            examples: ['complete'],
          }),
        upload_link: z
          .string()
          .meta({ description: 'The link for sending video file data.' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'The upload information for this video.' }),
    uri: z
      .string()
      .meta({
        description: "The video's canonical relative URI.",
        examples: ['/videos/258684937'],
      }),
    user: UserSchema.nullable().meta({ description: 'The video owner.' }),
    width: z.number().meta({ description: "The video's width in pixels.", examples: [1920] }),
  })
  .meta({ ref: 'video' })

export type Video = z.infer<typeof VideoSchema>

export const GroupSchema = z
  .object({
    created_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the group was created.',
        examples: ['2008-07-05T14:52:43+00:00'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: "The group's description.",
        examples: [
          'Want to participate in our weekly Challenges? Join the Group to receive messages and new Challenges!',
        ],
      }),
    link: z
      .string()
      .meta({
        description: 'The link to the group.',
        examples: ['https://vimeo.com/groups/weekendchallenge'],
      }),
    metadata: z
      .object({
        connections: z
          .object({
            users: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of users on this connection.',
                    examples: [25798],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/groups/1108/users'],
                  }),
              })
              .meta({ description: 'Information about the members or moderators of this group.' }),
            videos: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of videos on this connection.',
                    examples: [7252],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/groups/1108/videos'],
                  }),
              })
              .meta({ description: 'Information about the videos contained within this group.' }),
          })
          .meta({ description: 'A collection of information that is connected to this resource.' }),
        interactions: z
          .object({
            join: z
              .object({
                added: z
                  .boolean()
                  .meta({
                    description:
                      'Whether the authenticated user has followed this group. This data requires a bearer token with the `private` scope.',
                    examples: [true],
                  }),
                added_time: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The time in ISO 8601 format when the user joined this group. This data requires a bearer token with the `private` scope.',
                  }),
                title: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      "The user's title, or the null value if not applicable. This data requires a bearer token with the `private` scope.",
                    examples: ['Vimeo Staff'],
                  }),
                type: z
                  .enum(['member', 'moderator'])
                  .nullable()
                  .meta({
                    description:
                      'Whether the authenticated user is a moderator or subscriber. This data requires a bearer token with the `private` scope.\n\nOption descriptions:\n * `member` - The authenticated user is a member.\n * `moderator` - The authenticated user is a moderator.\n',
                    examples: ['member'],
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The URI for following. PUT to this URI to follow, or DELETE to this URI to unfollow. This data requires a bearer token with the `private` scope.',
                    examples: ['/users/152184/groups/1108'],
                  }),
              })
              .meta({
                description:
                  'An action indicating that someone has joined the group. This data requires a bearer token with the `private` scope.',
              }),
          })
          .meta({
            description:
              'User actions that have involved the group. This data requires a bearer token with the `private` scope.',
          }),
      })
      .meta({ description: 'Metadata about the group.' }),
    modified_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the group was last modified.',
        examples: ['2018-09-16T15:41:45+00:00'],
      }),
    name: z
      .string()
      .meta({ description: "The group's display name.", examples: ['Vimeo Weekend Challenge'] }),
    pictures: PictureSchema.meta({ description: 'The active picture for this group.' }),
    privacy: z
      .object({
        comment: z
          .enum(['all', 'members'])
          .meta({
            description:
              'Who can comment on the group:\n\nOption descriptions:\n * `all` - Anyone can comment on the group.\n * `members` - Only members can comment on the group.\n',
            examples: ['all'],
          }),
        invite: z
          .enum(['all', 'members'])
          .meta({
            description:
              'Who can invite new members to the group:\n\nOption descriptions:\n * `all` - Anyone can invite new members to join.\n * `members` - Only group members can invite new members to join.\n',
            examples: ['all'],
          }),
        join: z
          .enum(['anybody', 'members'])
          .meta({
            description:
              'Who can join the group:\n\nOption descriptions:\n * `anybody` - Anyone can join the group.\n * `members` - Only people with a Vimeo account can join the group.\n',
            examples: ['anybody'],
          }),
        videos: z
          .enum(['all', 'members'])
          .meta({
            description:
              'Who can add videos to the group:\n\nOption descriptions:\n * `all` - Anyone can add videos to the group.\n * `members` - Only group members can add videos to the group.\n',
            examples: ['all'],
          }),
        view: z
          .enum(['anybody', 'members'])
          .meta({
            description:
              'Who can view the group:\n\nOption descriptions:\n * `anybody` - Anyone can view the group.\n * `members` - Only group members can view the group.\n',
            examples: ['anybody'],
          }),
      })
      .meta({ description: "The group's privacy settings." }),
    resource_key: z
      .string()
      .meta({
        description: 'The resource key of the group.',
        examples: ['dc724af18fbdd4e59189f5fe768a5f8311527050'],
      }),
    uri: z
      .string()
      .meta({
        description: 'The canonical relative URI of this group.',
        examples: ['/groups/1108'],
      }),
    user: UserSchema.nullable().meta({ description: 'The owner of the group.' }).exactOptional(),
  })
  .meta({ ref: 'group' })

export type Group = z.infer<typeof GroupSchema>

export const Activity31Schema = z
  .object({
    category: CategorySchema.meta({
      description:
        'The category that this event occurred for. This will be preset for only "category" activity types.',
    }).exactOptional(),
    channel: ChannelSchema.meta({
      description:
        'The channel that this event occurred for. This will be present for only "channel" activity types.',
    }).exactOptional(),
    clip: VideoSchema.meta({ description: 'Video associated with ths activity.' }),
    group: GroupSchema.meta({
      description:
        'The group that this event occurred for. This will be present for only "group" activity types.',
    }).exactOptional(),
    metadata: z
      .object({
        connections: z
          .object({
            related: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/activities?offset=20'],
                  }),
              })
              .nullable()
              .meta({ description: 'Related content for this activity.' }),
          })
          .meta({ description: 'A list of resource URIs related to the activity.' }),
      })
      .meta({ description: "The activity's metadata." }),
    tag: TagSchema.meta({
      description:
        'The tag that this event occurred for. This will be present for only "tag" activity types.',
    }).exactOptional(),
    time: z
      .string()
      .meta({
        description: 'Time that the event occurred.',
        examples: ['2017-05-17T17:46:09+00:00'],
      }),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Activity type', examples: ['appearance'] }),
    user: UserSchema.meta({
      description:
        'The user that this event occurred for. This will be present for "like", "appearance", and "share" activity types.',
    }).exactOptional(),
  })
  .meta({ ref: 'activity-3-1' })

export type Activity31 = z.infer<typeof Activity31Schema>

export const AlbumSchema = z
  .object({
    allow_continuous_play: z
      .boolean()
      .meta({ description: 'Whether an album should allow continuous play.', examples: [true] }),
    allow_downloads: z
      .boolean()
      .meta({ description: 'Whether an album should allow downloads.', examples: [true] }),
    allow_share: z
      .boolean()
      .meta({ description: 'Whether an album should allow sharing.', examples: [true] }),
    autoplay: z
      .boolean()
      .meta({
        description:
          "Whether to start playback of the next video in the album's embedded playlist immediately after the previous video finishes.",
        examples: [true],
      }),
    brand_color: z
      .string()
      .nullable()
      .meta({
        description:
          'Hexadecimal color code for the decorative color. For example, album videos use this color for player buttons.',
        examples: ['ff66ee'],
      }),
    created_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format that the album was created.',
        examples: ['2015-12-17T21:32:44+00:00'],
      }),
    custom_logo: PictureSchema.nullable().meta({ description: 'The custom logo for this album.' }),
    description: z
      .string()
      .nullable()
      .meta({
        description: "A brief description of the album's content.",
        examples: ['Vimeo holiday videos!'],
      }),
    domain: z
      .string()
      .nullable()
      .meta({
        description: 'The custom domain a user has selected for their album.',
        examples: ['mycustomdomain.com'],
      }),
    duration: z
      .number()
      .meta({
        description: 'The total duration in seconds of all the videos in the album.',
        examples: [1163],
      }),
    embed: z
      .object({
        html: z
          .string()
          .nullable()
          .meta({
            description:
              "The responsive HTML code to embed the playlist on a website. This is present only when `privacy.view` isn't password and when the album has embeddable videos.",
          }),
      })
      .meta({ description: 'Embed data for the album.' }),
    embed_brand_color: z
      .boolean()
      .nullable()
      .meta({
        description:
          "Whether to show the album's custom brand color in the player of the album's embedded playlist.",
        examples: [true],
      }),
    embed_custom_logo: z
      .boolean()
      .nullable()
      .meta({
        description:
          "Whether to show the album's custom logo in the player of the album's embedded playlist.",
        examples: [true],
      }),
    hide_nav: z
      .boolean()
      .meta({
        description: 'Whether to hide the Vimeo navigation when viewing the album.',
        examples: [true],
      }),
    hide_vimeo_logo: z
      .boolean()
      .nullable()
      .meta({
        description:
          "Whether to hide the Vimeo logo in the player of the album's embedded playlist.",
        examples: [true],
      }),
    layout: z
      .enum(['grid', 'player'])
      .meta({ description: "The album's layout preference", examples: ['grid'] }),
    link: z
      .string()
      .meta({
        description: 'The URL to access the album.',
        examples: ['https://vimeo.com/album/Vimeo Holiday Videos!'],
      }),
    loop: z
      .boolean()
      .meta({
        description:
          'Whether automatic playback will restart at the top of the embedded playlist after reaching the end of the last video in the playlist.',
        examples: [true],
      }),
    metadata: z
      .object({
        connections: z
          .object({
            videos: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of the HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of videos on this connection.',
                    examples: [6],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/albums/3706071/videos'],
                  }),
              })
              .meta({ description: 'Information about the videos that belong to this album.' }),
          })
          .meta({ description: 'A collection of information that is connected to this resource.' }),
        interactions: z
          .object({
            add_custom_thumbnails: z
              .object({
                options: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/users/123456/albums/654321/custom_thumbnails'],
                  }),
              })
              .meta({
                description:
                  'An action indicating that the authenticated user is an admin of the album and may therefore add custom thumbnails. This data requires a bearer token with the `private` scope.',
              }),
            add_logos: z
              .object({
                options: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/users/123456/albums/654321/logos'],
                  }),
              })
              .meta({
                description:
                  'An action indicating that the authenticated user is an admin of the album and may therefore add custom logos. This data requires a bearer token with the `private` scope.',
              }),
            add_to: z
              .object({
                options: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/albums/1234/videos/5678'],
                  }),
              })
              .nullable()
              .meta({
                description:
                  'Information about adding or removing a video from the album. This data requires a bearer token with the `private` scope.',
              }),
            add_videos: z
              .object({
                options: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of HTTP methods allowed on this URI. This data requires a bearer token with the `private` scope.',
                  }),
                uri: z
                  .string()
                  .meta({
                    description:
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    examples: ['/users/123456/albums/654321/videos'],
                  }),
              })
              .meta({
                description:
                  'An action indicating that the authenticated user is an admin of the album and may therefore add videos. This data requires a bearer token with the `private` scope.',
              }),
          })
          .nullable()
          .meta({ description: 'A list of resource URIs related to the album.' }),
      })
      .meta({ description: 'Metadata about the album.' }),
    modified_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the album was last modified.',
        examples: ['2018-02-06T21:24:17+00:00'],
      }),
    name: z
      .string()
      .meta({ description: "The album's display name.", examples: ['Vimeo Holiday Videos!'] }),
    pictures: PictureSchema.meta({
      description:
        'The active image for the album; defaults to the thumbnail of the last video added to the album.',
    }),
    privacy: z
      .object({
        password: z
          .string()
          .meta({
            description:
              'The privacy-enabled password to see this album. Present only when `privacy.view` is `password`.',
            examples: ['hunter1'],
          })
          .exactOptional(),
        view: z
          .enum(['anybody', 'embed_only', 'password'])
          .meta({
            description:
              'Who can view the album:\n\nOption descriptions:\n * `anybody` - Anyone can view the album.\n * `embed_only` - Only owner can see album, can be embedded off-site\n * `password` - Only those with the password can view the album.\n',
            examples: ['anybody'],
          }),
      })
      .meta({ description: 'The privacy settings of the album.' }),
    resource_key: z
      .string()
      .meta({
        description: 'The album resource key.',
        examples: ['e5595241643259c658ed6c85ca82985a6341edc7'],
      }),
    review_mode: z
      .boolean()
      .meta({
        description: 'Whether album videos should use the review mode URL.',
        examples: [true],
      }),
    share_link: z.string().meta({ description: 'The URL to share the showcase.' }),
    sort: z
      .enum([
        'added_first',
        'added_last',
        'alphabetical',
        'arranged',
        'comments',
        'likes',
        'newest',
        'oldest',
        'plays',
      ])
      .meta({ description: 'Sort type of the album.', examples: ['added_first'] }),
    theme: z
      .enum(['dark', 'standard'])
      .meta({ description: "The album's color theme preference", examples: ['dark'] }),
    uri: z.string().meta({ description: "The album's URI.", examples: ['/albums/3706071'] }),
    url: z
      .string()
      .nullable()
      .meta({
        description: 'The custom Vimeo URL a user has selected for their album.',
        examples: ['my-custom-url'],
      }),
    use_custom_domain: z
      .boolean()
      .meta({
        description: 'Whether the user has opted in to use a custom domain for their album.',
        examples: [false],
      }),
    user: UserSchema.meta({ description: 'The owner of the album.' }),
    web_brand_color: z
      .boolean()
      .meta({
        description: 'Whether an album should show the brand color in the web layout.',
        examples: [true],
      }),
    web_custom_logo: z
      .boolean()
      .meta({
        description: "Whether an album's custom logo should be shown in the web layout.",
        examples: [true],
      }),
  })
  .meta({ ref: 'album' })

export type Album = z.infer<typeof AlbumSchema>

export const ApiAppSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the API app.', examples: ['Vimeo Android'] }),
    uri: z
      .string()
      .meta({ description: 'The canonical URI of the API app.', examples: ['/apps/12345'] }),
  })
  .meta({ ref: 'api-app' })

export type ApiApp = z.infer<typeof ApiAppSchema>

export const AuthSchema = z
  .object({
    access_token: z
      .string()
      .meta({
        description: 'The access token string.',
        examples: ['01019a4a62aec63db077317ab7bb429db75652401e'],
      }),
    app: ApiAppSchema.meta({ description: 'The API application associated with the token.' }),
    expires_on: z
      .string()
      .meta({ description: 'The date and time that the token expires.', examples: ['1495048954'] })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description: 'The refresh token string.',
        examples: ['3d3bc8a9cb7debfd01b270e419b2d265983362f9'],
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description: 'The scope or scopes that the token supports.',
        examples: ['private create edit upload public'],
      }),
    token_type: z
      .literal('bearer')
      .meta({
        description:
          'The token type:\n\nOption descriptions:\n * `bearer` - The token is of the `bearer` type.\n',
        examples: ['bearer'],
      }),
    user: UserSchema.meta({ description: 'The user associated with the token.' }).exactOptional(),
  })
  .meta({ ref: 'auth' })

export type Auth = z.infer<typeof AuthSchema>

export const AuthErrorSchema = z
  .object({
    error: z.string().meta({ description: 'The name of the error.', examples: ['server_error'] }),
    error_description: z
      .string()
      .meta({
        description: 'The description of the error.',
        examples: ["An error has occurred on Vimeo's servers. Please try again."],
      }),
  })
  .meta({ ref: 'auth-error' })

export type AuthError = z.infer<typeof AuthErrorSchema>

export const CommentSchema = z
  .object({
    created_on: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the comment was posted.',
        examples: ['2018-03-05T21:04:47+00:00'],
      }),
    metadata: z.object({
      connections: z.object({
        replies: z
          .object({
            options: z
              .array(z.string())
              .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
            total: z
              .number()
              .meta({
                description: 'The total number of replies on this connection.',
                examples: [42],
              }),
            uri: z
              .string()
              .meta({
                description: 'The API URI that resolves to the connection data.',
                examples: ['/videos/258684937/comments/12345/replies'],
              }),
          })
          .meta({ description: "Information about this comment's replies." }),
      }),
    }),
    resource_key: z
      .string()
      .meta({
        description: 'The resource key string for the comment.',
        examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
      }),
    text: z
      .string()
      .meta({ description: 'The content of the comment.', examples: ['I love this!'] }),
    type: z
      .literal('video')
      .meta({
        description:
          'The Vimeo content to which the comment relates:\n\nOption descriptions:\n * `video` - The comment is about a video.\n',
        examples: ['video'],
      }),
    uri: z
      .string()
      .meta({
        description: 'The unique identifier to access the comment resource.',
        examples: ['/videos/258684937/comments/12345'],
      }),
    user: UserSchema.nullable().meta({ description: 'The user who posted the comment.' }),
  })
  .meta({ ref: 'comment' })

export type Comment = z.infer<typeof CommentSchema>

export const ContentRatingSchema = z
  .object({
    code: z
      .enum(['drugs', 'language', 'nudity', 'safe', 'unrated', 'violence'])
      .meta({
        description:
          'The code that uniquely identifies this content rating:\n\nOption descriptions:\n * `drugs` - Drug or alcohol use.\n * `language` - Profanity or sexually suggestive content.\n * `nudity` - Nudity.\n * `safe` - Suitable for all audiences.\n * `unrated` - No rating.\n * `violence` - Violent or graphic content.\n',
        examples: ['violence'],
      }),
    name: z
      .string()
      .meta({ description: 'The description of this content rating.', examples: ['Violence'] }),
    uri: z
      .string()
      .nullable()
      .meta({
        description: 'The canonical relative URI of the content rating.',
        examples: ['/contentrating/violence'],
      }),
  })
  .meta({ ref: 'content-rating' })

export type ContentRating = z.infer<typeof ContentRatingSchema>

export const CreativeCommonsSchema = z
  .object({
    code: z
      .enum(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0'])
      .meta({
        description:
          'The code that uniquely identifies this Creative Commons license:\n\nOption descriptions:\n * `by` - Attribution\n * `by-nc` - Attribution Non-Commercial\n * `by-nc-nd` - Attribution Non-Commercial No Derivatives\n * `by-nc-sa` - Attribution Non-Commercial Share Alike\n * `by-nd` - Attribution No Derivatives\n * `by-sa` - Attribution Share Alike\n * `cc0` - Public Domain Dedication\n',
        examples: ['by-sa'],
      }),
    name: z
      .string()
      .meta({
        description: 'The description of this Creative Commons license.',
        examples: ['Attribution Share Alike'],
      }),
    uri: z
      .string()
      .nullable()
      .meta({
        description: 'The canonical relative URI of the Creative Commons license.',
        examples: ['/creativecommons/by-sa'],
      }),
  })
  .meta({ ref: 'creative-commons' })

export type CreativeCommons = z.infer<typeof CreativeCommonsSchema>

export const CreditSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the person credited.', examples: ['Sam Doe'] }),
    role: z
      .string()
      .meta({
        description:
          'The character that this person portrayed, or the job that this person performed.',
        examples: ['Themselves'],
      }),
    uri: z
      .string()
      .meta({
        description: 'The unique identifier to access the credits resource.',
        examples: ['/videos/258684937/credits/1234'],
      }),
    user: UserSchema.meta({
      description: 'The Vimeo user associated with this credit.',
    }).exactOptional(),
    video: VideoSchema.meta({
      description: 'The video associated with this credit.',
    }).exactOptional(),
  })
  .meta({ ref: 'credit' })

export type Credit = z.infer<typeof CreditSchema>

export const DomainSchema = z
  .object({
    allow_hd: z
      .boolean()
      .meta({ description: 'Whether to permit HD embeds on this domain.', examples: [true] }),
    domain: z.string().meta({ description: 'The domain name.', examples: ['example.com'] }),
    uri: z
      .string()
      .meta({
        description: 'The URI of the domain.',
        examples: ['/videos/258684937/privacy/domains/example.com'],
      }),
  })
  .meta({ ref: 'domain' })

export type Domain = z.infer<typeof DomainSchema>

export const EndpointSchema = z
  .object({
    methods: z
      .array(z.string())
      .meta({ description: 'All HTTP methods permitted on this endpoint.' }),
    path: z
      .string()
      .meta({
        description:
          'The path section of the URL, which, when appended to the API host `https:///api.vimeo.com`, builds a full API endpoint.',
        examples: ['/me'],
      }),
  })
  .meta({ ref: 'endpoint' })

export type Endpoint = z.infer<typeof EndpointSchema>

export const ErrorSchema = z
  .object({
    developer_message: z
      .string()
      .meta({
        description: 'The error message that developers receive.',
        examples: ['The specified resource does not exist.'],
      }),
    error: z
      .string()
      .meta({
        description: 'The error message that non-developer users receive.',
        examples: ['Something strange occurred. Please try again.'],
      }),
    error_code: z.number().meta({ description: 'The error code.', examples: [5000] }),
    link: z.string().meta({ description: 'A link to more information about the error.' }),
  })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const LanguageSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The code that represents this language.', examples: ['en-US'] }),
    name: z
      .string()
      .meta({ description: 'The name of the language.', examples: ['English (United States)'] }),
  })
  .meta({ ref: 'language' })

export type Language = z.infer<typeof LanguageSchema>

export const LegacyErrorSchema = z
  .object({
    error: z
      .string()
      .meta({
        description: 'User-friendly error message',
        examples: ['Something strange occurred. Please try again.'],
      }),
  })
  .meta({ ref: 'legacy-error' })

export type LegacyError = z.infer<typeof LegacyErrorSchema>

export const OnDemandGenreSchema = z
  .object({
    canonical: z
      .string()
      .meta({ description: 'The canonical name or URL slug of the genre.', examples: ['horror'] }),
    interactions: z.object({
      page: z
        .object({
          added: z
            .boolean()
            .meta({ description: 'Whether this On Demand genre was added.', examples: [true] }),
          options: z
            .array(z.string())
            .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
          uri: z
            .string()
            .meta({
              description: 'The URI to access the On Demand page.',
              examples: ['/ondemand/genres/horror/pages/12345'],
            }),
        })
        .meta({ description: 'Interactions for On Demand pages that are in this genre.' }),
    }),
    link: z
      .string()
      .meta({
        description: 'The Vimeo URL for this genre.',
        examples: ['http://vimeo.com/ondemand/browse/horror'],
      }),
    metadata: z.object({
      connections: z
        .object({
          pages: z
            .object({
              options: z
                .array(z.string())
                .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
              uri: z
                .string()
                .meta({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/ondemand/genres/horror/pages'],
                }),
            })
            .meta({ description: 'Information about the On Demand pages related to this group.' }),
        })
        .meta({ description: 'A collection of information connected to this resource.' }),
    }),
    name: z
      .string()
      .meta({ description: 'The descriptive name of the genre.', examples: ['Horror'] }),
    uri: z
      .string()
      .meta({
        description: 'The relative URI of the On Demand genre.',
        examples: ['/ondemand/genres/horror'],
      }),
  })
  .meta({ ref: 'on-demand-genre' })

export type OnDemandGenre = z.infer<typeof OnDemandGenreSchema>

export const PurchaseInteractionSchema = z
  .object({
    buy: z
      .object({
        drm: z
          .boolean()
          .meta({
            description: 'Whether the On Demand video for purchase has DRM.',
            examples: [true],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Information on purchasing this video.' })
      .exactOptional(),
    rent: z
      .object({})
      .nullable()
      .meta({ description: 'Information on renting this video.' })
      .exactOptional(),
    subscribe: z
      .object({
        drm: z
          .boolean()
          .meta({ description: 'Whether the On Demand subscription has DRM.', examples: [true] })
          .exactOptional(),
        expires_time: z
          .string()
          .nullable()
          .meta({
            description: 'The time in ISO 8601 format when the On Demand video will expire.',
            examples: ['2018-03-05T21:04:47+00:00'],
          })
          .exactOptional(),
        link: z
          .string()
          .nullable()
          .meta({
            description: 'The URL to purchase this On Demand subscription on Vimeo.',
            examples: ['https://vimeo.com/ondemand/darbyforever'],
          })
          .exactOptional(),
        purchase_time: z
          .string()
          .nullable()
          .meta({
            description: 'The time in ISO 8601 format when the On Demand was purchased.',
            examples: ['2018-03-05T21:04:47+00:00'],
          })
          .exactOptional(),
        stream: z
          .enum(['available', 'purchased', 'restricted', 'unavailable'])
          .meta({
            description:
              "The user's streaming access to this On Demand subscription:\n\nOption descriptions:\n * `available` - The On Demand subscription is available for streaming.\n * `purchased` - The On Demand subscription has been purchased.\n * `restricted` - Streaming for the On Demand subscription is restricted.\n * `unavailable` - The On Demand subscription is unavailable.\n",
            examples: ['available'],
          })
          .exactOptional(),
        uri: z
          .string()
          .nullable()
          .meta({
            description: "The On Demand subscription's product URI.",
            examples: ['/ondemand/pages/61326/products/12345'],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Information on subscribing to this video.' })
      .exactOptional(),
  })
  .meta({ ref: 'purchase-interaction' })

export type PurchaseInteraction = z.infer<typeof PurchaseInteractionSchema>

export const OnDemandPageSchema = z
  .object({
    background: PictureSchema.nullable().meta({
      description: 'The background image for the On Demand page on Vimeo.',
    }),
    colors: z
      .object({
        primary: z
          .string()
          .meta({
            description: "The hexadecimal color code for the page's primary color.",
            examples: ['#0a0808'],
          }),
        secondary: z
          .string()
          .meta({
            description: "The hexadecimal color code for the page's secondary color.",
            examples: ['#ba4a17'],
          }),
      })
      .meta({
        description: 'The primary and secondary colors used for rendering this On Demand page.',
      }),
    content_rating: z
      .array(z.string())
      .meta({ description: "An array of the page's content ratings." }),
    created_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the page was created.',
        examples: ['2017-05-15T13:42:25+00:00'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'The description of this On Demand page.',
        examples: [
          'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions"',
        ],
      }),
    domain_link: z
      .string()
      .nullable()
      .meta({
        description: 'The link to this page on its own domain.',
        examples: ['https://example.com'],
      }),
    episodes: z
      .object({
        buy: z.object({
          active: z
            .boolean()
            .meta({
              description:
                'Whether all the videos on this On Demand page can be purchased as a whole.',
              examples: [true],
            }),
          price: z
            .number()
            .nullable()
            .meta({ description: 'The default price to buy an episode.', examples: [9.99] }),
        }),
        rent: z.object({
          active: z
            .boolean()
            .meta({
              description:
                'Whether all the videos on this On Demand page can be rented as a whole.',
              examples: [true],
            }),
          period: z
            .enum([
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
            ])
            .nullable()
            .meta({
              description:
                'The rental period for the video:\n\nOption descriptions:\n * `1 day` - The rental period is one day.\n * `1 month` - The rental period is one month.\n * `1 week` - The rental period is one week.\n * `1 year` - The rental period is one year.\n * `2 day` - The rental period is two days.\n * `24 hour` - The rental period is 24 hours.\n * `3 day` - The rental period is three days.\n * `3 month` - The rental period is three months.\n * `30 day` - The rental period is 30 days.\n * `48 hour` - The rental period is 48 hours.\n * `6 month` - The rental period is six months.\n * `60 day` - The rental period is 60 days.\n * `7 day` - The rental period is 7 days.\n * `72 hour` - The rental period is 72 hours.\n',
              examples: ['1 day'],
            }),
          price: z
            .number()
            .nullable()
            .meta({ description: 'The default price to rent an episode.', examples: [2.99] }),
        }),
      })
      .meta({
        description:
          "Information about this On Demand page's episodes, if the page is for a series.",
      }),
    film: VideoSchema.meta({
      description: "This On Demand page's film, if it is a film.",
    }).exactOptional(),
    genres: z
      .array(OnDemandGenreSchema)
      .meta({ description: 'All the genres assigned to this page.' }),
    link: z
      .string()
      .meta({
        description: 'The link to the page on Vimeo.',
        examples: ['https://vimeo.com/ondemand/darbyforever'],
      }),
    metadata: z
      .object({
        connections: z
          .object({
            metadata: z.object({
              connections: z.object({
                comments: z
                  .object({
                    options: z
                      .array(z.string())
                      .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                    total: z
                      .number()
                      .meta({
                        description: 'The total number of comments on this connection.',
                        examples: [4],
                      }),
                    uri: z
                      .string()
                      .meta({
                        description: 'The API URI that resolves to the connection data.',
                        examples: ['/ondemand/pages/61326/comments'],
                      }),
                  })
                  .meta({
                    description: 'Information about the comments associated with this page.',
                  }),
                genres: z
                  .object({
                    options: z
                      .array(z.string())
                      .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                    total: z
                      .number()
                      .meta({
                        description: 'The total number of genres on this connection.',
                        examples: [9],
                      }),
                    uri: z
                      .string()
                      .meta({
                        description: 'The API URI that resolves to the connection data.',
                        examples: ['/ondemand/pages/61326/genres'],
                      }),
                  })
                  .meta({ description: 'Information about the genres associated with this page.' }),
                likes: z
                  .object({
                    options: z
                      .array(z.string())
                      .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                    total: z
                      .number()
                      .meta({
                        description: 'The total number of likes on this connection.',
                        examples: [15],
                      }),
                    uri: z
                      .string()
                      .meta({
                        description: 'The API URI that resolves to the connection data.',
                        examples: ['/ondemand/pages/61326/likes'],
                      }),
                  })
                  .meta({ description: 'Information about the likes associated with this page.' }),
                pictures: z
                  .object({
                    options: z
                      .array(z.string())
                      .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                    total: z
                      .number()
                      .meta({
                        description: 'The total number of pictures on this connection.',
                        examples: [3],
                      }),
                    uri: z
                      .string()
                      .meta({
                        description: 'The API URI that resolves to the connection data.',
                        examples: ['/ondemand/pages/61326/pictures'],
                      }),
                  })
                  .meta({
                    description: 'Information about the pictures associated with this page.',
                  }),
                seasons: z
                  .object({
                    options: z
                      .array(z.string())
                      .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                    total: z
                      .number()
                      .meta({
                        description: 'The total number of seasons on this connection.',
                        examples: [3],
                      }),
                    uri: z
                      .string()
                      .meta({
                        description: 'The API URI that resolves to the connection data.',
                        examples: ['/ondemand/pages/61326/seasons'],
                      }),
                  })
                  .meta({
                    description: 'Information about the seasons associated with this page.',
                  }),
                videos: z
                  .object({
                    extra_total: z
                      .number()
                      .meta({ description: 'The total number of extra videos.', examples: [14] }),
                    main_total: z
                      .number()
                      .meta({ description: 'The total number of main videos.', examples: [36] }),
                    options: z
                      .array(z.string())
                      .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                    total: z
                      .number()
                      .meta({
                        description: 'The total number of videos on this connection.',
                        examples: [50],
                      }),
                    uri: z
                      .string()
                      .meta({
                        description: 'The API URI that resolves to the connection data.',
                        examples: ['/ondemand/pages/61326/videos'],
                      }),
                    viewable_total: z
                      .number()
                      .meta({
                        description: 'The total number of viewable videos.',
                        examples: [50],
                      }),
                  })
                  .meta({ description: 'Information about the videos associated with this page.' }),
              }),
            }),
          })
          .meta({
            description:
              'A collection of information that is connected to this resource, including videos, genres, and pictures connections.',
          }),
        interactions: PurchaseInteractionSchema.meta({
          description: "The user's available purchase interactions.",
        }),
      })
      .meta({ description: 'Metadata about the On Demand page.' }),
    modified_time: z
      .string()
      .meta({
        description: 'he time in ISO 8601 format when the page was last modified.',
        examples: ['2017-05-15T13:42:25+00:00'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'A descriptive title of this On Demand page.',
        examples: ['Darby Forever'],
      }),
    pictures: PictureSchema.nullable().meta({
      description: 'The active poster for this On Demand page.',
    }),
    preorder: z.object({
      active: z
        .boolean()
        .meta({ description: 'Whether this page is available for preorder.', examples: [true] }),
      cancel_time: z
        .string()
        .meta({
          description: 'The time in ISO 8601 format when the preorder was cancelled.',
          examples: ['2017-05-16T13:13:46+00:00'],
        }),
      publish_time: z
        .string()
        .meta({
          description: 'The time in ISO 8601 format when the preorder was released to the public.',
          examples: ['2017-05-15T13:12:52+00:00'],
        }),
      time: z
        .string()
        .meta({
          description: 'The time in ISO 8601 format when the preorder started.',
          examples: ['2017-05-15T13:13:31+00:00'],
        }),
    }),
    published: z.object({
      enabled: z
        .boolean()
        .meta({ description: 'Whether this On Demand page has been published.', examples: [true] }),
      time: z
        .string()
        .meta({
          description: 'The time in IS 8601 format when this page was published.',
          examples: ['2017-05-15T13:12:52+00:00'],
        }),
    }),
    rating: z
      .number()
      .nullable()
      .meta({ description: 'The rating of this page.', examples: [7] }),
    resource_key: z
      .string()
      .meta({
        description: 'The VOD resource key.',
        examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
      }),
    sku: z
      .string()
      .nullable()
      .meta({
        description: 'The creator-designated SKU for this On Demand page.',
        examples: ['VIME0001'],
      })
      .exactOptional(),
    subscription: z
      .object({
        active: z
          .boolean()
          .meta({ description: 'Whether this product is active.', examples: [true] }),
        link: z
          .string()
          .nullable()
          .meta({
            description: 'The link to this product on Vimeo.',
            examples: ['https://vimeo.com/ondemand/darbyforever'],
          }),
        period: z.string().meta({ description: "The product's rental period." }).exactOptional(),
        price: z
          .object({})
          .meta({
            description: 'The accepted currencies and respective pricing for this product.',
          }),
      })
      .nullable()
      .meta({ description: 'Information about subscribing to this On Demand page, if enabled.' }),
    theme: z
      .string()
      .meta({ description: 'The graphical theme for this On Demand page.', examples: ['vader'] }),
    thumbnail: PictureSchema.nullable().meta({
      description: 'The thumbnail image for the On Demand page on Vimeo.',
    }),
    trailer: VideoSchema.nullable().meta({ description: 'The trailer for this On Demand page.' }),
    type: z
      .enum(['film', 'series'])
      .meta({
        description:
          'Whether this On Demand page is for a film or a series.\n\nOption descriptions:\n * `film` - The On Demand page is for a film.\n * `series` - The On Demand page is for a series.\n',
        examples: ['film'],
      }),
    uri: z
      .string()
      .meta({
        description: 'The relative URI of the On Demand page.',
        examples: ['/ondemand/pages/61326'],
      }),
    user: UserSchema.nullable().meta({ description: 'The user who created this On Demand page.' }),
  })
  .meta({ ref: 'on-demand-page' })

export type OnDemandPage = z.infer<typeof OnDemandPageSchema>

export const OnDemandPromotionSchema = z
  .object({
    access_type: z
      .enum(['default', 'vip'])
      .meta({
        description:
          "The type of access that this promotion grants:\n\nOption descriptions:\n * `default` - Grants discounts on existing product offerings.\n * `vip` - Grants free access either to VOD content before it is released or to access types that aren't part of the existing product offerings.\n",
        examples: ['default'],
      }),
    discount_type: z
      .enum(['dollars', 'free', 'percent'])
      .meta({
        description:
          'The type of discount for which this promotion can be used.\n\nOption descriptions:\n * `dollars` - The discount is a certain fixed amount.\n * `free` - The discount is the full purchase price. VIP access promotions always use this discount type.\n * `percent` - The discount is a certain percentage of the full price.\n',
        examples: ['free'],
      }),
    download: z
      .boolean()
      .meta({
        description: 'Whether this promotion grants download access to On Demand content.',
        examples: [true],
      }),
    label: z
      .string()
      .nullable()
      .meta({
        description: 'The prefix string for batch codes, or the null value for single codes.',
        examples: ['8jgaieumbzstujhn8k304iwwezawkvwm'],
      }),
    metadata: z
      .object({
        connections: z
          .object({
            codes: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of uses on this connection.',
                    examples: [1],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/ondemand/pages/61326/promotion/12345/codes'],
                  }),
              })
              .meta({ description: 'Information about the codes associated with this promotion.' }),
          })
          .meta({ description: 'A list of resource URIs related to the On Demand promotion.' }),
      })
      .meta({ description: "The video's metadata." }),
    percent_off: z
      .number()
      .meta({
        description: 'The percentage amount that is deducted from the product price.',
        examples: [100],
      }),
    product_type: z
      .enum(['any', 'buy', 'buy_episode', 'rent', 'rent_episode', 'subscribe'])
      .meta({
        description:
          'The type of product to which this promotion can be applied. Only `buy` and `rent` are available for the VIP access type:\n\nOption descriptions:\n * `any` - The promotion can be applied to any product.\n * `buy` - The promotion can be applied to a buyable single video.\n * `buy_episode` - The promotion can be applied to a buyable single episode.\n * `rent` - The promotion can be applied to a rentable single video.\n * `rent_episode` - The promotion can be applied to a rentable single episode.\n * `subscribe` - The promotion can be applied to a subscription.\n',
        examples: ['any'],
      }),
    stream_period: z
      .enum(['1_week', '1_year', '24_hour', '30_days', '3_month', '48_hour', '6_month', '72_hour'])
      .nullable()
      .meta({
        description:
          'The amount of time that the user has access to the VOD content after redeeming a promo code.\n\nOption descriptions:\n * `1_week` - Access lasts for one week.\n * `1_year` - Access lasts for one year.\n * `24_hour` - Access lasts for 24 hours.\n * `30_days` - Access lasts for 30 days.\n * `3_month` - Access lasts for 3 months.\n * `48_hour` - Access lasts for 48 hours.\n * `6_month` - Access lasts for 6 months.\n * `72_hour` - Access lasts for 72 hours.\n',
        examples: ['1_week'],
      }),
    total: z
      .number()
      .meta({
        description: 'The total amount of times that this promotion can be used.',
        examples: [1],
      }),
    type: z
      .enum(['batch', 'batch_prefix', 'single'])
      .meta({
        description:
          'The way in which this promotion can generate promo codes:\n\nOption descriptions:\n * `batch` - Provides many unique promo codes that can only be used once each.\n * `batch_prefix` - Similar to `batch`, except that all codes have a similar prefix string. This mode is deprecated, yet it may still appear for some users.\n * `single` - Provides a single promo code with many uses.\n',
        examples: ['batch'],
      }),
    uri: z
      .string()
      .meta({
        description: "The promotion's canonical relative URI.",
        examples: ['/ondemand/pages/61326/promotions/12345'],
      }),
  })
  .meta({ ref: 'on-demand-promotion' })

export type OnDemandPromotion = z.infer<typeof OnDemandPromotionSchema>

export const OnDemandPromotionCodeSchema = z
  .object({
    code: z
      .string()
      .meta({
        description: 'A promotion code that can be redeemed on Vimeo.',
        examples: ['8jgaieumbzstujhn8k304iwwezawkvwm'],
      }),
    link: z
      .string()
      .meta({
        description: 'A link to redeem the promotion code instantly.',
        examples: ['https://vimeo.com/r/0trBLg/OGpnYWlldW'],
      }),
    max_uses: z
      .number()
      .meta({ description: 'The total amount of times this code can be used.', examples: [1] }),
    uses: z
      .number()
      .meta({ description: 'The number of times that this code has been used.', examples: [0] }),
  })
  .meta({ ref: 'on-demand-promotion-code' })

export type OnDemandPromotionCode = z.infer<typeof OnDemandPromotionCodeSchema>

export const OnDemandRegionSchema = z
  .object({
    country_code: z
      .string()
      .meta({ description: 'The ISO 3166-1 alpha-2 code for this country.', examples: ['US'] }),
    country_name: z
      .string()
      .meta({ description: 'The descriptive name of this country.', examples: ['United States'] }),
    uri: z
      .string()
      .meta({
        description: "The region container's relative URI.",
        examples: ['/ondemand/pages/61326/regions/US'],
      }),
  })
  .meta({ ref: 'on-demand-region' })

export type OnDemandRegion = z.infer<typeof OnDemandRegionSchema>

export const OnDemandSeasonSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The description for this season.', examples: ['Season 1'] }),
    metadata: z.object({
      connections: z.object({
        videos: z
          .object({
            options: z
              .array(z.string())
              .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
            total: z
              .number()
              .meta({
                description: 'The total number of videos on this connection.',
                examples: [13],
              }),
            uri: z
              .string()
              .meta({
                description: 'The API URI that resolves to the connection ∂data.',
                examples: ['/ondemand/pages/61326/season/12345/videos'],
              }),
          })
          .meta({ description: 'The Videos connection.' }),
      }),
    }),
    name: z
      .string()
      .meta({ description: 'The descriptive name of the season.', examples: ['Season 1'] }),
    position: z
      .number()
      .meta({
        description: 'The position of the season relative to other seasons in the series.',
        examples: [1],
      }),
    resource_key: z
      .string()
      .meta({
        description: 'The unique identifier for this On Demand season.',
        examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'],
      }),
    type: z.string().meta({ description: 'The type of season.', examples: ['main'] }),
    uri: z
      .string()
      .meta({
        description: "The season container's relative URI.",
        examples: ['/ondemand/pages/61326/seasons/12345'],
      }),
    user: UserSchema.nullable().meta({ description: 'The creator of this On Demand page.' }),
  })
  .meta({ ref: 'on-demand-season' })

export type OnDemandSeason = z.infer<typeof OnDemandSeasonSchema>

export const OnDemandVideoSchema = z
  .object({
    buy: z
      .object({
        active: z
          .boolean()
          .meta({
            description: 'Whether this On Demand video can be purchased.',
            examples: [true],
          }),
        price: z.object({}).meta({ description: 'A map of currency type to price.' }),
        purchased: z
          .boolean()
          .meta({
            description: 'Whether this On Demand video has been purchased.',
            examples: [true],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Information about purchasing this video.' }),
    description: z
      .string()
      .meta({
        description: 'Description of the On Demand video.',
        examples: [
          'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
        ],
      })
      .exactOptional(),
    duration: z
      .string()
      .meta({ description: 'The duration of the On Demand video.', examples: ['1197'] })
      .exactOptional(),
    episode: z
      .number()
      .meta({ description: 'The episode number of the On Demand video.', examples: [1] })
      .exactOptional(),
    interactions: z
      .object({
        page: z
          .object({
            added: z
              .boolean()
              .meta({ description: 'Whether this On Demand page was added.', examples: [true] }),
            options: z
              .array(z.string())
              .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
            uri: z
              .string()
              .meta({
                description: 'The URI to access the On Demand page.',
                examples: ['/ondemand/pages/61326'],
              }),
          })
          .meta({
            description:
              "Information about how the authenticated user can interact with the connection to the video's On Demand page.",
          }),
      })
      .meta({
        description:
          'An object containing information about how the authenticated user can interact with this On Demand page.',
      }),
    link: z
      .string()
      .meta({
        description: 'The link to this video on Vimeo.',
        examples: ['https://vimeo.com/ondemand/darbyforever/12345'],
      }),
    metadata: z
      .object({
        connections: z.object({
          season: z
            .object({
              name: z
                .string()
                .meta({
                  description: 'The name of the season on this connection.',
                  examples: ['Season 1'],
                }),
              options: z
                .array(z.string())
                .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
              uri: z
                .string()
                .meta({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/ondemand/pages/61326/seasons/12345'],
                }),
            })
            .meta({ description: 'Information about this season.' }),
        }),
        interactions: z.object({
          likes: z
            .object({
              added: z
                .boolean()
                .meta({ description: 'Whether the user has liked this video.', examples: [true] }),
              added_time: z
                .string()
                .meta({
                  description: 'The time in ISO 8601 format when the user liked this video.',
                  examples: ['2017-05-12T21:42:42+00:00'],
                }),
              uri: z
                .string()
                .meta({
                  description: 'The URI for the user to like this video.',
                  examples: ['/users/152184/likes/12345'],
                }),
            })
            .meta({
              description: "Information about the user's Like interactions with this video.",
            }),
          watchlater: z
            .object({
              added: z
                .boolean()
                .meta({
                  description: 'Whether the user has added this video to their Watch Later queue.',
                  examples: [true],
                }),
              added_time: z
                .string()
                .meta({
                  description:
                    'The time in ISO 8601 format when the user added this video to their Watch Later queue.',
                  examples: ['2017-05-12T21:42:42+00:00'],
                }),
              uri: z
                .string()
                .meta({
                  description: 'The URI for the user to add this video to their Watch Later queue.',
                  examples: ['/users/152184/watchlater/12345'],
                }),
            })
            .meta({
              description: "Information about the user's Watch Later interactions with this video.",
            }),
        }),
      })
      .meta({ description: 'Metadata information about this video.' }),
    name: z
      .string()
      .meta({ description: 'The title of the On Demand video.', examples: ['Darby Forever'] })
      .exactOptional(),
    options: z
      .array(z.string())
      .meta({ description: 'An array of HTTP methods permitted on this URI.' })
      .exactOptional(),
    pictures: PictureSchema.meta({
      description: 'The active picture for this video.',
    }).exactOptional(),
    play_progress: z
      .number()
      .meta({
        description: "The user's most recent play position in seconds for this video.",
        examples: [30],
      }),
    position: z
      .number()
      .meta({
        description:
          'Describes the manual position of this video relative to the other videos owned by this On Demand page.',
        examples: [1],
      })
      .exactOptional(),
    release_date: z
      .string()
      .meta({
        description:
          'The time in ISO 8601 format when the On Demand video was created or published.',
        examples: ['2017-05-12T21:06:42+00:00'],
      })
      .exactOptional(),
    release_year: z
      .number()
      .nullable()
      .meta({ description: 'The year that this On Demand video was released.', examples: [2016] }),
    rent: z
      .object({
        active: z
          .boolean()
          .meta({ description: 'Whether this On Demand video can be rented.', examples: [true] }),
        price: z.object({}).meta({ description: 'A map of currency type to price.' }),
        purchased: z
          .boolean()
          .meta({ description: 'Whether this On Demand video has been rented.', examples: [true] })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Information about renting this video.' }),
    type: z
      .enum(['extra', 'main', 'trailer'])
      .meta({
        description:
          'The type of the On Demand video:\n\nOption descriptions:\n * `extra` - The On Demand video is an extra feature.\n * `main` - The On Demand video is a main feature.\n * `trailer` - The On Demand video is a trailer.\n',
        examples: ['main'],
      }),
    uri: z
      .string()
      .meta({
        description: "The video container's relative URI.",
        examples: ['/ondemand/pages/61326/videos/12345'],
      }),
    user: UserSchema.meta({ description: 'The owner of the video.' }).exactOptional(),
  })
  .meta({ ref: 'on-demand-video' })

export type OnDemandVideo = z.infer<typeof OnDemandVideoSchema>

export const PlaySchema = z
  .object({
    progressive: z
      .array(
        z.object({
          created_time: z
            .string()
            .meta({
              description: 'The time in ISO 8601 format when this video file was created.',
              examples: ['2017-05-16T17:21:51+00:00'],
            }),
          fps: z.number().meta({ description: 'The FPS of the video file.', examples: [30] }),
          height: z
            .number()
            .nullable()
            .meta({ description: 'The height in pixels of the video.', examples: [720] }),
          link: z.string().meta({ description: 'The direct link to this video file.' }),
          link_expiration_time: z
            .string()
            .meta({
              description: 'The time in ISO 8601 format when the link to this video file expires.',
              examples: ['2017-05-16T17:21:51+00:00'],
            }),
          log: z.object({}).meta({ description: 'The URLs for logging events.' }).exactOptional(),
          md5: z
            .string()
            .meta({
              description: 'The MD5 hash of the video file.',
              examples: ['1bc29b36f623ba82aaf6724fd3b16718'],
            }),
          size: z
            .number()
            .nullable()
            .meta({ description: 'The file size in bytes of this video.', examples: [5000000] }),
          type: z
            .enum(['source', 'video/mp4', 'video/webm', 'vp6/x-video'])
            .nullable()
            .meta({
              description:
                'The type of the video file:\n\nOption descriptions:\n * `source` - The video is a source file.\n * `video/mp4` - The video is in MP4 format.\n * `video/webm` - The video is in WebM format.\n * `vp6/x-video` - The video is in VP6 format.\n',
              examples: ['source'],
            }),
          width: z
            .number()
            .nullable()
            .meta({ description: 'The width in pixels of the video.', examples: [1280] }),
        }),
      )
      .meta({ description: 'Progressive files.' })
      .exactOptional(),
    status: z
      .enum(['playable', 'purchase_required', 'restricted', 'unavailable'])
      .meta({
        description:
          'The play status of the video:\n\nOption descriptions:\n * `playable` - The video is playable.\n * `purchase_required` - The video must be purchased.\n * `restricted` - Playback for the video is restricted.\n * `unavailable` - The video is unavailable.\n',
        examples: ['playable'],
      }),
  })
  .meta({ ref: 'play' })

export type Play = z.infer<typeof PlaySchema>

export const PortfolioSchema = z
  .object({
    created_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the portfolio was created.',
        examples: ['2017-05-16T19:56:07+00:00'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: "The portfolio's description.",
        examples: ['The Vimeo Staff original productions.'],
      }),
    link: z
      .string()
      .meta({
        description: 'The link to the portfolio.',
        examples: ['https://vimeopro.com/staff/originals'],
      }),
    metadata: z
      .object({
        connections: z
          .object({
            videos: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of videos on this connection.',
                    examples: [18],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/portfolios/12345/videos'],
                  }),
              })
              .meta({
                description: 'Information about the videos contained within this portfolio.',
              }),
          })
          .meta({ description: 'A list of resource URIs related to the album.' }),
      })
      .meta({ description: 'Metadata about the album.' }),
    modified_time: z
      .string()
      .meta({
        description: "The time in ISO 8601 format when the portfolio's data was last modified.",
        examples: ['2017-05-17T19:56:07+00:00'],
      }),
    name: z
      .string()
      .meta({ description: 'The display name of the portfolio.', examples: ['Vimeo Originals!'] }),
    sort: z
      .enum(['alphabetical', 'clips', 'modified', 'recent'])
      .meta({
        description:
          'The default video sort order for the portfolio:\n\nOption descriptions:\n * `alphabetical` - The default sort order is alphabetical by name.\n * `clips` - The default sort order is video creation date.\n * `modified` - The default sort order is the order in which the videos were modified.\n * `recent` - The default sort order is the order in which the videos were added.\n',
        examples: ['alphabetical'],
      }),
    uri: z
      .string()
      .meta({
        description: 'The canonical relative URI of the portfolio.',
        examples: ['/users/152184/portfolios/12345'],
      }),
  })
  .meta({ ref: 'portfolio' })

export type Portfolio = z.infer<typeof PortfolioSchema>

export const PresetsSchema = z
  .object({
    metadata: z
      .object({
        connections: z
          .object({
            videos: z
              .object({
                options: z
                  .array(z.string())
                  .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
                total: z
                  .number()
                  .meta({
                    description: 'The total number of videos on this connection.',
                    examples: [13],
                  }),
                uri: z
                  .string()
                  .meta({
                    description: 'The API URI that resolves to the connection data.',
                    examples: ['/users/152184/presets/12345/videos'],
                  }),
              })
              .meta({ description: 'Information about the videos in this preset.' }),
          })
          .meta({ description: 'A list of resource URIs related to the album.' }),
      })
      .meta({ description: 'Metadata about the album.' }),
    name: z
      .string()
      .meta({ description: 'The display name of the presets group.', examples: ['Minimalism'] }),
    settings: z
      .object({
        buttons: z.object({
          embed: z
            .boolean()
            .meta({
              description: 'Whether the preset includes Embed button settings.',
              examples: [true],
            }),
          hd: z
            .boolean()
            .meta({
              description: 'Whether the preset includes HD button settings.',
              examples: [true],
            }),
          like: z
            .boolean()
            .meta({
              description: 'Whether the preset includes Like button settings.',
              examples: [true],
            }),
          share: z
            .boolean()
            .meta({
              description: 'Whether the present includes Share button settings.',
              examples: [true],
            }),
          vote: z
            .boolean()
            .meta({
              description: 'Whether the preset includes Vote button settings.',
              examples: [true],
            }),
          watchlater: z
            .boolean()
            .meta({
              description: 'Whether the preset includes Watch Later button settings.',
              examples: [true],
            }),
        }),
        logos: z.object({
          custom: z
            .boolean()
            .meta({
              description: 'Whether the preset includes custom logo settings.',
              examples: [true],
            }),
          sticky_custom: z
            .boolean()
            .meta({
              description: 'Whether the present includes sticky custom logo settings.',
              examples: [true],
            }),
          vimeo: z
            .boolean()
            .meta({
              description: 'Whether the preset includes Vimeo logo settings.',
              examples: [true],
            }),
        }),
        outro: z.object({
          clips: z
            .string()
            .nullable()
            .meta({
              description:
                'A comma-separated list of video URIs. Present only if the type is `uploaded_clips`.',
              examples: ['/videos/258684937,/videos/273576296'],
            })
            .exactOptional(),
          link: z
            .object({
              name: z
                .string()
                .meta({ description: 'The name of the outro link.', examples: ['Example Outro'] })
                .exactOptional(),
              url: z
                .string()
                .meta({
                  description: 'The URL of the outro link.',
                  examples: ['https://example.com'],
                })
                .exactOptional(),
            })
            .nullable()
            .meta({ description: 'The outro link settings. Present only if the type is `link`.' })
            .exactOptional(),
          text: z
            .string()
            .nullable()
            .meta({
              description: 'The outro text. Present only if the type is `text`.',
              examples: ['Lorem ipsum dolor sit amet, consectetur adipiscing elit.'],
            })
            .exactOptional(),
          type: z
            .enum(['link', 'no idea', 'text', 'uploaded_clips', 'uploaded_videos'])
            .meta({ description: 'The preset outro type:', examples: ['link'] }),
          videos: z
            .string()
            .nullable()
            .meta({
              description:
                'A comma-separated list of video URIs. Present only if type is `no idea`.',
              examples: ['/videos/258684937,/videos/273576296'],
            })
            .exactOptional(),
        }),
      })
      .meta({ description: 'The contents of the presets group.' }),
    uri: z
      .string()
      .meta({
        description: 'The canonical relative URI of the presets object.',
        examples: ['/users/152184/presets/12345'],
      }),
    user: UserSchema.nullable().meta({ description: 'The owner of the preset.' }),
  })
  .meta({ ref: 'presets' })

export type Presets = z.infer<typeof PresetsSchema>

export const TextTrackSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'Whether this text track is active.', examples: [true] }),
    hls_link: z
      .string()
      .meta({
        description:
          'The read-only URL of the text track file, intended for use with HLS playback.',
      }),
    hls_link_expires_time: z
      .string()
      .meta({
        description:
          'The time in ISO 8601 format when the read-only HLS playback text track file expires.',
        examples: ['1494888499'],
      }),
    language: z
      .string()
      .nullable()
      .meta({
        description:
          'The language code for this text track. To see a full list, request\n`/languages?filter=texttrack`.',
        examples: ['en-US'],
      }),
    link: z
      .string()
      .meta({
        description:
          'The read-only URL of the text track file. You can upload to this link when you create it for the first time.',
      }),
    link_expires_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the text track link expires.',
        examples: ['1494888499'],
      }),
    name: z
      .string()
      .nullable()
      .meta({
        description: 'The descriptive name of this text track.',
        examples: ['English Subtitles'],
      }),
    type: z
      .enum(['captions', 'subtitles'])
      .nullable()
      .meta({
        description:
          'The type of the text track:\n\nOption descriptions:\n * `captions` - The text track is for captions.\n * `subtitles` - The text track is for subtitles.\n',
        examples: ['captions'],
      }),
    uri: z
      .string()
      .meta({
        description: 'The relative URI of the text track.',
        examples: ['/videos/258684937/texttracks/12345'],
      }),
  })
  .meta({ ref: 'text-track' })

export type TextTrack = z.infer<typeof TextTrackSchema>

export const UploadAttemptSchema = z
  .object({
    clip: VideoSchema.meta({ description: 'The video to upload.' }).exactOptional(),
    complete_uri: z
      .string()
      .meta({
        description: 'The completion URI of the upload.',
        examples: [
          '/users/152184/uploads/12345?video_file_id=5678&upgrade=true&signature=r394y347ffefeff434',
        ],
      })
      .exactOptional(),
    form: z.string().meta({ description: 'The HTML upload form.' }).exactOptional(),
    ticket_id: z
      .string()
      .meta({
        description: 'The ticket identifier string for the upload.',
        examples: ['3da5dac09'],
      }),
    upload_link: z
      .string()
      .meta({
        description: 'The upload URL.',
        examples: ['https://123456.cloud.vimeo.com/upload?ticket_id=1234asdf'],
      }),
    uri: z
      .string()
      .meta({ description: 'The upload URI.', examples: ['/users/152184/uploads/12345'] }),
    user: UserSchema.meta({ description: 'The owner of the uploaded video.' }),
  })
  .meta({ ref: 'upload-attempt' })

export type UploadAttempt = z.infer<typeof UploadAttemptSchema>

export const VideoVersionsSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description: 'Whether this video version is the currently active one.',
        examples: [true],
      }),
    app: ApiAppSchema.meta({ description: 'The API app associated with the video version.' }),
    created_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 for when the video version was created.',
        examples: ['2018-03-05T21:04:47+00:00'],
      }),
    duration: z
      .number()
      .nullable()
      .meta({ description: 'The duration of the video version in seconds.', examples: [81] }),
    filename: z
      .string()
      .meta({ description: 'The file name of the video version.', examples: ['rev2.mp4'] }),
    filesize: z
      .number()
      .nullable()
      .meta({ description: 'The size in byes of the video version file.', examples: [4025322521] }),
    metadata: z
      .object({
        connections: z.object({
          video: z
            .object({
              options: z
                .array(z.string())
                .meta({ description: 'An array of HTTP methods permitted on this URI.' }),
              total: z
                .number()
                .meta({
                  description: 'The total number of videos on this connection.',
                  examples: [5],
                }),
              uri: z
                .string()
                .meta({
                  description: 'The API URI that resolves to the connection data.',
                  examples: ['/videos/258684937'],
                }),
            })
            .meta({ description: 'Data from video associated with version' }),
        }),
      })
      .meta({ description: "The video version's metadata." }),
    modified_time: z
      .string()
      .meta({
        description: 'The time in ISO 8601 format when the video version was last modified.',
        examples: ['2018-09-16T09:02:40+00:00'],
      }),
    play: PlaySchema.meta({ description: 'The Play representation.' }),
    upload: z
      .object({
        approach: z
          .enum(['post', 'pull', 'streaming', 'tus'])
          .meta({ description: 'The approach for uploading the video.', examples: ['post'] })
          .exactOptional(),
        complete_uri: z
          .string()
          .meta({ description: 'The URI for completing the upload.' })
          .exactOptional(),
        form: z
          .string()
          .meta({ description: 'The HTML form for uploading a video through the post approach.' })
          .exactOptional(),
        link: z
          .string()
          .meta({ description: 'The link of the video to capture through the pull approach.' })
          .exactOptional(),
        redirect_url: z
          .string()
          .meta({ description: 'The redirect URL for the upload app.' })
          .exactOptional(),
        size: z
          .number()
          .meta({ description: 'The file size in bytes of the uploaded video.', examples: [60000] })
          .exactOptional(),
        status: z
          .enum(['complete', 'error', 'in_progress'])
          .meta({
            description:
              'The status code for the availability of the uploaded video:\n\nOption descriptions:\n * `complete` - The upload is complete.\n * `error` - The upload ended with an error.\n * `in_progress` - The upload is underway.\n',
            examples: ['complete'],
          }),
        upload_link: z
          .string()
          .meta({ description: 'The link for sending video file data.' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'The upload information for this version.' }),
    upload_date: z
      .string()
      .nullable()
      .meta({
        description: 'The time in ISO 8601 format when the video version was uploaded.',
        examples: ['2018-09-16T09:02:40+00:00'],
      }),
    uri: z
      .string()
      .meta({
        description: "The version's canonical relative URI.",
        examples: ['/videos/258684937/versions/12345'],
      }),
    user: UserSchema.nullable().meta({ description: 'The owner of the video version.' }),
  })
  .meta({ ref: 'video-versions' })

export type VideoVersions = z.infer<typeof VideoVersionsSchema>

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
