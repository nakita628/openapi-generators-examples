import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PictureSchema = v.object({
  active: v.pipe(
    v.boolean(),
    v.description('Whether this picture is the active picture for its parent resource.'),
    v.metadata({ examples: [true] }),
  ),
  link: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The upload URL for the picture. This field appears when you create the picture resource for the first time.',
      ),
    ),
  ),
  resource_key: v.pipe(
    v.string(),
    v.description("The picture's resource key string."),
    v.metadata({ examples: ['dc724af18fbdd4e59189f5fe768a5f8311527050'] }),
  ),
  sizes: v.pipe(
    v.array(
      v.object({
        height: v.pipe(
          v.nullable(v.number()),
          v.description('The height of the image.'),
          v.metadata({ examples: [720] }),
        ),
        link: v.pipe(
          v.string(),
          v.description('The direct link to the image.'),
          v.metadata({ examples: ['https://i.vimeocdn.com/video/581495283_1280x720.jpg?r=pad'] }),
        ),
        link_with_play_button: v.optional(
          v.pipe(
            v.string(),
            v.description('The direct link to the image with a play button overlay.'),
            v.metadata({
              examples: [
                'https://i.vimeocdn.com/filter/overlay?src0=https%3A%2F%2Fi.vimeocdn.com%2Fvideo%2F581495283_1280x720.jpg&src1=http%3A%2F%2Ff.vimeocdn.com%2Fp%2Fimages%2Fcrawler_play.png',
              ],
            }),
          ),
        ),
        width: v.pipe(
          v.number(),
          v.description('The width of the image.'),
          v.metadata({ examples: [1280] }),
        ),
      }),
    ),
    v.description('An array containing reference information about all available image files.'),
  ),
  type: v.pipe(
    v.picklist(['caution', 'custom', 'default']),
    v.description(
      'The type of the picture:\n\nOption descriptions:\n * `caution` - An image that is appropriate for all ages.\n * `custom` - A custom image for the video.\n * `default` - The default image for the video.\n',
    ),
    v.metadata({ examples: ['caution'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description("The picture's URI."),
    v.metadata({ examples: ['/users/152184/pictures/12345'] }),
  ),
})

export type Picture = v.InferOutput<typeof PictureSchema>

export const CategorySchema = v.object({
  icon: v.optional(v.pipe(PictureSchema, v.description('The active icon for the category.'))),
  last_video_featured_time: v.pipe(
    v.string(),
    v.description('The last time, in ISO 8601 format, that a video was featured.'),
    v.metadata({ examples: ['2017-05-17T17:46:09+00:00'] }),
  ),
  link: v.pipe(
    v.string(),
    v.description('The URL to access the category in a browser.'),
    v.metadata({ examples: ['https://vimeo.com/categories/animation'] }),
  ),
  metadata: v.pipe(
    v.object({
      connections: v.pipe(
        v.object({
          channels: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of channels on this connection.'),
                v.metadata({ examples: [90] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/categories/animation/channels'] }),
              ),
            }),
            v.description('Information about the channels related to this category.'),
          ),
          groups: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of groups on this connection.'),
                v.metadata({ examples: [15] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/categories/animation/groups'] }),
              ),
            }),
            v.description('Information about the groups related to this category.'),
          ),
          users: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of users on this connection.'),
                v.metadata({ examples: [140] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/categories/animation/videos'] }),
              ),
            }),
            v.description('Information about the users related to this category.'),
          ),
          videos: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of videos on this connection.'),
                v.metadata({ examples: [960] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/categories/animation/videos'] }),
              ),
            }),
            v.description('Information about the videos related to this category.'),
          ),
        }),
        v.description('A collection of information that is connected to this resource.'),
      ),
      interactions: v.pipe(
        v.object({
          follow: v.pipe(
            v.object({
              added: v.pipe(
                v.boolean(),
                v.description('Whether the authenticated user has followed this category.'),
                v.metadata({ examples: [true] }),
              ),
              added_time: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "The time in ISO 8601 format that the user followed this category, or the null value if the user hasn't followed this category.",
                ),
                v.metadata({ examples: ['2017-05-17T17:46:09+00:00'] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description(
                  'The URI for following or unfollowing this category: PUT to this URI to follow the category, or DELETE to this URI to unfollow the category.',
                ),
                v.metadata({ examples: ['/users/152184/categories/animation'] }),
              ),
            }),
            v.description(
              'An action indicating if the authenticated user has followed this category.',
            ),
          ),
        }),
        v.description('The permissible actions related to the category.'),
      ),
    }),
    v.description('Metadata about the category.'),
  ),
  name: v.pipe(
    v.string(),
    v.description('The display name that identifies the category.'),
    v.metadata({ examples: ['Animation'] }),
  ),
  parent: v.pipe(
    v.nullable(
      v.object({
        link: v.pipe(
          v.string(),
          v.description('The URL to access the parent category in a browser.'),
          v.metadata({ examples: ['https://vimeo.com/categories/animation'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The display name that identifies the parent category.'),
          v.metadata({ examples: ['Animation'] }),
        ),
        uri: v.pipe(
          v.string(),
          v.description('The unique identifier to access the parent of this category resource.'),
          v.metadata({ examples: ['/categories/animation'] }),
        ),
      }),
    ),
    v.description(
      "The container of this category's parent category, if the current category is a subcategory.",
    ),
  ),
  pictures: v.pipe(
    PictureSchema,
    v.description('The active picture for this category; defaults to vertical color bars.'),
  ),
  resource_key: v.pipe(
    v.string(),
    v.description('The resource key of the category.'),
    v.metadata({ examples: ['e5595241643259c658ed6c85ca82985a6341edc7'] }),
  ),
  subcategories: v.optional(
    v.pipe(
      v.array(
        v.object({
          link: v.pipe(
            v.string(),
            v.description('The URL to access the subcategory in a browser.'),
            v.metadata({ examples: ['https://vimeo.com/categories/animation/2d/videos'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The display name that identifies the subcategory.'),
            v.metadata({ examples: ['2D'] }),
          ),
          uri: v.pipe(
            v.string(),
            v.description('The unique identifier to access the subcategory resource.'),
            v.metadata({ examples: ['/categories/animation/subcategories/2d'] }),
          ),
        }),
      ),
      v.description(
        'All the subcategories that belong to this category, if the current category is a top-level parent.',
      ),
    ),
  ),
  top_level: v.pipe(
    v.boolean(),
    v.description("Whether the category isn't a subcategory of another category."),
    v.metadata({ examples: [true] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description('The unique identifier to access the category resource.'),
    v.metadata({ examples: ['/categories/animation'] }),
  ),
})

export type Category = v.InferOutput<typeof CategorySchema>

export const TagSchema = v.object({
  canonical: v.pipe(
    v.string(),
    v.description('The normalized canonical tag name.'),
    v.metadata({ examples: ['awesome'] }),
  ),
  metadata: v.pipe(
    v.object({
      connections: v.pipe(
        v.object({
          videos: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of videos on this connection.'),
                v.metadata({ examples: [34371] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/tags/awesome/videos'] }),
              ),
            }),
            v.description('Information about the videos related to this tag.'),
          ),
        }),
        v.description('A collection of information that is connected to this resource.'),
      ),
    }),
    v.description('Metadata about the group.'),
  ),
  name: v.pipe(v.string(), v.description('The tag value.'), v.metadata({ examples: ['awesome'] })),
  resource_key: v.pipe(
    v.string(),
    v.description("The tag's resource key string."),
    v.metadata({ examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description('The canonical relative URI of the tag.'),
    v.metadata({ examples: ['/videos/258684937/tags/awesome'] }),
  ),
})

export type Tag = v.InferOutput<typeof TagSchema>

export const UserSchema = v.object({
  account: v.pipe(
    v.picklist([
      'basic',
      'business',
      'live_business',
      'live_premium',
      'live_pro',
      'plus',
      'pro',
      'pro_unlimited',
      'producer',
    ]),
    v.description(
      "The user's account type:\n\nOption descriptions:\n * `basic` - The user has a Vimeo Basic subscription.\n * `business` - The user has a Vimeo Business subscription.\n * `live_business` - The user has a Vimeo Business Live subscription.\n * `live_premium` - The user has a Vimeo Premium subscription.\n * `live_pro` - The user has a Vimeo PRO Live subscription.\n * `plus` - The user has a Vimeo Plus subscription.\n * `pro` - The user has a Vimeo Pro subscription.\n * `pro_unlimited` - The user has a Vimeo PRO Unlimited subscription.\n * `producer` - The user has a Vimeo Producer subscription.\n",
    ),
    v.metadata({ examples: ['basic'] }),
  ),
  bio: v.pipe(
    v.nullable(v.string()),
    v.description("The user's bio."),
    v.metadata({
      examples: ['This is where you will find videos and news updates from the staff.'],
    }),
  ),
  content_filter: v.optional(
    v.pipe(
      v.union([
        v.literal('drugs'),
        v.literal('language'),
        v.literal('nudity'),
        v.literal('safe'),
        v.literal('unrated'),
        v.literal('violence'),
      ]),
      v.description(
        "The user's content filters:\n\nOption descriptions:\n * `drugs` - Drugs or alcohol use.\n * `language` - Profanity or sexually suggestive content.\n * `nudity` - Nudity.\n * `safe` - Suitable for all audiences.\n * `unrated` - No rating.\n * `violence` - Violent or graphic content.\n",
      ),
      v.metadata({ examples: ['drugs'] }),
    ),
  ),
  created_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the user account was created.'),
    v.metadata({ examples: ['2007-01-18T16:40:11+00:00'] }),
  ),
  email: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The user's email address. This data requires a bearer token with the `email` scope.",
      ),
      v.metadata({ examples: ['user@example.com'] }),
    ),
  ),
  link: v.pipe(
    v.string(),
    v.description("The absolute URL of this user's profile page."),
    v.metadata({ examples: ['https://vimeo.com/staff'] }),
  ),
  location: v.pipe(
    v.nullable(v.string()),
    v.description("The user's location."),
    v.metadata({ examples: ['New York City'] }),
  ),
  metadata: v.pipe(
    v.object({
      connections: v.pipe(
        v.object({
          albums: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of albums on this connection.'),
                v.metadata({ examples: [3] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/albums'] }),
              ),
            }),
            v.description('Information about the albums created by this user.'),
          ),
          appearances: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of appearances on this connection.'),
                v.metadata({ examples: [6] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/appearances'] }),
              ),
            }),
            v.description('Information about the appearances of this user in other videos.'),
          ),
          block: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                ),
              ),
              total: v.pipe(
                v.number(),
                v.description(
                  'The total number of blocked users on this connection. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: [73] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description(
                  'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: ['/me/block'] }),
              ),
            }),
            v.description(
              'Information on the users that the current user has blocked. This data requires a bearer token with the `private` scope.',
            ),
          ),
          categories: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of categories on this connection.'),
                v.metadata({ examples: [5] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/categories'] }),
              ),
            }),
            v.description("Information about this user's followed categories."),
          ),
          channels: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of channels on this connection.'),
                v.metadata({ examples: [4] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/channels'] }),
              ),
            }),
            v.description("Information about this user's subscribed channels."),
          ),
          feed: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/feed'] }),
              ),
            }),
            v.description("Information about this user's feed."),
          ),
          folders: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of folders on this connection.'),
                v.metadata({ examples: [9] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/me/folders'] }),
              ),
            }),
            v.description("Information about this user's folders."),
          ),
          followers: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of followers on this connection.'),
                v.metadata({ examples: [12] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/followers'] }),
              ),
            }),
            v.description("Information about the user's followers."),
          ),
          following: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of users on this connection.'),
                v.metadata({ examples: [47] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/following'] }),
              ),
            }),
            v.description('Information about the users that the current user is following.'),
          ),
          groups: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of groups on this connection.'),
                v.metadata({ examples: [2] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/groups'] }),
              ),
            }),
            v.description('Information about the groups created by this user.'),
          ),
          likes: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of likes on this connection.'),
                v.metadata({ examples: [300] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/likes'] }),
              ),
            }),
            v.description('Information about the videos that this user has liked.'),
          ),
          moderated_channels: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of channels on this connection.'),
                v.metadata({ examples: [1] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/channels?filter=moderated'] }),
              ),
            }),
            v.description('Information about the channels that this user moderates.'),
          ),
          pictures: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of pictures on this connection.'),
                v.metadata({ examples: [3] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/pictures'] }),
              ),
            }),
            v.description("Information about this user's portraits."),
          ),
          portfolios: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of portfolios on this connection.'),
                v.metadata({ examples: [5] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/portfolios'] }),
              ),
            }),
            v.description("Information about this user's portfolios."),
          ),
          recommended_channels: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                ),
              ),
              total: v.pipe(
                v.number(),
                v.description(
                  'The total number of channels on this connection. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: [4] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description(
                  'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: ['/me/recommendations/channels'] }),
              ),
            }),
            v.description(
              'A collection of recommended channels for the current user to follow. This data requires a bearer token with the `private` scope.',
            ),
          ),
          recommended_users: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                ),
              ),
              total: v.pipe(
                v.number(),
                v.description(
                  'The total number of users on this connection. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: [6] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description(
                  'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: ['/me/recommendations/users'] }),
              ),
            }),
            v.description(
              'A Collection of recommended users for the current user to follow. This data requires a bearer token with the `private` scope.',
            ),
          ),
          shared: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of videos on this connection.'),
                v.metadata({ examples: [15] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/shared/videos'] }),
              ),
            }),
            v.description('Information about the videos that have been shared with this user.'),
          ),
          videos: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of videos on this connection.'),
                v.metadata({ examples: [36] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/videos'] }),
              ),
            }),
            v.description('Information about the videos uploaded by this user.'),
          ),
          watched_videos: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of videos on this connection.'),
                v.metadata({ examples: [322] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/me/watched/videos'] }),
              ),
            }),
            v.description('Information about the videos that this user has watched.'),
          ),
          watchlater: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of videos on this connection.'),
                v.metadata({ examples: [14] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/watchlater'] }),
              ),
            }),
            v.description('Information about the videos that this user wants to watch later.'),
          ),
        }),
        v.description('The list of resource URIs related to the user.'),
      ),
      interactions: v.object({
        add_privacy_user: v.optional(
          v.partial(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of the HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                ),
              ),
              uri: v.pipe(
                v.string(),
                v.description(
                  'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: ['/channels/152184/privacy/users'] }),
              ),
            }),
          ),
        ),
        block: v.pipe(
          v.object({
            added: v.pipe(
              v.boolean(),
              v.description('Whether a user is blocking the current user.'),
              v.metadata({ examples: [true] }),
            ),
            added_time: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The time in ISO 8601 format when the block occurred, or the null value if no block exists.',
              ),
              v.metadata({ examples: ['2017-05-16T15:05:43+00:00'] }),
            ),
            options: v.pipe(
              v.array(v.string()),
              v.description('An array of the HTTP methods permitted on this URI.'),
            ),
            uri: v.pipe(
              v.string(),
              v.description('The URI to block or unblock the user.'),
              v.metadata({ examples: ['/me/block/3766357'] }),
            ),
          }),
          v.description('Information related to the block status of this user.'),
        ),
        follow: v.pipe(
          v.object({
            added: v.pipe(
              v.boolean(),
              v.description('Whether a user is following the current user.'),
              v.metadata({ examples: [true] }),
            ),
            options: v.pipe(
              v.array(v.string()),
              v.description('An array of the HTTP methods permitted on this URI.'),
            ),
            uri: v.pipe(
              v.string(),
              v.description('The URI to follow the user.'),
              v.metadata({ examples: ['/users/152184/following/3766357'] }),
            ),
          }),
          v.description('Information related to the followed status of this user.'),
        ),
        report: v.pipe(
          v.object({
            options: v.pipe(
              v.array(v.string()),
              v.description('An array of the HTTP methods permitted on this URI.'),
            ),
            reason: v.pipe(
              v.array(v.string()),
              v.description('List of valid reasons for reporting a video.'),
            ),
            uri: v.pipe(
              v.string(),
              v.description('The API URI that resolves to the connection data.'),
              v.metadata({ examples: ['/users/152184/report'] }),
            ),
          }),
          v.description('Information regarding where and how to report a user.'),
        ),
      }),
    }),
    v.description("The user's metadata."),
  ),
  name: v.pipe(
    v.string(),
    v.description("The user's display name."),
    v.metadata({ examples: ['Vimeo Staff'] }),
  ),
  pictures: v.pipe(PictureSchema, v.description('The active portrait of this user.')),
  preferences: v.optional(
    v.partial(
      v.object({
        videos: v.partial(
          v.object({
            privacy: v.partial(
              v.object({
                add: v.pipe(
                  v.boolean(),
                  v.description("Whether other users can add the user's videos."),
                  v.metadata({ examples: [true] }),
                ),
                comments: v.pipe(
                  v.picklist(['anybody', 'contacts', 'nobody']),
                  v.description(
                    "The user's privacy preference for comments:\n\nOption descriptions:\n * `anybody` - Anyone can comment on the user's videos.\n * `contacts` - Only contacts can comment on the user's videos.\n * `nobody` - No one can comment on the user's videos.\n",
                  ),
                  v.metadata({ examples: ['anybody'] }),
                ),
                download: v.pipe(
                  v.boolean(),
                  v.description("Whether other users can download the user's videos."),
                  v.metadata({ examples: [true] }),
                ),
                embed: v.pipe(
                  v.picklist(['private', 'public', 'whitelist']),
                  v.description(
                    "The user's privacy preference for embeds:\n\nOption descriptions:\n * `private` - Only the user can embed their own videos.\n * `public` - Anyone can embed the user's videos.\n * `whitelist` - Only those on the whitelist can embed the user's videos.\n",
                  ),
                  v.metadata({ examples: ['private'] }),
                ),
                view: v.pipe(
                  v.picklist([
                    'anybody',
                    'contacts',
                    'disable',
                    'nobody',
                    'password',
                    'unlisted',
                    'users',
                  ]),
                  v.description(
                    "The user's privacy preference for views:\n\nOption descriptions:\n * `anybody` - Anyone can view the user's videos.\n * `contacts` - Only contacts can view the user's videos.\n * `disable` - Views are disabled for the user's videos.\n * `nobody` - No one except the user can view the user's videos.\n * `password` - Only those with the password can view the user's videos.\n * `unlisted` - Anybody can view the user's videos if they have a link.\n * `users` - Only other Vimeo members can view the user's videos.\n",
                  ),
                  v.metadata({ examples: ['anybody'] }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
  ),
  resource_key: v.pipe(
    v.string(),
    v.description("The user's resource key string."),
    v.metadata({ examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'] }),
  ),
  upload_quota: v.pipe(
    v.object({
      lifetime: v.pipe(
        v.object({
          free: v.pipe(
            v.nullable(v.number()),
            v.description('The number of bytes remaining in your lifetime maximum.'),
            v.metadata({ examples: [5000000] }),
          ),
          max: v.pipe(
            v.nullable(v.number()),
            v.description(
              'The total number of bytes that you can upload across the lifetime of your account.',
            ),
            v.metadata({ examples: [5368709120] }),
          ),
          used: v.pipe(
            v.nullable(v.number()),
            v.description(
              "The number of bytes that you've already uploaded against your lifetime limit.",
            ),
            v.metadata({ examples: [5368704120] }),
          ),
        }),
        v.description("Information about the user's lifetime upload usage."),
      ),
      periodic: v.pipe(
        v.object({
          free: v.pipe(
            v.nullable(v.number()),
            v.description(
              'The number of bytes remaining in your upload quota for the current period.',
            ),
            v.metadata({ examples: [5000000] }),
          ),
          max: v.pipe(
            v.nullable(v.number()),
            v.description('The total number of bytes that you can upload per period.'),
            v.metadata({ examples: [5368709120] }),
          ),
          reset_date: v.pipe(
            v.nullable(v.string()),
            v.description('The time in ISO 8601 format when your upload quota resets.'),
            v.metadata({ examples: ['2029-03-13T02:35:13-04:00'] }),
          ),
          used: v.pipe(
            v.nullable(v.number()),
            v.description(
              "The number of bytes that you've already uploaded against your quota in the current period.",
            ),
            v.metadata({ examples: [5368704120] }),
          ),
        }),
        v.description("Information about the user's usage for the current period."),
      ),
      space: v.pipe(
        v.object({
          free: v.pipe(
            v.number(),
            v.description('The number of bytes remaining in your upload quota.'),
            v.metadata({ examples: [5000000] }),
          ),
          max: v.pipe(
            v.nullable(v.number()),
            v.description('The maximum number of bytes allotted to your upload quota.'),
            v.metadata({ examples: [5368709120] }),
          ),
          showing: v.pipe(
            v.picklist(['lifetime', 'periodic']),
            v.description(
              'Whether the values of the upload_quota.space fields are for the lifetime quota or the periodic quota.',
            ),
            v.metadata({ examples: ['lifetime'] }),
          ),
          used: v.pipe(
            v.number(),
            v.description("The number of bytes that you've already uploaded against your quota."),
            v.metadata({ examples: [5368704120] }),
          ),
        }),
        v.description(
          "Information about the user's upload space remaining for the current period.",
        ),
      ),
    }),
    v.description(
      'Appears only when the user has upload access and is looking at their own user record.',
    ),
  ),
  uri: v.pipe(
    v.string(),
    v.description("The user's canonical relative URI."),
    v.metadata({ examples: ['/users/152184'] }),
  ),
  websites: v.pipe(
    v.array(
      v.object({
        description: v.pipe(
          v.nullable(v.string()),
          v.description("The website's description."),
          v.metadata({ examples: ['Follow us on Twitter!'] }),
        ),
        link: v.pipe(
          v.string(),
          v.description('The URL of the website.'),
          v.metadata({ examples: ['https://twitter.com/vimeo'] }),
        ),
        name: v.pipe(
          v.nullable(v.string()),
          v.description('The name of the website.'),
          v.metadata({ examples: ['Twitter'] }),
        ),
      }),
    ),
    v.description("The user's websites."),
  ),
})

export type User = v.InferOutput<typeof UserSchema>

export const ChannelSchema = v.object({
  categories: v.pipe(
    v.array(CategorySchema),
    v.description(
      'The categories to which this channel belongs as specified by the channel moderators.',
    ),
  ),
  created_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the channel was created.'),
    v.metadata({ examples: ['2007-10-23T17:00:43+00:00'] }),
  ),
  description: v.pipe(
    v.nullable(v.string()),
    v.description("A brief explanation of the channel's content."),
    v.metadata({
      examples: ['We really love videos, and these are the videos we really, really love.'],
    }),
  ),
  header: v.pipe(
    PictureSchema,
    v.description('The banner that appears by default at the top of the channel page.'),
  ),
  link: v.pipe(
    v.string(),
    v.description('The URL to access the channel in a browser.'),
    v.metadata({ examples: ['https://vimeo.com/channels/staffpicks'] }),
  ),
  metadata: v.pipe(
    v.object({
      connections: v.pipe(
        v.object({
          privacy_users: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                ),
              ),
              total: v.pipe(
                v.number(),
                v.description(
                  'The total number of users on this connection. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: [36] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description(
                  'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: ['/channels/927/privacy/users'] }),
              ),
            }),
            v.description(
              'Information provided to channel moderators about which users they have specifically permitted to access a private channel. This data requires a bearer token with the `private` scope.',
            ),
          ),
          users: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of users on this connection.'),
                v.metadata({ examples: [794634] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/channels/927/users'] }),
              ),
            }),
            v.description('Information about the users following or moderating this channel.'),
          ),
          videos: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of videos on this connection.'),
                v.metadata({ examples: [12448] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/channels/927/videos'] }),
              ),
            }),
            v.description('Information about the videos that belong to this channel.'),
          ),
        }),
        v.description('A collection of information that is connected to this resource.'),
      ),
      interactions: v.pipe(
        v.nullable(
          v.object({
            add_moderators: v.pipe(
              v.object({
                options: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  ),
                ),
                uri: v.pipe(
                  v.string(),
                  v.description(
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  ),
                  v.metadata({ examples: ['/channels/1234/moderators'] }),
                ),
              }),
              v.description(
                'An action indicating that the authenticated user is the owner of the channel and may therefore add other users as channel moderators. This data requires a bearer token with the `private` scope.',
              ),
            ),
            add_to: v.pipe(
              v.nullable(
                v.object({
                  options: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                    ),
                  ),
                  uri: v.pipe(
                    v.string(),
                    v.description(
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    ),
                    v.metadata({ examples: ['/channels/1234/videos/5678'] }),
                  ),
                }),
              ),
              v.description(
                'When a channel appears in the context of adding or removing a video from it (`/videos/{video_id}/available_channels`), include information about adding or removing the video. This data requires a bearer token with the `private` scope.',
              ),
            ),
            follow: v.pipe(
              v.object({
                added: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the authenticated user has followed this channel. This data requires a bearer token with the `private` scope.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                added_time: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "The time in ISO 8601 format that the user followed this channel, or the null value if the user hasn't followed the channel. This data requires a bearer token with the `private` scope.",
                  ),
                  v.metadata({ examples: ['2017-05-22T17:50:11+00:00'] }),
                ),
                type: v.pipe(
                  v.nullable(v.picklist(['moderator', 'subscriber'])),
                  v.description(
                    'Whether the authenticated user is a moderator or subscriber. This data requires a bearer token with the `private` scope.\n\nOption descriptions:\n * `moderator` - The authenticated user is a moderator.\n * `subscriber` - The authenticated user is a subscriber.\n',
                  ),
                  v.metadata({ examples: ['moderator'] }),
                ),
                uri: v.pipe(
                  v.string(),
                  v.description(
                    'The URI for following or unfollowing this channel. PUT to this URI to follow the channel, or DELETE to this URI to unfollow the channel. This data requires a bearer token with the `private` scope.',
                  ),
                  v.metadata({ examples: ['/users/1234/channels/927'] }),
                ),
              }),
              v.description(
                'An action indicating if the authenticated user has followed this channel. This data requires a bearer token with the `private` scope.',
              ),
            ),
            moderate_videos: v.pipe(
              v.object({
                options: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of HTTP methods allowed on this URI. This data requires a bearer token with the `private` scope.',
                  ),
                ),
                uri: v.pipe(
                  v.string(),
                  v.description(
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  ),
                  v.metadata({ examples: ['/channels/1234/videos'] }),
                ),
              }),
              v.description(
                'An action indicating that the authenticated user is a moderator of the channel and may therefore add or remove videos from the channel. This data requires a bearer token with the `private` scope.',
              ),
            ),
          }),
        ),
        v.description('A list of resource URIs related to the channel.'),
      ),
    }),
    v.description('Metadata about the channel.'),
  ),
  modified_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the album was last modified.'),
    v.metadata({ examples: ['2018-03-21T22:52:29+00:00'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The display name that identifies the channel.'),
    v.metadata({ examples: ['Vimeo Staff Picks'] }),
  ),
  pictures: v.pipe(
    PictureSchema,
    v.description(
      'The active image for the channel; defaults to the thumbnail of the last video added to the channel.',
    ),
  ),
  privacy: v.pipe(
    v.object({
      view: v.pipe(
        v.picklist(['anybody', 'moderators', 'users']),
        v.description(
          'Who can view the channel:\n\nOption descriptions:\n * `anybody` - Anyone can view the channel.\n * `moderators` - Only moderators can view the channel.\n * `users` - Only registered users can view the channel.\n',
        ),
        v.metadata({ examples: ['anybody'] }),
      ),
    }),
    v.description('The privacy settings of the channel.'),
  ),
  resource_key: v.pipe(
    v.string(),
    v.description('The channel resource key.'),
    v.metadata({ examples: ['e5595241643259c658ed6c85ca82985a6341edc7'] }),
  ),
  tags: v.pipe(v.array(TagSchema), v.description('An array of all tags assigned to this channel.')),
  uri: v.pipe(
    v.string(),
    v.description('The unique identifier to access the channel resource.'),
    v.metadata({ examples: ['/channels/927'] }),
  ),
  user: v.pipe(UserSchema, v.description('The Vimeo user who owns the channel.')),
})

export type Channel = v.InferOutput<typeof ChannelSchema>

