import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const PictureSchema = type({
  active: type('boolean').describe(
    'Whether this picture is the active picture for its parent resource.',
  ),
  'link?': type('string').describe(
    'The upload URL for the picture. This field appears when you create the picture resource for the first time.',
  ),
  resource_key: type('string').describe("The picture's resource key string."),
  sizes: type(
    type({
      height: type('number | null').describe('The height of the image.'),
      link: type('string').describe('The direct link to the image.'),
      'link_with_play_button?': type('string').describe(
        'The direct link to the image with a play button overlay.',
      ),
      width: type('number').describe('The width of the image.'),
    }),
  )
    .array()
    .describe('An array containing reference information about all available image files.'),
  type: type("'caution' | 'custom' | 'default'").describe(
    'The type of the picture:\n\nOption descriptions:\n * `caution` - An image that is appropriate for all ages.\n * `custom` - A custom image for the video.\n * `default` - The default image for the video.\n',
  ),
  uri: type('string').describe("The picture's URI."),
}).configure({ ref: 'picture' })

export type Picture = typeof PictureSchema.infer

export const CategorySchema = type({
  'icon?': PictureSchema.describe('The active icon for the category.'),
  last_video_featured_time: type('string').describe(
    'The last time, in ISO 8601 format, that a video was featured.',
  ),
  link: type('string').describe('The URL to access the category in a browser.'),
  metadata: type({
    connections: type({
      channels: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of channels on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the channels related to this category.'),
      groups: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of groups on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the groups related to this category.'),
      users: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of users on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the users related to this category.'),
      videos: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of videos on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the videos related to this category.'),
    }).describe('A collection of information that is connected to this resource.'),
    interactions: type({
      follow: type({
        added: type('boolean').describe(
          'Whether the authenticated user has followed this category.',
        ),
        added_time: type('string | null').describe(
          "The time in ISO 8601 format that the user followed this category, or the null value if the user hasn't followed this category.",
        ),
        uri: type('string').describe(
          'The URI for following or unfollowing this category: PUT to this URI to follow the category, or DELETE to this URI to unfollow the category.',
        ),
      }).describe('An action indicating if the authenticated user has followed this category.'),
    }).describe('The permissible actions related to the category.'),
  }).describe('Metadata about the category.'),
  name: type('string').describe('The display name that identifies the category.'),
  parent: type(
    type({
      link: type('string').describe('The URL to access the parent category in a browser.'),
      name: type('string').describe('The display name that identifies the parent category.'),
      uri: type('string').describe(
        'The unique identifier to access the parent of this category resource.',
      ),
    }),
  )
    .or('null')
    .describe(
      "The container of this category's parent category, if the current category is a subcategory.",
    ),
  pictures: PictureSchema.describe(
    'The active picture for this category; defaults to vertical color bars.',
  ),
  resource_key: type('string').describe('The resource key of the category.'),
  'subcategories?': type(
    type({
      link: type('string').describe('The URL to access the subcategory in a browser.'),
      name: type('string').describe('The display name that identifies the subcategory.'),
      uri: type('string').describe('The unique identifier to access the subcategory resource.'),
    }),
  )
    .array()
    .describe(
      'All the subcategories that belong to this category, if the current category is a top-level parent.',
    ),
  top_level: type('boolean').describe(
    "Whether the category isn't a subcategory of another category.",
  ),
  uri: type('string').describe('The unique identifier to access the category resource.'),
}).configure({ ref: 'category' })

export type Category = typeof CategorySchema.infer

export const TagSchema = type({
  canonical: type('string').describe('The normalized canonical tag name.'),
  metadata: type({
    connections: type({
      videos: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of videos on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the videos related to this tag.'),
    }).describe('A collection of information that is connected to this resource.'),
  }).describe('Metadata about the group.'),
  name: type('string').describe('The tag value.'),
  resource_key: type('string').describe("The tag's resource key string."),
  uri: type('string').describe('The canonical relative URI of the tag.'),
}).configure({ ref: 'tag' })

export type Tag = typeof TagSchema.infer

