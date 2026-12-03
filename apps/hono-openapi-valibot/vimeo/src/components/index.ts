import * as v from 'valibot'

export const PictureSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'picture' }),
)

export type Picture = v.InferOutput<typeof PictureSchema>

export const CategorySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const TagSchema = v.pipe(
  v.object({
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
    name: v.pipe(
      v.string(),
      v.description('The tag value.'),
      v.metadata({ examples: ['awesome'] }),
    ),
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
  }),
  v.metadata({ ref: 'tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const UserSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'user' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const ChannelSchema = v.pipe(
  v.object({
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
    tags: v.pipe(
      v.array(TagSchema),
      v.description('An array of all tags assigned to this channel.'),
    ),
    uri: v.pipe(
      v.string(),
      v.description('The unique identifier to access the channel resource.'),
      v.metadata({ examples: ['/channels/927'] }),
    ),
    user: v.pipe(UserSchema, v.description('The Vimeo user who owns the channel.')),
  }),
  v.metadata({ ref: 'channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const EmbedSettingsSchema = v.pipe(
  v.object({
    buttons: v.pipe(
      v.object({
        embed: v.pipe(
          v.boolean(),
          v.description(
            'Whether the Embed button appears in the embeddable player for this video.',
          ),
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
          v.description(
            'Whether the Share button appears in the embeddable player for this video.',
          ),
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
  }),
  v.metadata({ ref: 'embed-settings' }),
)

export type EmbedSettings = v.InferOutput<typeof EmbedSettingsSchema>

export const ProjectSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'project' }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const VideoSchema = v.pipe(
  v.object({
    categories: v.pipe(
      v.array(CategorySchema),
      v.description('The categories to which this video belongs.'),
    ),
    content_rating: v.pipe(
      v.array(v.string()),
      v.description('The content ratings of this video.'),
    ),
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
              v.description(
                'Information about whether the authenticated user has liked this video.',
              ),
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
                    v.description(
                      'The time in ISO 8601 format when the On Demand video was rented.',
                    ),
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
  }),
  v.metadata({ ref: 'video' }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const GroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const Activity31Schema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'activity-3-1' }),
)

export type Activity31 = v.InferOutput<typeof Activity31Schema>

export const AlbumSchema = v.pipe(
  v.object({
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
    custom_logo: v.pipe(
      v.nullable(PictureSchema),
      v.description('The custom logo for this album.'),
    ),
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
      v.description(
        "Whether to hide the Vimeo logo in the player of the album's embedded playlist.",
      ),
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
  }),
  v.metadata({ ref: 'album' }),
)

export type Album = v.InferOutput<typeof AlbumSchema>

export const ApiAppSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'api-app' }),
)

export type ApiApp = v.InferOutput<typeof ApiAppSchema>

export const AuthSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'auth' }),
)

export type Auth = v.InferOutput<typeof AuthSchema>

export const AuthErrorSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'auth-error' }),
)

export type AuthError = v.InferOutput<typeof AuthErrorSchema>

export const CommentSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'comment' }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const ContentRatingSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'content-rating' }),
)

export type ContentRating = v.InferOutput<typeof ContentRatingSchema>

export const CreativeCommonsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'creative-commons' }),
)

export type CreativeCommons = v.InferOutput<typeof CreativeCommonsSchema>

export const CreditSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'credit' }),
)

export type Credit = v.InferOutput<typeof CreditSchema>

export const DomainSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'domain' }),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const EndpointSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'endpoint' }),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const ErrorSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const LanguageSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const LegacyErrorSchema = v.pipe(
  v.object({
    error: v.pipe(
      v.string(),
      v.description('User-friendly error message'),
      v.metadata({ examples: ['Something strange occurred. Please try again.'] }),
    ),
  }),
  v.metadata({ ref: 'legacy-error' }),
)

export type LegacyError = v.InferOutput<typeof LegacyErrorSchema>

export const OnDemandGenreSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'on-demand-genre' }),
)

export type OnDemandGenre = v.InferOutput<typeof OnDemandGenreSchema>

export const PurchaseInteractionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'purchase-interaction' }),
)

export type PurchaseInteraction = v.InferOutput<typeof PurchaseInteractionSchema>

export const OnDemandPageSchema = v.pipe(
  v.object({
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
        examples: [
          'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions"',
        ],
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
            v.description(
              'Whether all the videos on this On Demand page can be rented as a whole.',
            ),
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
      v.description(
        "Information about this On Demand page's episodes, if the page is for a series.",
      ),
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
    user: v.pipe(
      v.nullable(UserSchema),
      v.description('The user who created this On Demand page.'),
    ),
  }),
  v.metadata({ ref: 'on-demand-page' }),
)

export type OnDemandPage = v.InferOutput<typeof OnDemandPageSchema>

export const OnDemandPromotionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'on-demand-promotion' }),
)

export type OnDemandPromotion = v.InferOutput<typeof OnDemandPromotionSchema>

export const OnDemandPromotionCodeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'on-demand-promotion-code' }),
)

export type OnDemandPromotionCode = v.InferOutput<typeof OnDemandPromotionCodeSchema>

export const OnDemandRegionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'on-demand-region' }),
)

export type OnDemandRegion = v.InferOutput<typeof OnDemandRegionSchema>

export const OnDemandSeasonSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'on-demand-season' }),
)

export type OnDemandSeason = v.InferOutput<typeof OnDemandSeasonSchema>

export const OnDemandVideoSchema = v.pipe(
  v.object({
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
    pictures: v.optional(
      v.pipe(PictureSchema, v.description('The active picture for this video.')),
    ),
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
  }),
  v.metadata({ ref: 'on-demand-video' }),
)

export type OnDemandVideo = v.InferOutput<typeof OnDemandVideoSchema>

export const PlaySchema = v.pipe(
  v.object({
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
              v.description(
                'The time in ISO 8601 format when the link to this video file expires.',
              ),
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
  }),
  v.metadata({ ref: 'play' }),
)

export type Play = v.InferOutput<typeof PlaySchema>

export const PortfolioSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'portfolio' }),
)

export type Portfolio = v.InferOutput<typeof PortfolioSchema>

export const PresetsSchema = v.pipe(
  v.object({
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
              v.metadata({
                examples: ['Lorem ipsum dolor sit amet, consectetur adipiscing elit.'],
              }),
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
  }),
  v.metadata({ ref: 'presets' }),
)

export type Presets = v.InferOutput<typeof PresetsSchema>

export const TextTrackSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description('Whether this text track is active.'),
      v.metadata({ examples: [true] }),
    ),
    hls_link: v.pipe(
      v.string(),
      v.description(
        'The read-only URL of the text track file, intended for use with HLS playback.',
      ),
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
  }),
  v.metadata({ ref: 'text-track' }),
)

export type TextTrack = v.InferOutput<typeof TextTrackSchema>

export const UploadAttemptSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'upload-attempt' }),
)

export type UploadAttempt = v.InferOutput<typeof UploadAttemptSchema>

export const VideoVersionsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'video-versions' }),
)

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