export const EmbedSettingsSchema = v.object({
  buttons: v.pipe(
    v.object({
      embed: v.pipe(
        v.boolean(),
        v.description('Whether the Embed button appears in the embeddable player for this video.'),
        v.metadata({ examples: [true] }),
      ),
      fullscreen: v.pipe(
        v.boolean(),
        v.description(
          'Whether the Fullscreen button appears in the embeddable player for this video.',
        ),
        v.metadata({ examples: [true] }),
      ),
      hd: v.pipe(
        v.boolean(),
        v.description('Whether the HD button appears in the embeddable player for this video.'),
        v.metadata({ examples: [true] }),
      ),
      like: v.pipe(
        v.boolean(),
        v.description('Whether the Like button appears in the embeddable player for this video.'),
        v.metadata({ examples: [true] }),
      ),
      scaling: v.pipe(
        v.boolean(),
        v.description(
          'Whether the Scaling button appears in the embeddable player for this video.',
        ),
        v.metadata({ examples: [true] }),
      ),
      share: v.pipe(
        v.boolean(),
        v.description('Whether the Share button appears in the embeddable player for this video.'),
        v.metadata({ examples: [true] }),
      ),
      watchlater: v.pipe(
        v.boolean(),
        v.description(
          'Whether the Watch Later button appears in the embeddable player for this video.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description(
      'A collection of information about the buttons that appear on the interface of the embeddable player.',
    ),
  ),
  color: v.pipe(
    v.string(),
    v.description(
      'The primary player color, which controls the color of the progress bar, buttons, and more.',
    ),
    v.metadata({ examples: ['#0a0808'] }),
  ),
  logos: v.pipe(
    v.object({
      custom: v.pipe(
        v.object({
          active: v.pipe(
            v.boolean(),
            v.description('Whether the custom logo appears in the embeddable player.'),
            v.metadata({ examples: [true] }),
          ),
          link: v.pipe(
            v.string(),
            v.description('The URL that loads upon clicking the custom logo.'),
            v.metadata({ examples: ['http://example.com'] }),
          ),
          sticky: v.pipe(
            v.boolean(),
            v.description(
              'Whether the custom logo appears even when the player interface is hidden.',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
        v.description(
          'A collection of information relating to custom logos in the embeddable player.',
        ),
      ),
      vimeo: v.pipe(
        v.boolean(),
        v.description('Whether the Vimeo logo appears in the embeddable player for this video.'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description(
      'A collection of information about the logo in the corner of the embeddable player.',
    ),
  ),
  playbar: v.pipe(
    v.boolean(),
    v.description('Whether the playbar appears in the embeddable player for this video.'),
    v.metadata({ examples: [true] }),
  ),
  speed: v.pipe(
    v.boolean(),
    v.description('Whether the speed controls appear in the embeddable player for this video.'),
    v.metadata({ examples: [true] }),
  ),
  title: v.pipe(
    v.object({
      name: v.pipe(
        v.picklist(['hide', 'show', 'user']),
        v.description(
          'How the embeddable player handles the video title:\n\nOption descriptions:\n * `hide` - The title is hidden.\n * `show` - The title is shown.\n',
        ),
        v.metadata({ examples: ['hide'] }),
      ),
      owner: v.pipe(
        v.picklist(['hide', 'show', 'user']),
        v.description(
          "How the embeddable player handles the video owner's information:\n\nOption descriptions:\n * `hide` - The owner's information is hidden.\n * `show` - The owner's information is shown.\n",
        ),
        v.metadata({ examples: ['hide'] }),
      ),
      portrait: v.pipe(
        v.picklist(['hide', 'show', 'user']),
        v.description(
          "How the embeddable player handles the video owner's portrait:\n\nOption descriptions:\n * `hide` - The owner's portrait is hidden\n * `show` - The owner's portrait is shown.\n",
        ),
        v.metadata({ examples: ['hide'] }),
      ),
    }),
    v.description("A collection of information relating to the embeddable player's title bar."),
  ),
  uri: v.optional(
    v.pipe(
      v.string(),
      v.description('The URI of the embed preset.'),
      v.metadata({ examples: ['/videos/258684937/presets/12345'] }),
    ),
  ),
  volume: v.pipe(
    v.boolean(),
    v.description('Whether the volume controls appear in the embeddable player for this video.'),
    v.metadata({ examples: [true] }),
  ),
})

export type EmbedSettings = v.InferOutput<typeof EmbedSettingsSchema>

export const ProjectSchema = v.object({
  created_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the project was created.'),
    v.metadata({ examples: ['2017-05-23T14:36:22+00:00'] }),
  ),
  metadata: v.pipe(
    v.object({
      connections: v.pipe(
        v.object({
          videos: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of videos on this connection.'),
                v.metadata({ examples: [12] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/projects/12345/videos'] }),
              ),
            }),
            v.description(
              'A standard connection object indicating how to get all the videos in this project.',
            ),
          ),
        }),
        v.description('A list of resource URIs related to the project.'),
      ),
    }),
    v.description("The project's metadata."),
  ),
  modified_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the project was last modified.'),
    v.metadata({ examples: ['2017-05-23T14:36:22+00:00'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the folder.'),
    v.metadata({ examples: ['Rough cuts'] }),
  ),
  resource_key: v.pipe(
    v.string(),
    v.description('The resource key string of the project.'),
    v.metadata({ examples: ['dc724af18fbdd4e59189f5fe768a5f8311527050'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description('The URI of the project.'),
    v.metadata({ examples: ['/me/projects/12345'] }),
  ),
  user: v.pipe(UserSchema, v.description('The owner of the project.')),
})

export type Project = v.InferOutput<typeof ProjectSchema>

export const VideoSchema = v.object({
  categories: v.pipe(
    v.array(CategorySchema),
    v.description('The categories to which this video belongs.'),
  ),
  content_rating: v.pipe(v.array(v.string()), v.description('The content ratings of this video.')),
  context: v.pipe(
    v.object({
      action: v.pipe(
        v.picklist(['Added to', 'Appearance by', 'Liked by', 'Uploaded by']),
        v.description(
          'The contextual action:\n\nOption descriptions:\n * `Added to` - An Added To action.\n * `Appearance by` - An Appearance By action.\n * `Liked by` - A Liked By action.\n * `Uploaded by` - An Unloaded By action.\n',
        ),
        v.metadata({ examples: ['Added to'] }),
      ),
      resource: v.pipe(
        v.nullable(v.object({})),
        v.description(
          'The contextual resource: a user, group, or channel representation, or an object of a tag.',
        ),
      ),
      resource_type: v.pipe(
        v.string(),
        v.description('The contextual resource type.'),
        v.metadata({ examples: ['clip'] }),
      ),
    }),
    v.description(
      "The context of the video's subscription, if this video is part of a subscription.",
    ),
  ),
  created_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the video was created.'),
    v.metadata({ examples: ['2018-03-05T21:04:47+00:00'] }),
  ),
  description: v.pipe(
    v.nullable(v.string()),
    v.description("A brief explanation of the video's content."),
    v.metadata({ examples: ['A celebration of 10 years of Staff Picks.'] }),
  ),
  duration: v.pipe(
    v.number(),
    v.description("The video's duration in seconds."),
    v.metadata({ examples: [81] }),
  ),
  embed: v.pipe(EmbedSettingsSchema, v.description('Information about embedding this video.')),
  height: v.pipe(
    v.number(),
    v.description("The video's height in pixels."),
    v.metadata({ examples: [1080] }),
  ),
  language: v.pipe(
    v.nullable(v.string()),
    v.description("The video's primary language."),
    v.metadata({ examples: ['en-US'] }),
  ),
  last_user_action_event_date: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The time in ISO 8601 format when the user last modified the video.'),
      v.metadata({ examples: ['2018-03-21T23:08:22+00:00'] }),
    ),
  ),
  license: v.pipe(
    v.picklist(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0']),
    v.description(
      'The [Creative Commons](http://creativecommons.org/licenses/) license used for the video:\n\nOption descriptions:\n * `by` - Attribution\n * `by-nc` - Attribution Non-Commercial\n * `by-nc-nd` - Attribution Non-Commercial No Derivatives\n * `by-nc-sa` - Attribution Non-Commercial Share Alike\n * `by-nd` - Attribution No Derivatives\n * `by-sa` - Attribution Share Alike\n * `cc0` - Public Domain Dedication\n',
    ),
    v.metadata({ examples: ['by'] }),
  ),
  link: v.pipe(
    v.string(),
    v.description('The link to the video.'),
    v.metadata({ examples: ['https://vimeo.com/258684937'] }),
  ),
  metadata: v.pipe(
    v.object({
      connections: v.pipe(
        v.object({
          available_albums: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                ),
              ),
              total: v.pipe(
                v.number(),
                v.description(
                  'The total number of albums on this connection. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: [14] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description(
                  'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: ['/videos/258684937/videos/available_albums'] }),
              ),
            }),
            v.description(
              'Information about the albums to which this video may be added. This data requires a bearer token with the `private` scope.',
            ),
          ),
          available_channels: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                ),
              ),
              total: v.pipe(
                v.number(),
                v.description(
                  'The total number of channels on this connection. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: [14] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description(
                  'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: ['/videos/258684937/videos/available_channels'] }),
              ),
            }),
            v.description(
              'Information about the channels to which this video may be added. This data requires a bearer token with the `private` scope.',
            ),
          ),
          comments: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of comments on this connection.'),
                v.metadata({ examples: [14] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/videos/258684937/comments'] }),
              ),
            }),
            v.description('Information about the comments on this video.'),
          ),
          credits: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  options: v.pipe(
                    v.array(v.string()),
                    v.description('An array of HTTP methods permitted on this URI.'),
                  ),
                  total: v.pipe(
                    v.number(),
                    v.description('The total number of users on this connection.'),
                    v.metadata({ examples: [4] }),
                  ),
                  uri: v.pipe(
                    v.string(),
                    v.description('The API URI that resolves to the connection data.'),
                    v.metadata({ examples: ['/videos/258684937/credits'] }),
                  ),
                }),
              ),
            ),
            v.description('Information about the users credited in this video.'),
          ),
          likes: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of likes on this connection.'),
                v.metadata({ examples: [230] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/videos/258684937/likes'] }),
              ),
            }),
            v.description('Information about the users who have liked this video.'),
          ),
          ondemand: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              resource_key: v.pipe(
                v.string(),
                v.description('The On Demand connection resource key.'),
                v.metadata({ examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/ondemand/pages/61326'] }),
              ),
            }),
            v.description("Information about this video's ondemand data."),
          ),
          pictures: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods allowed on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('Total number of thumbnails on this connection.'),
                v.metadata({ examples: [1] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/videos/258684937/pictures'] }),
              ),
            }),
            v.description("Information about this video's thumbnails."),
          ),
          playback: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/videos/258684937/playback'] }),
              ),
            }),
            v.description('The DRM playback status connection for this video.'),
          ),
          recommendations: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  options: v.pipe(
                    v.array(v.string()),
                    v.description('An array of HTTP methods allowed on this URI.'),
                  ),
                  uri: v.pipe(
                    v.string(),
                    v.description('The API URI that resolves to the connection data.'),
                    v.metadata({ examples: ['/videos/258684937/recommendations'] }),
                  ),
                }),
              ),
            ),
            v.description('The recommendations for this video.'),
          ),
          related: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  options: v.pipe(
                    v.array(v.string()),
                    v.description('An array of HTTP methods allowed on this URI.'),
                  ),
                  uri: v.pipe(
                    v.string(),
                    v.description('The API URI that resolves to the connection data.'),
                    v.metadata({ examples: ['/videos/258684937?offset=10'] }),
                  ),
                }),
              ),
            ),
            v.description('Related content for this video.'),
          ),
          season: v.pipe(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of this season.'),
                v.metadata({ examples: ['Season 1'] }),
              ),
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/ondemand/pages/61326/season/12345'] }),
              ),
            }),
            v.description("Information about the video's season."),
          ),
          texttracks: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of text tracks on this connection.'),
                v.metadata({ examples: [2] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/videos/258684937/texttracks'] }),
              ),
            }),
            v.description("Information about this video's text tracks."),
          ),
          trailer: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              resource_key: v.pipe(
                v.string(),
                v.description('The trailer connection resource key.'),
                v.metadata({ examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/ondemand/pages/61326/videos/12345'] }),
              ),
            }),
            v.description("Information about this video's VOD trailer."),
          ),
          users_with_access: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of users on this connection.'),
                v.metadata({ examples: [8] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/videos/258684937/privacy/users'] }),
              ),
            }),
            v.description(
              'Information about the user privacy of this video, if the video privacy is `users`.',
            ),
          ),
          versions: v.pipe(
            v.object({
              current_uri: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The URI of the current version of the video.'),
                  v.metadata({ examples: ['/videos/258684937/versions/12345'] }),
                ),
              ),
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              resource_key: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The resource key string of the current version of the video.'),
                  v.metadata({ examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'] }),
                ),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of versions on this connection.'),
                v.metadata({ examples: [3] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/videos/258684937/versions'] }),
              ),
            }),
            v.description('Information about the versions of this video.'),
          ),
        }),
        v.description('A list of resource URIs related to the video.'),
      ),
      interactions: v.pipe(
        v.object({
          buy: v.pipe(
            v.nullable(
              v.object({
                currency: v.pipe(
                  v.nullable(v.string()),
                  v.description("The currency code for the current user's region."),
                  v.metadata({ examples: ['USD'] }),
                ),
                display_price: v.pipe(
                  v.nullable(v.string()),
                  v.description('Formatted price to display to buy an On Demand video.'),
                  v.metadata({ examples: ['5.99'] }),
                ),
                download: v.pipe(
                  v.picklist(['available', 'purchased', 'restricted', 'unavailable']),
                  v.description(
                    "The user's download access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for download.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to download the video.\n * `unavailable` - The video isn't available for download.\n",
                  ),
                  v.metadata({ examples: ['available'] }),
                ),
                drm: v.pipe(
                  v.boolean(),
                  v.description('Whether the video has DRM.'),
                  v.metadata({ examples: [true] }),
                ),
                link: v.pipe(
                  v.nullable(v.string()),
                  v.description('The URL to buy the On Demand video on Vimeo.'),
                  v.metadata({ examples: ['https://vimeo.com/ondemand/darbyforever'] }),
                ),
                price: v.pipe(
                  v.nullable(v.number()),
                  v.description('The numeric value of the price for buying the On Demand video.'),
                  v.metadata({ examples: [5.99] }),
                ),
                purchase_time: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The time in ISO 8601 format when the On Demand video was purchased.',
                  ),
                  v.metadata({ examples: ['2018-03-05T21:04:47+00:00'] }),
                ),
                stream: v.pipe(
                  v.picklist(['available', 'purchased', 'restricted', 'unavailable']),
                  v.description(
                    "The user's streaming access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for streaming.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to stream the video.\n * `unavailable` - The video isn't available for streaming\n",
                  ),
                  v.metadata({ examples: ['available'] }),
                ),
                uri: v.pipe(
                  v.nullable(v.string()),
                  v.description('The product URI to purchase the On Demand video.'),
                  v.metadata({ examples: ['/ondemand/pages/61326/products/12345'] }),
                ),
              }),
            ),
            v.description('The Buy interaction for a On Demand video.'),
          ),
          channel: v.pipe(
            v.nullable(
              v.object({
                options: v.pipe(
                  v.array(v.string()),
                  v.description('An array of HTTP methods permitted on this URI.'),
                ),
                uri: v.pipe(
                  v.string(),
                  v.description('The API URI that resolves to the connection data.'),
                ),
              }),
            ),
            v.description(
              'When a video is referenced by a channel URI, if the user is a moderator of the channel, include information about removing the video from the channel.',
            ),
          ),
          like: v.pipe(
            v.object({
              added: v.pipe(
                v.boolean(),
                v.description('Whether the user has liked the video.'),
                v.metadata({ examples: [true] }),
              ),
              added_time: v.pipe(
                v.string(),
                v.description('The time in ISO 8601 format when the user liked the video.'),
              ),
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
              ),
            }),
            v.description('Information about whether the authenticated user has liked this video.'),
          ),
          rent: v.pipe(
            v.nullable(
              v.object({
                currency: v.pipe(
                  v.nullable(v.string()),
                  v.description("The currency code for the current user's region."),
                  v.metadata({ examples: ['USD'] }),
                ),
                display_price: v.pipe(
                  v.nullable(v.string()),
                  v.description('Formatted price to display to rent an On Demand video.'),
                  v.metadata({ examples: ['5.99'] }),
                ),
                drm: v.pipe(
                  v.boolean(),
                  v.description('Whether the video has DRM.'),
                  v.metadata({ examples: [true] }),
                ),
                expires_time: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The time in ISO 8601 format when the rental period for the video expires.',
                  ),
                  v.metadata({ examples: ['2018-03-05T21:04:47+00:00'] }),
                ),
                link: v.pipe(
                  v.nullable(v.string()),
                  v.description('The URL to rent the On Demand video on Vimeo.'),
                  v.metadata({ examples: ['https://vimeo.com/ondemand/darbyforever'] }),
                ),
                price: v.pipe(
                  v.nullable(v.number()),
                  v.description('The numeric value of the price for buying the On Demand video.'),
                  v.metadata({ examples: [5.99] }),
                ),
                purchase_time: v.pipe(
                  v.nullable(v.string()),
                  v.description('The time in ISO 8601 format when the On Demand video was rented.'),
                  v.metadata({ examples: ['2018-09-16T09:02:40+00:00'] }),
                ),
                stream: v.pipe(
                  v.picklist(['available', 'purchased', 'restricted', 'unavailable']),
                  v.description(
                    "The user's streaming access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for streaming.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to stream the video.\n * `unavailable` - The video isn't available for streaming.\n",
                  ),
                  v.metadata({ examples: ['available'] }),
                ),
                uri: v.pipe(
                  v.nullable(v.string()),
                  v.description('The product URI to rent the On Demand video.'),
                  v.metadata({ examples: ['/ondemand/pages/61326/products/12345'] }),
                ),
              }),
            ),
            v.description('The Rent interaction for an On Demand video.'),
          ),
          report: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              reason: v.pipe(
                v.array(v.string()),
                v.description('A list of valid reasons for reporting a video.'),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
              ),
            }),
            v.description('Information about where and how to report a video.'),
          ),
          subscribe: v.optional(
            v.pipe(
              v.nullable(
                v.partial(
                  v.object({
                    drm: v.pipe(
                      v.boolean(),
                      v.description('Whether the video has DRM.'),
                      v.metadata({ examples: [true] }),
                    ),
                    expires_time: v.pipe(
                      v.string(),
                      v.description('The time in ISO 8601 format when the subscription expires.'),
                      v.metadata({ examples: ['2018-03-05T21:04:47+00:00'] }),
                    ),
                    purchase_time: v.pipe(
                      v.string(),
                      v.description(
                        'The tine in ISO 8601 format when the subscription was purchased.',
                      ),
                      v.metadata({ examples: ['2018-03-02T21:04:47+00:00'] }),
                    ),
                    stream: v.pipe(
                      v.string(),
                      v.description('The stream type.'),
                      v.metadata({ examples: ['purchased'] }),
                    ),
                  }),
                ),
              ),
              v.description('Subscription information for an On Demand video.'),
            ),
          ),
          watched: v.pipe(
            v.object({
              added: v.pipe(
                v.boolean(),
                v.description('Whether the user has watched the video.'),
                v.metadata({ examples: [true] }),
              ),
              added_time: v.pipe(
                v.string(),
                v.description('The time in ISO 8601 format when the user watched the video.'),
              ),
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
              ),
            }),
            v.description(
              "Information about removing this video from the user's list of watched videos.",
            ),
          ),
          watchlater: v.pipe(
            v.object({
              added: v.pipe(
                v.boolean(),
                v.description('Whether the user has added the video to their Watch later list.'),
                v.metadata({ examples: [true] }),
              ),
              added_time: v.pipe(
                v.string(),
                v.description(
                  'The time in ISO 8601 format when the user added the video to their Watch Later list.',
                ),
              ),
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
              ),
            }),
            v.description(
              "Information about whether this video appears on the authenticated user's Watch Later list.",
            ),
          ),
        }),
        v.description('A list of resource URIs related to the video.'),
      ),
    }),
    v.description("The video's metadata."),
  ),
  modified_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the video metadata was last modified.'),
    v.metadata({ examples: ['2018-09-16T09:02:40+00:00'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description("The video's title."),
    v.metadata({ examples: ['Celebrating 10 Years of Staff Picks'] }),
  ),
  parent_folder: v.optional(
    v.pipe(
      v.nullable(ProjectSchema),
      v.description('Information about the folder that contains this video.'),
    ),
  ),
  password: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The privacy-enabled password to watch this video. Only users can see their own video passwords. This data requires a bearer token with the `private` scope.',
      ),
      v.metadata({ examples: ['hunter1'] }),
    ),
  ),
  pictures: v.pipe(PictureSchema, v.description('The active picture for this video.')),
  privacy: v.pipe(
    v.object({
      add: v.pipe(
        v.boolean(),
        v.description('Whether the video can be added to collections.'),
        v.metadata({ examples: [true] }),
      ),
      comments: v.pipe(
        v.picklist(['anybody', 'contacts', 'nobody']),
        v.description(
          'Who can comment on the video:\n\nOption descriptions:\n * `anybody` - Anyone can comment on the video.\n * `contacts` - Only contacts can comment on the video.\n * `nobody` - No one can comment on the video.\n',
        ),
        v.metadata({ examples: ['anybody'] }),
      ),
      download: v.pipe(
        v.boolean(),
        v.description("The video's download permission setting."),
        v.metadata({ examples: [true] }),
      ),
      embed: v.pipe(
        v.picklist(['private', 'public']),
        v.description(
          "The video's embed permission setting:\n\nOption descriptions:\n * `private` - The video is private.\n * `public` - Anyone can embed the video.\n",
        ),
        v.metadata({ examples: ['private'] }),
      ),
      view: v.pipe(
        v.picklist(['anybody', 'contacts', 'disable', 'nobody', 'password', 'unlisted', 'users']),
        v.description(
          "The general privacy setting for the video:\n\nOption descriptions:\n * `anybody` - Anyone can view the video.\n * `contacts` - Only contacts can view the video.\n * `disable` - Hide from vimeo\n * `nobody` - No one besides the owner can view the video.\n * `password` - Anyone with the video's password can view the video.\n * `unlisted` - Not searchable from vimeo.com\n * `users` - Only people with a Vimeo account can view the video.\n",
        ),
        v.metadata({ examples: ['anybody'] }),
      ),
    }),
    v.description("The video's privacy setting."),
  ),
  release_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the video was released.'),
    v.metadata({ examples: ['2018-03-05T21:04:47+00:00'] }),
  ),
  resource_key: v.pipe(
    v.string(),
    v.description('The resource key string of the video.'),
    v.metadata({ examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'] }),
  ),
  spatial: v.pipe(
    v.object({
      director_timeline: v.pipe(
        v.array(
          v.partial(
            v.object({
              pitch: v.pipe(
                v.number(),
                v.description('The director timeline pitch, from -90 (minimum) to 90 (maximum).'),
                v.metadata({ examples: [70] }),
              ),
              roll: v.pipe(
                v.number(),
                v.description('The director timeline roll.'),
                v.metadata({ examples: [0] }),
              ),
              time_code: v.pipe(
                v.number(),
                v.description('The director timeline time code.'),
                v.metadata({ examples: [300] }),
              ),
              yaw: v.pipe(
                v.number(),
                v.description('The director timeline yaw, from 0 (minimum) to 360 (maximum).'),
                v.metadata({ examples: [125] }),
              ),
            }),
          ),
        ),
        v.description('360 director timeline.'),
      ),
      field_of_view: v.pipe(
        v.nullable(v.number()),
        v.description(
          'The 360 field of view, from 30 (minimum) to 90 (maximum). The default is 50.',
        ),
        v.metadata({ examples: [50] }),
      ),
      projection: v.pipe(
        v.nullable(v.picklist(['cubical', 'cylindrical', 'dome', 'equirectangular', 'pyramid'])),
        v.description(
          'The 360 spatial projection:\n\nOption descriptions:\n * `cubical` - The spatial projection is cubical.\n * `cylindrical` - The spatial projection is cylindrical.\n * `dome` - The spatial projection is dome-shaped.\n * `equirectangular` - The spatial projection is equirectangular.\n * `pyramid` - The spatial projection is pyramid-shaped.\n',
        ),
        v.metadata({ examples: ['cubical'] }),
      ),
      stereo_format: v.pipe(
        v.nullable(v.picklist(['left-right', 'mono', 'top-bottom'])),
        v.description(
          'The 360 stereo format:\n\nOption descriptions:\n * `left-right` - The stereo format is left-right.\n * `mono` - The audio is monaural.\n * `top-bottom` - The stereo format is top-bottom.\n',
        ),
        v.metadata({ examples: ['left-right'] }),
      ),
    }),
    v.description('360 spatial data.'),
  ),
  stats: v.pipe(
    v.object({
      plays: v.pipe(
        v.nullable(v.number()),
        v.description('The current total number of times that the video has been played.'),
        v.metadata({ examples: [20] }),
      ),
    }),
    v.description('A collection of stats associated with this video.'),
  ),
  status: v.pipe(
    v.nullable(
      v.picklist([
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
    ),
    v.description(
      "The status code for the availability of the video. This field is deprecated in favor of `upload` and `transcode`.\n\nOption descriptions:\n * `available` - The video is available.\n * `quota_exceeded` - The user's quota is exceeded with this video.\n * `total_cap_exceeded` - The user has exceeded their total cap with this video.\n * `transcode_starting` - Transcoding is beginning for the video.\n * `transcoding` - Transcoding is underway for the video.\n * `transcoding_error` - There was an error in transcoding the video.\n * `unavailable` - The video is unavailable.\n * `uploading` - The video is being uploaded.\n * `uploading_error` - There was an error in uploading the video.\n",
    ),
    v.metadata({ examples: ['available'] }),
  ),
  tags: v.pipe(v.array(TagSchema), v.description('An array of all tags assigned to this video.')),
  transcode: v.pipe(
    v.nullable(
      v.partial(
        v.object({
          status: v.pipe(
            v.picklist(['complete', 'error', 'in_progress']),
            v.description("Status code for this video's availability."),
            v.metadata({ examples: ['complete'] }),
          ),
        }),
      ),
    ),
    v.description('The transcode information for a video upload.'),
  ),
  type: v.pipe(
    v.picklist(['live', 'stock', 'video']),
    v.description(
      'The type of the video.\n\nOption descriptions:\n * `live` - The video is or was a live event.\n * `stock` - The video is a Vimeo Stock video.\n * `video` - The video is a standard Vimeo video.\n',
    ),
    v.metadata({ examples: ['video'] }),
  ),
  upload: v.pipe(
    v.nullable(
      v.object({
        approach: v.optional(
          v.pipe(
            v.picklist(['post', 'pull', 'streaming', 'tus']),
            v.description('The approach for uploading the video.'),
            v.metadata({ examples: ['post'] }),
          ),
        ),
        complete_uri: v.optional(
          v.pipe(v.string(), v.description('The URI for completing the upload.')),
        ),
        form: v.optional(
          v.pipe(
            v.string(),
            v.description('The HTML form for uploading a video through the post approach.'),
          ),
        ),
        link: v.optional(
          v.pipe(
            v.string(),
            v.description('The link of the video to capture through the pull approach.'),
          ),
        ),
        redirect_url: v.optional(
          v.pipe(v.string(), v.description('The redirect URL for the upload app.')),
        ),
        size: v.optional(
          v.pipe(
            v.number(),
            v.description('The file size in bytes of the uploaded video.'),
            v.metadata({ examples: [60000] }),
          ),
        ),
        status: v.pipe(
          v.picklist(['complete', 'error', 'in_progress']),
          v.description(
            'The status code for the availability of the uploaded video:\n\nOption descriptions:\n * `complete` - The upload is complete.\n * `error` - The upload ended with an error.\n * `in_progress` - The upload is underway.\n',
          ),
          v.metadata({ examples: ['complete'] }),
        ),
        upload_link: v.optional(
          v.pipe(v.string(), v.description('The link for sending video file data.')),
        ),
      }),
    ),
    v.description('The upload information for this video.'),
  ),
  uri: v.pipe(
    v.string(),
    v.description("The video's canonical relative URI."),
    v.metadata({ examples: ['/videos/258684937'] }),
  ),
  user: v.pipe(v.nullable(UserSchema), v.description('The video owner.')),
  width: v.pipe(
    v.number(),
    v.description("The video's width in pixels."),
    v.metadata({ examples: [1920] }),
  ),
})

export type Video = v.InferOutput<typeof VideoSchema>

export const GroupSchema = v.object({
  created_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the group was created.'),
    v.metadata({ examples: ['2008-07-05T14:52:43+00:00'] }),
  ),
  description: v.pipe(
    v.nullable(v.string()),
    v.description("The group's description."),
    v.metadata({
      examples: [
        'Want to participate in our weekly Challenges? Join the Group to receive messages and new Challenges!',
      ],
    }),
  ),
  link: v.pipe(
    v.string(),
    v.description('The link to the group.'),
    v.metadata({ examples: ['https://vimeo.com/groups/weekendchallenge'] }),
  ),
  metadata: v.pipe(
    v.object({
      connections: v.pipe(
        v.object({
          users: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of users on this connection.'),
                v.metadata({ examples: [25798] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/groups/1108/users'] }),
              ),
            }),
            v.description('Information about the members or moderators of this group.'),
          ),
          videos: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of videos on this connection.'),
                v.metadata({ examples: [7252] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/groups/1108/videos'] }),
              ),
            }),
            v.description('Information about the videos contained within this group.'),
          ),
        }),
        v.description('A collection of information that is connected to this resource.'),
      ),
      interactions: v.pipe(
        v.object({
          join: v.pipe(
            v.object({
              added: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the authenticated user has followed this group. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: [true] }),
              ),
              added_time: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The time in ISO 8601 format when the user joined this group. This data requires a bearer token with the `private` scope.',
                ),
              ),
              title: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "The user's title, or the null value if not applicable. This data requires a bearer token with the `private` scope.",
                ),
                v.metadata({ examples: ['Vimeo Staff'] }),
              ),
              type: v.pipe(
                v.nullable(v.picklist(['member', 'moderator'])),
                v.description(
                  'Whether the authenticated user is a moderator or subscriber. This data requires a bearer token with the `private` scope.\n\nOption descriptions:\n * `member` - The authenticated user is a member.\n * `moderator` - The authenticated user is a moderator.\n',
                ),
                v.metadata({ examples: ['member'] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description(
                  'The URI for following. PUT to this URI to follow, or DELETE to this URI to unfollow. This data requires a bearer token with the `private` scope.',
                ),
                v.metadata({ examples: ['/users/152184/groups/1108'] }),
              ),
            }),
            v.description(
              'An action indicating that someone has joined the group. This data requires a bearer token with the `private` scope.',
            ),
          ),
        }),
        v.description(
          'User actions that have involved the group. This data requires a bearer token with the `private` scope.',
        ),
      ),
    }),
    v.description('Metadata about the group.'),
  ),
  modified_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the group was last modified.'),
    v.metadata({ examples: ['2018-09-16T15:41:45+00:00'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description("The group's display name."),
    v.metadata({ examples: ['Vimeo Weekend Challenge'] }),
  ),
  pictures: v.pipe(PictureSchema, v.description('The active picture for this group.')),
  privacy: v.pipe(
    v.object({
      comment: v.pipe(
        v.picklist(['all', 'members']),
        v.description(
          'Who can comment on the group:\n\nOption descriptions:\n * `all` - Anyone can comment on the group.\n * `members` - Only members can comment on the group.\n',
        ),
        v.metadata({ examples: ['all'] }),
      ),
      invite: v.pipe(
        v.picklist(['all', 'members']),
        v.description(
          'Who can invite new members to the group:\n\nOption descriptions:\n * `all` - Anyone can invite new members to join.\n * `members` - Only group members can invite new members to join.\n',
        ),
        v.metadata({ examples: ['all'] }),
      ),
      join: v.pipe(
        v.picklist(['anybody', 'members']),
        v.description(
          'Who can join the group:\n\nOption descriptions:\n * `anybody` - Anyone can join the group.\n * `members` - Only people with a Vimeo account can join the group.\n',
        ),
        v.metadata({ examples: ['anybody'] }),
      ),
      videos: v.pipe(
        v.picklist(['all', 'members']),
        v.description(
          'Who can add videos to the group:\n\nOption descriptions:\n * `all` - Anyone can add videos to the group.\n * `members` - Only group members can add videos to the group.\n',
        ),
        v.metadata({ examples: ['all'] }),
      ),
      view: v.pipe(
        v.picklist(['anybody', 'members']),
        v.description(
          'Who can view the group:\n\nOption descriptions:\n * `anybody` - Anyone can view the group.\n * `members` - Only group members can view the group.\n',
        ),
        v.metadata({ examples: ['anybody'] }),
      ),
    }),
    v.description("The group's privacy settings."),
  ),
  resource_key: v.pipe(
    v.string(),
    v.description('The resource key of the group.'),
    v.metadata({ examples: ['dc724af18fbdd4e59189f5fe768a5f8311527050'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description('The canonical relative URI of this group.'),
    v.metadata({ examples: ['/groups/1108'] }),
  ),
  user: v.optional(v.pipe(v.nullable(UserSchema), v.description('The owner of the group.'))),
})

export type Group = v.InferOutput<typeof GroupSchema>

export const Activity31Schema = v.object({
  category: v.optional(
    v.pipe(
      CategorySchema,
      v.description(
        'The category that this event occurred for. This will be preset for only "category" activity types.',
      ),
    ),
  ),
  channel: v.optional(
    v.pipe(
      ChannelSchema,
      v.description(
        'The channel that this event occurred for. This will be present for only "channel" activity types.',
      ),
    ),
  ),
  clip: v.pipe(VideoSchema, v.description('Video associated with ths activity.')),
  group: v.optional(
    v.pipe(
      GroupSchema,
      v.description(
        'The group that this event occurred for. This will be present for only "group" activity types.',
      ),
    ),
  ),
  metadata: v.pipe(
    v.object({
      connections: v.pipe(
        v.object({
          related: v.pipe(
            v.nullable(
              v.object({
                options: v.pipe(
                  v.array(v.string()),
                  v.description('An array of HTTP methods permitted on this URI.'),
                ),
                uri: v.pipe(
                  v.string(),
                  v.description('The API URI that resolves to the connection data.'),
                  v.metadata({ examples: ['/users/152184/activities?offset=20'] }),
                ),
              }),
            ),
            v.description('Related content for this activity.'),
          ),
        }),
        v.description('A list of resource URIs related to the activity.'),
      ),
    }),
    v.description("The activity's metadata."),
  ),
  tag: v.optional(
    v.pipe(
      TagSchema,
      v.description(
        'The tag that this event occurred for. This will be present for only "tag" activity types.',
      ),
    ),
  ),
  time: v.pipe(
    v.string(),
    v.description('Time that the event occurred.'),
    v.metadata({ examples: ['2017-05-17T17:46:09+00:00'] }),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description('Activity type'),
    v.metadata({ examples: ['appearance'] }),
  ),
  user: v.optional(
    v.pipe(
      UserSchema,
      v.description(
        'The user that this event occurred for. This will be present for "like", "appearance", and "share" activity types.',
      ),
    ),
  ),
})

export type Activity31 = v.InferOutput<typeof Activity31Schema>

export const AlbumSchema = v.object({
  allow_continuous_play: v.pipe(
    v.boolean(),
    v.description('Whether an album should allow continuous play.'),
    v.metadata({ examples: [true] }),
  ),
  allow_downloads: v.pipe(
    v.boolean(),
    v.description('Whether an album should allow downloads.'),
    v.metadata({ examples: [true] }),
  ),
  allow_share: v.pipe(
    v.boolean(),
    v.description('Whether an album should allow sharing.'),
    v.metadata({ examples: [true] }),
  ),
  autoplay: v.pipe(
    v.boolean(),
    v.description(
      "Whether to start playback of the next video in the album's embedded playlist immediately after the previous video finishes.",
    ),
    v.metadata({ examples: [true] }),
  ),
  brand_color: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Hexadecimal color code for the decorative color. For example, album videos use this color for player buttons.',
    ),
    v.metadata({ examples: ['ff66ee'] }),
  ),
  created_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format that the album was created.'),
    v.metadata({ examples: ['2015-12-17T21:32:44+00:00'] }),
  ),
  custom_logo: v.pipe(v.nullable(PictureSchema), v.description('The custom logo for this album.')),
  description: v.pipe(
    v.nullable(v.string()),
    v.description("A brief description of the album's content."),
    v.metadata({ examples: ['Vimeo holiday videos!'] }),
  ),
  domain: v.pipe(
    v.nullable(v.string()),
    v.description('The custom domain a user has selected for their album.'),
    v.metadata({ examples: ['mycustomdomain.com'] }),
  ),
  duration: v.pipe(
    v.number(),
    v.description('The total duration in seconds of all the videos in the album.'),
    v.metadata({ examples: [1163] }),
  ),
  embed: v.pipe(
    v.object({
      html: v.pipe(
        v.nullable(v.string()),
        v.description(
          "The responsive HTML code to embed the playlist on a website. This is present only when `privacy.view` isn't password and when the album has embeddable videos.",
        ),
      ),
    }),
    v.description('Embed data for the album.'),
  ),
  embed_brand_color: v.pipe(
    v.nullable(v.boolean()),
    v.description(
      "Whether to show the album's custom brand color in the player of the album's embedded playlist.",
    ),
    v.metadata({ examples: [true] }),
  ),
  embed_custom_logo: v.pipe(
    v.nullable(v.boolean()),
    v.description(
      "Whether to show the album's custom logo in the player of the album's embedded playlist.",
    ),
    v.metadata({ examples: [true] }),
  ),
  hide_nav: v.pipe(
    v.boolean(),
    v.description('Whether to hide the Vimeo navigation when viewing the album.'),
    v.metadata({ examples: [true] }),
  ),
  hide_vimeo_logo: v.pipe(
    v.nullable(v.boolean()),
    v.description("Whether to hide the Vimeo logo in the player of the album's embedded playlist."),
    v.metadata({ examples: [true] }),
  ),
  layout: v.pipe(
    v.picklist(['grid', 'player']),
    v.description("The album's layout preference"),
    v.metadata({ examples: ['grid'] }),
  ),
  link: v.pipe(
    v.string(),
    v.description('The URL to access the album.'),
    v.metadata({ examples: ['https://vimeo.com/album/Vimeo Holiday Videos!'] }),
  ),
  loop: v.pipe(
    v.boolean(),
    v.description(
      'Whether automatic playback will restart at the top of the embedded playlist after reaching the end of the last video in the playlist.',
    ),
    v.metadata({ examples: [true] }),
  ),
  metadata: v.pipe(
    v.object({
      connections: v.pipe(
        v.object({
          videos: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of the HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of videos on this connection.'),
                v.metadata({ examples: [6] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/albums/3706071/videos'] }),
              ),
            }),
            v.description('Information about the videos that belong to this album.'),
          ),
        }),
        v.description('A collection of information that is connected to this resource.'),
      ),
      interactions: v.pipe(
        v.nullable(
          v.object({
            add_custom_thumbnails: v.pipe(
              v.object({
                options: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  ),
                ),
                uri: v.pipe(
                  v.string(),
                  v.description(
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  ),
                  v.metadata({ examples: ['/users/123456/albums/654321/custom_thumbnails'] }),
                ),
              }),
              v.description(
                'An action indicating that the authenticated user is an admin of the album and may therefore add custom thumbnails. This data requires a bearer token with the `private` scope.',
              ),
            ),
            add_logos: v.pipe(
              v.object({
                options: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                  ),
                ),
                uri: v.pipe(
                  v.string(),
                  v.description(
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  ),
                  v.metadata({ examples: ['/users/123456/albums/654321/logos'] }),
                ),
              }),
              v.description(
                'An action indicating that the authenticated user is an admin of the album and may therefore add custom logos. This data requires a bearer token with the `private` scope.',
              ),
            ),
            add_to: v.pipe(
              v.nullable(
                v.object({
                  options: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
                    ),
                  ),
                  uri: v.pipe(
                    v.string(),
                    v.description(
                      'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                    ),
                    v.metadata({ examples: ['/albums/1234/videos/5678'] }),
                  ),
                }),
              ),
              v.description(
                'Information about adding or removing a video from the album. This data requires a bearer token with the `private` scope.',
              ),
            ),
            add_videos: v.pipe(
              v.object({
                options: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of HTTP methods allowed on this URI. This data requires a bearer token with the `private` scope.',
                  ),
                ),
                uri: v.pipe(
                  v.string(),
                  v.description(
                    'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
                  ),
                  v.metadata({ examples: ['/users/123456/albums/654321/videos'] }),
                ),
              }),
              v.description(
                'An action indicating that the authenticated user is an admin of the album and may therefore add videos. This data requires a bearer token with the `private` scope.',
              ),
            ),
          }),
        ),
        v.description('A list of resource URIs related to the album.'),
      ),
    }),
    v.description('Metadata about the album.'),
  ),
  modified_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the album was last modified.'),
    v.metadata({ examples: ['2018-02-06T21:24:17+00:00'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description("The album's display name."),
    v.metadata({ examples: ['Vimeo Holiday Videos!'] }),
  ),
  pictures: v.pipe(
    PictureSchema,
    v.description(
      'The active image for the album; defaults to the thumbnail of the last video added to the album.',
    ),
  ),
  privacy: v.pipe(
    v.object({
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The privacy-enabled password to see this album. Present only when `privacy.view` is `password`.',
          ),
          v.metadata({ examples: ['hunter1'] }),
        ),
      ),
      view: v.pipe(
        v.picklist(['anybody', 'embed_only', 'password']),
        v.description(
          'Who can view the album:\n\nOption descriptions:\n * `anybody` - Anyone can view the album.\n * `embed_only` - Only owner can see album, can be embedded off-site\n * `password` - Only those with the password can view the album.\n',
        ),
        v.metadata({ examples: ['anybody'] }),
      ),
    }),
    v.description('The privacy settings of the album.'),
  ),
  resource_key: v.pipe(
    v.string(),
    v.description('The album resource key.'),
    v.metadata({ examples: ['e5595241643259c658ed6c85ca82985a6341edc7'] }),
  ),
  review_mode: v.pipe(
    v.boolean(),
    v.description('Whether album videos should use the review mode URL.'),
    v.metadata({ examples: [true] }),
  ),
  share_link: v.pipe(v.string(), v.description('The URL to share the showcase.')),
  sort: v.pipe(
    v.picklist([
      'added_first',
      'added_last',
      'alphabetical',
      'arranged',
      'comments',
      'likes',
      'newest',
      'oldest',
      'plays',
    ]),
    v.description('Sort type of the album.'),
    v.metadata({ examples: ['added_first'] }),
  ),
  theme: v.pipe(
    v.picklist(['dark', 'standard']),
    v.description("The album's color theme preference"),
    v.metadata({ examples: ['dark'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description("The album's URI."),
    v.metadata({ examples: ['/albums/3706071'] }),
  ),
  url: v.pipe(
    v.nullable(v.string()),
    v.description('The custom Vimeo URL a user has selected for their album.'),
    v.metadata({ examples: ['my-custom-url'] }),
  ),
  use_custom_domain: v.pipe(
    v.boolean(),
    v.description('Whether the user has opted in to use a custom domain for their album.'),
    v.metadata({ examples: [false] }),
  ),
  user: v.pipe(UserSchema, v.description('The owner of the album.')),
  web_brand_color: v.pipe(
    v.boolean(),
    v.description('Whether an album should show the brand color in the web layout.'),
    v.metadata({ examples: [true] }),
  ),
  web_custom_logo: v.pipe(
    v.boolean(),
    v.description("Whether an album's custom logo should be shown in the web layout."),
    v.metadata({ examples: [true] }),
  ),
})

export type Album = v.InferOutput<typeof AlbumSchema>

export const ApiAppSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('The name of the API app.'),
    v.metadata({ examples: ['Vimeo Android'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description('The canonical URI of the API app.'),
    v.metadata({ examples: ['/apps/12345'] }),
  ),
})

export type ApiApp = v.InferOutput<typeof ApiAppSchema>

export const AuthSchema = v.object({
  access_token: v.pipe(
    v.string(),
    v.description('The access token string.'),
    v.metadata({ examples: ['01019a4a62aec63db077317ab7bb429db75652401e'] }),
  ),
  app: v.pipe(ApiAppSchema, v.description('The API application associated with the token.')),
  expires_on: v.optional(
    v.pipe(
      v.string(),
      v.description('The date and time that the token expires.'),
      v.metadata({ examples: ['1495048954'] }),
    ),
  ),
  refresh_token: v.optional(
    v.pipe(
      v.string(),
      v.description('The refresh token string.'),
      v.metadata({ examples: ['3d3bc8a9cb7debfd01b270e419b2d265983362f9'] }),
    ),
  ),
  scope: v.pipe(
    v.string(),
    v.description('The scope or scopes that the token supports.'),
    v.metadata({ examples: ['private create edit upload public'] }),
  ),
  token_type: v.pipe(
    v.literal('bearer'),
    v.description(
      'The token type:\n\nOption descriptions:\n * `bearer` - The token is of the `bearer` type.\n',
    ),
    v.metadata({ examples: ['bearer'] }),
  ),
  user: v.optional(v.pipe(UserSchema, v.description('The user associated with the token.'))),
})

export type Auth = v.InferOutput<typeof AuthSchema>

export const AuthErrorSchema = v.object({
  error: v.pipe(
    v.string(),
    v.description('The name of the error.'),
    v.metadata({ examples: ['server_error'] }),
  ),
  error_description: v.pipe(
    v.string(),
    v.description('The description of the error.'),
    v.metadata({ examples: ["An error has occurred on Vimeo's servers. Please try again."] }),
  ),
})

export type AuthError = v.InferOutput<typeof AuthErrorSchema>

export const CommentSchema = v.object({
  created_on: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the comment was posted.'),
    v.metadata({ examples: ['2018-03-05T21:04:47+00:00'] }),
  ),
  metadata: v.object({
    connections: v.object({
      replies: v.pipe(
        v.object({
          options: v.pipe(
            v.array(v.string()),
            v.description('An array of HTTP methods permitted on this URI.'),
          ),
          total: v.pipe(
            v.number(),
            v.description('The total number of replies on this connection.'),
            v.metadata({ examples: [42] }),
          ),
          uri: v.pipe(
            v.string(),
            v.description('The API URI that resolves to the connection data.'),
            v.metadata({ examples: ['/videos/258684937/comments/12345/replies'] }),
          ),
        }),
        v.description("Information about this comment's replies."),
      ),
    }),
  }),
  resource_key: v.pipe(
    v.string(),
    v.description('The resource key string for the comment.'),
    v.metadata({ examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'] }),
  ),
  text: v.pipe(
    v.string(),
    v.description('The content of the comment.'),
    v.metadata({ examples: ['I love this!'] }),
  ),
  type: v.pipe(
    v.literal('video'),
    v.description(
      'The Vimeo content to which the comment relates:\n\nOption descriptions:\n * `video` - The comment is about a video.\n',
    ),
    v.metadata({ examples: ['video'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description('The unique identifier to access the comment resource.'),
    v.metadata({ examples: ['/videos/258684937/comments/12345'] }),
  ),
  user: v.pipe(v.nullable(UserSchema), v.description('The user who posted the comment.')),
})

export type Comment = v.InferOutput<typeof CommentSchema>

export const ContentRatingSchema = v.object({
  code: v.pipe(
    v.picklist(['drugs', 'language', 'nudity', 'safe', 'unrated', 'violence']),
    v.description(
      'The code that uniquely identifies this content rating:\n\nOption descriptions:\n * `drugs` - Drug or alcohol use.\n * `language` - Profanity or sexually suggestive content.\n * `nudity` - Nudity.\n * `safe` - Suitable for all audiences.\n * `unrated` - No rating.\n * `violence` - Violent or graphic content.\n',
    ),
    v.metadata({ examples: ['violence'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The description of this content rating.'),
    v.metadata({ examples: ['Violence'] }),
  ),
  uri: v.pipe(
    v.nullable(v.string()),
    v.description('The canonical relative URI of the content rating.'),
    v.metadata({ examples: ['/contentrating/violence'] }),
  ),
})

export type ContentRating = v.InferOutput<typeof ContentRatingSchema>

export const CreativeCommonsSchema = v.object({
  code: v.pipe(
    v.picklist(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0']),
    v.description(
      'The code that uniquely identifies this Creative Commons license:\n\nOption descriptions:\n * `by` - Attribution\n * `by-nc` - Attribution Non-Commercial\n * `by-nc-nd` - Attribution Non-Commercial No Derivatives\n * `by-nc-sa` - Attribution Non-Commercial Share Alike\n * `by-nd` - Attribution No Derivatives\n * `by-sa` - Attribution Share Alike\n * `cc0` - Public Domain Dedication\n',
    ),
    v.metadata({ examples: ['by-sa'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The description of this Creative Commons license.'),
    v.metadata({ examples: ['Attribution Share Alike'] }),
  ),
  uri: v.pipe(
    v.nullable(v.string()),
    v.description('The canonical relative URI of the Creative Commons license.'),
    v.metadata({ examples: ['/creativecommons/by-sa'] }),
  ),
})

export type CreativeCommons = v.InferOutput<typeof CreativeCommonsSchema>

export const CreditSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('The name of the person credited.'),
    v.metadata({ examples: ['Sam Doe'] }),
  ),
  role: v.pipe(
    v.string(),
    v.description(
      'The character that this person portrayed, or the job that this person performed.',
    ),
    v.metadata({ examples: ['Themselves'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description('The unique identifier to access the credits resource.'),
    v.metadata({ examples: ['/videos/258684937/credits/1234'] }),
  ),
  user: v.optional(
    v.pipe(UserSchema, v.description('The Vimeo user associated with this credit.')),
  ),
  video: v.optional(v.pipe(VideoSchema, v.description('The video associated with this credit.'))),
})

export type Credit = v.InferOutput<typeof CreditSchema>

export const DomainSchema = v.object({
  allow_hd: v.pipe(
    v.boolean(),
    v.description('Whether to permit HD embeds on this domain.'),
    v.metadata({ examples: [true] }),
  ),
  domain: v.pipe(
    v.string(),
    v.description('The domain name.'),
    v.metadata({ examples: ['example.com'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description('The URI of the domain.'),
    v.metadata({ examples: ['/videos/258684937/privacy/domains/example.com'] }),
  ),
})

export type Domain = v.InferOutput<typeof DomainSchema>

export const EndpointSchema = v.object({
  methods: v.pipe(
    v.array(v.string()),
    v.description('All HTTP methods permitted on this endpoint.'),
  ),
  path: v.pipe(
    v.string(),
    v.description(
      'The path section of the URL, which, when appended to the API host `https:///api.vimeo.com`, builds a full API endpoint.',
    ),
    v.metadata({ examples: ['/me'] }),
  ),
})

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const ErrorSchema = v.object({
  developer_message: v.pipe(
    v.string(),
    v.description('The error message that developers receive.'),
    v.metadata({ examples: ['The specified resource does not exist.'] }),
  ),
  error: v.pipe(
    v.string(),
    v.description('The error message that non-developer users receive.'),
    v.metadata({ examples: ['Something strange occurred. Please try again.'] }),
  ),
  error_code: v.pipe(
    v.number(),
    v.description('The error code.'),
    v.metadata({ examples: [5000] }),
  ),
  link: v.pipe(v.string(), v.description('A link to more information about the error.')),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const LanguageSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description('The code that represents this language.'),
    v.metadata({ examples: ['en-US'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the language.'),
    v.metadata({ examples: ['English (United States)'] }),
  ),
})

export type Language = v.InferOutput<typeof LanguageSchema>

export const LegacyErrorSchema = v.object({
  error: v.pipe(
    v.string(),
    v.description('User-friendly error message'),
    v.metadata({ examples: ['Something strange occurred. Please try again.'] }),
  ),
})

export type LegacyError = v.InferOutput<typeof LegacyErrorSchema>

export const OnDemandGenreSchema = v.object({
  canonical: v.pipe(
    v.string(),
    v.description('The canonical name or URL slug of the genre.'),
    v.metadata({ examples: ['horror'] }),
  ),
  interactions: v.object({
    page: v.pipe(
      v.object({
        added: v.pipe(
          v.boolean(),
          v.description('Whether this On Demand genre was added.'),
          v.metadata({ examples: [true] }),
        ),
        options: v.pipe(
          v.array(v.string()),
          v.description('An array of HTTP methods permitted on this URI.'),
        ),
        uri: v.pipe(
          v.string(),
          v.description('The URI to access the On Demand page.'),
          v.metadata({ examples: ['/ondemand/genres/horror/pages/12345'] }),
        ),
      }),
      v.description('Interactions for On Demand pages that are in this genre.'),
    ),
  }),
  link: v.pipe(
    v.string(),
    v.description('The Vimeo URL for this genre.'),
    v.metadata({ examples: ['http://vimeo.com/ondemand/browse/horror'] }),
  ),
  metadata: v.object({
    connections: v.pipe(
      v.object({
        pages: v.pipe(
          v.object({
            options: v.pipe(
              v.array(v.string()),
              v.description('An array of HTTP methods permitted on this URI.'),
            ),
            uri: v.pipe(
              v.string(),
              v.description('The API URI that resolves to the connection data.'),
              v.metadata({ examples: ['/ondemand/genres/horror/pages'] }),
            ),
          }),
          v.description('Information about the On Demand pages related to this group.'),
        ),
      }),
      v.description('A collection of information connected to this resource.'),
    ),
  }),
  name: v.pipe(
    v.string(),
    v.description('The descriptive name of the genre.'),
    v.metadata({ examples: ['Horror'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description('The relative URI of the On Demand genre.'),
    v.metadata({ examples: ['/ondemand/genres/horror'] }),
  ),
})

export type OnDemandGenre = v.InferOutput<typeof OnDemandGenreSchema>

export const PurchaseInteractionSchema = v.partial(
  v.object({
    buy: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            drm: v.pipe(
              v.boolean(),
              v.description('Whether the On Demand video for purchase has DRM.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
      ),
      v.description('Information on purchasing this video.'),
    ),
    rent: v.pipe(v.nullable(v.object({})), v.description('Information on renting this video.')),
    subscribe: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            drm: v.pipe(
              v.boolean(),
              v.description('Whether the On Demand subscription has DRM.'),
              v.metadata({ examples: [true] }),
            ),
            expires_time: v.pipe(
              v.nullable(v.string()),
              v.description('The time in ISO 8601 format when the On Demand video will expire.'),
              v.metadata({ examples: ['2018-03-05T21:04:47+00:00'] }),
            ),
            link: v.pipe(
              v.nullable(v.string()),
              v.description('The URL to purchase this On Demand subscription on Vimeo.'),
              v.metadata({ examples: ['https://vimeo.com/ondemand/darbyforever'] }),
            ),
            purchase_time: v.pipe(
              v.nullable(v.string()),
              v.description('The time in ISO 8601 format when the On Demand was purchased.'),
              v.metadata({ examples: ['2018-03-05T21:04:47+00:00'] }),
            ),
            stream: v.pipe(
              v.picklist(['available', 'purchased', 'restricted', 'unavailable']),
              v.description(
                "The user's streaming access to this On Demand subscription:\n\nOption descriptions:\n * `available` - The On Demand subscription is available for streaming.\n * `purchased` - The On Demand subscription has been purchased.\n * `restricted` - Streaming for the On Demand subscription is restricted.\n * `unavailable` - The On Demand subscription is unavailable.\n",
              ),
              v.metadata({ examples: ['available'] }),
            ),
            uri: v.pipe(
              v.nullable(v.string()),
              v.description("The On Demand subscription's product URI."),
              v.metadata({ examples: ['/ondemand/pages/61326/products/12345'] }),
            ),
          }),
        ),
      ),
      v.description('Information on subscribing to this video.'),
    ),
  }),
)

export type PurchaseInteraction = v.InferOutput<typeof PurchaseInteractionSchema>

export const OnDemandPageSchema = v.object({
  background: v.pipe(
    v.nullable(PictureSchema),
    v.description('The background image for the On Demand page on Vimeo.'),
  ),
  colors: v.pipe(
    v.object({
      primary: v.pipe(
        v.string(),
        v.description("The hexadecimal color code for the page's primary color."),
        v.metadata({ examples: ['#0a0808'] }),
      ),
      secondary: v.pipe(
        v.string(),
        v.description("The hexadecimal color code for the page's secondary color."),
        v.metadata({ examples: ['#ba4a17'] }),
      ),
    }),
    v.description('The primary and secondary colors used for rendering this On Demand page.'),
  ),
  content_rating: v.pipe(
    v.array(v.string()),
    v.description("An array of the page's content ratings."),
  ),
  created_time: v.optional(
    v.pipe(
      v.string(),
      v.description('The time in ISO 8601 format when the page was created.'),
      v.metadata({ examples: ['2017-05-15T13:42:25+00:00'] }),
    ),
  ),
  description: v.pipe(
    v.nullable(v.string()),
    v.description('The description of this On Demand page.'),
    v.metadata({
      examples: ['DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions"'],
    }),
  ),
  domain_link: v.pipe(
    v.nullable(v.string()),
    v.description('The link to this page on its own domain.'),
    v.metadata({ examples: ['https://example.com'] }),
  ),
  episodes: v.pipe(
    v.object({
      buy: v.object({
        active: v.pipe(
          v.boolean(),
          v.description(
            'Whether all the videos on this On Demand page can be purchased as a whole.',
          ),
          v.metadata({ examples: [true] }),
        ),
        price: v.pipe(
          v.nullable(v.number()),
          v.description('The default price to buy an episode.'),
          v.metadata({ examples: [9.99] }),
        ),
      }),
      rent: v.object({
        active: v.pipe(
          v.boolean(),
          v.description('Whether all the videos on this On Demand page can be rented as a whole.'),
          v.metadata({ examples: [true] }),
        ),
        period: v.pipe(
          v.nullable(
            v.picklist([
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
          ),
          v.description(
            'The rental period for the video:\n\nOption descriptions:\n * `1 day` - The rental period is one day.\n * `1 month` - The rental period is one month.\n * `1 week` - The rental period is one week.\n * `1 year` - The rental period is one year.\n * `2 day` - The rental period is two days.\n * `24 hour` - The rental period is 24 hours.\n * `3 day` - The rental period is three days.\n * `3 month` - The rental period is three months.\n * `30 day` - The rental period is 30 days.\n * `48 hour` - The rental period is 48 hours.\n * `6 month` - The rental period is six months.\n * `60 day` - The rental period is 60 days.\n * `7 day` - The rental period is 7 days.\n * `72 hour` - The rental period is 72 hours.\n',
          ),
          v.metadata({ examples: ['1 day'] }),
        ),
        price: v.pipe(
          v.nullable(v.number()),
          v.description('The default price to rent an episode.'),
          v.metadata({ examples: [2.99] }),
        ),
      }),
    }),
    v.description("Information about this On Demand page's episodes, if the page is for a series."),
  ),
  film: v.optional(
    v.pipe(VideoSchema, v.description("This On Demand page's film, if it is a film.")),
  ),
  genres: v.pipe(
    v.array(OnDemandGenreSchema),
    v.description('All the genres assigned to this page.'),
  ),
  link: v.pipe(
    v.string(),
    v.description('The link to the page on Vimeo.'),
    v.metadata({ examples: ['https://vimeo.com/ondemand/darbyforever'] }),
  ),
  metadata: v.pipe(
    v.object({
      connections: v.pipe(
        v.object({
          metadata: v.object({
            connections: v.object({
              comments: v.pipe(
                v.object({
                  options: v.pipe(
                    v.array(v.string()),
                    v.description('An array of HTTP methods permitted on this URI.'),
                  ),
                  total: v.pipe(
                    v.number(),
                    v.description('The total number of comments on this connection.'),
                    v.metadata({ examples: [4] }),
                  ),
                  uri: v.pipe(
                    v.string(),
                    v.description('The API URI that resolves to the connection data.'),
                    v.metadata({ examples: ['/ondemand/pages/61326/comments'] }),
                  ),
                }),
                v.description('Information about the comments associated with this page.'),
              ),
              genres: v.pipe(
                v.object({
                  options: v.pipe(
                    v.array(v.string()),
                    v.description('An array of HTTP methods permitted on this URI.'),
                  ),
                  total: v.pipe(
                    v.number(),
                    v.description('The total number of genres on this connection.'),
                    v.metadata({ examples: [9] }),
                  ),
                  uri: v.pipe(
                    v.string(),
                    v.description('The API URI that resolves to the connection data.'),
                    v.metadata({ examples: ['/ondemand/pages/61326/genres'] }),
                  ),
                }),
                v.description('Information about the genres associated with this page.'),
              ),
              likes: v.pipe(
                v.object({
                  options: v.pipe(
                    v.array(v.string()),
                    v.description('An array of HTTP methods permitted on this URI.'),
                  ),
                  total: v.pipe(
                    v.number(),
                    v.description('The total number of likes on this connection.'),
                    v.metadata({ examples: [15] }),
                  ),
                  uri: v.pipe(
                    v.string(),
                    v.description('The API URI that resolves to the connection data.'),
                    v.metadata({ examples: ['/ondemand/pages/61326/likes'] }),
                  ),
                }),
                v.description('Information about the likes associated with this page.'),
              ),
              pictures: v.pipe(
                v.object({
                  options: v.pipe(
                    v.array(v.string()),
                    v.description('An array of HTTP methods permitted on this URI.'),
                  ),
                  total: v.pipe(
                    v.number(),
                    v.description('The total number of pictures on this connection.'),
                    v.metadata({ examples: [3] }),
                  ),
                  uri: v.pipe(
                    v.string(),
                    v.description('The API URI that resolves to the connection data.'),
                    v.metadata({ examples: ['/ondemand/pages/61326/pictures'] }),
                  ),
                }),
                v.description('Information about the pictures associated with this page.'),
              ),
              seasons: v.pipe(
                v.object({
                  options: v.pipe(
                    v.array(v.string()),
                    v.description('An array of HTTP methods permitted on this URI.'),
                  ),
                  total: v.pipe(
                    v.number(),
                    v.description('The total number of seasons on this connection.'),
                    v.metadata({ examples: [3] }),
                  ),
                  uri: v.pipe(
                    v.string(),
                    v.description('The API URI that resolves to the connection data.'),
                    v.metadata({ examples: ['/ondemand/pages/61326/seasons'] }),
                  ),
                }),
                v.description('Information about the seasons associated with this page.'),
              ),
              videos: v.pipe(
                v.object({
                  extra_total: v.pipe(
                    v.number(),
                    v.description('The total number of extra videos.'),
                    v.metadata({ examples: [14] }),
                  ),
                  main_total: v.pipe(
                    v.number(),
                    v.description('The total number of main videos.'),
                    v.metadata({ examples: [36] }),
                  ),
                  options: v.pipe(
                    v.array(v.string()),
                    v.description('An array of HTTP methods permitted on this URI.'),
                  ),
                  total: v.pipe(
                    v.number(),
                    v.description('The total number of videos on this connection.'),
                    v.metadata({ examples: [50] }),
                  ),
                  uri: v.pipe(
                    v.string(),
                    v.description('The API URI that resolves to the connection data.'),
                    v.metadata({ examples: ['/ondemand/pages/61326/videos'] }),
                  ),
                  viewable_total: v.pipe(
                    v.number(),
                    v.description('The total number of viewable videos.'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
                v.description('Information about the videos associated with this page.'),
              ),
            }),
          }),
        }),
        v.description(
          'A collection of information that is connected to this resource, including videos, genres, and pictures connections.',
        ),
      ),
      interactions: v.pipe(
        PurchaseInteractionSchema,
        v.description("The user's available purchase interactions."),
      ),
    }),
    v.description('Metadata about the On Demand page.'),
  ),
  modified_time: v.optional(
    v.pipe(
      v.string(),
      v.description('he time in ISO 8601 format when the page was last modified.'),
      v.metadata({ examples: ['2017-05-15T13:42:25+00:00'] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('A descriptive title of this On Demand page.'),
    v.metadata({ examples: ['Darby Forever'] }),
  ),
  pictures: v.pipe(
    v.nullable(PictureSchema),
    v.description('The active poster for this On Demand page.'),
  ),
  preorder: v.object({
    active: v.pipe(
      v.boolean(),
      v.description('Whether this page is available for preorder.'),
      v.metadata({ examples: [true] }),
    ),
    cancel_time: v.pipe(
      v.string(),
      v.description('The time in ISO 8601 format when the preorder was cancelled.'),
      v.metadata({ examples: ['2017-05-16T13:13:46+00:00'] }),
    ),
    publish_time: v.pipe(
      v.string(),
      v.description('The time in ISO 8601 format when the preorder was released to the public.'),
      v.metadata({ examples: ['2017-05-15T13:12:52+00:00'] }),
    ),
    time: v.pipe(
      v.string(),
      v.description('The time in ISO 8601 format when the preorder started.'),
      v.metadata({ examples: ['2017-05-15T13:13:31+00:00'] }),
    ),
  }),
  published: v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether this On Demand page has been published.'),
      v.metadata({ examples: [true] }),
    ),
    time: v.pipe(
      v.string(),
      v.description('The time in IS 8601 format when this page was published.'),
      v.metadata({ examples: ['2017-05-15T13:12:52+00:00'] }),
    ),
  }),
  rating: v.pipe(
    v.nullable(v.number()),
    v.description('The rating of this page.'),
    v.metadata({ examples: [7] }),
  ),
  resource_key: v.pipe(
    v.string(),
    v.description('The VOD resource key.'),
    v.metadata({ examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'] }),
  ),
  sku: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The creator-designated SKU for this On Demand page.'),
      v.metadata({ examples: ['VIME0001'] }),
    ),
  ),
  subscription: v.pipe(
    v.nullable(
      v.object({
        active: v.pipe(
          v.boolean(),
          v.description('Whether this product is active.'),
          v.metadata({ examples: [true] }),
        ),
        link: v.pipe(
          v.nullable(v.string()),
          v.description('The link to this product on Vimeo.'),
          v.metadata({ examples: ['https://vimeo.com/ondemand/darbyforever'] }),
        ),
        period: v.optional(v.pipe(v.string(), v.description("The product's rental period."))),
        price: v.pipe(
          v.object({}),
          v.description('The accepted currencies and respective pricing for this product.'),
        ),
      }),
    ),
    v.description('Information about subscribing to this On Demand page, if enabled.'),
  ),
  theme: v.pipe(
    v.string(),
    v.description('The graphical theme for this On Demand page.'),
    v.metadata({ examples: ['vader'] }),
  ),
  thumbnail: v.pipe(
    v.nullable(PictureSchema),
    v.description('The thumbnail image for the On Demand page on Vimeo.'),
  ),
  trailer: v.pipe(v.nullable(VideoSchema), v.description('The trailer for this On Demand page.')),
  type: v.pipe(
    v.picklist(['film', 'series']),
    v.description(
      'Whether this On Demand page is for a film or a series.\n\nOption descriptions:\n * `film` - The On Demand page is for a film.\n * `series` - The On Demand page is for a series.\n',
    ),
    v.metadata({ examples: ['film'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description('The relative URI of the On Demand page.'),
    v.metadata({ examples: ['/ondemand/pages/61326'] }),
  ),
  user: v.pipe(v.nullable(UserSchema), v.description('The user who created this On Demand page.')),
})

export type OnDemandPage = v.InferOutput<typeof OnDemandPageSchema>

export const OnDemandPromotionSchema = v.object({
  access_type: v.pipe(
    v.picklist(['default', 'vip']),
    v.description(
      "The type of access that this promotion grants:\n\nOption descriptions:\n * `default` - Grants discounts on existing product offerings.\n * `vip` - Grants free access either to VOD content before it is released or to access types that aren't part of the existing product offerings.\n",
    ),
    v.metadata({ examples: ['default'] }),
  ),
  discount_type: v.pipe(
    v.picklist(['dollars', 'free', 'percent']),
    v.description(
      'The type of discount for which this promotion can be used.\n\nOption descriptions:\n * `dollars` - The discount is a certain fixed amount.\n * `free` - The discount is the full purchase price. VIP access promotions always use this discount type.\n * `percent` - The discount is a certain percentage of the full price.\n',
    ),
    v.metadata({ examples: ['free'] }),
  ),
  download: v.pipe(
    v.boolean(),
    v.description('Whether this promotion grants download access to On Demand content.'),
    v.metadata({ examples: [true] }),
  ),
  label: v.pipe(
    v.nullable(v.string()),
    v.description('The prefix string for batch codes, or the null value for single codes.'),
    v.metadata({ examples: ['8jgaieumbzstujhn8k304iwwezawkvwm'] }),
  ),
  metadata: v.pipe(
    v.object({
      connections: v.pipe(
        v.object({
          codes: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of uses on this connection.'),
                v.metadata({ examples: [1] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/ondemand/pages/61326/promotion/12345/codes'] }),
              ),
            }),
            v.description('Information about the codes associated with this promotion.'),
          ),
        }),
        v.description('A list of resource URIs related to the On Demand promotion.'),
      ),
    }),
    v.description("The video's metadata."),
  ),
  percent_off: v.pipe(
    v.number(),
    v.description('The percentage amount that is deducted from the product price.'),
    v.metadata({ examples: [100] }),
  ),
  product_type: v.pipe(
    v.picklist(['any', 'buy', 'buy_episode', 'rent', 'rent_episode', 'subscribe']),
    v.description(
      'The type of product to which this promotion can be applied. Only `buy` and `rent` are available for the VIP access type:\n\nOption descriptions:\n * `any` - The promotion can be applied to any product.\n * `buy` - The promotion can be applied to a buyable single video.\n * `buy_episode` - The promotion can be applied to a buyable single episode.\n * `rent` - The promotion can be applied to a rentable single video.\n * `rent_episode` - The promotion can be applied to a rentable single episode.\n * `subscribe` - The promotion can be applied to a subscription.\n',
    ),
    v.metadata({ examples: ['any'] }),
  ),
  stream_period: v.pipe(
    v.nullable(
      v.picklist([
        '1_week',
        '1_year',
        '24_hour',
        '30_days',
        '3_month',
        '48_hour',
        '6_month',
        '72_hour',
      ]),
    ),
    v.description(
      'The amount of time that the user has access to the VOD content after redeeming a promo code.\n\nOption descriptions:\n * `1_week` - Access lasts for one week.\n * `1_year` - Access lasts for one year.\n * `24_hour` - Access lasts for 24 hours.\n * `30_days` - Access lasts for 30 days.\n * `3_month` - Access lasts for 3 months.\n * `48_hour` - Access lasts for 48 hours.\n * `6_month` - Access lasts for 6 months.\n * `72_hour` - Access lasts for 72 hours.\n',
    ),
    v.metadata({ examples: ['1_week'] }),
  ),
  total: v.pipe(
    v.number(),
    v.description('The total amount of times that this promotion can be used.'),
    v.metadata({ examples: [1] }),
  ),
  type: v.pipe(
    v.picklist(['batch', 'batch_prefix', 'single']),
    v.description(
      'The way in which this promotion can generate promo codes:\n\nOption descriptions:\n * `batch` - Provides many unique promo codes that can only be used once each.\n * `batch_prefix` - Similar to `batch`, except that all codes have a similar prefix string. This mode is deprecated, yet it may still appear for some users.\n * `single` - Provides a single promo code with many uses.\n',
    ),
    v.metadata({ examples: ['batch'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description("The promotion's canonical relative URI."),
    v.metadata({ examples: ['/ondemand/pages/61326/promotions/12345'] }),
  ),
})

export type OnDemandPromotion = v.InferOutput<typeof OnDemandPromotionSchema>

export const OnDemandPromotionCodeSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description('A promotion code that can be redeemed on Vimeo.'),
    v.metadata({ examples: ['8jgaieumbzstujhn8k304iwwezawkvwm'] }),
  ),
  link: v.pipe(
    v.string(),
    v.description('A link to redeem the promotion code instantly.'),
    v.metadata({ examples: ['https://vimeo.com/r/0trBLg/OGpnYWlldW'] }),
  ),
  max_uses: v.pipe(
    v.number(),
    v.description('The total amount of times this code can be used.'),
    v.metadata({ examples: [1] }),
  ),
  uses: v.pipe(
    v.number(),
    v.description('The number of times that this code has been used.'),
    v.metadata({ examples: [0] }),
  ),
})

export type OnDemandPromotionCode = v.InferOutput<typeof OnDemandPromotionCodeSchema>

export const OnDemandRegionSchema = v.object({
  country_code: v.pipe(
    v.string(),
    v.description('The ISO 3166-1 alpha-2 code for this country.'),
    v.metadata({ examples: ['US'] }),
  ),
  country_name: v.pipe(
    v.string(),
    v.description('The descriptive name of this country.'),
    v.metadata({ examples: ['United States'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description("The region container's relative URI."),
    v.metadata({ examples: ['/ondemand/pages/61326/regions/US'] }),
  ),
})

export type OnDemandRegion = v.InferOutput<typeof OnDemandRegionSchema>

export const OnDemandSeasonSchema = v.object({
  description: v.pipe(
    v.string(),
    v.description('The description for this season.'),
    v.metadata({ examples: ['Season 1'] }),
  ),
  metadata: v.object({
    connections: v.object({
      videos: v.pipe(
        v.object({
          options: v.pipe(
            v.array(v.string()),
            v.description('An array of HTTP methods permitted on this URI.'),
          ),
          total: v.pipe(
            v.number(),
            v.description('The total number of videos on this connection.'),
            v.metadata({ examples: [13] }),
          ),
          uri: v.pipe(
            v.string(),
            v.description('The API URI that resolves to the connection ∂data.'),
            v.metadata({ examples: ['/ondemand/pages/61326/season/12345/videos'] }),
          ),
        }),
        v.description('The Videos connection.'),
      ),
    }),
  }),
  name: v.pipe(
    v.string(),
    v.description('The descriptive name of the season.'),
    v.metadata({ examples: ['Season 1'] }),
  ),
  position: v.pipe(
    v.number(),
    v.description('The position of the season relative to other seasons in the series.'),
    v.metadata({ examples: [1] }),
  ),
  resource_key: v.pipe(
    v.string(),
    v.description('The unique identifier for this On Demand season.'),
    v.metadata({ examples: ['bac1033deba2310ebba2caec33c23e4beea67aba'] }),
  ),
  type: v.pipe(
    v.string(),
    v.description('The type of season.'),
    v.metadata({ examples: ['main'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description("The season container's relative URI."),
    v.metadata({ examples: ['/ondemand/pages/61326/seasons/12345'] }),
  ),
  user: v.pipe(v.nullable(UserSchema), v.description('The creator of this On Demand page.')),
})

export type OnDemandSeason = v.InferOutput<typeof OnDemandSeasonSchema>

export const OnDemandVideoSchema = v.object({
  buy: v.pipe(
    v.nullable(
      v.object({
        active: v.pipe(
          v.boolean(),
          v.description('Whether this On Demand video can be purchased.'),
          v.metadata({ examples: [true] }),
        ),
        price: v.pipe(v.object({}), v.description('A map of currency type to price.')),
        purchased: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this On Demand video has been purchased.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    v.description('Information about purchasing this video.'),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Description of the On Demand video.'),
      v.metadata({
        examples: [
          'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
        ],
      }),
    ),
  ),
  duration: v.optional(
    v.pipe(
      v.string(),
      v.description('The duration of the On Demand video.'),
      v.metadata({ examples: ['1197'] }),
    ),
  ),
  episode: v.optional(
    v.pipe(
      v.number(),
      v.description('The episode number of the On Demand video.'),
      v.metadata({ examples: [1] }),
    ),
  ),
  interactions: v.pipe(
    v.object({
      page: v.pipe(
        v.object({
          added: v.pipe(
            v.boolean(),
            v.description('Whether this On Demand page was added.'),
            v.metadata({ examples: [true] }),
          ),
          options: v.pipe(
            v.array(v.string()),
            v.description('An array of HTTP methods permitted on this URI.'),
          ),
          uri: v.pipe(
            v.string(),
            v.description('The URI to access the On Demand page.'),
            v.metadata({ examples: ['/ondemand/pages/61326'] }),
          ),
        }),
        v.description(
          "Information about how the authenticated user can interact with the connection to the video's On Demand page.",
        ),
      ),
    }),
    v.description(
      'An object containing information about how the authenticated user can interact with this On Demand page.',
    ),
  ),
  link: v.pipe(
    v.string(),
    v.description('The link to this video on Vimeo.'),
    v.metadata({ examples: ['https://vimeo.com/ondemand/darbyforever/12345'] }),
  ),
  metadata: v.pipe(
    v.object({
      connections: v.object({
        season: v.pipe(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The name of the season on this connection.'),
              v.metadata({ examples: ['Season 1'] }),
            ),
            options: v.pipe(
              v.array(v.string()),
              v.description('An array of HTTP methods permitted on this URI.'),
            ),
            uri: v.pipe(
              v.string(),
              v.description('The API URI that resolves to the connection data.'),
              v.metadata({ examples: ['/ondemand/pages/61326/seasons/12345'] }),
            ),
          }),
          v.description('Information about this season.'),
        ),
      }),
      interactions: v.object({
        likes: v.pipe(
          v.object({
            added: v.pipe(
              v.boolean(),
              v.description('Whether the user has liked this video.'),
              v.metadata({ examples: [true] }),
            ),
            added_time: v.pipe(
              v.string(),
              v.description('The time in ISO 8601 format when the user liked this video.'),
              v.metadata({ examples: ['2017-05-12T21:42:42+00:00'] }),
            ),
            uri: v.pipe(
              v.string(),
              v.description('The URI for the user to like this video.'),
              v.metadata({ examples: ['/users/152184/likes/12345'] }),
            ),
          }),
          v.description("Information about the user's Like interactions with this video."),
        ),
        watchlater: v.pipe(
          v.object({
            added: v.pipe(
              v.boolean(),
              v.description('Whether the user has added this video to their Watch Later queue.'),
              v.metadata({ examples: [true] }),
            ),
            added_time: v.pipe(
              v.string(),
              v.description(
                'The time in ISO 8601 format when the user added this video to their Watch Later queue.',
              ),
              v.metadata({ examples: ['2017-05-12T21:42:42+00:00'] }),
            ),
            uri: v.pipe(
              v.string(),
              v.description('The URI for the user to add this video to their Watch Later queue.'),
              v.metadata({ examples: ['/users/152184/watchlater/12345'] }),
            ),
          }),
          v.description("Information about the user's Watch Later interactions with this video."),
        ),
      }),
    }),
    v.description('Metadata information about this video.'),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The title of the On Demand video.'),
      v.metadata({ examples: ['Darby Forever'] }),
    ),
  ),
  options: v.optional(
    v.pipe(v.array(v.string()), v.description('An array of HTTP methods permitted on this URI.')),
  ),
  pictures: v.optional(v.pipe(PictureSchema, v.description('The active picture for this video.'))),
  play_progress: v.pipe(
    v.number(),
    v.description("The user's most recent play position in seconds for this video."),
    v.metadata({ examples: [30] }),
  ),
  position: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Describes the manual position of this video relative to the other videos owned by this On Demand page.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  release_date: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The time in ISO 8601 format when the On Demand video was created or published.',
      ),
      v.metadata({ examples: ['2017-05-12T21:06:42+00:00'] }),
    ),
  ),
  release_year: v.pipe(
    v.nullable(v.number()),
    v.description('The year that this On Demand video was released.'),
    v.metadata({ examples: [2016] }),
  ),
  rent: v.pipe(
    v.nullable(
      v.object({
        active: v.pipe(
          v.boolean(),
          v.description('Whether this On Demand video can be rented.'),
          v.metadata({ examples: [true] }),
        ),
        price: v.pipe(v.object({}), v.description('A map of currency type to price.')),
        purchased: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this On Demand video has been rented.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    v.description('Information about renting this video.'),
  ),
  type: v.pipe(
    v.picklist(['extra', 'main', 'trailer']),
    v.description(
      'The type of the On Demand video:\n\nOption descriptions:\n * `extra` - The On Demand video is an extra feature.\n * `main` - The On Demand video is a main feature.\n * `trailer` - The On Demand video is a trailer.\n',
    ),
    v.metadata({ examples: ['main'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description("The video container's relative URI."),
    v.metadata({ examples: ['/ondemand/pages/61326/videos/12345'] }),
  ),
  user: v.optional(v.pipe(UserSchema, v.description('The owner of the video.'))),
})

export type OnDemandVideo = v.InferOutput<typeof OnDemandVideoSchema>

export const PlaySchema = v.object({
  progressive: v.optional(
    v.pipe(
      v.array(
        v.object({
          created_time: v.pipe(
            v.string(),
            v.description('The time in ISO 8601 format when this video file was created.'),
            v.metadata({ examples: ['2017-05-16T17:21:51+00:00'] }),
          ),
          fps: v.pipe(
            v.number(),
            v.description('The FPS of the video file.'),
            v.metadata({ examples: [30] }),
          ),
          height: v.pipe(
            v.nullable(v.number()),
            v.description('The height in pixels of the video.'),
            v.metadata({ examples: [720] }),
          ),
          link: v.pipe(v.string(), v.description('The direct link to this video file.')),
          link_expiration_time: v.pipe(
            v.string(),
            v.description('The time in ISO 8601 format when the link to this video file expires.'),
            v.metadata({ examples: ['2017-05-16T17:21:51+00:00'] }),
          ),
          log: v.optional(v.pipe(v.object({}), v.description('The URLs for logging events.'))),
          md5: v.pipe(
            v.string(),
            v.description('The MD5 hash of the video file.'),
            v.metadata({ examples: ['1bc29b36f623ba82aaf6724fd3b16718'] }),
          ),
          size: v.pipe(
            v.nullable(v.number()),
            v.description('The file size in bytes of this video.'),
            v.metadata({ examples: [5000000] }),
          ),
          type: v.pipe(
            v.nullable(v.picklist(['source', 'video/mp4', 'video/webm', 'vp6/x-video'])),
            v.description(
              'The type of the video file:\n\nOption descriptions:\n * `source` - The video is a source file.\n * `video/mp4` - The video is in MP4 format.\n * `video/webm` - The video is in WebM format.\n * `vp6/x-video` - The video is in VP6 format.\n',
            ),
            v.metadata({ examples: ['source'] }),
          ),
          width: v.pipe(
            v.nullable(v.number()),
            v.description('The width in pixels of the video.'),
            v.metadata({ examples: [1280] }),
          ),
        }),
      ),
      v.description('Progressive files.'),
    ),
  ),
  status: v.pipe(
    v.picklist(['playable', 'purchase_required', 'restricted', 'unavailable']),
    v.description(
      'The play status of the video:\n\nOption descriptions:\n * `playable` - The video is playable.\n * `purchase_required` - The video must be purchased.\n * `restricted` - Playback for the video is restricted.\n * `unavailable` - The video is unavailable.\n',
    ),
    v.metadata({ examples: ['playable'] }),
  ),
})

export type Play = v.InferOutput<typeof PlaySchema>

export const PortfolioSchema = v.object({
  created_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the portfolio was created.'),
    v.metadata({ examples: ['2017-05-16T19:56:07+00:00'] }),
  ),
  description: v.pipe(
    v.nullable(v.string()),
    v.description("The portfolio's description."),
    v.metadata({ examples: ['The Vimeo Staff original productions.'] }),
  ),
  link: v.pipe(
    v.string(),
    v.description('The link to the portfolio.'),
    v.metadata({ examples: ['https://vimeopro.com/staff/originals'] }),
  ),
  metadata: v.pipe(
    v.object({
      connections: v.pipe(
        v.object({
          videos: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of videos on this connection.'),
                v.metadata({ examples: [18] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/portfolios/12345/videos'] }),
              ),
            }),
            v.description('Information about the videos contained within this portfolio.'),
          ),
        }),
        v.description('A list of resource URIs related to the album.'),
      ),
    }),
    v.description('Metadata about the album.'),
  ),
  modified_time: v.pipe(
    v.string(),
    v.description("The time in ISO 8601 format when the portfolio's data was last modified."),
    v.metadata({ examples: ['2017-05-17T19:56:07+00:00'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The display name of the portfolio.'),
    v.metadata({ examples: ['Vimeo Originals!'] }),
  ),
  sort: v.pipe(
    v.picklist(['alphabetical', 'clips', 'modified', 'recent']),
    v.description(
      'The default video sort order for the portfolio:\n\nOption descriptions:\n * `alphabetical` - The default sort order is alphabetical by name.\n * `clips` - The default sort order is video creation date.\n * `modified` - The default sort order is the order in which the videos were modified.\n * `recent` - The default sort order is the order in which the videos were added.\n',
    ),
    v.metadata({ examples: ['alphabetical'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description('The canonical relative URI of the portfolio.'),
    v.metadata({ examples: ['/users/152184/portfolios/12345'] }),
  ),
})

export type Portfolio = v.InferOutput<typeof PortfolioSchema>

export const PresetsSchema = v.object({
  metadata: v.pipe(
    v.object({
      connections: v.pipe(
        v.object({
          videos: v.pipe(
            v.object({
              options: v.pipe(
                v.array(v.string()),
                v.description('An array of HTTP methods permitted on this URI.'),
              ),
              total: v.pipe(
                v.number(),
                v.description('The total number of videos on this connection.'),
                v.metadata({ examples: [13] }),
              ),
              uri: v.pipe(
                v.string(),
                v.description('The API URI that resolves to the connection data.'),
                v.metadata({ examples: ['/users/152184/presets/12345/videos'] }),
              ),
            }),
            v.description('Information about the videos in this preset.'),
          ),
        }),
        v.description('A list of resource URIs related to the album.'),
      ),
    }),
    v.description('Metadata about the album.'),
  ),
  name: v.pipe(
    v.string(),
    v.description('The display name of the presets group.'),
    v.metadata({ examples: ['Minimalism'] }),
  ),
  settings: v.pipe(
    v.object({
      buttons: v.object({
        embed: v.pipe(
          v.boolean(),
          v.description('Whether the preset includes Embed button settings.'),
          v.metadata({ examples: [true] }),
        ),
        hd: v.pipe(
          v.boolean(),
          v.description('Whether the preset includes HD button settings.'),
          v.metadata({ examples: [true] }),
        ),
        like: v.pipe(
          v.boolean(),
          v.description('Whether the preset includes Like button settings.'),
          v.metadata({ examples: [true] }),
        ),
        share: v.pipe(
          v.boolean(),
          v.description('Whether the present includes Share button settings.'),
          v.metadata({ examples: [true] }),
        ),
        vote: v.pipe(
          v.boolean(),
          v.description('Whether the preset includes Vote button settings.'),
          v.metadata({ examples: [true] }),
        ),
        watchlater: v.pipe(
          v.boolean(),
          v.description('Whether the preset includes Watch Later button settings.'),
          v.metadata({ examples: [true] }),
        ),
      }),
      logos: v.object({
        custom: v.pipe(
          v.boolean(),
          v.description('Whether the preset includes custom logo settings.'),
          v.metadata({ examples: [true] }),
        ),
        sticky_custom: v.pipe(
          v.boolean(),
          v.description('Whether the present includes sticky custom logo settings.'),
          v.metadata({ examples: [true] }),
        ),
        vimeo: v.pipe(
          v.boolean(),
          v.description('Whether the preset includes Vimeo logo settings.'),
          v.metadata({ examples: [true] }),
        ),
      }),
      outro: v.object({
        clips: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A comma-separated list of video URIs. Present only if the type is `uploaded_clips`.',
            ),
            v.metadata({ examples: ['/videos/258684937,/videos/273576296'] }),
          ),
        ),
        link: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the outro link.'),
                    v.metadata({ examples: ['Example Outro'] }),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description('The URL of the outro link.'),
                    v.metadata({ examples: ['https://example.com'] }),
                  ),
                }),
              ),
            ),
            v.description('The outro link settings. Present only if the type is `link`.'),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The outro text. Present only if the type is `text`.'),
            v.metadata({ examples: ['Lorem ipsum dolor sit amet, consectetur adipiscing elit.'] }),
          ),
        ),
        type: v.pipe(
          v.picklist(['link', 'no idea', 'text', 'uploaded_clips', 'uploaded_videos']),
          v.description('The preset outro type:'),
          v.metadata({ examples: ['link'] }),
        ),
        videos: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A comma-separated list of video URIs. Present only if type is `no idea`.',
            ),
            v.metadata({ examples: ['/videos/258684937,/videos/273576296'] }),
          ),
        ),
      }),
    }),
    v.description('The contents of the presets group.'),
  ),
  uri: v.pipe(
    v.string(),
    v.description('The canonical relative URI of the presets object.'),
    v.metadata({ examples: ['/users/152184/presets/12345'] }),
  ),
  user: v.pipe(v.nullable(UserSchema), v.description('The owner of the preset.')),
})

export type Presets = v.InferOutput<typeof PresetsSchema>

export const TextTrackSchema = v.object({
  active: v.pipe(
    v.boolean(),
    v.description('Whether this text track is active.'),
    v.metadata({ examples: [true] }),
  ),
  hls_link: v.pipe(
    v.string(),
    v.description('The read-only URL of the text track file, intended for use with HLS playback.'),
  ),
  hls_link_expires_time: v.pipe(
    v.string(),
    v.description(
      'The time in ISO 8601 format when the read-only HLS playback text track file expires.',
    ),
    v.metadata({ examples: ['1494888499'] }),
  ),
  language: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The language code for this text track. To see a full list, request\n`/languages?filter=texttrack`.',
    ),
    v.metadata({ examples: ['en-US'] }),
  ),
  link: v.pipe(
    v.string(),
    v.description(
      'The read-only URL of the text track file. You can upload to this link when you create it for the first time.',
    ),
  ),
  link_expires_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the text track link expires.'),
    v.metadata({ examples: ['1494888499'] }),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description('The descriptive name of this text track.'),
    v.metadata({ examples: ['English Subtitles'] }),
  ),
  type: v.pipe(
    v.nullable(v.picklist(['captions', 'subtitles'])),
    v.description(
      'The type of the text track:\n\nOption descriptions:\n * `captions` - The text track is for captions.\n * `subtitles` - The text track is for subtitles.\n',
    ),
    v.metadata({ examples: ['captions'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description('The relative URI of the text track.'),
    v.metadata({ examples: ['/videos/258684937/texttracks/12345'] }),
  ),
})

export type TextTrack = v.InferOutput<typeof TextTrackSchema>

export const UploadAttemptSchema = v.object({
  clip: v.optional(v.pipe(VideoSchema, v.description('The video to upload.'))),
  complete_uri: v.optional(
    v.pipe(
      v.string(),
      v.description('The completion URI of the upload.'),
      v.metadata({
        examples: [
          '/users/152184/uploads/12345?video_file_id=5678&upgrade=true&signature=r394y347ffefeff434',
        ],
      }),
    ),
  ),
  form: v.optional(v.pipe(v.string(), v.description('The HTML upload form.'))),
  ticket_id: v.pipe(
    v.string(),
    v.description('The ticket identifier string for the upload.'),
    v.metadata({ examples: ['3da5dac09'] }),
  ),
  upload_link: v.pipe(
    v.string(),
    v.description('The upload URL.'),
    v.metadata({ examples: ['https://123456.cloud.vimeo.com/upload?ticket_id=1234asdf'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description('The upload URI.'),
    v.metadata({ examples: ['/users/152184/uploads/12345'] }),
  ),
  user: v.pipe(UserSchema, v.description('The owner of the uploaded video.')),
})

export type UploadAttempt = v.InferOutput<typeof UploadAttemptSchema>

export const VideoVersionsSchema = v.object({
  active: v.pipe(
    v.boolean(),
    v.description('Whether this video version is the currently active one.'),
    v.metadata({ examples: [true] }),
  ),
  app: v.pipe(ApiAppSchema, v.description('The API app associated with the video version.')),
  created_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 for when the video version was created.'),
    v.metadata({ examples: ['2018-03-05T21:04:47+00:00'] }),
  ),
  duration: v.pipe(
    v.nullable(v.number()),
    v.description('The duration of the video version in seconds.'),
    v.metadata({ examples: [81] }),
  ),
  filename: v.pipe(
    v.string(),
    v.description('The file name of the video version.'),
    v.metadata({ examples: ['rev2.mp4'] }),
  ),
  filesize: v.pipe(
    v.nullable(v.number()),
    v.description('The size in byes of the video version file.'),
    v.metadata({ examples: [4025322521] }),
  ),
  metadata: v.pipe(
    v.object({
      connections: v.object({
        video: v.pipe(
          v.object({
            options: v.pipe(
              v.array(v.string()),
              v.description('An array of HTTP methods permitted on this URI.'),
            ),
            total: v.pipe(
              v.number(),
              v.description('The total number of videos on this connection.'),
              v.metadata({ examples: [5] }),
            ),
            uri: v.pipe(
              v.string(),
              v.description('The API URI that resolves to the connection data.'),
              v.metadata({ examples: ['/videos/258684937'] }),
            ),
          }),
          v.description('Data from video associated with version'),
        ),
      }),
    }),
    v.description("The video version's metadata."),
  ),
  modified_time: v.pipe(
    v.string(),
    v.description('The time in ISO 8601 format when the video version was last modified.'),
    v.metadata({ examples: ['2018-09-16T09:02:40+00:00'] }),
  ),
  play: v.pipe(PlaySchema, v.description('The Play representation.')),
  upload: v.pipe(
    v.nullable(
      v.object({
        approach: v.optional(
          v.pipe(
            v.picklist(['post', 'pull', 'streaming', 'tus']),
            v.description('The approach for uploading the video.'),
            v.metadata({ examples: ['post'] }),
          ),
        ),
        complete_uri: v.optional(
          v.pipe(v.string(), v.description('The URI for completing the upload.')),
        ),
        form: v.optional(
          v.pipe(
            v.string(),
            v.description('The HTML form for uploading a video through the post approach.'),
          ),
        ),
        link: v.optional(
          v.pipe(
            v.string(),
            v.description('The link of the video to capture through the pull approach.'),
          ),
        ),
        redirect_url: v.optional(
          v.pipe(v.string(), v.description('The redirect URL for the upload app.')),
        ),
        size: v.optional(
          v.pipe(
            v.number(),
            v.description('The file size in bytes of the uploaded video.'),
            v.metadata({ examples: [60000] }),
          ),
        ),
        status: v.pipe(
          v.picklist(['complete', 'error', 'in_progress']),
          v.description(
            'The status code for the availability of the uploaded video:\n\nOption descriptions:\n * `complete` - The upload is complete.\n * `error` - The upload ended with an error.\n * `in_progress` - The upload is underway.\n',
          ),
          v.metadata({ examples: ['complete'] }),
        ),
        upload_link: v.optional(
          v.pipe(v.string(), v.description('The link for sending video file data.')),
        ),
      }),
    ),
    v.description('The upload information for this version.'),
  ),
  upload_date: v.pipe(
    v.nullable(v.string()),
    v.description('The time in ISO 8601 format when the video version was uploaded.'),
    v.metadata({ examples: ['2018-09-16T09:02:40+00:00'] }),
  ),
  uri: v.pipe(
    v.string(),
    v.description("The version's canonical relative URI."),
    v.metadata({ examples: ['/videos/258684937/versions/12345'] }),
  ),
  user: v.pipe(v.nullable(UserSchema), v.description('The owner of the video version.')),
})

export type VideoVersions = v.InferOutput<typeof VideoVersionsSchema>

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
  query: v.partial(
    v.object({
      openapi: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: EndpointSchema,
})

export const getCategoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist(['last_video_featured_time', 'name']),
    }),
  ),
  response: v.array(CategorySchema),
})

export const getCategoriesCategoryHandler = defineHandler({
  param: v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }),
  response: CategorySchema,
})

export const getCategoriesCategoryChannelsHandler = defineHandler({
  param: v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date', 'followers', 'videos']),
    }),
  ),
  response: v.array(ChannelSchema),
})

export const getCategoriesCategoryGroupsHandler = defineHandler({
  param: v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date', 'members', 'videos']),
    }),
  ),
  response: v.array(GroupSchema),
})

export const getCategoriesCategoryVideosHandler = defineHandler({
  param: v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.picklist(['conditional_featured', 'embeddable']),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist([
        'alphabetical',
        'comments',
        'date',
        'duration',
        'featured',
        'likes',
        'plays',
        'relevant',
      ]),
    }),
  ),
  response: v.array(VideoSchema),
})

export const getCategoriesCategoryVideosVideoIdHandler = defineHandler({
  param: v.object({
    category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [273576296] }),
    ),
  }),
  response: VideoSchema,
})

export const getChannelsHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('featured'),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date', 'followers', 'relevant', 'videos']),
    }),
  ),
  response: v.array(ChannelSchema),
})