export const UserSchema = type({
  account: type(
    "'basic' | 'business' | 'live_business' | 'live_premium' | 'live_pro' | 'plus' | 'pro' | 'pro_unlimited' | 'producer'",
  ).describe(
    "The user's account type:\n\nOption descriptions:\n * `basic` - The user has a Vimeo Basic subscription.\n * `business` - The user has a Vimeo Business subscription.\n * `live_business` - The user has a Vimeo Business Live subscription.\n * `live_premium` - The user has a Vimeo Premium subscription.\n * `live_pro` - The user has a Vimeo PRO Live subscription.\n * `plus` - The user has a Vimeo Plus subscription.\n * `pro` - The user has a Vimeo Pro subscription.\n * `pro_unlimited` - The user has a Vimeo PRO Unlimited subscription.\n * `producer` - The user has a Vimeo Producer subscription.\n",
  ),
  bio: type('string | null').describe("The user's bio."),
  'content_filter?': type(
    "'drugs' | 'language' | 'nudity' | 'safe' | 'unrated' | 'violence'",
  ).describe(
    "The user's content filters:\n\nOption descriptions:\n * `drugs` - Drugs or alcohol use.\n * `language` - Profanity or sexually suggestive content.\n * `nudity` - Nudity.\n * `safe` - Suitable for all audiences.\n * `unrated` - No rating.\n * `violence` - Violent or graphic content.\n",
  ),
  created_time: type('string').describe(
    'The time in ISO 8601 format when the user account was created.',
  ),
  'email?': type('string').describe(
    "The user's email address. This data requires a bearer token with the `email` scope.",
  ),
  link: type('string').describe("The absolute URL of this user's profile page."),
  location: type('string | null').describe("The user's location."),
  metadata: type({
    connections: type({
      albums: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of albums on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the albums created by this user.'),
      appearances: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of appearances on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the appearances of this user in other videos.'),
      block: type({
        options: type('string[]').describe(
          'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
        ),
        total: type('number').describe(
          'The total number of blocked users on this connection. This data requires a bearer token with the `private` scope.',
        ),
        uri: type('string').describe(
          'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
        ),
      }).describe(
        'Information on the users that the current user has blocked. This data requires a bearer token with the `private` scope.',
      ),
      categories: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of categories on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe("Information about this user's followed categories."),
      channels: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of channels on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe("Information about this user's subscribed channels."),
      feed: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe("Information about this user's feed."),
      folders: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of folders on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe("Information about this user's folders."),
      followers: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of followers on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe("Information about the user's followers."),
      following: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of users on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the users that the current user is following.'),
      groups: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of groups on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the groups created by this user.'),
      likes: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of likes on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the videos that this user has liked.'),
      moderated_channels: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of channels on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the channels that this user moderates.'),
      pictures: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of pictures on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe("Information about this user's portraits."),
      portfolios: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of portfolios on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe("Information about this user's portfolios."),
      recommended_channels: type({
        options: type('string[]').describe(
          'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
        ),
        total: type('number').describe(
          'The total number of channels on this connection. This data requires a bearer token with the `private` scope.',
        ),
        uri: type('string').describe(
          'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
        ),
      }).describe(
        'A collection of recommended channels for the current user to follow. This data requires a bearer token with the `private` scope.',
      ),
      recommended_users: type({
        options: type('string[]').describe(
          'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
        ),
        total: type('number').describe(
          'The total number of users on this connection. This data requires a bearer token with the `private` scope.',
        ),
        uri: type('string').describe(
          'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
        ),
      }).describe(
        'A Collection of recommended users for the current user to follow. This data requires a bearer token with the `private` scope.',
      ),
      shared: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of videos on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the videos that have been shared with this user.'),
      videos: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of videos on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the videos uploaded by this user.'),
      watched_videos: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of videos on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the videos that this user has watched.'),
      watchlater: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of videos on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the videos that this user wants to watch later.'),
    }).describe('The list of resource URIs related to the user.'),
    interactions: type({
      'add_privacy_user?': type({
        'options?': type('string[]').describe(
          'An array of the HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
        ),
        'uri?': type('string').describe(
          'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
        ),
      }),
      block: type({
        added: type('boolean').describe('Whether a user is blocking the current user.'),
        added_time: type('string | null').describe(
          'The time in ISO 8601 format when the block occurred, or the null value if no block exists.',
        ),
        options: type('string[]').describe('An array of the HTTP methods permitted on this URI.'),
        uri: type('string').describe('The URI to block or unblock the user.'),
      }).describe('Information related to the block status of this user.'),
      follow: type({
        added: type('boolean').describe('Whether a user is following the current user.'),
        options: type('string[]').describe('An array of the HTTP methods permitted on this URI.'),
        uri: type('string').describe('The URI to follow the user.'),
      }).describe('Information related to the followed status of this user.'),
      report: type({
        options: type('string[]').describe('An array of the HTTP methods permitted on this URI.'),
        reason: type('string[]').describe('List of valid reasons for reporting a video.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information regarding where and how to report a user.'),
    }),
  }).describe("The user's metadata."),
  name: type('string').describe("The user's display name."),
  pictures: PictureSchema.describe('The active portrait of this user.'),
  'preferences?': type({
    'videos?': type({
      'privacy?': type({
        'add?': type('boolean').describe("Whether other users can add the user's videos."),
        'comments?': type("'anybody' | 'contacts' | 'nobody'").describe(
          "The user's privacy preference for comments:\n\nOption descriptions:\n * `anybody` - Anyone can comment on the user's videos.\n * `contacts` - Only contacts can comment on the user's videos.\n * `nobody` - No one can comment on the user's videos.\n",
        ),
        'download?': type('boolean').describe(
          "Whether other users can download the user's videos.",
        ),
        'embed?': type("'private' | 'public' | 'whitelist'").describe(
          "The user's privacy preference for embeds:\n\nOption descriptions:\n * `private` - Only the user can embed their own videos.\n * `public` - Anyone can embed the user's videos.\n * `whitelist` - Only those on the whitelist can embed the user's videos.\n",
        ),
        'view?': type(
          "'anybody' | 'contacts' | 'disable' | 'nobody' | 'password' | 'unlisted' | 'users'",
        ).describe(
          "The user's privacy preference for views:\n\nOption descriptions:\n * `anybody` - Anyone can view the user's videos.\n * `contacts` - Only contacts can view the user's videos.\n * `disable` - Views are disabled for the user's videos.\n * `nobody` - No one except the user can view the user's videos.\n * `password` - Only those with the password can view the user's videos.\n * `unlisted` - Anybody can view the user's videos if they have a link.\n * `users` - Only other Vimeo members can view the user's videos.\n",
        ),
      }),
    }),
  }),
  resource_key: type('string').describe("The user's resource key string."),
  upload_quota: type({
    lifetime: type({
      free: type('number | null').describe(
        'The number of bytes remaining in your lifetime maximum.',
      ),
      max: type('number | null').describe(
        'The total number of bytes that you can upload across the lifetime of your account.',
      ),
      used: type('number | null').describe(
        "The number of bytes that you've already uploaded against your lifetime limit.",
      ),
    }).describe("Information about the user's lifetime upload usage."),
    periodic: type({
      free: type('number | null').describe(
        'The number of bytes remaining in your upload quota for the current period.',
      ),
      max: type('number | null').describe(
        'The total number of bytes that you can upload per period.',
      ),
      reset_date: type('string | null').describe(
        'The time in ISO 8601 format when your upload quota resets.',
      ),
      used: type('number | null').describe(
        "The number of bytes that you've already uploaded against your quota in the current period.",
      ),
    }).describe("Information about the user's usage for the current period."),
    space: type({
      free: type('number').describe('The number of bytes remaining in your upload quota.'),
      max: type('number | null').describe(
        'The maximum number of bytes allotted to your upload quota.',
      ),
      showing: type("'lifetime' | 'periodic'").describe(
        'Whether the values of the upload_quota.space fields are for the lifetime quota or the periodic quota.',
      ),
      used: type('number').describe(
        "The number of bytes that you've already uploaded against your quota.",
      ),
    }).describe("Information about the user's upload space remaining for the current period."),
  }).describe(
    'Appears only when the user has upload access and is looking at their own user record.',
  ),
  uri: type('string').describe("The user's canonical relative URI."),
  websites: type(
    type({
      description: type('string | null').describe("The website's description."),
      link: type('string').describe('The URL of the website.'),
      name: type('string | null').describe('The name of the website.'),
    }),
  )
    .array()
    .describe("The user's websites."),
}).configure({ ref: 'user' })

export type User = typeof UserSchema.infer

export const ChannelSchema = type({
  categories: type(CategorySchema)
    .array()
    .describe(
      'The categories to which this channel belongs as specified by the channel moderators.',
    ),
  created_time: type('string').describe(
    'The time in ISO 8601 format when the channel was created.',
  ),
  description: type('string | null').describe("A brief explanation of the channel's content."),
  header: PictureSchema.describe(
    'The banner that appears by default at the top of the channel page.',
  ),
  link: type('string').describe('The URL to access the channel in a browser.'),
  metadata: type({
    connections: type({
      privacy_users: type({
        options: type('string[]').describe(
          'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
        ),
        total: type('number').describe(
          'The total number of users on this connection. This data requires a bearer token with the `private` scope.',
        ),
        uri: type('string').describe(
          'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
        ),
      }).describe(
        'Information provided to channel moderators about which users they have specifically permitted to access a private channel. This data requires a bearer token with the `private` scope.',
      ),
      users: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of users on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the users following or moderating this channel.'),
      videos: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of videos on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the videos that belong to this channel.'),
    }).describe('A collection of information that is connected to this resource.'),
    interactions: type(
      type({
        add_moderators: type({
          options: type('string[]').describe(
            'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
          ),
          uri: type('string').describe(
            'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
          ),
        }).describe(
          'An action indicating that the authenticated user is the owner of the channel and may therefore add other users as channel moderators. This data requires a bearer token with the `private` scope.',
        ),
        add_to: type(
          type({
            options: type('string[]').describe(
              'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
            ),
            uri: type('string').describe(
              'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
            ),
          }),
        )
          .or('null')
          .describe(
            'When a channel appears in the context of adding or removing a video from it (`/videos/{video_id}/available_channels`), include information about adding or removing the video. This data requires a bearer token with the `private` scope.',
          ),
        follow: type({
          added: type('boolean').describe(
            'Whether the authenticated user has followed this channel. This data requires a bearer token with the `private` scope.',
          ),
          added_time: type('string | null').describe(
            "The time in ISO 8601 format that the user followed this channel, or the null value if the user hasn't followed the channel. This data requires a bearer token with the `private` scope.",
          ),
          type: type("'moderator' | 'subscriber' | null").describe(
            'Whether the authenticated user is a moderator or subscriber. This data requires a bearer token with the `private` scope.\n\nOption descriptions:\n * `moderator` - The authenticated user is a moderator.\n * `subscriber` - The authenticated user is a subscriber.\n',
          ),
          uri: type('string').describe(
            'The URI for following or unfollowing this channel. PUT to this URI to follow the channel, or DELETE to this URI to unfollow the channel. This data requires a bearer token with the `private` scope.',
          ),
        }).describe(
          'An action indicating if the authenticated user has followed this channel. This data requires a bearer token with the `private` scope.',
        ),
        moderate_videos: type({
          options: type('string[]').describe(
            'An array of HTTP methods allowed on this URI. This data requires a bearer token with the `private` scope.',
          ),
          uri: type('string').describe(
            'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
          ),
        }).describe(
          'An action indicating that the authenticated user is a moderator of the channel and may therefore add or remove videos from the channel. This data requires a bearer token with the `private` scope.',
        ),
      }),
    )
      .or('null')
      .describe('A list of resource URIs related to the channel.'),
  }).describe('Metadata about the channel.'),
  modified_time: type('string').describe(
    'The time in ISO 8601 format when the album was last modified.',
  ),
  name: type('string').describe('The display name that identifies the channel.'),
  pictures: PictureSchema.describe(
    'The active image for the channel; defaults to the thumbnail of the last video added to the channel.',
  ),
  privacy: type({
    view: type("'anybody' | 'moderators' | 'users'").describe(
      'Who can view the channel:\n\nOption descriptions:\n * `anybody` - Anyone can view the channel.\n * `moderators` - Only moderators can view the channel.\n * `users` - Only registered users can view the channel.\n',
    ),
  }).describe('The privacy settings of the channel.'),
  resource_key: type('string').describe('The channel resource key.'),
  tags: type(TagSchema).array().describe('An array of all tags assigned to this channel.'),
  uri: type('string').describe('The unique identifier to access the channel resource.'),
  user: UserSchema.describe('The Vimeo user who owns the channel.'),
}).configure({ ref: 'channel' })

export type Channel = typeof ChannelSchema.infer

export const EmbedSettingsSchema = type({
  buttons: type({
    embed: type('boolean').describe(
      'Whether the Embed button appears in the embeddable player for this video.',
    ),
    fullscreen: type('boolean').describe(
      'Whether the Fullscreen button appears in the embeddable player for this video.',
    ),
    hd: type('boolean').describe(
      'Whether the HD button appears in the embeddable player for this video.',
    ),
    like: type('boolean').describe(
      'Whether the Like button appears in the embeddable player for this video.',
    ),
    scaling: type('boolean').describe(
      'Whether the Scaling button appears in the embeddable player for this video.',
    ),
    share: type('boolean').describe(
      'Whether the Share button appears in the embeddable player for this video.',
    ),
    watchlater: type('boolean').describe(
      'Whether the Watch Later button appears in the embeddable player for this video.',
    ),
  }).describe(
    'A collection of information about the buttons that appear on the interface of the embeddable player.',
  ),
  color: type('string').describe(
    'The primary player color, which controls the color of the progress bar, buttons, and more.',
  ),
  logos: type({
    custom: type({
      active: type('boolean').describe('Whether the custom logo appears in the embeddable player.'),
      link: type('string').describe('The URL that loads upon clicking the custom logo.'),
      sticky: type('boolean').describe(
        'Whether the custom logo appears even when the player interface is hidden.',
      ),
    }).describe('A collection of information relating to custom logos in the embeddable player.'),
    vimeo: type('boolean').describe(
      'Whether the Vimeo logo appears in the embeddable player for this video.',
    ),
  }).describe('A collection of information about the logo in the corner of the embeddable player.'),
  playbar: type('boolean').describe(
    'Whether the playbar appears in the embeddable player for this video.',
  ),
  speed: type('boolean').describe(
    'Whether the speed controls appear in the embeddable player for this video.',
  ),
  title: type({
    name: type("'hide' | 'show' | 'user'").describe(
      'How the embeddable player handles the video title:\n\nOption descriptions:\n * `hide` - The title is hidden.\n * `show` - The title is shown.\n',
    ),
    owner: type("'hide' | 'show' | 'user'").describe(
      "How the embeddable player handles the video owner's information:\n\nOption descriptions:\n * `hide` - The owner's information is hidden.\n * `show` - The owner's information is shown.\n",
    ),
    portrait: type("'hide' | 'show' | 'user'").describe(
      "How the embeddable player handles the video owner's portrait:\n\nOption descriptions:\n * `hide` - The owner's portrait is hidden\n * `show` - The owner's portrait is shown.\n",
    ),
  }).describe("A collection of information relating to the embeddable player's title bar."),
  'uri?': type('string').describe('The URI of the embed preset.'),
  volume: type('boolean').describe(
    'Whether the volume controls appear in the embeddable player for this video.',
  ),
}).configure({ ref: 'embed-settings' })

export type EmbedSettings = typeof EmbedSettingsSchema.infer

export const ProjectSchema = type({
  created_time: type('string').describe(
    'The time in ISO 8601 format when the project was created.',
  ),
  metadata: type({
    connections: type({
      videos: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of videos on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe(
        'A standard connection object indicating how to get all the videos in this project.',
      ),
    }).describe('A list of resource URIs related to the project.'),
  }).describe("The project's metadata."),
  modified_time: type('string').describe(
    'The time in ISO 8601 format when the project was last modified.',
  ),
  name: type('string').describe('The name of the folder.'),
  resource_key: type('string').describe('The resource key string of the project.'),
  uri: type('string').describe('The URI of the project.'),
  user: UserSchema.describe('The owner of the project.'),
}).configure({ ref: 'project' })

export type Project = typeof ProjectSchema.infer

export const VideoSchema = type({
  categories: type(CategorySchema).array().describe('The categories to which this video belongs.'),
  content_rating: type('string[]').describe('The content ratings of this video.'),
  context: type({
    action: type("'Added to' | 'Appearance by' | 'Liked by' | 'Uploaded by'").describe(
      'The contextual action:\n\nOption descriptions:\n * `Added to` - An Added To action.\n * `Appearance by` - An Appearance By action.\n * `Liked by` - A Liked By action.\n * `Uploaded by` - An Unloaded By action.\n',
    ),
    resource: type(type({}))
      .or('null')
      .describe(
        'The contextual resource: a user, group, or channel representation, or an object of a tag.',
      ),
    resource_type: type('string').describe('The contextual resource type.'),
  }).describe("The context of the video's subscription, if this video is part of a subscription."),
  created_time: type('string').describe('The time in ISO 8601 format when the video was created.'),
  description: type('string | null').describe("A brief explanation of the video's content."),
  duration: type('number').describe("The video's duration in seconds."),
  embed: EmbedSettingsSchema.describe('Information about embedding this video.'),
  height: type('number').describe("The video's height in pixels."),
  language: type('string | null').describe("The video's primary language."),
  'last_user_action_event_date?': type('string | null').describe(
    'The time in ISO 8601 format when the user last modified the video.',
  ),
  license: type("'by' | 'by-nc' | 'by-nc-nd' | 'by-nc-sa' | 'by-nd' | 'by-sa' | 'cc0'").describe(
    'The [Creative Commons](http://creativecommons.org/licenses/) license used for the video:\n\nOption descriptions:\n * `by` - Attribution\n * `by-nc` - Attribution Non-Commercial\n * `by-nc-nd` - Attribution Non-Commercial No Derivatives\n * `by-nc-sa` - Attribution Non-Commercial Share Alike\n * `by-nd` - Attribution No Derivatives\n * `by-sa` - Attribution Share Alike\n * `cc0` - Public Domain Dedication\n',
  ),
  link: type('string').describe('The link to the video.'),
  metadata: type({
    connections: type({
      available_albums: type({
        options: type('string[]').describe(
          'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
        ),
        total: type('number').describe(
          'The total number of albums on this connection. This data requires a bearer token with the `private` scope.',
        ),
        uri: type('string').describe(
          'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
        ),
      }).describe(
        'Information about the albums to which this video may be added. This data requires a bearer token with the `private` scope.',
      ),
      available_channels: type({
        options: type('string[]').describe(
          'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
        ),
        total: type('number').describe(
          'The total number of channels on this connection. This data requires a bearer token with the `private` scope.',
        ),
        uri: type('string').describe(
          'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
        ),
      }).describe(
        'Information about the channels to which this video may be added. This data requires a bearer token with the `private` scope.',
      ),
      comments: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of comments on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the comments on this video.'),
      credits: type(
        type({
          'options?': type('string[]').describe('An array of HTTP methods permitted on this URI.'),
          'total?': type('number').describe('The total number of users on this connection.'),
          'uri?': type('string').describe('The API URI that resolves to the connection data.'),
        }),
      )
        .or('null')
        .describe('Information about the users credited in this video.'),
      likes: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of likes on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the users who have liked this video.'),
      ondemand: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        resource_key: type('string').describe('The On Demand connection resource key.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe("Information about this video's ondemand data."),
      pictures: type({
        options: type('string[]').describe('An array of HTTP methods allowed on this URI.'),
        total: type('number').describe('Total number of thumbnails on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe("Information about this video's thumbnails."),
      playback: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('The DRM playback status connection for this video.'),
      recommendations: type(
        type({
          'options?': type('string[]').describe('An array of HTTP methods allowed on this URI.'),
          'uri?': type('string').describe('The API URI that resolves to the connection data.'),
        }),
      )
        .or('null')
        .describe('The recommendations for this video.'),
      related: type(
        type({
          'options?': type('string[]').describe('An array of HTTP methods allowed on this URI.'),
          'uri?': type('string').describe('The API URI that resolves to the connection data.'),
        }),
      )
        .or('null')
        .describe('Related content for this video.'),
      season: type({
        name: type('string').describe('The name of this season.'),
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe("Information about the video's season."),
      texttracks: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of text tracks on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe("Information about this video's text tracks."),
      trailer: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        resource_key: type('string').describe('The trailer connection resource key.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe("Information about this video's VOD trailer."),
      users_with_access: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of users on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe(
        'Information about the user privacy of this video, if the video privacy is `users`.',
      ),
      versions: type({
        'current_uri?': type('string').describe('The URI of the current version of the video.'),
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        'resource_key?': type('string').describe(
          'The resource key string of the current version of the video.',
        ),
        total: type('number').describe('The total number of versions on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the versions of this video.'),
    }).describe('A list of resource URIs related to the video.'),
    interactions: type({
      buy: type(
        type({
          currency: type('string | null').describe(
            "The currency code for the current user's region.",
          ),
          display_price: type('string | null').describe(
            'Formatted price to display to buy an On Demand video.',
          ),
          download: type("'available' | 'purchased' | 'restricted' | 'unavailable'").describe(
            "The user's download access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for download.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to download the video.\n * `unavailable` - The video isn't available for download.\n",
          ),
          drm: type('boolean').describe('Whether the video has DRM.'),
          link: type('string | null').describe('The URL to buy the On Demand video on Vimeo.'),
          price: type('number | null').describe(
            'The numeric value of the price for buying the On Demand video.',
          ),
          purchase_time: type('string | null').describe(
            'The time in ISO 8601 format when the On Demand video was purchased.',
          ),
          stream: type("'available' | 'purchased' | 'restricted' | 'unavailable'").describe(
            "The user's streaming access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for streaming.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to stream the video.\n * `unavailable` - The video isn't available for streaming\n",
          ),
          uri: type('string | null').describe('The product URI to purchase the On Demand video.'),
        }),
      )
        .or('null')
        .describe('The Buy interaction for a On Demand video.'),
      channel: type(
        type({
          options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
          uri: type('string').describe('The API URI that resolves to the connection data.'),
        }),
      )
        .or('null')
        .describe(
          'When a video is referenced by a channel URI, if the user is a moderator of the channel, include information about removing the video from the channel.',
        ),
      like: type({
        added: type('boolean').describe('Whether the user has liked the video.'),
        added_time: type('string').describe(
          'The time in ISO 8601 format when the user liked the video.',
        ),
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about whether the authenticated user has liked this video.'),
      rent: type(
        type({
          currency: type('string | null').describe(
            "The currency code for the current user's region.",
          ),
          display_price: type('string | null').describe(
            'Formatted price to display to rent an On Demand video.',
          ),
          drm: type('boolean').describe('Whether the video has DRM.'),
          expires_time: type('string | null').describe(
            'The time in ISO 8601 format when the rental period for the video expires.',
          ),
          link: type('string | null').describe('The URL to rent the On Demand video on Vimeo.'),
          price: type('number | null').describe(
            'The numeric value of the price for buying the On Demand video.',
          ),
          purchase_time: type('string | null').describe(
            'The time in ISO 8601 format when the On Demand video was rented.',
          ),
          stream: type("'available' | 'purchased' | 'restricted' | 'unavailable'").describe(
            "The user's streaming access to this On Demand video:\n\nOption descriptions:\n * `available` - The video is available for streaming.\n * `purchased` - The user has purchased the video.\n * `restricted` - The user isn't permitted to stream the video.\n * `unavailable` - The video isn't available for streaming.\n",
          ),
          uri: type('string | null').describe('The product URI to rent the On Demand video.'),
        }),
      )
        .or('null')
        .describe('The Rent interaction for an On Demand video.'),
      report: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        reason: type('string[]').describe('A list of valid reasons for reporting a video.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about where and how to report a video.'),
      'subscribe?': type(
        type({
          'drm?': type('boolean').describe('Whether the video has DRM.'),
          'expires_time?': type('string').describe(
            'The time in ISO 8601 format when the subscription expires.',
          ),
          'purchase_time?': type('string').describe(
            'The tine in ISO 8601 format when the subscription was purchased.',
          ),
          'stream?': type('string').describe('The stream type.'),
        }),
      )
        .or('null')
        .describe('Subscription information for an On Demand video.'),
      watched: type({
        added: type('boolean').describe('Whether the user has watched the video.'),
        added_time: type('string').describe(
          'The time in ISO 8601 format when the user watched the video.',
        ),
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe("Information about removing this video from the user's list of watched videos."),
      watchlater: type({
        added: type('boolean').describe(
          'Whether the user has added the video to their Watch later list.',
        ),
        added_time: type('string').describe(
          'The time in ISO 8601 format when the user added the video to their Watch Later list.',
        ),
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe(
        "Information about whether this video appears on the authenticated user's Watch Later list.",
      ),
    }).describe('A list of resource URIs related to the video.'),
  }).describe("The video's metadata."),
  modified_time: type('string').describe(
    'The time in ISO 8601 format when the video metadata was last modified.',
  ),
  name: type('string').describe("The video's title."),
  'parent_folder?': type(ProjectSchema)
    .or('null')
    .describe('Information about the folder that contains this video.'),
  'password?': type('string').describe(
    'The privacy-enabled password to watch this video. Only users can see their own video passwords. This data requires a bearer token with the `private` scope.',
  ),
  pictures: PictureSchema.describe('The active picture for this video.'),
  privacy: type({
    add: type('boolean').describe('Whether the video can be added to collections.'),
    comments: type("'anybody' | 'contacts' | 'nobody'").describe(
      'Who can comment on the video:\n\nOption descriptions:\n * `anybody` - Anyone can comment on the video.\n * `contacts` - Only contacts can comment on the video.\n * `nobody` - No one can comment on the video.\n',
    ),
    download: type('boolean').describe("The video's download permission setting."),
    embed: type("'private' | 'public'").describe(
      "The video's embed permission setting:\n\nOption descriptions:\n * `private` - The video is private.\n * `public` - Anyone can embed the video.\n",
    ),
    view: type(
      "'anybody' | 'contacts' | 'disable' | 'nobody' | 'password' | 'unlisted' | 'users'",
    ).describe(
      "The general privacy setting for the video:\n\nOption descriptions:\n * `anybody` - Anyone can view the video.\n * `contacts` - Only contacts can view the video.\n * `disable` - Hide from vimeo\n * `nobody` - No one besides the owner can view the video.\n * `password` - Anyone with the video's password can view the video.\n * `unlisted` - Not searchable from vimeo.com\n * `users` - Only people with a Vimeo account can view the video.\n",
    ),
  }).describe("The video's privacy setting."),
  release_time: type('string').describe('The time in ISO 8601 format when the video was released.'),
  resource_key: type('string').describe('The resource key string of the video.'),
  spatial: type({
    director_timeline: type(
      type({
        'pitch?': type('number').describe(
          'The director timeline pitch, from -90 (minimum) to 90 (maximum).',
        ),
        'roll?': type('number').describe('The director timeline roll.'),
        'time_code?': type('number').describe('The director timeline time code.'),
        'yaw?': type('number').describe(
          'The director timeline yaw, from 0 (minimum) to 360 (maximum).',
        ),
      }),
    )
      .array()
      .describe('360 director timeline.'),
    field_of_view: type('number | null').describe(
      'The 360 field of view, from 30 (minimum) to 90 (maximum). The default is 50.',
    ),
    projection: type(
      "'cubical' | 'cylindrical' | 'dome' | 'equirectangular' | 'pyramid' | null",
    ).describe(
      'The 360 spatial projection:\n\nOption descriptions:\n * `cubical` - The spatial projection is cubical.\n * `cylindrical` - The spatial projection is cylindrical.\n * `dome` - The spatial projection is dome-shaped.\n * `equirectangular` - The spatial projection is equirectangular.\n * `pyramid` - The spatial projection is pyramid-shaped.\n',
    ),
    stereo_format: type("'left-right' | 'mono' | 'top-bottom' | null").describe(
      'The 360 stereo format:\n\nOption descriptions:\n * `left-right` - The stereo format is left-right.\n * `mono` - The audio is monaural.\n * `top-bottom` - The stereo format is top-bottom.\n',
    ),
  }).describe('360 spatial data.'),
  stats: type({
    plays: type('number | null').describe(
      'The current total number of times that the video has been played.',
    ),
  }).describe('A collection of stats associated with this video.'),
  status: type(
    "'available' | 'quota_exceeded' | 'total_cap_exceeded' | 'transcode_starting' | 'transcoding' | 'transcoding_error' | 'unavailable' | 'uploading' | 'uploading_error' | null",
  ).describe(
    "The status code for the availability of the video. This field is deprecated in favor of `upload` and `transcode`.\n\nOption descriptions:\n * `available` - The video is available.\n * `quota_exceeded` - The user's quota is exceeded with this video.\n * `total_cap_exceeded` - The user has exceeded their total cap with this video.\n * `transcode_starting` - Transcoding is beginning for the video.\n * `transcoding` - Transcoding is underway for the video.\n * `transcoding_error` - There was an error in transcoding the video.\n * `unavailable` - The video is unavailable.\n * `uploading` - The video is being uploaded.\n * `uploading_error` - There was an error in uploading the video.\n",
  ),
  tags: type(TagSchema).array().describe('An array of all tags assigned to this video.'),
  transcode: type(
    type({
      'status?': type("'complete' | 'error' | 'in_progress'").describe(
        "Status code for this video's availability.",
      ),
    }),
  )
    .or('null')
    .describe('The transcode information for a video upload.'),
  type: type("'live' | 'stock' | 'video'").describe(
    'The type of the video.\n\nOption descriptions:\n * `live` - The video is or was a live event.\n * `stock` - The video is a Vimeo Stock video.\n * `video` - The video is a standard Vimeo video.\n',
  ),
  upload: type(
    type({
      'approach?': type("'post' | 'pull' | 'streaming' | 'tus'").describe(
        'The approach for uploading the video.',
      ),
      'complete_uri?': type('string').describe('The URI for completing the upload.'),
      'form?': type('string').describe(
        'The HTML form for uploading a video through the post approach.',
      ),
      'link?': type('string').describe(
        'The link of the video to capture through the pull approach.',
      ),
      'redirect_url?': type('string').describe('The redirect URL for the upload app.'),
      'size?': type('number').describe('The file size in bytes of the uploaded video.'),
      status: type("'complete' | 'error' | 'in_progress'").describe(
        'The status code for the availability of the uploaded video:\n\nOption descriptions:\n * `complete` - The upload is complete.\n * `error` - The upload ended with an error.\n * `in_progress` - The upload is underway.\n',
      ),
      'upload_link?': type('string').describe('The link for sending video file data.'),
    }),
  )
    .or('null')
    .describe('The upload information for this video.'),
  uri: type('string').describe("The video's canonical relative URI."),
  user: type(UserSchema).or('null').describe('The video owner.'),
  width: type('number').describe("The video's width in pixels."),
}).configure({ ref: 'video' })

export type Video = typeof VideoSchema.infer

export const GroupSchema = type({
  created_time: type('string').describe('The time in ISO 8601 format when the group was created.'),
  description: type('string | null').describe("The group's description."),
  link: type('string').describe('The link to the group.'),
  metadata: type({
    connections: type({
      users: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of users on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the members or moderators of this group.'),
      videos: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of videos on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the videos contained within this group.'),
    }).describe('A collection of information that is connected to this resource.'),
    interactions: type({
      join: type({
        added: type('boolean').describe(
          'Whether the authenticated user has followed this group. This data requires a bearer token with the `private` scope.',
        ),
        added_time: type('string | null').describe(
          'The time in ISO 8601 format when the user joined this group. This data requires a bearer token with the `private` scope.',
        ),
        title: type('string | null').describe(
          "The user's title, or the null value if not applicable. This data requires a bearer token with the `private` scope.",
        ),
        type: type("'member' | 'moderator' | null").describe(
          'Whether the authenticated user is a moderator or subscriber. This data requires a bearer token with the `private` scope.\n\nOption descriptions:\n * `member` - The authenticated user is a member.\n * `moderator` - The authenticated user is a moderator.\n',
        ),
        uri: type('string').describe(
          'The URI for following. PUT to this URI to follow, or DELETE to this URI to unfollow. This data requires a bearer token with the `private` scope.',
        ),
      }).describe(
        'An action indicating that someone has joined the group. This data requires a bearer token with the `private` scope.',
      ),
    }).describe(
      'User actions that have involved the group. This data requires a bearer token with the `private` scope.',
    ),
  }).describe('Metadata about the group.'),
  modified_time: type('string').describe(
    'The time in ISO 8601 format when the group was last modified.',
  ),
  name: type('string').describe("The group's display name."),
  pictures: PictureSchema.describe('The active picture for this group.'),
  privacy: type({
    comment: type("'all' | 'members'").describe(
      'Who can comment on the group:\n\nOption descriptions:\n * `all` - Anyone can comment on the group.\n * `members` - Only members can comment on the group.\n',
    ),
    invite: type("'all' | 'members'").describe(
      'Who can invite new members to the group:\n\nOption descriptions:\n * `all` - Anyone can invite new members to join.\n * `members` - Only group members can invite new members to join.\n',
    ),
    join: type("'anybody' | 'members'").describe(
      'Who can join the group:\n\nOption descriptions:\n * `anybody` - Anyone can join the group.\n * `members` - Only people with a Vimeo account can join the group.\n',
    ),
    videos: type("'all' | 'members'").describe(
      'Who can add videos to the group:\n\nOption descriptions:\n * `all` - Anyone can add videos to the group.\n * `members` - Only group members can add videos to the group.\n',
    ),
    view: type("'anybody' | 'members'").describe(
      'Who can view the group:\n\nOption descriptions:\n * `anybody` - Anyone can view the group.\n * `members` - Only group members can view the group.\n',
    ),
  }).describe("The group's privacy settings."),
  resource_key: type('string').describe('The resource key of the group.'),
  uri: type('string').describe('The canonical relative URI of this group.'),
  'user?': type(UserSchema).or('null').describe('The owner of the group.'),
}).configure({ ref: 'group' })

export type Group = typeof GroupSchema.infer

export const Activity31Schema = type({
  'category?': CategorySchema.describe(
    'The category that this event occurred for. This will be preset for only "category" activity types.',
  ),
  'channel?': ChannelSchema.describe(
    'The channel that this event occurred for. This will be present for only "channel" activity types.',
  ),
  clip: VideoSchema.describe('Video associated with ths activity.'),
  'group?': GroupSchema.describe(
    'The group that this event occurred for. This will be present for only "group" activity types.',
  ),
  metadata: type({
    connections: type({
      related: type(
        type({
          options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
          uri: type('string').describe('The API URI that resolves to the connection data.'),
        }),
      )
        .or('null')
        .describe('Related content for this activity.'),
    }).describe('A list of resource URIs related to the activity.'),
  }).describe("The activity's metadata."),
  'tag?': TagSchema.describe(
    'The tag that this event occurred for. This will be present for only "tag" activity types.',
  ),
  time: type('string').describe('Time that the event occurred.'),
  type: type(
    "'appearance' | 'category' | 'channel' | 'facebook_feed' | 'group' | 'like' | 'ondemand' | 'share' | 'tag' | 'twitter_timeline' | 'upload'",
  ).describe('Activity type'),
  'user?': UserSchema.describe(
    'The user that this event occurred for. This will be present for "like", "appearance", and "share" activity types.',
  ),
}).configure({ ref: 'activity-3-1' })

export type Activity31 = typeof Activity31Schema.infer

export const AlbumSchema = type({
  allow_continuous_play: type('boolean').describe('Whether an album should allow continuous play.'),
  allow_downloads: type('boolean').describe('Whether an album should allow downloads.'),
  allow_share: type('boolean').describe('Whether an album should allow sharing.'),
  autoplay: type('boolean').describe(
    "Whether to start playback of the next video in the album's embedded playlist immediately after the previous video finishes.",
  ),
  brand_color: type('string | null').describe(
    'Hexadecimal color code for the decorative color. For example, album videos use this color for player buttons.',
  ),
  created_time: type('string').describe('The time in ISO 8601 format that the album was created.'),
  custom_logo: type(PictureSchema).or('null').describe('The custom logo for this album.'),
  description: type('string | null').describe("A brief description of the album's content."),
  domain: type('string | null').describe('The custom domain a user has selected for their album.'),
  duration: type('number').describe(
    'The total duration in seconds of all the videos in the album.',
  ),
  embed: type({
    html: type('string | null').describe(
      "The responsive HTML code to embed the playlist on a website. This is present only when `privacy.view` isn't password and when the album has embeddable videos.",
    ),
  }).describe('Embed data for the album.'),
  embed_brand_color: type('boolean | null').describe(
    "Whether to show the album's custom brand color in the player of the album's embedded playlist.",
  ),
  embed_custom_logo: type('boolean | null').describe(
    "Whether to show the album's custom logo in the player of the album's embedded playlist.",
  ),
  hide_nav: type('boolean').describe(
    'Whether to hide the Vimeo navigation when viewing the album.',
  ),
  hide_vimeo_logo: type('boolean | null').describe(
    "Whether to hide the Vimeo logo in the player of the album's embedded playlist.",
  ),
  layout: type("'grid' | 'player'").describe("The album's layout preference"),
  link: type('string').describe('The URL to access the album.'),
  loop: type('boolean').describe(
    'Whether automatic playback will restart at the top of the embedded playlist after reaching the end of the last video in the playlist.',
  ),
  metadata: type({
    connections: type({
      videos: type({
        options: type('string[]').describe('An array of the HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of videos on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the videos that belong to this album.'),
    }).describe('A collection of information that is connected to this resource.'),
    interactions: type(
      type({
        add_custom_thumbnails: type({
          options: type('string[]').describe(
            'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
          ),
          uri: type('string').describe(
            'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
          ),
        }).describe(
          'An action indicating that the authenticated user is an admin of the album and may therefore add custom thumbnails. This data requires a bearer token with the `private` scope.',
        ),
        add_logos: type({
          options: type('string[]').describe(
            'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
          ),
          uri: type('string').describe(
            'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
          ),
        }).describe(
          'An action indicating that the authenticated user is an admin of the album and may therefore add custom logos. This data requires a bearer token with the `private` scope.',
        ),
        add_to: type(
          type({
            options: type('string[]').describe(
              'An array of HTTP methods permitted on this URI. This data requires a bearer token with the `private` scope.',
            ),
            uri: type('string').describe(
              'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
            ),
          }),
        )
          .or('null')
          .describe(
            'Information about adding or removing a video from the album. This data requires a bearer token with the `private` scope.',
          ),
        add_videos: type({
          options: type('string[]').describe(
            'An array of HTTP methods allowed on this URI. This data requires a bearer token with the `private` scope.',
          ),
          uri: type('string').describe(
            'The API URI that resolves to the connection data. This data requires a bearer token with the `private` scope.',
          ),
        }).describe(
          'An action indicating that the authenticated user is an admin of the album and may therefore add videos. This data requires a bearer token with the `private` scope.',
        ),
      }),
    )
      .or('null')
      .describe('A list of resource URIs related to the album.'),
  }).describe('Metadata about the album.'),
  modified_time: type('string').describe(
    'The time in ISO 8601 format when the album was last modified.',
  ),
  name: type('string').describe("The album's display name."),
  pictures: PictureSchema.describe(
    'The active image for the album; defaults to the thumbnail of the last video added to the album.',
  ),
  privacy: type({
    'password?': type('string').describe(
      'The privacy-enabled password to see this album. Present only when `privacy.view` is `password`.',
    ),
    view: type("'anybody' | 'embed_only' | 'password'").describe(
      'Who can view the album:\n\nOption descriptions:\n * `anybody` - Anyone can view the album.\n * `embed_only` - Only owner can see album, can be embedded off-site\n * `password` - Only those with the password can view the album.\n',
    ),
  }).describe('The privacy settings of the album.'),
  resource_key: type('string').describe('The album resource key.'),
  review_mode: type('boolean').describe('Whether album videos should use the review mode URL.'),
  share_link: type('string').describe('The URL to share the showcase.'),
  sort: type(
    "'added_first' | 'added_last' | 'alphabetical' | 'arranged' | 'comments' | 'likes' | 'newest' | 'oldest' | 'plays'",
  ).describe('Sort type of the album.'),
  theme: type("'dark' | 'standard'").describe("The album's color theme preference"),
  uri: type('string').describe("The album's URI."),
  url: type('string | null').describe('The custom Vimeo URL a user has selected for their album.'),
  use_custom_domain: type('boolean').describe(
    'Whether the user has opted in to use a custom domain for their album.',
  ),
  user: UserSchema.describe('The owner of the album.'),
  web_brand_color: type('boolean').describe(
    'Whether an album should show the brand color in the web layout.',
  ),
  web_custom_logo: type('boolean').describe(
    "Whether an album's custom logo should be shown in the web layout.",
  ),
}).configure({ ref: 'album' })

export type Album = typeof AlbumSchema.infer

export const ApiAppSchema = type({
  name: type('string').describe('The name of the API app.'),
  uri: type('string').describe('The canonical URI of the API app.'),
}).configure({ ref: 'api-app' })

export type ApiApp = typeof ApiAppSchema.infer

export const AuthSchema = type({
  access_token: type('string').describe('The access token string.'),
  app: ApiAppSchema.describe('The API application associated with the token.'),
  'expires_on?': type('string').describe('The date and time that the token expires.'),
  'refresh_token?': type('string').describe('The refresh token string.'),
  scope: type('string').describe('The scope or scopes that the token supports.'),
  token_type: type("'bearer'").describe(
    'The token type:\n\nOption descriptions:\n * `bearer` - The token is of the `bearer` type.\n',
  ),
  'user?': UserSchema.describe('The user associated with the token.'),
}).configure({ ref: 'auth' })

export type Auth = typeof AuthSchema.infer

export const AuthErrorSchema = type({
  error: type('string').describe('The name of the error.'),
  error_description: type('string').describe('The description of the error.'),
}).configure({ ref: 'auth-error' })

export type AuthError = typeof AuthErrorSchema.infer

export const CommentSchema = type({
  created_on: type('string').describe('The time in ISO 8601 format when the comment was posted.'),
  metadata: type({
    connections: type({
      replies: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of replies on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe("Information about this comment's replies."),
    }),
  }),
  resource_key: type('string').describe('The resource key string for the comment.'),
  text: type('string').describe('The content of the comment.'),
  type: type("'video'").describe(
    'The Vimeo content to which the comment relates:\n\nOption descriptions:\n * `video` - The comment is about a video.\n',
  ),
  uri: type('string').describe('The unique identifier to access the comment resource.'),
  user: type(UserSchema).or('null').describe('The user who posted the comment.'),
}).configure({ ref: 'comment' })

export type Comment = typeof CommentSchema.infer

export const ContentRatingSchema = type({
  code: type("'drugs' | 'language' | 'nudity' | 'safe' | 'unrated' | 'violence'").describe(
    'The code that uniquely identifies this content rating:\n\nOption descriptions:\n * `drugs` - Drug or alcohol use.\n * `language` - Profanity or sexually suggestive content.\n * `nudity` - Nudity.\n * `safe` - Suitable for all audiences.\n * `unrated` - No rating.\n * `violence` - Violent or graphic content.\n',
  ),
  name: type('string').describe('The description of this content rating.'),
  uri: type('string | null').describe('The canonical relative URI of the content rating.'),
}).configure({ ref: 'content-rating' })

export type ContentRating = typeof ContentRatingSchema.infer

export const CreativeCommonsSchema = type({
  code: type("'by' | 'by-nc' | 'by-nc-nd' | 'by-nc-sa' | 'by-nd' | 'by-sa' | 'cc0'").describe(
    'The code that uniquely identifies this Creative Commons license:\n\nOption descriptions:\n * `by` - Attribution\n * `by-nc` - Attribution Non-Commercial\n * `by-nc-nd` - Attribution Non-Commercial No Derivatives\n * `by-nc-sa` - Attribution Non-Commercial Share Alike\n * `by-nd` - Attribution No Derivatives\n * `by-sa` - Attribution Share Alike\n * `cc0` - Public Domain Dedication\n',
  ),
  name: type('string').describe('The description of this Creative Commons license.'),
  uri: type('string | null').describe(
    'The canonical relative URI of the Creative Commons license.',
  ),
}).configure({ ref: 'creative-commons' })

export type CreativeCommons = typeof CreativeCommonsSchema.infer

export const CreditSchema = type({
  name: type('string').describe('The name of the person credited.'),
  role: type('string').describe(
    'The character that this person portrayed, or the job that this person performed.',
  ),
  uri: type('string').describe('The unique identifier to access the credits resource.'),
  'user?': UserSchema.describe('The Vimeo user associated with this credit.'),
  'video?': VideoSchema.describe('The video associated with this credit.'),
}).configure({ ref: 'credit' })

export type Credit = typeof CreditSchema.infer

export const DomainSchema = type({
  allow_hd: type('boolean').describe('Whether to permit HD embeds on this domain.'),
  domain: type('string').describe('The domain name.'),
  uri: type('string').describe('The URI of the domain.'),
}).configure({ ref: 'domain' })

export type Domain = typeof DomainSchema.infer

export const EndpointSchema = type({
  methods: type('string[]').describe('All HTTP methods permitted on this endpoint.'),
  path: type('string').describe(
    'The path section of the URL, which, when appended to the API host `https:///api.vimeo.com`, builds a full API endpoint.',
  ),
}).configure({ ref: 'endpoint' })

export type Endpoint = typeof EndpointSchema.infer

export const ErrorSchema = type({
  developer_message: type('string').describe('The error message that developers receive.'),
  error: type('string').describe('The error message that non-developer users receive.'),
  error_code: type('number').describe('The error code.'),
  link: type('string').describe('A link to more information about the error.'),
}).configure({ ref: 'error' })

export type Error = typeof ErrorSchema.infer

export const LanguageSchema = type({
  code: type('string').describe('The code that represents this language.'),
  name: type('string').describe('The name of the language.'),
}).configure({ ref: 'language' })

export type Language = typeof LanguageSchema.infer

export const LegacyErrorSchema = type({
  error: type('string').describe('User-friendly error message'),
}).configure({ ref: 'legacy-error' })

export type LegacyError = typeof LegacyErrorSchema.infer

export const OnDemandGenreSchema = type({
  canonical: type('string').describe('The canonical name or URL slug of the genre.'),
  interactions: type({
    page: type({
      added: type('boolean').describe('Whether this On Demand genre was added.'),
      options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
      uri: type('string').describe('The URI to access the On Demand page.'),
    }).describe('Interactions for On Demand pages that are in this genre.'),
  }),
  link: type('string').describe('The Vimeo URL for this genre.'),
  metadata: type({
    connections: type({
      pages: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the On Demand pages related to this group.'),
    }).describe('A collection of information connected to this resource.'),
  }),
  name: type('string').describe('The descriptive name of the genre.'),
  uri: type('string').describe('The relative URI of the On Demand genre.'),
}).configure({ ref: 'on-demand-genre' })

export type OnDemandGenre = typeof OnDemandGenreSchema.infer

export const PurchaseInteractionSchema = type({
  'buy?': type(
    type({ 'drm?': type('boolean').describe('Whether the On Demand video for purchase has DRM.') }),
  )
    .or('null')
    .describe('Information on purchasing this video.'),
  'rent?': type(type({})).or('null').describe('Information on renting this video.'),
  'subscribe?': type(
    type({
      'drm?': type('boolean').describe('Whether the On Demand subscription has DRM.'),
      'expires_time?': type('string | null').describe(
        'The time in ISO 8601 format when the On Demand video will expire.',
      ),
      'link?': type('string | null').describe(
        'The URL to purchase this On Demand subscription on Vimeo.',
      ),
      'purchase_time?': type('string | null').describe(
        'The time in ISO 8601 format when the On Demand was purchased.',
      ),
      'stream?': type("'available' | 'purchased' | 'restricted' | 'unavailable'").describe(
        "The user's streaming access to this On Demand subscription:\n\nOption descriptions:\n * `available` - The On Demand subscription is available for streaming.\n * `purchased` - The On Demand subscription has been purchased.\n * `restricted` - Streaming for the On Demand subscription is restricted.\n * `unavailable` - The On Demand subscription is unavailable.\n",
      ),
      'uri?': type('string | null').describe("The On Demand subscription's product URI."),
    }),
  )
    .or('null')
    .describe('Information on subscribing to this video.'),
}).configure({ ref: 'purchase-interaction' })

export type PurchaseInteraction = typeof PurchaseInteractionSchema.infer

export const OnDemandPageSchema = type({
  background: type(PictureSchema)
    .or('null')
    .describe('The background image for the On Demand page on Vimeo.'),
  colors: type({
    primary: type('string').describe("The hexadecimal color code for the page's primary color."),
    secondary: type('string').describe(
      "The hexadecimal color code for the page's secondary color.",
    ),
  }).describe('The primary and secondary colors used for rendering this On Demand page.'),
  content_rating: type('string[]').describe("An array of the page's content ratings."),
  'created_time?': type('string').describe(
    'The time in ISO 8601 format when the page was created.',
  ),
  description: type('string | null').describe('The description of this On Demand page.'),
  domain_link: type('string | null').describe('The link to this page on its own domain.'),
  episodes: type({
    buy: type({
      active: type('boolean').describe(
        'Whether all the videos on this On Demand page can be purchased as a whole.',
      ),
      price: type('number | null').describe('The default price to buy an episode.'),
    }),
    rent: type({
      active: type('boolean').describe(
        'Whether all the videos on this On Demand page can be rented as a whole.',
      ),
      period: type(
        "'1 day' | '1 month' | '1 week' | '1 year' | '2 day' | '24 hour' | '3 day' | '3 month' | '30 day' | '48 hour' | '6 month' | '60 day' | '7 day' | '72 hour'",
      )
        .or('null')
        .describe(
          'The rental period for the video:\n\nOption descriptions:\n * `1 day` - The rental period is one day.\n * `1 month` - The rental period is one month.\n * `1 week` - The rental period is one week.\n * `1 year` - The rental period is one year.\n * `2 day` - The rental period is two days.\n * `24 hour` - The rental period is 24 hours.\n * `3 day` - The rental period is three days.\n * `3 month` - The rental period is three months.\n * `30 day` - The rental period is 30 days.\n * `48 hour` - The rental period is 48 hours.\n * `6 month` - The rental period is six months.\n * `60 day` - The rental period is 60 days.\n * `7 day` - The rental period is 7 days.\n * `72 hour` - The rental period is 72 hours.\n',
        ),
      price: type('number | null').describe('The default price to rent an episode.'),
    }),
  }).describe("Information about this On Demand page's episodes, if the page is for a series."),
  'film?': VideoSchema.describe("This On Demand page's film, if it is a film."),
  genres: type(OnDemandGenreSchema).array().describe('All the genres assigned to this page.'),
  link: type('string').describe('The link to the page on Vimeo.'),
  metadata: type({
    connections: type({
      metadata: type({
        connections: type({
          comments: type({
            options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
            total: type('number').describe('The total number of comments on this connection.'),
            uri: type('string').describe('The API URI that resolves to the connection data.'),
          }).describe('Information about the comments associated with this page.'),
          genres: type({
            options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
            total: type('number').describe('The total number of genres on this connection.'),
            uri: type('string').describe('The API URI that resolves to the connection data.'),
          }).describe('Information about the genres associated with this page.'),
          likes: type({
            options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
            total: type('number').describe('The total number of likes on this connection.'),
            uri: type('string').describe('The API URI that resolves to the connection data.'),
          }).describe('Information about the likes associated with this page.'),
          pictures: type({
            options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
            total: type('number').describe('The total number of pictures on this connection.'),
            uri: type('string').describe('The API URI that resolves to the connection data.'),
          }).describe('Information about the pictures associated with this page.'),
          seasons: type({
            options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
            total: type('number').describe('The total number of seasons on this connection.'),
            uri: type('string').describe('The API URI that resolves to the connection data.'),
          }).describe('Information about the seasons associated with this page.'),
          videos: type({
            extra_total: type('number').describe('The total number of extra videos.'),
            main_total: type('number').describe('The total number of main videos.'),
            options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
            total: type('number').describe('The total number of videos on this connection.'),
            uri: type('string').describe('The API URI that resolves to the connection data.'),
            viewable_total: type('number').describe('The total number of viewable videos.'),
          }).describe('Information about the videos associated with this page.'),
        }),
      }),
    }).describe(
      'A collection of information that is connected to this resource, including videos, genres, and pictures connections.',
    ),
    interactions: PurchaseInteractionSchema.describe("The user's available purchase interactions."),
  }).describe('Metadata about the On Demand page.'),
  'modified_time?': type('string').describe(
    'he time in ISO 8601 format when the page was last modified.',
  ),
  name: type('string').describe('A descriptive title of this On Demand page.'),
  pictures: type(PictureSchema).or('null').describe('The active poster for this On Demand page.'),
  preorder: type({
    active: type('boolean').describe('Whether this page is available for preorder.'),
    cancel_time: type('string').describe(
      'The time in ISO 8601 format when the preorder was cancelled.',
    ),
    publish_time: type('string').describe(
      'The time in ISO 8601 format when the preorder was released to the public.',
    ),
    time: type('string').describe('The time in ISO 8601 format when the preorder started.'),
  }),
  published: type({
    enabled: type('boolean').describe('Whether this On Demand page has been published.'),
    time: type('string').describe('The time in IS 8601 format when this page was published.'),
  }),
  rating: type('number | null').describe('The rating of this page.'),
  resource_key: type('string').describe('The VOD resource key.'),
  'sku?': type('string | null').describe('The creator-designated SKU for this On Demand page.'),
  subscription: type(
    type({
      active: type('boolean').describe('Whether this product is active.'),
      link: type('string | null').describe('The link to this product on Vimeo.'),
      'period?': type('string').describe("The product's rental period."),
      price: type({}).describe('The accepted currencies and respective pricing for this product.'),
    }),
  )
    .or('null')
    .describe('Information about subscribing to this On Demand page, if enabled.'),
  theme: type('string').describe('The graphical theme for this On Demand page.'),
  thumbnail: type(PictureSchema)
    .or('null')
    .describe('The thumbnail image for the On Demand page on Vimeo.'),
  trailer: type(VideoSchema).or('null').describe('The trailer for this On Demand page.'),
  type: type("'film' | 'series'").describe(
    'Whether this On Demand page is for a film or a series.\n\nOption descriptions:\n * `film` - The On Demand page is for a film.\n * `series` - The On Demand page is for a series.\n',
  ),
  uri: type('string').describe('The relative URI of the On Demand page.'),
  user: type(UserSchema).or('null').describe('The user who created this On Demand page.'),
}).configure({ ref: 'on-demand-page' })

export type OnDemandPage = typeof OnDemandPageSchema.infer

export const OnDemandPromotionSchema = type({
  access_type: type("'default' | 'vip'").describe(
    "The type of access that this promotion grants:\n\nOption descriptions:\n * `default` - Grants discounts on existing product offerings.\n * `vip` - Grants free access either to VOD content before it is released or to access types that aren't part of the existing product offerings.\n",
  ),
  discount_type: type("'dollars' | 'free' | 'percent'").describe(
    'The type of discount for which this promotion can be used.\n\nOption descriptions:\n * `dollars` - The discount is a certain fixed amount.\n * `free` - The discount is the full purchase price. VIP access promotions always use this discount type.\n * `percent` - The discount is a certain percentage of the full price.\n',
  ),
  download: type('boolean').describe(
    'Whether this promotion grants download access to On Demand content.',
  ),
  label: type('string | null').describe(
    'The prefix string for batch codes, or the null value for single codes.',
  ),
  metadata: type({
    connections: type({
      codes: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of uses on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the codes associated with this promotion.'),
    }).describe('A list of resource URIs related to the On Demand promotion.'),
  }).describe("The video's metadata."),
  percent_off: type('number').describe(
    'The percentage amount that is deducted from the product price.',
  ),
  product_type: type(
    "'any' | 'buy' | 'buy_episode' | 'rent' | 'rent_episode' | 'subscribe'",
  ).describe(
    'The type of product to which this promotion can be applied. Only `buy` and `rent` are available for the VIP access type:\n\nOption descriptions:\n * `any` - The promotion can be applied to any product.\n * `buy` - The promotion can be applied to a buyable single video.\n * `buy_episode` - The promotion can be applied to a buyable single episode.\n * `rent` - The promotion can be applied to a rentable single video.\n * `rent_episode` - The promotion can be applied to a rentable single episode.\n * `subscribe` - The promotion can be applied to a subscription.\n',
  ),
  stream_period: type(
    "'1_week' | '1_year' | '24_hour' | '30_days' | '3_month' | '48_hour' | '6_month' | '72_hour' | null",
  ).describe(
    'The amount of time that the user has access to the VOD content after redeeming a promo code.\n\nOption descriptions:\n * `1_week` - Access lasts for one week.\n * `1_year` - Access lasts for one year.\n * `24_hour` - Access lasts for 24 hours.\n * `30_days` - Access lasts for 30 days.\n * `3_month` - Access lasts for 3 months.\n * `48_hour` - Access lasts for 48 hours.\n * `6_month` - Access lasts for 6 months.\n * `72_hour` - Access lasts for 72 hours.\n',
  ),
  total: type('number').describe('The total amount of times that this promotion can be used.'),
  type: type("'batch' | 'batch_prefix' | 'single'").describe(
    'The way in which this promotion can generate promo codes:\n\nOption descriptions:\n * `batch` - Provides many unique promo codes that can only be used once each.\n * `batch_prefix` - Similar to `batch`, except that all codes have a similar prefix string. This mode is deprecated, yet it may still appear for some users.\n * `single` - Provides a single promo code with many uses.\n',
  ),
  uri: type('string').describe("The promotion's canonical relative URI."),
}).configure({ ref: 'on-demand-promotion' })

export type OnDemandPromotion = typeof OnDemandPromotionSchema.infer

export const OnDemandPromotionCodeSchema = type({
  code: type('string').describe('A promotion code that can be redeemed on Vimeo.'),
  link: type('string').describe('A link to redeem the promotion code instantly.'),
  max_uses: type('number').describe('The total amount of times this code can be used.'),
  uses: type('number').describe('The number of times that this code has been used.'),
}).configure({ ref: 'on-demand-promotion-code' })

export type OnDemandPromotionCode = typeof OnDemandPromotionCodeSchema.infer

export const OnDemandRegionSchema = type({
  country_code: type('string').describe('The ISO 3166-1 alpha-2 code for this country.'),
  country_name: type('string').describe('The descriptive name of this country.'),
  uri: type('string').describe("The region container's relative URI."),
}).configure({ ref: 'on-demand-region' })

export type OnDemandRegion = typeof OnDemandRegionSchema.infer

export const OnDemandSeasonSchema = type({
  description: type('string').describe('The description for this season.'),
  metadata: type({
    connections: type({
      videos: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of videos on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection ∂data.'),
      }).describe('The Videos connection.'),
    }),
  }),
  name: type('string').describe('The descriptive name of the season.'),
  position: type('number').describe(
    'The position of the season relative to other seasons in the series.',
  ),
  resource_key: type('string').describe('The unique identifier for this On Demand season.'),
  type: type('string').describe('The type of season.'),
  uri: type('string').describe("The season container's relative URI."),
  user: type(UserSchema).or('null').describe('The creator of this On Demand page.'),
}).configure({ ref: 'on-demand-season' })

export type OnDemandSeason = typeof OnDemandSeasonSchema.infer

export const OnDemandVideoSchema = type({
  buy: type(
    type({
      active: type('boolean').describe('Whether this On Demand video can be purchased.'),
      price: type({}).describe('A map of currency type to price.'),
      'purchased?': type('boolean').describe('Whether this On Demand video has been purchased.'),
    }),
  )
    .or('null')
    .describe('Information about purchasing this video.'),
  'description?': type('string').describe('Description of the On Demand video.'),
  'duration?': type('string').describe('The duration of the On Demand video.'),
  'episode?': type('number').describe('The episode number of the On Demand video.'),
  interactions: type({
    page: type({
      added: type('boolean').describe('Whether this On Demand page was added.'),
      options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
      uri: type('string').describe('The URI to access the On Demand page.'),
    }).describe(
      "Information about how the authenticated user can interact with the connection to the video's On Demand page.",
    ),
  }).describe(
    'An object containing information about how the authenticated user can interact with this On Demand page.',
  ),
  link: type('string').describe('The link to this video on Vimeo.'),
  metadata: type({
    connections: type({
      season: type({
        name: type('string').describe('The name of the season on this connection.'),
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about this season.'),
    }),
    interactions: type({
      likes: type({
        added: type('boolean').describe('Whether the user has liked this video.'),
        added_time: type('string').describe(
          'The time in ISO 8601 format when the user liked this video.',
        ),
        uri: type('string').describe('The URI for the user to like this video.'),
      }).describe("Information about the user's Like interactions with this video."),
      watchlater: type({
        added: type('boolean').describe(
          'Whether the user has added this video to their Watch Later queue.',
        ),
        added_time: type('string').describe(
          'The time in ISO 8601 format when the user added this video to their Watch Later queue.',
        ),
        uri: type('string').describe(
          'The URI for the user to add this video to their Watch Later queue.',
        ),
      }).describe("Information about the user's Watch Later interactions with this video."),
    }),
  }).describe('Metadata information about this video.'),
  'name?': type('string').describe('The title of the On Demand video.'),
  'options?': type('string[]').describe('An array of HTTP methods permitted on this URI.'),
  'pictures?': PictureSchema.describe('The active picture for this video.'),
  play_progress: type('number').describe(
    "The user's most recent play position in seconds for this video.",
  ),
  'position?': type('number').describe(
    'Describes the manual position of this video relative to the other videos owned by this On Demand page.',
  ),
  'release_date?': type('string').describe(
    'The time in ISO 8601 format when the On Demand video was created or published.',
  ),
  release_year: type('number | null').describe('The year that this On Demand video was released.'),
  rent: type(
    type({
      active: type('boolean').describe('Whether this On Demand video can be rented.'),
      price: type({}).describe('A map of currency type to price.'),
      'purchased?': type('boolean').describe('Whether this On Demand video has been rented.'),
    }),
  )
    .or('null')
    .describe('Information about renting this video.'),
  type: type("'extra' | 'main' | 'trailer'").describe(
    'The type of the On Demand video:\n\nOption descriptions:\n * `extra` - The On Demand video is an extra feature.\n * `main` - The On Demand video is a main feature.\n * `trailer` - The On Demand video is a trailer.\n',
  ),
  uri: type('string').describe("The video container's relative URI."),
  'user?': UserSchema.describe('The owner of the video.'),
}).configure({ ref: 'on-demand-video' })

export type OnDemandVideo = typeof OnDemandVideoSchema.infer

export const PlaySchema = type({
  'progressive?': type(
    type({
      created_time: type('string').describe(
        'The time in ISO 8601 format when this video file was created.',
      ),
      fps: type('number').describe('The FPS of the video file.'),
      height: type('number | null').describe('The height in pixels of the video.'),
      link: type('string').describe('The direct link to this video file.'),
      link_expiration_time: type('string').describe(
        'The time in ISO 8601 format when the link to this video file expires.',
      ),
      'log?': type({}).describe('The URLs for logging events.'),
      md5: type('string').describe('The MD5 hash of the video file.'),
      size: type('number | null').describe('The file size in bytes of this video.'),
      type: type("'source' | 'video/mp4' | 'video/webm' | 'vp6/x-video' | null").describe(
        'The type of the video file:\n\nOption descriptions:\n * `source` - The video is a source file.\n * `video/mp4` - The video is in MP4 format.\n * `video/webm` - The video is in WebM format.\n * `vp6/x-video` - The video is in VP6 format.\n',
      ),
      width: type('number | null').describe('The width in pixels of the video.'),
    }),
  )
    .array()
    .describe('Progressive files.'),
  status: type("'playable' | 'purchase_required' | 'restricted' | 'unavailable'").describe(
    'The play status of the video:\n\nOption descriptions:\n * `playable` - The video is playable.\n * `purchase_required` - The video must be purchased.\n * `restricted` - Playback for the video is restricted.\n * `unavailable` - The video is unavailable.\n',
  ),
}).configure({ ref: 'play' })

export type Play = typeof PlaySchema.infer

export const PortfolioSchema = type({
  created_time: type('string').describe(
    'The time in ISO 8601 format when the portfolio was created.',
  ),
  description: type('string | null').describe("The portfolio's description."),
  link: type('string').describe('The link to the portfolio.'),
  metadata: type({
    connections: type({
      videos: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of videos on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the videos contained within this portfolio.'),
    }).describe('A list of resource URIs related to the album.'),
  }).describe('Metadata about the album.'),
  modified_time: type('string').describe(
    "The time in ISO 8601 format when the portfolio's data was last modified.",
  ),
  name: type('string').describe('The display name of the portfolio.'),
  sort: type("'alphabetical' | 'clips' | 'modified' | 'recent'").describe(
    'The default video sort order for the portfolio:\n\nOption descriptions:\n * `alphabetical` - The default sort order is alphabetical by name.\n * `clips` - The default sort order is video creation date.\n * `modified` - The default sort order is the order in which the videos were modified.\n * `recent` - The default sort order is the order in which the videos were added.\n',
  ),
  uri: type('string').describe('The canonical relative URI of the portfolio.'),
}).configure({ ref: 'portfolio' })

export type Portfolio = typeof PortfolioSchema.infer

export const PresetsSchema = type({
  metadata: type({
    connections: type({
      videos: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of videos on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Information about the videos in this preset.'),
    }).describe('A list of resource URIs related to the album.'),
  }).describe('Metadata about the album.'),
  name: type('string').describe('The display name of the presets group.'),
  settings: type({
    buttons: type({
      embed: type('boolean').describe('Whether the preset includes Embed button settings.'),
      hd: type('boolean').describe('Whether the preset includes HD button settings.'),
      like: type('boolean').describe('Whether the preset includes Like button settings.'),
      share: type('boolean').describe('Whether the present includes Share button settings.'),
      vote: type('boolean').describe('Whether the preset includes Vote button settings.'),
      watchlater: type('boolean').describe(
        'Whether the preset includes Watch Later button settings.',
      ),
    }),
    logos: type({
      custom: type('boolean').describe('Whether the preset includes custom logo settings.'),
      sticky_custom: type('boolean').describe(
        'Whether the present includes sticky custom logo settings.',
      ),
      vimeo: type('boolean').describe('Whether the preset includes Vimeo logo settings.'),
    }),
    outro: type({
      'clips?': type('string | null').describe(
        'A comma-separated list of video URIs. Present only if the type is `uploaded_clips`.',
      ),
      'link?': type(
        type({
          'name?': type('string').describe('The name of the outro link.'),
          'url?': type('string').describe('The URL of the outro link.'),
        }),
      )
        .or('null')
        .describe('The outro link settings. Present only if the type is `link`.'),
      'text?': type('string | null').describe(
        'The outro text. Present only if the type is `text`.',
      ),
      type: type("'link' | 'no idea' | 'text' | 'uploaded_clips' | 'uploaded_videos'").describe(
        'The preset outro type:',
      ),
      'videos?': type('string | null').describe(
        'A comma-separated list of video URIs. Present only if type is `no idea`.',
      ),
    }),
  }).describe('The contents of the presets group.'),
  uri: type('string').describe('The canonical relative URI of the presets object.'),
  user: type(UserSchema).or('null').describe('The owner of the preset.'),
}).configure({ ref: 'presets' })

export type Presets = typeof PresetsSchema.infer

export const TextTrackSchema = type({
  active: type('boolean').describe('Whether this text track is active.'),
  hls_link: type('string').describe(
    'The read-only URL of the text track file, intended for use with HLS playback.',
  ),
  hls_link_expires_time: type('string').describe(
    'The time in ISO 8601 format when the read-only HLS playback text track file expires.',
  ),
  language: type('string | null').describe(
    'The language code for this text track. To see a full list, request\n`/languages?filter=texttrack`.',
  ),
  link: type('string').describe(
    'The read-only URL of the text track file. You can upload to this link when you create it for the first time.',
  ),
  link_expires_time: type('string').describe(
    'The time in ISO 8601 format when the text track link expires.',
  ),
  name: type('string | null').describe('The descriptive name of this text track.'),
  type: type("'captions' | 'subtitles' | null").describe(
    'The type of the text track:\n\nOption descriptions:\n * `captions` - The text track is for captions.\n * `subtitles` - The text track is for subtitles.\n',
  ),
  uri: type('string').describe('The relative URI of the text track.'),
}).configure({ ref: 'text-track' })

export type TextTrack = typeof TextTrackSchema.infer

export const UploadAttemptSchema = type({
  'clip?': VideoSchema.describe('The video to upload.'),
  'complete_uri?': type('string').describe('The completion URI of the upload.'),
  'form?': type('string').describe('The HTML upload form.'),
  ticket_id: type('string').describe('The ticket identifier string for the upload.'),
  upload_link: type('string').describe('The upload URL.'),
  uri: type('string').describe('The upload URI.'),
  user: UserSchema.describe('The owner of the uploaded video.'),
}).configure({ ref: 'upload-attempt' })

export type UploadAttempt = typeof UploadAttemptSchema.infer

export const VideoVersionsSchema = type({
  active: type('boolean').describe('Whether this video version is the currently active one.'),
  app: ApiAppSchema.describe('The API app associated with the video version.'),
  created_time: type('string').describe(
    'The time in ISO 8601 for when the video version was created.',
  ),
  duration: type('number | null').describe('The duration of the video version in seconds.'),
  filename: type('string').describe('The file name of the video version.'),
  filesize: type('number | null').describe('The size in byes of the video version file.'),
  metadata: type({
    connections: type({
      video: type({
        options: type('string[]').describe('An array of HTTP methods permitted on this URI.'),
        total: type('number').describe('The total number of videos on this connection.'),
        uri: type('string').describe('The API URI that resolves to the connection data.'),
      }).describe('Data from video associated with version'),
    }),
  }).describe("The video version's metadata."),
  modified_time: type('string').describe(
    'The time in ISO 8601 format when the video version was last modified.',
  ),
  play: PlaySchema.describe('The Play representation.'),
  upload: type(
    type({
      'approach?': type("'post' | 'pull' | 'streaming' | 'tus'").describe(
        'The approach for uploading the video.',
      ),
      'complete_uri?': type('string').describe('The URI for completing the upload.'),
      'form?': type('string').describe(
        'The HTML form for uploading a video through the post approach.',
      ),
      'link?': type('string').describe(
        'The link of the video to capture through the pull approach.',
      ),
      'redirect_url?': type('string').describe('The redirect URL for the upload app.'),
      'size?': type('number').describe('The file size in bytes of the uploaded video.'),
      status: type("'complete' | 'error' | 'in_progress'").describe(
        'The status code for the availability of the uploaded video:\n\nOption descriptions:\n * `complete` - The upload is complete.\n * `error` - The upload ended with an error.\n * `in_progress` - The upload is underway.\n',
      ),
      'upload_link?': type('string').describe('The link for sending video file data.'),
    }),
  )
    .or('null')
    .describe('The upload information for this version.'),
  upload_date: type('string | null').describe(
    'The time in ISO 8601 format when the video version was uploaded.',
  ),
  uri: type('string').describe("The version's canonical relative URI."),
  user: type(UserSchema).or('null').describe('The owner of the video version.'),
}).configure({ ref: 'video-versions' })

export type VideoVersions = typeof VideoVersionsSchema.infer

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