export const postChannelsHandler = defineHandler({
  json: v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the channel.'),
        v.metadata({
          examples: ['We really love videos, and these are the videos we really, really love.'],
        }),
      ),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`.',
        ),
        v.metadata({ examples: ['staffpicks'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the channel.'),
      v.metadata({ examples: ['Vimeo Staff Picks'] }),
    ),
    privacy: v.pipe(
      v.picklist(['anybody', 'moderators', 'user']),
      v.description('The privacy level of the channel.'),
    ),
  }),
  response: ChannelSchema,
})

export const getChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  response: ChannelSchema,
})

export const deleteChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
})

export const patchChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('The description of the channel.'),
        v.metadata({
          examples: ['We really love videos, and these are the videos we really, really love.'],
        }),
      ),
      link: v.pipe(
        v.string(),
        v.description(
          'The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`. Submitting `""` for this field removes the link alias.',
        ),
        v.metadata({ examples: ['staffpicks'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the channel.'),
        v.metadata({ examples: ['Vimeo Staff Picks'] }),
      ),
      privacy: v.pipe(
        v.picklist(['anybody', 'moderators', 'users']),
        v.description('The privacy level of the channel.'),
      ),
    }),
  ),
  response: ChannelSchema,
})

export const getChannelsChannelIdCategoriesHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  response: v.array(CategorySchema),
})

export const putChannelsChannelIdCategoriesHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  json: v.object({
    channels: v.pipe(v.array(v.string()), v.description('The array of category URIs to add.')),
  }),
})

export const putChannelsChannelIdCategoriesCategoryHandler = defineHandler({
  param: v.object({
    category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
})

export const deleteChannelsChannelIdCategoriesCategoryHandler = defineHandler({
  param: v.object({
    category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
})

export const getChannelsChannelIdModeratorsHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date']),
    }),
  ),
  response: v.array(UserSchema),
})

export const putChannelsChannelIdModeratorsHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  json: v.object({
    user_uri: v.pipe(
      v.string(),
      v.description('The URI of a user to add as a moderator.'),
      v.metadata({ examples: ['/users/152184'] }),
    ),
  }),
})

export const deleteChannelsChannelIdModeratorsHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  json: v.object({
    user_uri: v.pipe(
      v.string(),
      v.description('The URI of a user to remove as a moderator.'),
      v.metadata({ examples: ['/users/152184'] }),
    ),
  }),
  response: UserSchema,
})

export const patchChannelsChannelIdModeratorsHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  json: v.object({
    user_uri: v.pipe(
      v.string(),
      v.description('The URI of the user to add as a moderator.'),
      v.metadata({ examples: ['/users/152184'] }),
    ),
  }),
  response: v.array(UserSchema),
})

export const getChannelsChannelIdModeratorsUserIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: UserSchema,
})

export const putChannelsChannelIdModeratorsUserIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const deleteChannelsChannelIdModeratorsUserIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const getChannelsChannelIdPrivacyUsersHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const putChannelsChannelIdPrivacyUsersHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  json: v.object({
    users: v.pipe(
      v.array(v.string()),
      v.description(
        'The array of either the user URIs or the user IDs to permit to view the private channel.',
      ),
    ),
  }),
  response: v.array(UserSchema),
})

export const putChannelsChannelIdPrivacyUsersUserIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const deleteChannelsChannelIdPrivacyUsersUserIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const getChannelsChannelIdTagsHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  response: v.array(TagSchema),
})

export const putChannelsChannelIdTagsHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  json: v.object({
    tag: v.pipe(v.array(v.string()), v.description('An array of tags to assign.')),
  }),
  response: v.array(TagSchema),
})

export const getChannelsChannelIdTagsWordHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
  }),
})

export const putChannelsChannelIdTagsWordHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
  }),
})

export const deleteChannelsChannelIdTagsWordHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
  }),
})

export const getChannelsChannelIdUsersHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  query: v.object({
    direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
    filter: v.literal('moderators'),
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
    sort: v.optional(v.picklist(['alphabetical', 'date'])),
  }),
  response: v.array(UserSchema),
})

export const getChannelsChannelIdVideosHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  query: v.partial(
    v.object({
      containing_uri: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('embeddable'),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist([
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
    }),
  ),
  response: v.array(VideoSchema),
})

export const putChannelsChannelIdVideosHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  json: v.object({
    video_uri: v.pipe(
      v.string(),
      v.description('The URI of a video to add.'),
      v.metadata({ examples: ['/videos/258684937'] }),
    ),
  }),
})

export const deleteChannelsChannelIdVideosHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
  json: v.object({
    video_uri: v.pipe(
      v.string(),
      v.description('The URI of a video to remove.'),
      v.metadata({ examples: ['/videos/258684937'] }),
    ),
  }),
  response: VideoSchema,
})

export const getChannelsChannelIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: VideoSchema,
})

export const putChannelsChannelIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const deleteChannelsChannelIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const getChannelsChannelIdVideosVideoIdCommentsHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(CommentSchema),
})

export const postChannelsChannelIdVideosVideoIdCommentsHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.object({
    text: v.pipe(
      v.string(),
      v.description('The text of the comment.'),
      v.metadata({ examples: ['I love this!'] }),
    ),
  }),
  response: CommentSchema,
})

export const getChannelsChannelIdVideosVideoIdCreditsHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date']),
    }),
  ),
  response: v.array(CreditSchema),
})

export const postChannelsChannelIdVideosVideoIdCreditsHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.object({
    email: v.pipe(
      v.string(),
      v.description('The email address of the credited person.'),
      v.metadata({ examples: ['user@example.com'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the credited person.'),
      v.metadata({ examples: ['Sam Doe'] }),
    ),
    role: v.pipe(
      v.string(),
      v.description('The role of the credited person.'),
      v.metadata({ examples: ['Producer'] }),
    ),
    user_uri: v.pipe(
      v.string(),
      v.description('The Vimeo URI of the credited person.'),
      v.metadata({ examples: ['/users/152184'] }),
    ),
  }),
  response: CreditSchema,
})

export const getChannelsChannelIdVideosVideoIdLikesHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist(['alphabetical', 'date']),
    }),
  ),
  response: v.array(UserSchema),
})

export const getChannelsChannelIdVideosVideoIdPicturesHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(PictureSchema),
})

export const postChannelsChannelIdVideosVideoIdPicturesHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description(
          'Whether the image created by the **time** field should be the default thumbnail for the video.',
        ),
        v.metadata({ examples: [true] }),
      ),
      time: v.pipe(
        v.number(),
        v.description('Creates an image of the video from the given time offset.'),
        v.metadata({ examples: [300] }),
      ),
    }),
  ),
  response: PictureSchema,
})

export const getChannelsChannelIdVideosVideoIdPrivacyUsersHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const putChannelsChannelIdVideosVideoIdPrivacyUsersHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: v.array(UserSchema),
})

export const getChannelsChannelIdVideosVideoIdTexttracksHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: v.array(TextTrackSchema),
})

export const postChannelsChannelIdVideosVideoIdTexttracksHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.object({
    active: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the current text track is the *active text track*, or the one that appears in the player. Only one text track per language and type can be active.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        'The language of the text track. For a full list of supported language, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
      ),
      v.metadata({ examples: ['en-US'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the text track.'),
      v.metadata({ examples: ['Commentary'] }),
    ),
    type: v.pipe(
      v.picklist(['captions', 'chapters', 'descriptions', 'metadata', 'subtitles']),
      v.description('The type of the text track.'),
    ),
  }),
  response: TextTrackSchema,
})

export const getContentratingsHandler = defineHandler({ response: v.array(ContentRatingSchema) })

export const getCreativecommonsHandler = defineHandler({ response: v.array(CreativeCommonsSchema) })

export const getGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('featured'),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date', 'followers', 'relevant', 'videos']),
    }),
  ),
  response: v.array(GroupSchema),
})

export const postGroupsHandler = defineHandler({
  json: v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the new group.'),
        v.metadata({
          examples: [
            'Want to participate in our weekly Challenges? Join the Group to receive messages and new Challenges!',
          ],
        }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the new group.'),
      v.metadata({ examples: ['Vimeo Weekend Challenge'] }),
    ),
  }),
  response: GroupSchema,
})

export const getGroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1108] }),
    ),
  }),
  response: GroupSchema,
})

export const deleteGroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1108] }),
    ),
  }),
})

export const getGroupsGroupIdUsersHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1108] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('moderators'),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date']),
    }),
  ),
  response: v.array(UserSchema),
})

export const getGroupsGroupIdVideosHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1108] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('embeddable'),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
    }),
  ),
  response: v.array(VideoSchema),
})

export const getGroupsGroupIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1108] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: VideoSchema,
})

export const putGroupsGroupIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1108] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: VideoSchema,
})

export const deleteGroupsGroupIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1108] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const getLanguagesHandler = defineHandler({
  query: v.partial(v.object({ filter: v.literal('texttracks') })),
  response: v.array(LanguageSchema),
})

export const getMeHandler = defineHandler({ response: UserSchema })

export const patchMeHandler = defineHandler({
  json: v.partial(
    v.object({
      bio: v.pipe(
        v.string(),
        v.description("The user's bio."),
        v.metadata({
          examples: ['This is where you will find videos and news updates from the staff'],
        }),
      ),
      content_filter: v.pipe(
        v.array(v.string()),
        v.description(
          "A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint. You must provide a comma-separated list if you're using a query string or an array if you're using JSON.",
        ),
      ),
      link: v.pipe(
        v.string(),
        v.description("The user's custom Vimeo URL."),
        v.metadata({ examples: ['staff'] }),
      ),
      location: v.pipe(
        v.string(),
        v.description("The user's location."),
        v.metadata({ examples: ['New York City'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The user's display name."),
        v.metadata({ examples: ['Vimeo Staff'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description(
          'The default password for all future videos that this user uploads. To use this field, the **videos.privacy.view** field must be `password`.',
        ),
        v.metadata({ examples: ['hunter1'] }),
      ),
      videos: v.partial(
        v.object({
          privacy: v.partial(
            v.object({
              add: v.pipe(
                v.boolean(),
                v.description(
                  'Whether a user can add the video to an album, channel, or group. This value becomes the default add setting for all future videos that this user uploads.',
                ),
                v.metadata({ examples: [true] }),
              ),
              comments: v.pipe(
                v.picklist(['anybody', 'contacts', 'nobody']),
                v.description(
                  'Who can comment on the video. This value becomes the default comment setting for all future videos that this user uploads.',
                ),
              ),
              download: v.pipe(
                v.boolean(),
                v.description(
                  'Whether a user can download the video. This value becomes the default download setting for all future videos that this user uploads.',
                ),
                v.metadata({ examples: [true] }),
              ),
              embed: v.pipe(
                v.picklist(['private', 'public', 'whitelist']),
                v.description(
                  'The privacy for embedded videos. The whitelist value enables you to define all valid embeddable domains. See our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for details on adding and removing domains.',
                ),
              ),
              view: v.pipe(
                v.picklist([
                  'anybody',
                  'contacts',
                  'disable',
                  'nobody',
                  'password',
                  'unlisted',
                  'users',
                ]),
                v.description(
                  'Who can view the video. This value becomes the default view setting for all future videos that this user uploads.',
                ),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  response: UserSchema,
})

export const getMeAlbumsHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date', 'duration', 'videos']),
    }),
  ),
  response: v.array(AlbumSchema),
})

export const postMeAlbumsHandler = defineHandler({
  json: v.object({
    brand_color: v.optional(
      v.pipe(
        v.string(),
        v.description('The hexadecimal code for the color of the player buttons.'),
        v.metadata({ examples: ['ff66ee'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the album.'),
        v.metadata({ examples: ['Vimeo holiday videos!'] }),
      ),
    ),
    hide_nav: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to hide Vimeo navigation when displaying the album.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    layout: v.optional(
      v.pipe(
        v.picklist(['grid', 'player']),
        v.description('The type of layout for presenting the album.'),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the album.'),
      v.metadata({ examples: ['Vimeo Holiday Videos!'] }),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description("The album's password. Required only if **privacy** is `password`."),
        v.metadata({ examples: ['hunter1'] }),
      ),
    ),
    privacy: v.optional(
      v.pipe(
        v.picklist(['anybody', 'embed_only', 'password']),
        v.description('The privacy level of the album.'),
      ),
    ),
    review_mode: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether album videos should use the review mode URL.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    sort: v.optional(
      v.pipe(
        v.picklist([
          'added_first',
          'added_last',
          'alphabetical',
          'arranged',
          'comments',
          'likes',
          'newest',
          'oldest',
          'plays',
        ]),
        v.description("The default sort order of the album's videos."),
      ),
    ),
    theme: v.optional(
      v.pipe(v.picklist(['dark', 'standard']), v.description('The color theme of the album.')),
    ),
  }),
  response: AlbumSchema,
})

export const getMeAlbumsAlbumIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
  }),
  response: AlbumSchema,
})

export const deleteMeAlbumsAlbumIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
  }),
})

export const patchMeAlbumsAlbumIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
  }),
  json: v.partial(
    v.object({
      brand_color: v.pipe(
        v.string(),
        v.description('The hexadecimal code for the color of the player buttons.'),
        v.metadata({ examples: ['ff66ee'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the album.'),
        v.metadata({ examples: ['Vimeo holiday videos!'] }),
      ),
      domain: v.pipe(
        v.nullable(v.string()),
        v.description('The custom domain a user has selected for their album.'),
        v.metadata({ examples: ['mycustomdomain.com'] }),
      ),
      hide_nav: v.pipe(
        v.boolean(),
        v.description('Whether to hide Vimeo navigation when displaying the album.'),
        v.metadata({ examples: [true] }),
      ),
      layout: v.pipe(
        v.picklist(['grid', 'player']),
        v.description('The type of layout for presenting the album.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the album.'),
        v.metadata({ examples: ['Vimeo Holiday Videos!'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description("The album's password. Required only if **privacy** is `password`."),
        v.metadata({ examples: ['hunter1'] }),
      ),
      privacy: v.pipe(
        v.picklist(['anybody', 'embed_only', 'password']),
        v.description('The privacy level of the album.'),
      ),
      review_mode: v.pipe(
        v.boolean(),
        v.description('Whether album videos should use the review mode URL.'),
        v.metadata({ examples: [true] }),
      ),
      sort: v.pipe(
        v.picklist([
          'added_first',
          'added_last',
          'alphabetical',
          'arranged',
          'comments',
          'likes',
          'newest',
          'oldest',
          'plays',
        ]),
        v.description("The default sort order of the album's videos."),
      ),
      theme: v.pipe(
        v.picklist(['dark', 'standard']),
        v.description('The color theme of the album.'),
      ),
      url: v.pipe(
        v.nullable(v.string()),
        v.description('The custom Vimeo URL a user has selected for their album.'),
        v.metadata({ examples: ['my-custom-url'] }),
      ),
      use_custom_domain: v.pipe(
        v.boolean(),
        v.description('Whether the user has opted in to use a custom domain for their album.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: AlbumSchema,
})

export const getMeAlbumsAlbumIdVideosHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
  }),
  query: v.partial(
    v.object({
      containing_uri: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('embeddable'),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      password: v.pipe(v.string(), v.metadata({ examples: ['hunter1'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist([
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
      weak_search: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  response: v.array(VideoSchema),
})

export const putMeAlbumsAlbumIdVideosHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
  }),
  json: v.object({
    videos: v.pipe(
      v.string(),
      v.description('A comma-separated list of video URIs.'),
      v.metadata({ examples: ['/videos/258684937,/videos/273576296'] }),
    ),
  }),
})

export const getMeAlbumsAlbumIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [196367152] }),
    ),
  }),
  query: v.partial(
    v.object({ password: v.pipe(v.string(), v.metadata({ examples: ['hunter1'] })) }),
  ),
  response: VideoSchema,
})

export const putMeAlbumsAlbumIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [196367152] }),
    ),
  }),
})

export const deleteMeAlbumsAlbumIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [196367152] }),
    ),
  }),
})

export const postMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [196367152] }),
    ),
  }),
  json: v.partial(
    v.object({
      time_code: v.pipe(
        v.number(),
        v.description('The video frame time in seconds to use as the album thumbnail.'),
        v.metadata({ examples: [300] }),
      ),
    }),
  ),
  response: AlbumSchema,
})

export const getMeAppearancesHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('embeddable'),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
    }),
  ),
  response: v.array(VideoSchema),
})

export const getMeCategoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist(['alphabetical', 'date', 'name']),
    }),
  ),
  response: v.array(CategorySchema),
})

export const getMeCategoriesCategoryHandler = defineHandler({
  param: v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }),
})

export const putMeCategoriesCategoryHandler = defineHandler({
  param: v.object({
    category: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [0] }),
    ),
  }),
})

export const deleteMeCategoriesCategoryHandler = defineHandler({
  param: v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }),
})

export const getMeChannelsHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('moderated'),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date', 'followers', 'videos']),
    }),
  ),
  response: v.array(ChannelSchema),
})

export const getMeChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
})

export const putMeChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
})

export const deleteMeChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
  }),
})

export const getMeCustomlogosHandler = defineHandler({ response: v.array(PictureSchema) })

export const postMeCustomlogosHandler = defineHandler({ response: PictureSchema })

export const getMeCustomlogosLogoIdHandler = defineHandler({
  param: v.object({
    logo_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  response: PictureSchema,
})

export const getMeFeedHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(v.string(), v.metadata({ examples: ['280'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      type: v.picklist([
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
    }),
  ),
  response: v.array(Activity31Schema),
})

export const getMeFollowersHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date']),
    }),
  ),
  response: v.array(UserSchema),
})

export const getMeFollowingHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('online'),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date']),
    }),
  ),
  response: v.array(UserSchema),
})

export const postMeFollowingHandler = defineHandler({
  json: v.object({
    users: v.pipe(
      v.array(v.string()),
      v.description('An array of user IDs for the authenticated user to follow.'),
    ),
  }),
})

export const getMeFollowingFollowUserIdHandler = defineHandler({
  param: v.object({
    follow_user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3766357] }),
    ),
  }),
})

export const putMeFollowingFollowUserIdHandler = defineHandler({
  param: v.object({
    follow_user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3766357] }),
    ),
  }),
})

export const deleteMeFollowingFollowUserIdHandler = defineHandler({
  param: v.object({
    follow_user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3766357] }),
    ),
  }),
})

export const getMeGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('moderated'),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date', 'members', 'videos']),
    }),
  ),
  response: v.array(GroupSchema),
})

export const getMeGroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1108] }),
    ),
  }),
})

export const putMeGroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1108] }),
    ),
  }),
})

export const deleteMeGroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1108] }),
    ),
  }),
})

export const getMeLikesHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.literal('embeddable'),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
    }),
  ),
  response: v.array(VideoSchema),
})

export const getMeLikesVideoIdHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const putMeLikesVideoIdHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const deleteMeLikesVideoIdHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const getMeOndemandPagesHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.picklist(['film', 'series']),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist([
        'added',
        'alphabetical',
        'date',
        'modified_time',
        'name',
        'publish.time',
        'rating',
      ]),
    }),
  ),
  response: v.array(OnDemandPageSchema),
})

export const postMeOndemandPagesHandler = defineHandler({
  json: v.object({
    accepted_currencies: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
        ),
      ),
    ),
    buy: v.optional(
      v.partial(
        v.object({
          active: v.pipe(
            v.boolean(),
            v.description('Whether the Buy action is active. *Required if `rent.active` is false.'),
            v.metadata({ examples: [true] }),
          ),
          download: v.pipe(
            v.boolean(),
            v.description(
              'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
            ),
            v.metadata({ examples: [true] }),
          ),
          price: v.partial(
            v.object({
              AUD: v.pipe(
                v.number(),
                v.description('The purchase price of this video in AUD.'),
                v.metadata({ examples: [2.99] }),
              ),
              CAD: v.pipe(
                v.number(),
                v.description('The purchase price of this video in CAD.'),
                v.metadata({ examples: [2.99] }),
              ),
              CHF: v.pipe(
                v.number(),
                v.description('The purchase price of this video in CHF.'),
                v.metadata({ examples: [2.99] }),
              ),
              DKK: v.pipe(
                v.number(),
                v.description('The purchase price of this video in DKK.'),
                v.metadata({ examples: [2.99] }),
              ),
              EUR: v.pipe(
                v.number(),
                v.description('The purchase price of this video in EUR.'),
                v.metadata({ examples: [2.99] }),
              ),
              GBP: v.pipe(
                v.number(),
                v.description('The purchase price of this video in GBP.'),
                v.metadata({ examples: [2.99] }),
              ),
              JPY: v.pipe(
                v.number(),
                v.description('The purchase price of this video in JPY.'),
                v.metadata({ examples: [2.99] }),
              ),
              KRW: v.pipe(
                v.number(),
                v.description('The purchase price of this video in KRW.'),
                v.metadata({ examples: [2.99] }),
              ),
              NOK: v.pipe(
                v.number(),
                v.description('The purchase price of this video in NOK.'),
                v.metadata({ examples: [2.99] }),
              ),
              PLN: v.pipe(
                v.number(),
                v.description('The purchase price of this video in PLN.'),
                v.metadata({ examples: [2.99] }),
              ),
              SEK: v.pipe(
                v.number(),
                v.description('The purchase price of this video in SEK.'),
                v.metadata({ examples: [2.99] }),
              ),
              USD: v.pipe(
                v.number(),
                v.description(
                  'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
                ),
                v.metadata({ examples: [2.99] }),
              ),
            }),
          ),
        }),
      ),
    ),
    content_rating: v.pipe(
      v.picklist(['drugs', 'language', 'nudity', 'safe', 'unrated', 'violence']),
      v.description(
        'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the On Demand page.'),
      v.metadata({
        examples: [
          'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
        ],
      }),
    ),
    domain_link: v.optional(
      v.pipe(
        v.string(),
        v.description('The custom domain of the On Demand page.'),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    episodes: v.optional(
      v.partial(
        v.object({
          buy: v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description('Whether episodes can be bought.'),
                v.metadata({ examples: [true] }),
              ),
              download: v.pipe(
                v.boolean(),
                v.description(
                  'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                ),
                v.metadata({ examples: [true] }),
              ),
              price: v.partial(
                v.object({
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The purchase price per episode. *Required if `episodes.buy.active` is true.',
                    ),
                    v.metadata({ examples: [1.99] }),
                  ),
                }),
              ),
            }),
          ),
          rent: v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description('Whether episodes can be rented'),
                v.metadata({ examples: [true] }),
              ),
              period: v.pipe(
                v.picklist([
                  '1 week',
                  '1 year',
                  '24 hour',
                  '3 month',
                  '30 day',
                  '48 hour',
                  '6 month',
                  '72 hour',
                ]),
                v.description('The period in which this episode can be rented for.'),
              ),
              price: v.partial(
                v.object({
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
                    ),
                    v.metadata({ examples: [0.99] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description("The custom string to use in this On Demand page's Vimeo URL."),
        v.metadata({ examples: ['darbyforever'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the On Demand page.'),
      v.metadata({ examples: ['Darby Forever'] }),
    ),
    rent: v.optional(
      v.partial(
        v.object({
          active: v.pipe(
            v.boolean(),
            v.description('Whether the video can be rented. *Required if `buy.active` is false.'),
            v.metadata({ examples: [true] }),
          ),
          period: v.pipe(
            v.picklist([
              '1 week',
              '1 year',
              '24 hour',
              '3 month',
              '30 day',
              '48 hour',
              '6 month',
              '72 hour',
            ]),
            v.description('The period in which this can be rented for.'),
          ),
          price: v.partial(
            v.object({
              AUD: v.pipe(
                v.number(),
                v.description('The rental price of this video in AUD.'),
                v.metadata({ examples: [0.99] }),
              ),
              CAD: v.pipe(
                v.number(),
                v.description('The rental price of this video in CAD.'),
                v.metadata({ examples: [0.99] }),
              ),
              CHF: v.pipe(
                v.number(),
                v.description('The rental price of this video in CHF.'),
                v.metadata({ examples: [0.99] }),
              ),
              DKK: v.pipe(
                v.number(),
                v.description('The rental price of this video in DKK.'),
                v.metadata({ examples: [0.99] }),
              ),
              EUR: v.pipe(
                v.number(),
                v.description('The rental price of this video in EUR.'),
                v.metadata({ examples: [0.99] }),
              ),
              GBP: v.pipe(
                v.number(),
                v.description('The rental price of this video in GBP.'),
                v.metadata({ examples: [0.99] }),
              ),
              JPY: v.pipe(
                v.number(),
                v.description('The rental price of this video in JPY.'),
                v.metadata({ examples: [0.99] }),
              ),
              KRW: v.pipe(
                v.number(),
                v.description('The rental price of this video in KRW.'),
                v.metadata({ examples: [0.99] }),
              ),
              NOK: v.pipe(
                v.number(),
                v.description('The rental price of this video in NOK.'),
                v.metadata({ examples: [0.99] }),
              ),
              PLN: v.pipe(
                v.number(),
                v.description('The rental price of this video in PLN.'),
                v.metadata({ examples: [0.99] }),
              ),
              SEK: v.pipe(
                v.number(),
                v.description('The rental price of this video in SEK.'),
                v.metadata({ examples: [0.99] }),
              ),
              USD: v.pipe(
                v.number(),
                v.description(
                  'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
                ),
                v.metadata({ examples: [0.99] }),
              ),
            }),
          ),
        }),
      ),
    ),
    subscription: v.optional(
      v.partial(
        v.object({
          monthly: v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description(
                  'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
                ),
                v.metadata({ examples: [true] }),
              ),
              price: v.partial(
                v.object({
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The monthly subscription price in USD. *Required if `subscription.active` is true.',
                    ),
                    v.metadata({ examples: [9.99] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    type: v.pipe(v.picklist(['film', 'series']), v.description('The type of On Demand page.')),
  }),
  response: OnDemandPageSchema,
})

export const getMeOndemandPurchasesHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.picklist([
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
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist([
        'added',
        'alphabetical',
        'date',
        'name',
        'purchase_time',
        'rating',
        'release_date',
      ]),
    }),
  ),
  response: v.array(OnDemandPageSchema),
})

export const getMeOndemandPurchasesOndemandIdHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  response: OnDemandPageSchema,
})

export const getMePicturesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(PictureSchema),
})

export const postMePicturesHandler = defineHandler({ response: PictureSchema })

export const getMePicturesPortraitsetIdHandler = defineHandler({
  param: v.object({
    portraitset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  response: PictureSchema,
})

export const deleteMePicturesPortraitsetIdHandler = defineHandler({
  param: v.object({
    portraitset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
})

export const patchMePicturesPortraitsetIdHandler = defineHandler({
  param: v.object({
    portraitset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  json: v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description("Whether the picture is the authenticated user's active portrait."),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: PictureSchema,
})

export const getMePortfoliosHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date']),
    }),
  ),
  response: v.array(PortfolioSchema),
})

export const getMePortfoliosPortfolioIdHandler = defineHandler({
  param: v.object({
    portfolio_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  response: PortfolioSchema,
})

export const getMePortfoliosPortfolioIdVideosHandler = defineHandler({
  param: v.object({
    portfolio_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  query: v.partial(
    v.object({
      containing_uri: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
      filter: v.literal('embeddable'),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist(['alphabetical', 'comments', 'date', 'default', 'likes', 'manual', 'plays']),
    }),
  ),
  response: v.array(VideoSchema),
})

export const getMePortfoliosPortfolioIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    portfolio_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: VideoSchema,
})

export const putMePortfoliosPortfolioIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    portfolio_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const deleteMePortfoliosPortfolioIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    portfolio_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const getMePresetsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(PresetsSchema),
})

export const getMePresetsPresetIdHandler = defineHandler({
  param: v.object({
    preset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  response: PresetsSchema,
})

export const patchMePresetsPresetIdHandler = defineHandler({
  param: v.object({
    preset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  json: v.partial(
    v.object({ outro: v.pipe(v.literal('nothing'), v.description('Disable the outro.')) }),
  ),
  response: PresetsSchema,
})

export const getMePresetsPresetIdVideosHandler = defineHandler({
  param: v.object({
    preset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(VideoSchema),
})

export const getMeProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist(['date', 'default', 'modified_time', 'name']),
    }),
  ),
  response: v.array(ProjectSchema),
})

export const postMeProjectsHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the project.'),
      v.metadata({ examples: ['Rough cuts'] }),
    ),
  }),
  response: ProjectSchema,
})

export const getMeProjectsProjectIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  response: ProjectSchema,
})

export const deleteMeProjectsProjectIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  query: v.partial(
    v.object({
      should_delete_clips: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
})

export const patchMeProjectsProjectIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the project.'),
      v.metadata({ examples: ['Rough cuts'] }),
    ),
  }),
  response: ProjectSchema,
})

export const getMeProjectsProjectIdVideosHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist([
        'alphabetical',
        'date',
        'default',
        'duration',
        'last_user_action_event_date',
      ]),
    }),
  ),
  response: v.array(VideoSchema),
})

export const putMeProjectsProjectIdVideosHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  query: v.object({
    uris: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937,/videos/273576296'] })),
  }),
})

export const deleteMeProjectsProjectIdVideosHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  query: v.object({
    should_delete_clips: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    uris: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937,/videos/273576296'] })),
  }),
})

export const putMeProjectsProjectIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const deleteMeProjectsProjectIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const getMeVideosHandler = defineHandler({
  query: v.partial(
    v.object({
      containing_uri: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.picklist(['app_only', 'embeddable', 'featured', 'playable']),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      filter_playable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist([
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
    }),
  ),
  response: v.array(VideoSchema),
})

export const postMeVideosHandler = defineHandler({
  json: v.object({
    content_rating: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'A list of values describing the content in this video. Find the full list in the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the video.'),
        v.metadata({ examples: ['A celebration of 10 years of Staff Picks.'] }),
      ),
    ),
    embed: v.optional(
      v.partial(
        v.object({
          buttons: v.partial(
            v.object({
              embed: v.pipe(
                v.boolean(),
                v.description('Whether to show the embed button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
              fullscreen: v.pipe(
                v.boolean(),
                v.description('Whether to show the fullscreen button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
              hd: v.pipe(
                v.boolean(),
                v.description('Whether to show the HD button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
              like: v.pipe(
                v.boolean(),
                v.description('Show or hide the Like button.'),
                v.metadata({ examples: [true] }),
              ),
              scaling: v.pipe(
                v.boolean(),
                v.description(
                  'Whether to show the scaling button on the embeddable player in fullscreen mode.',
                ),
                v.metadata({ examples: [true] }),
              ),
              share: v.pipe(
                v.boolean(),
                v.description('Whether to show the share button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
              watchlater: v.pipe(
                v.boolean(),
                v.description('Whether to show the watch later button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          color: v.pipe(
            v.string(),
            v.description('The main color of the embeddable player.'),
            v.metadata({ examples: ['#1ab7ea'] }),
          ),
          logos: v.partial(
            v.object({
              custom: v.partial(
                v.object({
                  active: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether to show the active custom logo on the embeddable player.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  link: v.pipe(
                    v.string(),
                    v.description('The URL that loads when the user clicks the custom logo.'),
                    v.metadata({ examples: ['https://example.com'] }),
                  ),
                  sticky: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`).',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
              vimeo: v.pipe(
                v.boolean(),
                v.description('Whether to show the Vimeo logo on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          playbar: v.pipe(
            v.boolean(),
            v.description('Whether to show the playbar on the embeddable player.'),
            v.metadata({ examples: [true] }),
          ),
          title: v.partial(
            v.object({
              name: v.pipe(
                v.picklist(['hide', 'show', 'user']),
                v.description(
                  'How to handle the video title in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the video title.\n * `show` - Show the video title.\n * `user` - Enable the user to decide.\n',
                ),
              ),
              owner: v.pipe(
                v.picklist(['hide', 'show', 'user']),
                v.description(
                  'How to handle the owner information in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the owner info.\n * `show` - Show the owner info.\n * `user` - Enable the user to decide.\n',
                ),
              ),
              portrait: v.pipe(
                v.picklist(['hide', 'show', 'user']),
                v.description(
                  'How to handle the owner portrait in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the portrait.\n * `show` - Show the portrait.\n * `user` - Enable the user to decide.\n',
                ),
              ),
            }),
          ),
          volume: v.pipe(
            v.boolean(),
            v.description('Whether to show the volume selector on the embeddable player.'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    license: v.optional(
      v.pipe(
        v.picklist(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0']),
        v.description('The Creative Commons license under which the video is offered.'),
      ),
    ),
    locale: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.",
        ),
        v.metadata({ examples: ['en_US'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The title of the video.'),
        v.metadata({ examples: ['Celebrating 10 Years of Staff Picks'] }),
      ),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter.',
        ),
        v.metadata({ examples: ['hunter1'] }),
      ),
    ),
    privacy: v.optional(
      v.partial(
        v.object({
          add: v.pipe(
            v.boolean(),
            v.description('Whether a user can add the video to an album, channel, or group.'),
            v.metadata({ examples: [true] }),
          ),
          comments: v.pipe(
            v.picklist(['anybody', 'contacts', 'nobody']),
            v.description('The privacy level required to comment on the video.'),
          ),
          download: v.pipe(
            v.boolean(),
            v.description(
              'Whether a user can download the video. Not available to Vimeo Basic members.',
            ),
            v.metadata({ examples: [true] }),
          ),
          embed: v.pipe(
            v.picklist(['private', 'public', 'whitelist']),
            v.description(
              "The video's embed setting. Specify the `whitelist` value if you want to provide a list of all valid embed domains; see our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for more information.",
            ),
          ),
          view: v.pipe(
            v.picklist([
              'anybody',
              'contacts',
              'disable',
              'nobody',
              'password',
              'unlisted',
              'users',
            ]),
            v.description(
              "The video's privacy setting. When this value is `users`, `application/json` is the only valid content type. Also, Vimeo Basic members can't set this value to `disable` or `unlisted`.",
            ),
          ),
        }),
      ),
    ),
    review_page: v.optional(
      v.partial(
        v.object({
          active: v.pipe(
            v.boolean(),
            v.description('Whether to enable video review.'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    spatial: v.optional(
      v.partial(
        v.object({
          director_timeline: v.pipe(
            v.array(
              v.object({
                pitch: v.pipe(
                  v.number(),
                  v.description(
                    'The 360 director timeline pitch. This value must be between −90 and 90. Required only when **spatial.director_timeline** is defined.',
                  ),
                  v.metadata({ examples: [70] }),
                ),
                roll: v.optional(
                  v.pipe(v.number(), v.description('The 360 director timeline roll.')),
                ),
                time_code: v.pipe(
                  v.number(),
                  v.description(
                    'The 360 director timeline time code. Required only when **spatial.director_timeline** is defined.',
                  ),
                  v.metadata({ examples: [5] }),
                ),
                yaw: v.pipe(
                  v.number(),
                  v.description(
                    'The 360 director timeline yaw. This value must be between 0 and 360. Required only when **spatial.director_timeline** is defined.',
                  ),
                  v.metadata({ examples: [125] }),
                ),
              }),
            ),
            v.description('An array representing the 360 director timeline.'),
          ),
          field_of_view: v.pipe(
            v.number(),
            v.description(
              'The 360 field of view. This value must be between 30 and 90. The default is 50.',
            ),
            v.metadata({ examples: [50] }),
          ),
          projection: v.pipe(
            v.picklist(['cubical', 'cylindrical', 'dome', 'equirectangular', 'pyramid']),
            v.description('The 360 spatial projection.'),
          ),
          stereo_format: v.pipe(
            v.picklist(['left-right', 'mono', 'top-bottom']),
            v.description('The 360 spatial stereo format.'),
          ),
        }),
      ),
    ),
    upload: v.object({
      approach: v.pipe(
        v.picklist(['post', 'pull', 'streaming', 'tus']),
        v.description('The upload approach.'),
      ),
      link: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The public URL at which the video is hosted. The URL must be valid for at least 24 hours. Use this parameter when `approach` is `pull`.',
          ),
          v.metadata({ examples: ['https://example.com/video.mp4'] }),
        ),
      ),
      redirect_url: v.optional(
        v.pipe(
          v.string(),
          v.description("The app's redirect URL. Use this parameter when `approach` is `post`."),
          v.metadata({ examples: ['https://example.com'] }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.description('The size in bytes of the video to upload.'),
          v.metadata({ examples: ['13623861'] }),
        ),
      ),
    }),
  }),
  response: VideoSchema,
})

export const getMeVideosVideoIdHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: VideoSchema,
})

export const getMeWatchedVideosHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(VideoSchema),
})

export const deleteMeWatchedVideosHandler = defineHandler({})

export const deleteMeWatchedVideosVideoIdHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const getMeWatchlaterHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('embeddable'),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
    }),
  ),
  response: v.array(VideoSchema),
})

export const getMeWatchlaterVideoIdHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: VideoSchema,
})

export const putMeWatchlaterVideoIdHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const deleteMeWatchlaterVideoIdHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const postOauthAccessTokenHandler = defineHandler({
  json: v.object({
    code: v.pipe(
      v.string(),
      v.description('The authorization code received from the authorization server.'),
      v.metadata({ examples: ['1234abcd'] }),
    ),
    grant_type: v.pipe(
      v.literal('authorization_code'),
      v.description('The grant type. Must be set to `authorization_code`.'),
    ),
    redirect_uri: v.pipe(
      v.string(),
      v.description('The redirect URI. Must match the URI from `/oauth/authorize`.'),
      v.metadata({ examples: ['https://example.com'] }),
    ),
  }),
  response: AuthSchema,
})

export const postOauthAuthorizeClientHandler = defineHandler({
  json: v.object({
    grant_type: v.pipe(
      v.literal('client_credentials'),
      v.description('The grant type. Must be set to `client_credentials`.'),
    ),
    scope: v.pipe(
      v.string(),
      v.description(
        'A space-separated list of the authentication [scopes](https://developer.vimeo.com/api/authentication#table-1) that you want to access. The default is `public`.',
      ),
      v.metadata({ examples: ['public'] }),
    ),
  }),
  response: AuthSchema,
})

export const postOauthAuthorizeVimeoOauth1Handler = defineHandler({
  json: v.object({
    grant_type: v.pipe(
      v.literal('vimeo_oauth1'),
      v.description('The grant type. Must be set to `vimeo_oauth1`.'),
    ),
    token: v.pipe(
      v.string(),
      v.description('The OAuth 1 token.'),
      v.metadata({ examples: ['58037c0078d5f54e15e638cc0dd882a570b13c50'] }),
    ),
    token_secret: v.pipe(
      v.string(),
      v.description('The OAuth 1 token secret.'),
      v.metadata({ examples: ['NTgwMzdjMDA3OGQ1ZjU0ZTE1ZTYzOGNjMGRkODgyYTU3MGIxM2M1MA=='] }),
    ),
  }),
  response: AuthSchema,
})

export const getOauthVerifyHandler = defineHandler({ response: AuthSchema })

export const getOndemandGenresHandler = defineHandler({ response: v.array(OnDemandGenreSchema) })

export const getOndemandGenresGenreIdHandler = defineHandler({
  param: v.object({ genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }),
  response: OnDemandGenreSchema,
})

export const getOndemandGenresGenreIdPagesHandler = defineHandler({
  param: v.object({ genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.picklist(['country', 'my_region']),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date', 'name', 'publish.time', 'videos']),
    }),
  ),
  response: v.array(OnDemandPageSchema),
})

export const getOndemandGenresGenreIdPagesOndemandIdHandler = defineHandler({
  param: v.object({
    genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  response: OnDemandPageSchema,
})

export const getOndemandPagesOndemandIdHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  response: OnDemandPageSchema,
})

export const deleteOndemandPagesOndemandIdHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
})

export const patchOndemandPagesOndemandIdHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  json: v.partial(
    v.object({
      link: v.pipe(
        v.string(),
        v.description("The custom string to use in this On Demand page's Vimeo URL."),
        v.metadata({ examples: ['darbyforever'] }),
      ),
      preorder: v.partial(
        v.object({
          active: v.pipe(
            v.boolean(),
            v.description('If set to true, you will enable pre-orders on the On Demand page.'),
            v.metadata({ examples: [true] }),
          ),
          publish_time: v.pipe(
            v.string(),
            v.description(
              'The time that the On Demand page will be published. *Required if `preorder.active` is `true`.',
            ),
            v.metadata({ examples: ['2017-05-16T15:05:43+00:00'] }),
          ),
        }),
      ),
      publish: v.partial(
        v.object({
          active: v.pipe(
            v.boolean(),
            v.description('Whether to publish the On Demand page.'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
      publish_when_ready: v.pipe(
        v.boolean(),
        v.description(
          'Whether to publish the On Demand page automatically after all videos are finished transcoding.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: OnDemandPageSchema,
})

export const getOndemandPagesOndemandIdBackgroundsHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(PictureSchema),
})

export const postOndemandPagesOndemandIdBackgroundsHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  response: PictureSchema,
})

export const getOndemandPagesOndemandIdBackgroundsBackgroundIdHandler = defineHandler({
  param: v.object({
    background_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  response: PictureSchema,
})

export const deleteOndemandPagesOndemandIdBackgroundsBackgroundIdHandler = defineHandler({
  param: v.object({
    background_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  response: PictureSchema,
})

export const patchOndemandPagesOndemandIdBackgroundsBackgroundIdHandler = defineHandler({
  param: v.object({
    background_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  json: v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('Whether to make this background the active background.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: PictureSchema,
})

export const getOndemandPagesOndemandIdGenresHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  response: v.array(OnDemandGenreSchema),
})

export const getOndemandPagesOndemandIdGenresGenreIdHandler = defineHandler({
  param: v.object({
    genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  response: OnDemandGenreSchema,
})

export const putOndemandPagesOndemandIdGenresGenreIdHandler = defineHandler({
  param: v.object({
    genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  response: OnDemandGenreSchema,
})

export const deleteOndemandPagesOndemandIdGenresGenreIdHandler = defineHandler({
  param: v.object({
    genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
})

export const getOndemandPagesOndemandIdLikesHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.picklist(['extra', 'main', 'trailer']),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist(['alphabetical', 'date']),
    }),
  ),
  response: v.array(UserSchema),
})

export const getOndemandPagesOndemandIdPicturesHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(PictureSchema),
})

export const postOndemandPagesOndemandIdPicturesHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  response: PictureSchema,
})

export const getOndemandPagesOndemandIdPicturesPosterIdHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
    poster_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  response: PictureSchema,
})

export const patchOndemandPagesOndemandIdPicturesPosterIdHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
    poster_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  json: v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('Whether to make this picture the active picture.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: PictureSchema,
})

export const getOndemandPagesOndemandIdPromotionsHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  query: v.object({
    filter: v.picklist(['batch', 'default', 'single', 'vip']),
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
  }),
  response: OnDemandPromotionSchema,
})

export const postOndemandPagesOndemandIdPromotionsHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  json: v.object({
    access_type: v.optional(
      v.pipe(
        v.picklist(['default', 'vip']),
        v.description(
          'The promotion access type, which is a purchase option that isn\'t available on the container. VIP promotions always make the content free of charge. If you use this type, you must further define the promotion with the `download` or `stream_period` fields.\n\nOption descriptions:\n * `default` - Promotions grant discount on the existing purchase options for an On Demand Container.\n * `vip` - Promotions can be used to grant free access to VOD content before it is released, or to offer a purchase option that isn\'t available on the container. "vip" promotions will always make the content free, and must be further defined with the `download` or `stream_period` fields.\n',
        ),
      ),
    ),
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The promotion code. This field is ignored for batch promotions.'),
        v.metadata({ examples: ['sxsw2018'] }),
      ),
    ),
    discount_type: v.optional(
      v.pipe(
        v.picklist(['free', 'percent']),
        v.description(
          'The type of discount offered by the promo code. When `access_type` is `vip`, the value of this field must be `free`.\n\nOption descriptions:\n * `free` - Reduces the price to zero.\n * `percent` - Reduces the price by an amount defined in the "percent_off" field.\n',
        ),
      ),
    ),
    download: v.pipe(
      v.boolean(),
      v.description(
        'Whether the promotion grants download access to VOD content. This is necessary only when not previously defined in the On Demand container or when `access_type` is `vip` or `product_type` is `buy`.',
      ),
      v.metadata({ examples: [true] }),
    ),
    end_time: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The end of the promotion period. If you don't specify a value, the promotion will never expire.",
        ),
        v.metadata({ examples: ['1526089920'] }),
      ),
    ),
    label: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The description of a batch promotion. This field is ignored for single promotions.',
        ),
        v.metadata({ examples: ['sxsw'] }),
      ),
    ),
    percent_off: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The percentage of the discount by using this promo code. This field is applicable only when `discount_type` is `percent`.',
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    product_type: v.optional(
      v.pipe(
        v.picklist(['any', 'buy', 'buy_episode', 'rent', 'rent_episode', 'subscribe']),
        v.description(
          'The type of transaction to which the promotion applies. When `access_type` is `default`, the default value is `any`, but the default value is `rent` when `access_type` is `vip`. Also, when `access_type` is `vip`, the only valid product types are `buy` and `rent`.',
        ),
      ),
    ),
    start_time: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The start of the promotion period. If you don't specify a value, the start time defaults to the time that the promotion was created.",
        ),
        v.metadata({ examples: ['1526089920'] }),
      ),
    ),
    stream_period: v.pipe(
      v.picklist([
        '1_week',
        '1_year',
        '24_hour',
        '30_day',
        '3_month',
        '48_hour',
        '6_month',
        '72_hour',
      ]),
      v.description(
        'The amount of time that a user has access to the VOD content upon redeeming a promo code. This field is necessary only when not defined in the On Demand container or when creating promotions when `access_type` is `vip` or `product_type` is `rent`.',
      ),
    ),
    total: v.pipe(
      v.number(),
      v.description(
        'The number of promotions to generate when `type` is `batch`, or the number of uses of the promotion when `type` is `single`.',
      ),
      v.metadata({ examples: [9] }),
    ),
    type: v.pipe(
      v.picklist(['batch', 'single']),
      v.description(
        'The type of promotion. When `access_type` is `vip`, the value for this field must be `batch`.\n\nOption descriptions:\n * `batch` - Generates many random promo codes with one use each.\n * `single` - Generates one promo code that can be used many times.\n',
      ),
    ),
  }),
  response: OnDemandPromotionSchema,
})

export const getOndemandPagesOndemandIdPromotionsPromotionIdHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
    promotion_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  response: OnDemandPromotionSchema,
})

export const deleteOndemandPagesOndemandIdPromotionsPromotionIdHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
    promotion_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
})

export const getOndemandPagesOndemandIdPromotionsPromotionIdCodesHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
    promotion_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: OnDemandPromotionCodeSchema,
})

export const getOndemandPagesOndemandIdRegionsHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  response: v.array(OnDemandRegionSchema),
})

export const putOndemandPagesOndemandIdRegionsHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  json: v.object({
    countries: v.pipe(v.array(v.string()), v.description('An array of country codes.')),
  }),
  response: OnDemandRegionSchema,
})

export const deleteOndemandPagesOndemandIdRegionsHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  json: v.partial(
    v.object({
      countries: v.pipe(v.array(v.string()), v.description('An array of country codes.')),
    }),
  ),
  response: v.array(OnDemandRegionSchema),
})

export const getOndemandPagesOndemandIdRegionsCountryHandler = defineHandler({
  param: v.object({
    country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  response: OnDemandRegionSchema,
})

export const putOndemandPagesOndemandIdRegionsCountryHandler = defineHandler({
  param: v.object({
    country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  response: OnDemandRegionSchema,
})

export const deleteOndemandPagesOndemandIdRegionsCountryHandler = defineHandler({
  param: v.object({
    country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
})

export const getOndemandPagesOndemandIdSeasonsHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('viewable'),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist(['date', 'manual']),
    }),
  ),
  response: v.array(OnDemandSeasonSchema),
})

export const getOndemandPagesOndemandIdSeasonsSeasonIdHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
    season_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  response: OnDemandSeasonSchema,
})

export const getOndemandPagesOndemandIdSeasonsSeasonIdVideosHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
    season_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  query: v.partial(
    v.object({
      filter: v.literal('viewable'),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist(['date', 'default', 'manual', 'name', 'purchase_time', 'release_date']),
    }),
  ),
  response: v.array(VideoSchema),
})

export const getOndemandPagesOndemandIdVideosHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.picklist([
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
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist([
        'date',
        'default',
        'episode',
        'manual',
        'name',
        'purchase_time',
        'release_date',
      ]),
    }),
  ),
  response: v.array(VideoSchema),
})

export const getOndemandPagesOndemandIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  response: VideoSchema,
})

export const putOndemandPagesOndemandIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
  json: v.object({
    buy: v.optional(
      v.partial(
        v.object({
          price: v.partial(
            v.object({
              AUD: v.pipe(
                v.number(),
                v.description('The purchase price of this video in AUD.'),
                v.metadata({ examples: [1.99] }),
              ),
              CAD: v.pipe(
                v.number(),
                v.description('The purchase price of this video in CAD.'),
                v.metadata({ examples: [1.99] }),
              ),
              CHF: v.pipe(
                v.number(),
                v.description('The purchase price of this video in CHF.'),
                v.metadata({ examples: [1.99] }),
              ),
              DKK: v.pipe(
                v.number(),
                v.description('The purchase price of this video in DKK.'),
                v.metadata({ examples: [1.99] }),
              ),
              EUR: v.pipe(
                v.number(),
                v.description('The purchase price of this video in EUR.'),
                v.metadata({ examples: [1.99] }),
              ),
              GBP: v.pipe(
                v.number(),
                v.description('The purchase price of this video in GBP.'),
                v.metadata({ examples: [1.99] }),
              ),
              JPY: v.pipe(
                v.number(),
                v.description('The purchase price of this video in JPY.'),
                v.metadata({ examples: [1.99] }),
              ),
              KRW: v.pipe(
                v.number(),
                v.description('The purchase price of this video in KRW.'),
                v.metadata({ examples: [1.99] }),
              ),
              NOK: v.pipe(
                v.number(),
                v.description('The purchase price of this video in NOK.'),
                v.metadata({ examples: [1.99] }),
              ),
              PLN: v.pipe(
                v.number(),
                v.description('The purchase price of this video in PLN.'),
                v.metadata({ examples: [1.99] }),
              ),
              SEK: v.pipe(
                v.number(),
                v.description('The purchase price of this video in SEK.'),
                v.metadata({ examples: [1.99] }),
              ),
              USD: v.pipe(
                v.number(),
                v.description(
                  'The purchase price of this video in USD. *Required if `buy.active` is true.',
                ),
                v.metadata({ examples: [1.99] }),
              ),
            }),
          ),
        }),
      ),
    ),
    position: v.optional(
      v.pipe(
        v.number(),
        v.description('The position of this video in the On Demand collection.'),
        v.metadata({ examples: [10] }),
      ),
    ),
    release_year: v.optional(
      v.pipe(
        v.number(),
        v.description('The video release year.'),
        v.metadata({ examples: [2018] }),
      ),
    ),
    rent: v.optional(
      v.partial(
        v.object({
          price: v.partial(
            v.object({
              AUD: v.pipe(
                v.number(),
                v.description('The rental price of this video in AUD.'),
                v.metadata({ examples: [0.99] }),
              ),
              CAD: v.pipe(
                v.number(),
                v.description('The rental price of this video in CAD.'),
                v.metadata({ examples: [0.99] }),
              ),
              CHF: v.pipe(
                v.number(),
                v.description('The rental price of this video in CHF.'),
                v.metadata({ examples: [0.99] }),
              ),
              DKK: v.pipe(
                v.number(),
                v.description('The rental price of this video in DKK.'),
                v.metadata({ examples: [0.99] }),
              ),
              EUR: v.pipe(
                v.number(),
                v.description('The rental price of this video in EUR.'),
                v.metadata({ examples: [0.99] }),
              ),
              GBP: v.pipe(
                v.number(),
                v.description('The rental price of this video in GBP.'),
                v.metadata({ examples: [0.99] }),
              ),
              JPY: v.pipe(
                v.number(),
                v.description('The rental price of this video in JPY.'),
                v.metadata({ examples: [0.99] }),
              ),
              KRW: v.pipe(
                v.number(),
                v.description('The rental price of this video in KRW.'),
                v.metadata({ examples: [0.99] }),
              ),
              NOK: v.pipe(
                v.number(),
                v.description('The rental price of this video in NOK.'),
                v.metadata({ examples: [0.99] }),
              ),
              PLN: v.pipe(
                v.number(),
                v.description('The rental price of this video in PLN.'),
                v.metadata({ examples: [0.99] }),
              ),
              SEK: v.pipe(
                v.number(),
                v.description('The rental price of this video in SEK.'),
                v.metadata({ examples: [0.99] }),
              ),
              USD: v.pipe(
                v.number(),
                v.description(
                  'The rental price of this video in USD. *Required if `rent.active` is true.',
                ),
                v.metadata({ examples: [0.99] }),
              ),
            }),
          ),
        }),
      ),
    ),
    type: v.pipe(
      v.picklist(['extra', 'main', 'trailer']),
      v.description('The type of video that you are adding to the On Demand page.'),
    ),
  }),
  response: OnDemandVideoSchema,
})

export const deleteOndemandPagesOndemandIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    ondemand_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [61326] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
  }),
})

export const getOndemandRegionsHandler = defineHandler({ response: v.array(OnDemandRegionSchema) })

export const getOndemandRegionsCountryHandler = defineHandler({
  param: v.object({ country: v.pipe(v.string(), v.metadata({ examples: ['US'] })) }),
  response: OnDemandRegionSchema,
})

export const getTagsWordHandler = defineHandler({
  param: v.object({ word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })) }),
  response: TagSchema,
})

export const getTagsWordVideosHandler = defineHandler({
  param: v.object({ word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })) }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist(['created_time', 'duration', 'name']),
    }),
  ),
  response: v.array(VideoSchema),
})

export const deleteTokensHandler = defineHandler({ response: AuthSchema })

export const getTutorialHandler = defineHandler({})

export const getUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date', 'followers', 'relevant', 'videos']),
    }),
  ),
  response: v.array(UserSchema),
})

export const getUsersUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: UserSchema,
})

export const patchUsersUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  json: v.partial(
    v.object({
      bio: v.pipe(
        v.string(),
        v.description("The user's bio."),
        v.metadata({
          examples: ['This is where you will find videos and news updates from the staff'],
        }),
      ),
      content_filter: v.pipe(
        v.array(v.string()),
        v.description(
          "A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint. You must provide a comma-separated list if you're using a query string or an array if you're using JSON.",
        ),
      ),
      link: v.pipe(
        v.string(),
        v.description("The user's custom Vimeo URL."),
        v.metadata({ examples: ['staff'] }),
      ),
      location: v.pipe(
        v.string(),
        v.description("The user's location."),
        v.metadata({ examples: ['New York City'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The user's display name."),
        v.metadata({ examples: ['Vimeo Staff'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description(
          'The default password for all future videos that this user uploads. To use this field, the **videos.privacy.view** field must be `password`.',
        ),
        v.metadata({ examples: ['hunter1'] }),
      ),
      videos: v.partial(
        v.object({
          privacy: v.partial(
            v.object({
              add: v.pipe(
                v.boolean(),
                v.description(
                  'Whether a user can add the video to an album, channel, or group. This value becomes the default add setting for all future videos that this user uploads.',
                ),
                v.metadata({ examples: [true] }),
              ),
              comments: v.pipe(
                v.picklist(['anybody', 'contacts', 'nobody']),
                v.description(
                  'Who can comment on the video. This value becomes the default comment setting for all future videos that this user uploads.',
                ),
              ),
              download: v.pipe(
                v.boolean(),
                v.description(
                  'Whether a user can download the video. This value becomes the default download setting for all future videos that this user uploads.',
                ),
                v.metadata({ examples: [true] }),
              ),
              embed: v.pipe(
                v.picklist(['private', 'public', 'whitelist']),
                v.description(
                  'The privacy for embedded videos. The whitelist value enables you to define all valid embeddable domains. See our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for details on adding and removing domains.',
                ),
              ),
              view: v.pipe(
                v.picklist([
                  'anybody',
                  'contacts',
                  'disable',
                  'nobody',
                  'password',
                  'unlisted',
                  'users',
                ]),
                v.description(
                  'Who can view the video. This value becomes the default view setting for all future videos that this user uploads.',
                ),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  response: UserSchema,
})

export const getUsersUserIdAlbumsHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date', 'duration', 'videos']),
    }),
  ),
  response: v.array(AlbumSchema),
})

export const postUsersUserIdAlbumsHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  json: v.object({
    brand_color: v.optional(
      v.pipe(
        v.string(),
        v.description('The hexadecimal code for the color of the player buttons.'),
        v.metadata({ examples: ['ff66ee'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the album.'),
        v.metadata({ examples: ['Vimeo holiday videos!'] }),
      ),
    ),
    hide_nav: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to hide Vimeo navigation when displaying the album.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    layout: v.optional(
      v.pipe(
        v.picklist(['grid', 'player']),
        v.description('The type of layout for presenting the album.'),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the album.'),
      v.metadata({ examples: ['Vimeo Holiday Videos!'] }),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description("The album's password. Required only if **privacy** is `password`."),
        v.metadata({ examples: ['hunter1'] }),
      ),
    ),
    privacy: v.optional(
      v.pipe(
        v.picklist(['anybody', 'embed_only', 'password']),
        v.description('The privacy level of the album.'),
      ),
    ),
    review_mode: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether album videos should use the review mode URL.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    sort: v.optional(
      v.pipe(
        v.picklist([
          'added_first',
          'added_last',
          'alphabetical',
          'arranged',
          'comments',
          'likes',
          'newest',
          'oldest',
          'plays',
        ]),
        v.description("The default sort order of the album's videos."),
      ),
    ),
    theme: v.optional(
      v.pipe(v.picklist(['dark', 'standard']), v.description('The color theme of the album.')),
    ),
  }),
  response: AlbumSchema,
})

export const getUsersUserIdAlbumsAlbumIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: AlbumSchema,
})

export const deleteUsersUserIdAlbumsAlbumIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const patchUsersUserIdAlbumsAlbumIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  json: v.partial(
    v.object({
      brand_color: v.pipe(
        v.string(),
        v.description('The hexadecimal code for the color of the player buttons.'),
        v.metadata({ examples: ['ff66ee'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the album.'),
        v.metadata({ examples: ['Vimeo holiday videos!'] }),
      ),
      domain: v.pipe(
        v.nullable(v.string()),
        v.description('The custom domain a user has selected for their album.'),
        v.metadata({ examples: ['mycustomdomain.com'] }),
      ),
      hide_nav: v.pipe(
        v.boolean(),
        v.description('Whether to hide Vimeo navigation when displaying the album.'),
        v.metadata({ examples: [true] }),
      ),
      layout: v.pipe(
        v.picklist(['grid', 'player']),
        v.description('The type of layout for presenting the album.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the album.'),
        v.metadata({ examples: ['Vimeo Holiday Videos!'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description("The album's password. Required only if **privacy** is `password`."),
        v.metadata({ examples: ['hunter1'] }),
      ),
      privacy: v.pipe(
        v.picklist(['anybody', 'embed_only', 'password']),
        v.description('The privacy level of the album.'),
      ),
      review_mode: v.pipe(
        v.boolean(),
        v.description('Whether album videos should use the review mode URL.'),
        v.metadata({ examples: [true] }),
      ),
      sort: v.pipe(
        v.picklist([
          'added_first',
          'added_last',
          'alphabetical',
          'arranged',
          'comments',
          'likes',
          'newest',
          'oldest',
          'plays',
        ]),
        v.description("The default sort order of the album's videos."),
      ),
      theme: v.pipe(
        v.picklist(['dark', 'standard']),
        v.description('The color theme of the album.'),
      ),
      url: v.pipe(
        v.nullable(v.string()),
        v.description('The custom Vimeo URL a user has selected for their album.'),
        v.metadata({ examples: ['my-custom-url'] }),
      ),
      use_custom_domain: v.pipe(
        v.boolean(),
        v.description('Whether the user has opted in to use a custom domain for their album.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: AlbumSchema,
})

export const getUsersUserIdAlbumsAlbumIdCustomThumbnailsHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(PictureSchema),
})

export const postUsersUserIdAlbumsAlbumIdCustomThumbnailsHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: PictureSchema,
})

export const getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    thumbnail_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: PictureSchema,
})

export const deleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    thumbnail_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const patchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    thumbnail_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  json: v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('Whether to make this the active album thumbnail.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: PictureSchema,
})

export const getUsersUserIdAlbumsAlbumIdLogosHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(PictureSchema),
})

export const postUsersUserIdAlbumsAlbumIdLogosHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: PictureSchema,
})

export const getUsersUserIdAlbumsAlbumIdLogosLogoIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    logo_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: PictureSchema,
})

export const deleteUsersUserIdAlbumsAlbumIdLogosLogoIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    logo_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const patchUsersUserIdAlbumsAlbumIdLogosLogoIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    logo_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  json: v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('Whether to make this the active album logo.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: PictureSchema,
})

export const getUsersUserIdAlbumsAlbumIdVideosHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      containing_uri: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('embeddable'),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      password: v.pipe(v.string(), v.metadata({ examples: ['hunter1'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist([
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
      weak_search: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  response: v.array(VideoSchema),
})

export const putUsersUserIdAlbumsAlbumIdVideosHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  json: v.object({
    videos: v.pipe(
      v.string(),
      v.description('A comma-separated list of video URIs.'),
      v.metadata({ examples: ['/videos/258684937,/videos/273576296'] }),
    ),
  }),
})

export const getUsersUserIdAlbumsAlbumIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3706071] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [196367152] }),
    ),
  }),
  query: v.partial(
    v.object({ password: v.pipe(v.string(), v.metadata({ examples: ['hunter1'] })) }),
  ),
  response: VideoSchema,
})

export const putUsersUserIdAlbumsAlbumIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [196367152] }),
    ),
  }),
})

export const deleteUsersUserIdAlbumsAlbumIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [196367152] }),
    ),
  }),
})

export const postUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnailHandler = defineHandler({
  param: v.object({
    album_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [196367152] }),
    ),
  }),
  json: v.partial(
    v.object({
      time_code: v.pipe(
        v.number(),
        v.description('The video frame time in seconds to use as the album thumbnail.'),
        v.metadata({ examples: [300] }),
      ),
    }),
  ),
  response: AlbumSchema,
})

export const getUsersUserIdAppearancesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('embeddable'),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
    }),
  ),
  response: v.array(VideoSchema),
})

export const getUsersUserIdCategoriesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist(['alphabetical', 'date', 'name']),
    }),
  ),
  response: v.array(CategorySchema),
})

export const getUsersUserIdCategoriesCategoryHandler = defineHandler({
  param: v.object({
    category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const putUsersUserIdCategoriesCategoryHandler = defineHandler({
  param: v.object({
    category: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [0] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const deleteUsersUserIdCategoriesCategoryHandler = defineHandler({
  param: v.object({
    category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const getUsersUserIdChannelsHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('moderated'),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date', 'followers', 'videos']),
    }),
  ),
  response: v.array(ChannelSchema),
})

export const getUsersUserIdChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const putUsersUserIdChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const deleteUsersUserIdChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [927] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const getUsersUserIdCustomlogosHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: v.array(PictureSchema),
})

export const postUsersUserIdCustomlogosHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: PictureSchema,
})

export const getUsersUserIdCustomlogosLogoIdHandler = defineHandler({
  param: v.object({
    logo_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: PictureSchema,
})

export const getUsersUserIdFeedHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(v.string(), v.metadata({ examples: ['280'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      type: v.picklist([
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
    }),
  ),
  response: v.array(Activity31Schema),
})

export const getUsersUserIdFollowersHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date']),
    }),
  ),
  response: v.array(UserSchema),
})

export const getUsersUserIdFollowingHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('online'),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date']),
    }),
  ),
  response: v.array(UserSchema),
})

export const postUsersUserIdFollowingHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  json: v.object({
    users: v.pipe(
      v.array(v.string()),
      v.description('An array of user IDs for the authenticated user to follow.'),
    ),
  }),
})

export const getUsersUserIdFollowingFollowUserIdHandler = defineHandler({
  param: v.object({
    follow_user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3766357] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const putUsersUserIdFollowingFollowUserIdHandler = defineHandler({
  param: v.object({
    follow_user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3766357] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const deleteUsersUserIdFollowingFollowUserIdHandler = defineHandler({
  param: v.object({
    follow_user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [3766357] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const getUsersUserIdGroupsHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('moderated'),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date', 'members', 'videos']),
    }),
  ),
  response: v.array(GroupSchema),
})

export const getUsersUserIdGroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1108] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const putUsersUserIdGroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1108] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const deleteUsersUserIdGroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1108] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const getUsersUserIdLikesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      filter: v.literal('embeddable'),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
    }),
  ),
  response: v.array(VideoSchema),
})

export const getUsersUserIdLikesVideoIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const putUsersUserIdLikesVideoIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const deleteUsersUserIdLikesVideoIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const getUsersUserIdOndemandPagesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.picklist(['film', 'series']),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist([
        'added',
        'alphabetical',
        'date',
        'modified_time',
        'name',
        'publish.time',
        'rating',
      ]),
    }),
  ),
  response: v.array(OnDemandPageSchema),
})

export const postUsersUserIdOndemandPagesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  json: v.object({
    accepted_currencies: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
        ),
      ),
    ),
    buy: v.optional(
      v.partial(
        v.object({
          active: v.pipe(
            v.boolean(),
            v.description('Whether the Buy action is active. *Required if `rent.active` is false.'),
            v.metadata({ examples: [true] }),
          ),
          download: v.pipe(
            v.boolean(),
            v.description(
              'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
            ),
            v.metadata({ examples: [true] }),
          ),
          price: v.partial(
            v.object({
              AUD: v.pipe(
                v.number(),
                v.description('The purchase price of this video in AUD.'),
                v.metadata({ examples: [2.99] }),
              ),
              CAD: v.pipe(
                v.number(),
                v.description('The purchase price of this video in CAD.'),
                v.metadata({ examples: [2.99] }),
              ),
              CHF: v.pipe(
                v.number(),
                v.description('The purchase price of this video in CHF.'),
                v.metadata({ examples: [2.99] }),
              ),
              DKK: v.pipe(
                v.number(),
                v.description('The purchase price of this video in DKK.'),
                v.metadata({ examples: [2.99] }),
              ),
              EUR: v.pipe(
                v.number(),
                v.description('The purchase price of this video in EUR.'),
                v.metadata({ examples: [2.99] }),
              ),
              GBP: v.pipe(
                v.number(),
                v.description('The purchase price of this video in GBP.'),
                v.metadata({ examples: [2.99] }),
              ),
              JPY: v.pipe(
                v.number(),
                v.description('The purchase price of this video in JPY.'),
                v.metadata({ examples: [2.99] }),
              ),
              KRW: v.pipe(
                v.number(),
                v.description('The purchase price of this video in KRW.'),
                v.metadata({ examples: [2.99] }),
              ),
              NOK: v.pipe(
                v.number(),
                v.description('The purchase price of this video in NOK.'),
                v.metadata({ examples: [2.99] }),
              ),
              PLN: v.pipe(
                v.number(),
                v.description('The purchase price of this video in PLN.'),
                v.metadata({ examples: [2.99] }),
              ),
              SEK: v.pipe(
                v.number(),
                v.description('The purchase price of this video in SEK.'),
                v.metadata({ examples: [2.99] }),
              ),
              USD: v.pipe(
                v.number(),
                v.description(
                  'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
                ),
                v.metadata({ examples: [2.99] }),
              ),
            }),
          ),
        }),
      ),
    ),
    content_rating: v.pipe(
      v.picklist(['drugs', 'language', 'nudity', 'safe', 'unrated', 'violence']),
      v.description(
        'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the On Demand page.'),
      v.metadata({
        examples: [
          'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
        ],
      }),
    ),
    domain_link: v.optional(
      v.pipe(
        v.string(),
        v.description('The custom domain of the On Demand page.'),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    episodes: v.optional(
      v.partial(
        v.object({
          buy: v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description('Whether episodes can be bought.'),
                v.metadata({ examples: [true] }),
              ),
              download: v.pipe(
                v.boolean(),
                v.description(
                  'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                ),
                v.metadata({ examples: [true] }),
              ),
              price: v.partial(
                v.object({
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The purchase price per episode. *Required if `episodes.buy.active` is true.',
                    ),
                    v.metadata({ examples: [1.99] }),
                  ),
                }),
              ),
            }),
          ),
          rent: v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description('Whether episodes can be rented'),
                v.metadata({ examples: [true] }),
              ),
              period: v.pipe(
                v.picklist([
                  '1 week',
                  '1 year',
                  '24 hour',
                  '3 month',
                  '30 day',
                  '48 hour',
                  '6 month',
                  '72 hour',
                ]),
                v.description('The period in which this episode can be rented for.'),
              ),
              price: v.partial(
                v.object({
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
                    ),
                    v.metadata({ examples: [0.99] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description("The custom string to use in this On Demand page's Vimeo URL."),
        v.metadata({ examples: ['darbyforever'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the On Demand page.'),
      v.metadata({ examples: ['Darby Forever'] }),
    ),
    rent: v.optional(
      v.partial(
        v.object({
          active: v.pipe(
            v.boolean(),
            v.description('Whether the video can be rented. *Required if `buy.active` is false.'),
            v.metadata({ examples: [true] }),
          ),
          period: v.pipe(
            v.picklist([
              '1 week',
              '1 year',
              '24 hour',
              '3 month',
              '30 day',
              '48 hour',
              '6 month',
              '72 hour',
            ]),
            v.description('The period in which this can be rented for.'),
          ),
          price: v.partial(
            v.object({
              AUD: v.pipe(
                v.number(),
                v.description('The rental price of this video in AUD.'),
                v.metadata({ examples: [0.99] }),
              ),
              CAD: v.pipe(
                v.number(),
                v.description('The rental price of this video in CAD.'),
                v.metadata({ examples: [0.99] }),
              ),
              CHF: v.pipe(
                v.number(),
                v.description('The rental price of this video in CHF.'),
                v.metadata({ examples: [0.99] }),
              ),
              DKK: v.pipe(
                v.number(),
                v.description('The rental price of this video in DKK.'),
                v.metadata({ examples: [0.99] }),
              ),
              EUR: v.pipe(
                v.number(),
                v.description('The rental price of this video in EUR.'),
                v.metadata({ examples: [0.99] }),
              ),
              GBP: v.pipe(
                v.number(),
                v.description('The rental price of this video in GBP.'),
                v.metadata({ examples: [0.99] }),
              ),
              JPY: v.pipe(
                v.number(),
                v.description('The rental price of this video in JPY.'),
                v.metadata({ examples: [0.99] }),
              ),
              KRW: v.pipe(
                v.number(),
                v.description('The rental price of this video in KRW.'),
                v.metadata({ examples: [0.99] }),
              ),
              NOK: v.pipe(
                v.number(),
                v.description('The rental price of this video in NOK.'),
                v.metadata({ examples: [0.99] }),
              ),
              PLN: v.pipe(
                v.number(),
                v.description('The rental price of this video in PLN.'),
                v.metadata({ examples: [0.99] }),
              ),
              SEK: v.pipe(
                v.number(),
                v.description('The rental price of this video in SEK.'),
                v.metadata({ examples: [0.99] }),
              ),
              USD: v.pipe(
                v.number(),
                v.description(
                  'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
                ),
                v.metadata({ examples: [0.99] }),
              ),
            }),
          ),
        }),
      ),
    ),
    subscription: v.optional(
      v.partial(
        v.object({
          monthly: v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description(
                  'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
                ),
                v.metadata({ examples: [true] }),
              ),
              price: v.partial(
                v.object({
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The monthly subscription price in USD. *Required if `subscription.active` is true.',
                    ),
                    v.metadata({ examples: [9.99] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    type: v.pipe(v.picklist(['film', 'series']), v.description('The type of On Demand page.')),
  }),
  response: OnDemandPageSchema,
})

export const getUsersUserIdOndemandPurchasesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: OnDemandPageSchema,
})

export const getUsersUserIdPicturesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(PictureSchema),
})

export const postUsersUserIdPicturesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: PictureSchema,
})

export const getUsersUserIdPicturesPortraitsetIdHandler = defineHandler({
  param: v.object({
    portraitset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: PictureSchema,
})

export const deleteUsersUserIdPicturesPortraitsetIdHandler = defineHandler({
  param: v.object({
    portraitset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
})

export const patchUsersUserIdPicturesPortraitsetIdHandler = defineHandler({
  param: v.object({
    portraitset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  json: v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description("Whether the picture is the authenticated user's active portrait."),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: PictureSchema,
})

export const getUsersUserIdPortfoliosHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date']),
    }),
  ),
  response: v.array(PortfolioSchema),
})

export const getUsersUserIdPortfoliosPortfolioIdHandler = defineHandler({
  param: v.object({
    portfolio_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: PortfolioSchema,
})

export const getUsersUserIdPortfoliosPortfolioIdVideosHandler = defineHandler({
  param: v.object({
    portfolio_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      containing_uri: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
      filter: v.literal('embeddable'),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist(['alphabetical', 'comments', 'date', 'default', 'likes', 'manual', 'plays']),
    }),
  ),
  response: v.array(VideoSchema),
})

export const getUsersUserIdPortfoliosPortfolioIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    portfolio_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: VideoSchema,
})

export const putUsersUserIdPortfoliosPortfolioIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    portfolio_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const deleteUsersUserIdPortfoliosPortfolioIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    portfolio_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const getUsersUserIdPresetsHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(PresetsSchema),
})

export const getUsersUserIdPresetsPresetIdHandler = defineHandler({
  param: v.object({
    preset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: PresetsSchema,
})

export const patchUsersUserIdPresetsPresetIdHandler = defineHandler({
  param: v.object({
    preset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  json: v.partial(
    v.object({ outro: v.pipe(v.literal('nothing'), v.description('Disable the outro.')) }),
  ),
  response: PresetsSchema,
})

export const getUsersUserIdPresetsPresetIdVideosHandler = defineHandler({
  param: v.object({
    preset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(VideoSchema),
})

export const getUsersUserIdProjectsHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist(['date', 'default', 'modified_time', 'name']),
    }),
  ),
  response: v.array(ProjectSchema),
})

export const postUsersUserIdProjectsHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the project.'),
      v.metadata({ examples: ['Rough cuts'] }),
    ),
  }),
  response: ProjectSchema,
})

export const getUsersUserIdProjectsProjectIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: ProjectSchema,
})

export const deleteUsersUserIdProjectsProjectIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      should_delete_clips: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
})

export const patchUsersUserIdProjectsProjectIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the project.'),
      v.metadata({ examples: ['Rough cuts'] }),
    ),
  }),
  response: ProjectSchema,
})

export const getUsersUserIdProjectsProjectIdVideosHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist([
        'alphabetical',
        'date',
        'default',
        'duration',
        'last_user_action_event_date',
      ]),
    }),
  ),
  response: v.array(VideoSchema),
})

export const putUsersUserIdProjectsProjectIdVideosHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.object({
    uris: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937,/videos/273576296'] })),
  }),
})

export const deleteUsersUserIdProjectsProjectIdVideosHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.object({
    should_delete_clips: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    uris: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937,/videos/273576296'] })),
  }),
})

export const putUsersUserIdProjectsProjectIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const deleteUsersUserIdProjectsProjectIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const getUsersUserIdUploadsUploadIdHandler = defineHandler({
  param: v.object({
    upload_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  response: UploadAttemptSchema,
})

export const deleteUsersUserIdUploadsUploadIdHandler = defineHandler({
  param: v.object({
    upload_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.object({
    signature: v.pipe(
      v.string(),
      v.metadata({ examples: ['cd89a20adde7a608f3331e71c37bdfa087bacbf3'] }),
    ),
    video_file_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1234] }),
    ),
  }),
})

export const getUsersUserIdVideosHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      containing_uri: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.picklist(['app_only', 'embeddable', 'featured', 'playable']),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      filter_playable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist([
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
    }),
  ),
  response: v.array(VideoSchema),
})

export const postUsersUserIdVideosHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  json: v.object({
    content_rating: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'A list of values describing the content in this video. Find the full list in the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the video.'),
        v.metadata({ examples: ['A celebration of 10 years of Staff Picks.'] }),
      ),
    ),
    embed: v.optional(
      v.partial(
        v.object({
          buttons: v.partial(
            v.object({
              embed: v.pipe(
                v.boolean(),
                v.description('Whether to show the embed button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
              fullscreen: v.pipe(
                v.boolean(),
                v.description('Whether to show the fullscreen button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
              hd: v.pipe(
                v.boolean(),
                v.description('Whether to show the HD button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
              like: v.pipe(
                v.boolean(),
                v.description('Show or hide the Like button.'),
                v.metadata({ examples: [true] }),
              ),
              scaling: v.pipe(
                v.boolean(),
                v.description(
                  'Whether to show the scaling button on the embeddable player in fullscreen mode.',
                ),
                v.metadata({ examples: [true] }),
              ),
              share: v.pipe(
                v.boolean(),
                v.description('Whether to show the share button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
              watchlater: v.pipe(
                v.boolean(),
                v.description('Whether to show the watch later button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          color: v.pipe(
            v.string(),
            v.description('The main color of the embeddable player.'),
            v.metadata({ examples: ['#1ab7ea'] }),
          ),
          logos: v.partial(
            v.object({
              custom: v.partial(
                v.object({
                  active: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether to show the active custom logo on the embeddable player.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  link: v.pipe(
                    v.string(),
                    v.description('The URL that loads when the user clicks the custom logo.'),
                    v.metadata({ examples: ['https://example.com'] }),
                  ),
                  sticky: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`).',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
              vimeo: v.pipe(
                v.boolean(),
                v.description('Whether to show the Vimeo logo on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          playbar: v.pipe(
            v.boolean(),
            v.description('Whether to show the playbar on the embeddable player.'),
            v.metadata({ examples: [true] }),
          ),
          title: v.partial(
            v.object({
              name: v.pipe(
                v.picklist(['hide', 'show', 'user']),
                v.description(
                  'How to handle the video title in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the video title.\n * `show` - Show the video title.\n * `user` - Enable the user to decide.\n',
                ),
              ),
              owner: v.pipe(
                v.picklist(['hide', 'show', 'user']),
                v.description(
                  'How to handle the owner information in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the owner info.\n * `show` - Show the owner info.\n * `user` - Enable the user to decide.\n',
                ),
              ),
              portrait: v.pipe(
                v.picklist(['hide', 'show', 'user']),
                v.description(
                  'How to handle the owner portrait in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the portrait.\n * `show` - Show the portrait.\n * `user` - Enable the user to decide.\n',
                ),
              ),
            }),
          ),
          volume: v.pipe(
            v.boolean(),
            v.description('Whether to show the volume selector on the embeddable player.'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    license: v.optional(
      v.pipe(
        v.picklist(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0']),
        v.description('The Creative Commons license under which the video is offered.'),
      ),
    ),
    locale: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.",
        ),
        v.metadata({ examples: ['en_US'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The title of the video.'),
        v.metadata({ examples: ['Celebrating 10 Years of Staff Picks'] }),
      ),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter.',
        ),
        v.metadata({ examples: ['hunter1'] }),
      ),
    ),
    privacy: v.optional(
      v.partial(
        v.object({
          add: v.pipe(
            v.boolean(),
            v.description('Whether a user can add the video to an album, channel, or group.'),
            v.metadata({ examples: [true] }),
          ),
          comments: v.pipe(
            v.picklist(['anybody', 'contacts', 'nobody']),
            v.description('The privacy level required to comment on the video.'),
          ),
          download: v.pipe(
            v.boolean(),
            v.description(
              'Whether a user can download the video. Not available to Vimeo Basic members.',
            ),
            v.metadata({ examples: [true] }),
          ),
          embed: v.pipe(
            v.picklist(['private', 'public', 'whitelist']),
            v.description(
              "The video's embed setting. Specify the `whitelist` value if you want to provide a list of all valid embed domains; see our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for more information.",
            ),
          ),
          view: v.pipe(
            v.picklist([
              'anybody',
              'contacts',
              'disable',
              'nobody',
              'password',
              'unlisted',
              'users',
            ]),
            v.description(
              "The video's privacy setting. When this value is `users`, `application/json` is the only valid content type. Also, Vimeo Basic members can't set this value to `disable` or `unlisted`.",
            ),
          ),
        }),
      ),
    ),
    review_page: v.optional(
      v.partial(
        v.object({
          active: v.pipe(
            v.boolean(),
            v.description('Whether to enable video review.'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    spatial: v.optional(
      v.partial(
        v.object({
          director_timeline: v.pipe(
            v.array(
              v.object({
                pitch: v.pipe(
                  v.number(),
                  v.description(
                    'The 360 director timeline pitch. This value must be between −90 and 90. Required only when **spatial.director_timeline** is defined.',
                  ),
                  v.metadata({ examples: [70] }),
                ),
                roll: v.optional(
                  v.pipe(v.number(), v.description('The 360 director timeline roll.')),
                ),
                time_code: v.pipe(
                  v.number(),
                  v.description(
                    'The 360 director timeline time code. Required only when **spatial.director_timeline** is defined.',
                  ),
                  v.metadata({ examples: [5] }),
                ),
                yaw: v.pipe(
                  v.number(),
                  v.description(
                    'The 360 director timeline yaw. This value must be between 0 and 360. Required only when **spatial.director_timeline** is defined.',
                  ),
                  v.metadata({ examples: [125] }),
                ),
              }),
            ),
            v.description('An array representing the 360 director timeline.'),
          ),
          field_of_view: v.pipe(
            v.number(),
            v.description(
              'The 360 field of view. This value must be between 30 and 90. The default is 50.',
            ),
            v.metadata({ examples: [50] }),
          ),
          projection: v.pipe(
            v.picklist(['cubical', 'cylindrical', 'dome', 'equirectangular', 'pyramid']),
            v.description('The 360 spatial projection.'),
          ),
          stereo_format: v.pipe(
            v.picklist(['left-right', 'mono', 'top-bottom']),
            v.description('The 360 spatial stereo format.'),
          ),
        }),
      ),
    ),
    upload: v.object({
      approach: v.pipe(
        v.picklist(['post', 'pull', 'streaming', 'tus']),
        v.description('The upload approach.'),
      ),
      link: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The public URL at which the video is hosted. The URL must be valid for at least 24 hours. Use this parameter when `approach` is `pull`.',
          ),
          v.metadata({ examples: ['https://example.com/video.mp4'] }),
        ),
      ),
      redirect_url: v.optional(
        v.pipe(
          v.string(),
          v.description("The app's redirect URL. Use this parameter when `approach` is `post`."),
          v.metadata({ examples: ['https://example.com'] }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.description('The size in bytes of the video to upload.'),
          v.metadata({ examples: ['13623861'] }),
        ),
      ),
    }),
  }),
  response: VideoSchema,
})

export const getUsersUserIdVideosVideoIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: VideoSchema,
})

export const getUsersUserIdWatchlaterHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      filter: v.literal('embeddable'),
      filter_embeddable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
    }),
  ),
  response: v.array(VideoSchema),
})

export const getUsersUserIdWatchlaterVideoIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: VideoSchema,
})

export const putUsersUserIdWatchlaterVideoIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const deleteUsersUserIdWatchlaterVideoIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const getVideosHandler = defineHandler({
  query: v.object({
    direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
    filter: v.optional(
      v.picklist([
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
    links: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ examples: ['https://vimeo.com/122375452,https://vimeo.com/273576296'] }),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    query: v.pipe(v.string(), v.metadata({ examples: ['staff picks'] })),
    sort: v.optional(
      v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays', 'relevant']),
    ),
    uris: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['/videos/122375452,/videos/273576296'] })),
    ),
  }),
  response: v.array(VideoSchema),
})

export const getVideosVideoIdHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: VideoSchema,
})

export const deleteVideosVideoIdHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const patchVideosVideoIdHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.partial(
    v.object({
      content_rating: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of values describing the content in this video. Find the full list in the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the video.'),
        v.metadata({ examples: ['A celebration of 10 years of Staff Picks.'] }),
      ),
      embed: v.partial(
        v.object({
          buttons: v.partial(
            v.object({
              embed: v.pipe(
                v.boolean(),
                v.description('Whether to show the embed button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
              fullscreen: v.pipe(
                v.boolean(),
                v.description('Whether to show the fullscreen button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
              hd: v.pipe(
                v.boolean(),
                v.description('Whether to show the fullscreen button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
              like: v.pipe(
                v.boolean(),
                v.description('Whether to show the like button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
              scaling: v.pipe(
                v.boolean(),
                v.description(
                  'Whether to show the scaling button on the embeddable player in fullscreen mode.',
                ),
                v.metadata({ examples: [true] }),
              ),
              share: v.pipe(
                v.boolean(),
                v.description('Whether to show the share button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
              watchlater: v.pipe(
                v.boolean(),
                v.description('Whether to show the watch later button on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          color: v.pipe(
            v.string(),
            v.description('The main color of the embeddable player.'),
            v.metadata({ examples: ['#1ab7ea'] }),
          ),
          logos: v.partial(
            v.object({
              custom: v.partial(
                v.object({
                  active: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether to show the active custom logo on the embeddable player.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  link: v.pipe(
                    v.string(),
                    v.description('The URL that loads when the user clicks the custom logo.'),
                    v.metadata({ examples: ['https://example.com'] }),
                  ),
                  sticky: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`).',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
              vimeo: v.pipe(
                v.boolean(),
                v.description('Whether to show the Vimeo logo on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          playbar: v.pipe(
            v.boolean(),
            v.description('Whether to show the playbar on the embeddable player.'),
            v.metadata({ examples: [true] }),
          ),
          title: v.partial(
            v.object({
              name: v.pipe(
                v.picklist(['hide', 'show', 'user']),
                v.description(
                  'How to handle the video title in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the video title.\n * `show` - Show the video title.\n * `user` - Enable the user to decide.\n',
                ),
              ),
              owner: v.pipe(
                v.picklist(['hide', 'show', 'user']),
                v.description(
                  'How to handle the owner information in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the owner info.\n * `show` - Show the owner info.\n * `user` - Enable the user to decide.\n',
                ),
              ),
              portrait: v.pipe(
                v.picklist(['hide', 'show', 'user']),
                v.description(
                  'How to handle the owner portrait in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the portrait.\n * `show` - Show the portrait.\n * `user` - Enable the user to decide.\n',
                ),
              ),
            }),
          ),
          volume: v.pipe(
            v.boolean(),
            v.description('Whether to show the volume selector on the embeddable player.'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
      license: v.pipe(
        v.picklist(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0']),
        v.description('The Creative Commons license under which the video is offered.'),
      ),
      locale: v.pipe(
        v.string(),
        v.description(
          "The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.",
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The title of the video.'),
        v.metadata({ examples: ['Celebrating 10 Years of Staff Picks'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description(
          'The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter.',
        ),
        v.metadata({ examples: ['hunter1'] }),
      ),
      privacy: v.partial(
        v.object({
          add: v.pipe(
            v.boolean(),
            v.description('Whether a user can add the video to an album, channel, or group.'),
            v.metadata({ examples: [true] }),
          ),
          comments: v.pipe(
            v.picklist(['anybody', 'contacts', 'nobody']),
            v.description('The privacy level required to comment on the video.'),
          ),
          download: v.pipe(
            v.boolean(),
            v.description(
              'Whether a user can download the video. Not available to Vimeo Basic members.',
            ),
            v.metadata({ examples: [true] }),
          ),
          embed: v.pipe(
            v.picklist(['private', 'public', 'whitelist']),
            v.description(
              "The video's embed setting. Specify the `whitelist` value if you want to provide a list of all valid embed domains; see our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for more information.",
            ),
          ),
          view: v.pipe(
            v.picklist([
              'anybody',
              'contacts',
              'disable',
              'nobody',
              'password',
              'unlisted',
              'users',
            ]),
            v.description(
              "The video's privacy setting. When this value is `users`, `application/json` is the only valid content type. Also, Vimeo Basic members can't set this value to `disable` or `unlisted`.",
            ),
          ),
        }),
      ),
      review_page: v.partial(
        v.object({
          active: v.pipe(
            v.boolean(),
            v.description('Whether to enable video review.'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
      spatial: v.partial(
        v.object({
          director_timeline: v.pipe(
            v.array(
              v.object({
                pitch: v.pipe(
                  v.number(),
                  v.description(
                    'The 360 director timeline pitch. This value must be between −90 and 90. Required only when **spatial.director_timeline** is defined.',
                  ),
                  v.metadata({ examples: [70] }),
                ),
                roll: v.optional(
                  v.pipe(v.number(), v.description('The 360 director timeline roll.')),
                ),
                time_code: v.pipe(
                  v.number(),
                  v.description(
                    'The 360 director timeline time code. Required only when **spatial.director_timeline** is defined.',
                  ),
                  v.metadata({ examples: [5] }),
                ),
                yaw: v.pipe(
                  v.number(),
                  v.description(
                    'The 360 director timeline yaw. This value must be between 0 and 360. Required only when **spatial.director_timeline** is defined.',
                  ),
                  v.metadata({ examples: [125] }),
                ),
              }),
            ),
            v.description('An array representing the 360 director timeline.'),
          ),
          field_of_view: v.pipe(
            v.number(),
            v.description(
              'The 360 field of view. This value must be between 30 and 90. The default is 50.',
            ),
            v.metadata({ examples: [50] }),
          ),
          projection: v.pipe(
            v.picklist(['cubical', 'cylindrical', 'dome', 'equirectangular', 'pyramid']),
            v.description('The 360 spatial projection.'),
          ),
          stereo_format: v.pipe(
            v.picklist(['left-right', 'mono', 'top-bottom']),
            v.description('The 360 spatial stereo format.'),
          ),
        }),
      ),
    }),
  ),
  response: VideoSchema,
})

export const getVideosVideoIdAvailableAlbumsHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(AlbumSchema),
})

export const getVideosVideoIdAvailableChannelsHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: v.array(ChannelSchema),
})

export const getVideosVideoIdCategoriesHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: v.array(CategorySchema),
})

export const putVideosVideoIdCategoriesHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.object({
    category: v.pipe(
      v.array(v.string()),
      v.description("The array of the names of the categories that you're suggesting."),
    ),
  }),
  response: CategorySchema,
})

export const getVideosVideoIdCommentsHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(CommentSchema),
})

export const postVideosVideoIdCommentsHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.object({
    text: v.pipe(
      v.string(),
      v.description('The text of the comment.'),
      v.metadata({ examples: ['I love this!'] }),
    ),
  }),
  response: CommentSchema,
})

export const getVideosVideoIdCommentsCommentIdHandler = defineHandler({
  param: v.object({
    comment_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: CommentSchema,
})

export const deleteVideosVideoIdCommentsCommentIdHandler = defineHandler({
  param: v.object({
    comment_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const patchVideosVideoIdCommentsCommentIdHandler = defineHandler({
  param: v.object({
    comment_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.object({
    text: v.pipe(
      v.string(),
      v.description('The new comment text.'),
      v.metadata({ examples: ['I love this!'] }),
    ),
  }),
  response: CommentSchema,
})

export const getVideosVideoIdCommentsCommentIdRepliesHandler = defineHandler({
  param: v.object({
    comment_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(CommentSchema),
})

export const postVideosVideoIdCommentsCommentIdRepliesHandler = defineHandler({
  param: v.object({
    comment_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.object({
    text: v.pipe(
      v.string(),
      v.description('The reply to the comment.'),
      v.metadata({ examples: ['I love this!'] }),
    ),
  }),
  response: CommentSchema,
})

export const getVideosVideoIdCreditsHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
      sort: v.picklist(['alphabetical', 'date']),
    }),
  ),
  response: v.array(CreditSchema),
})

export const postVideosVideoIdCreditsHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.object({
    email: v.pipe(
      v.string(),
      v.description('The email address of the credited person.'),
      v.metadata({ examples: ['user@example.com'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the credited person.'),
      v.metadata({ examples: ['Sam Doe'] }),
    ),
    role: v.pipe(
      v.string(),
      v.description('The role of the credited person.'),
      v.metadata({ examples: ['Producer'] }),
    ),
    user_uri: v.pipe(
      v.string(),
      v.description('The Vimeo URI of the credited person.'),
      v.metadata({ examples: ['/users/152184'] }),
    ),
  }),
  response: CreditSchema,
})

export const getVideosVideoIdCreditsCreditIdHandler = defineHandler({
  param: v.object({
    credit_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: CreditSchema,
})

export const deleteVideosVideoIdCreditsCreditIdHandler = defineHandler({
  param: v.object({
    credit_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const patchVideosVideoIdCreditsCreditIdHandler = defineHandler({
  param: v.object({
    credit_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the credited person.'),
        v.metadata({ examples: ['Sam Doe'] }),
      ),
      role: v.pipe(
        v.string(),
        v.description('The role of the credited person.'),
        v.metadata({ examples: ['Producer'] }),
      ),
    }),
  ),
  response: CreditSchema,
})

export const getVideosVideoIdLikesHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      sort: v.picklist(['alphabetical', 'date']),
    }),
  ),
  response: v.array(UserSchema),
})

export const getVideosVideoIdPicturesHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(PictureSchema),
})

export const postVideosVideoIdPicturesHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description(
          'Whether the image created by the **time** field should be the default thumbnail for the video.',
        ),
        v.metadata({ examples: [true] }),
      ),
      time: v.pipe(
        v.number(),
        v.description('Creates an image of the video from the given time offset.'),
        v.metadata({ examples: [300] }),
      ),
    }),
  ),
  response: PictureSchema,
})

export const getVideosVideoIdPicturesPictureIdHandler = defineHandler({
  param: v.object({
    picture_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: PictureSchema,
})

export const deleteVideosVideoIdPicturesPictureIdHandler = defineHandler({
  param: v.object({
    picture_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const patchVideosVideoIdPicturesPictureIdHandler = defineHandler({
  param: v.object({
    picture_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('Whether this thumbnail is the default.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: PictureSchema,
})

export const getVideosVideoIdPresetsPresetIdHandler = defineHandler({
  param: v.object({
    preset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const putVideosVideoIdPresetsPresetIdHandler = defineHandler({
  param: v.object({
    preset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const deleteVideosVideoIdPresetsPresetIdHandler = defineHandler({
  param: v.object({
    preset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const getVideosVideoIdPrivacyDomainsHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(DomainSchema),
})

export const putVideosVideoIdPrivacyDomainsDomainHandler = defineHandler({
  param: v.object({
    domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const deleteVideosVideoIdPrivacyDomainsDomainHandler = defineHandler({
  param: v.object({
    domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const getVideosVideoIdPrivacyUsersHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const putVideosVideoIdPrivacyUsersHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: v.array(UserSchema),
})

export const putVideosVideoIdPrivacyUsersUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: UserSchema,
})

export const deleteVideosVideoIdPrivacyUsersUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [152184] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const getVideosVideoIdTagsHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: v.array(TagSchema),
})

export const putVideosVideoIdTagsHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the tag to apply. Specify multiple tag names as a batch request; see [Using Common Formats and Parameters](https://developer.vimeo.com/api/common-formats#working-with-batch-requests) for details.',
      ),
      v.metadata({ examples: ['awesome'] }),
    ),
    page: v.optional(
      v.pipe(
        v.number(),
        v.description('The page number of the results to show.'),
        v.metadata({ examples: [1] }),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The number of items to show on each page of results, up to a maximum of 100.',
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
  }),
  response: v.array(TagSchema),
})

export const getVideosVideoIdTagsWordHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
    word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
  }),
  response: TagSchema,
})

export const putVideosVideoIdTagsWordHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
    word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
  }),
  response: TagSchema,
})

export const deleteVideosVideoIdTagsWordHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
    word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
  }),
})

export const getVideosVideoIdTexttracksHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: v.array(TextTrackSchema),
})

export const postVideosVideoIdTexttracksHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.object({
    active: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the current text track is the *active text track*, or the one that appears in the player. Only one text track per language and type can be active.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        'The language of the text track. For a full list of supported language, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
      ),
      v.metadata({ examples: ['en-US'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the text track.'),
      v.metadata({ examples: ['Commentary'] }),
    ),
    type: v.pipe(
      v.picklist(['captions', 'chapters', 'descriptions', 'metadata', 'subtitles']),
      v.description('The type of the text track.'),
    ),
  }),
  response: TextTrackSchema,
})

export const getVideosVideoIdTexttracksTexttrackIdHandler = defineHandler({
  param: v.object({
    texttrack_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: TextTrackSchema,
})

export const deleteVideosVideoIdTexttracksTexttrackIdHandler = defineHandler({
  param: v.object({
    texttrack_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
})

export const patchVideosVideoIdTexttracksTexttrackIdHandler = defineHandler({
  param: v.object({
    texttrack_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description(
          'Whether the current text track is the active text track, or the one that appears in the player. Only one text track per language and per type can be active.',
        ),
        v.metadata({ examples: [true] }),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          'The language of the text track. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the text track.'),
        v.metadata({ examples: ['Commentary'] }),
      ),
      type: v.pipe(
        v.picklist(['captions', 'chapters', 'descriptions', 'metadata', 'subtitles']),
        v.description('The type of the text track.'),
      ),
    }),
  ),
  response: TextTrackSchema,
})

export const postVideosVideoIdTimelinethumbnailsHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: PictureSchema,
})

export const getVideosVideoIdTimelinethumbnailsThumbnailIdHandler = defineHandler({
  param: v.object({
    thumbnail_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [12345] }),
    ),
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  response: PictureSchema,
})

export const postVideosVideoIdVersionsHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  json: v.object({
    file_name: v.pipe(
      v.string(),
      v.description('The name of the version'),
      v.metadata({ examples: ['untitled.mp4'] }),
    ),
    upload: v.object({
      approach: v.pipe(
        v.picklist(['post', 'pull', 'streaming', 'tus']),
        v.description('The approach by which to upload the version.'),
      ),
      link: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'When **upload.approach** is `pull`, the public URL from which to download the version. This URL must be valid for at least 24 hours.',
          ),
          v.metadata({ examples: ['https://example.com'] }),
        ),
      ),
      redirect_url: v.optional(
        v.pipe(
          v.string(),
          v.description("When **upload.approach** is `post`, the app's redirect URL."),
          v.metadata({ examples: ['https://example.com'] }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.description('The upload size of the version.'),
          v.metadata({ examples: ['13623861'] }),
        ),
      ),
    }),
  }),
  response: VideoVersionsSchema,
})

export const getVideosVideoIdVideosHandler = defineHandler({
  param: v.object({
    video_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [258684937] }),
    ),
  }),
  query: v.partial(
    v.object({
      filter: v.literal('related'),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.array(VideoSchema),
})
