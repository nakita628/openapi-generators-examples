import { t } from 'elysia'

export const ImageSchema = t.Object({
  frames: t.Optional(t.String({ example: '15', description: 'The number of frames in this GIF.' })),
  height: t.Optional(
    t.String({ example: '200', description: 'The height of this GIF in pixels.' }),
  ),
  mp4: t.Optional(
    t.String({
      example: 'https://media1.giphy.com/media/cZ7rmKfFYOvYI/giphy.mp4',
      description: 'The URL for this GIF in .MP4 format.',
    }),
  ),
  mp4_size: t.Optional(
    t.String({
      example: '25123',
      description: 'The size in bytes of the .MP4 file corresponding to this GIF.',
    }),
  ),
  size: t.Optional(t.String({ example: '32381', description: 'The size of this GIF in bytes.' })),
  url: t.Optional(
    t.String({
      example: 'https://media1.giphy.com/media/cZ7rmKfFYOvYI/200.gif',
      description: 'The publicly-accessible direct URL for this GIF.',
    }),
  ),
  webp: t.Optional(
    t.String({
      example: 'https://media1.giphy.com/media/cZ7rmKfFYOvYI/giphy.webp',
      description: 'The URL for this GIF in .webp format.',
    }),
  ),
  webp_size: t.Optional(
    t.String({
      example: '12321',
      description: 'The size in bytes of the .webp file corresponding to this GIF.',
    }),
  ),
  width: t.Optional(t.String({ example: '320', description: 'The width of this GIF in pixels.' })),
})

export const UserSchema = t.Object(
  {
    avatar_url: t.Optional(
      t.String({
        example: 'https://media1.giphy.com/avatars/election2016/XwYrZi5H87o6.gif',
        description: "The URL for this user's avatar image.",
      }),
    ),
    banner_url: t.Optional(
      t.String({
        example: 'https://media4.giphy.com/avatars/cheezburger/XkuejOhoGLE6.jpg',
        description: "The URL for the banner image that appears atop this user's profile page.",
      }),
    ),
    display_name: t.Optional(
      t.String({
        example: 'JoeCool4000',
        description:
          'The display name associated with this user (contains formatting the base username might not).',
      }),
    ),
    profile_url: t.Optional(
      t.String({
        example: 'https://giphy.com/cheezburger/',
        description: "The URL for this user's profile.",
      }),
    ),
    twitter: t.Optional(
      t.String({
        example: '@joecool4000',
        description: 'The Twitter username associated with this user, if applicable.',
      }),
    ),
    username: t.Optional(
      t.String({ example: 'joecool4000', description: 'The username associated with this user.' }),
    ),
  },
  {
    description:
      "The User Object contains information about the user associated with a GIF and URLs to assets such as that user's avatar image, profile, and more.",
  },
)

export const GifSchema = t.Object({
  bitly_url: t.Optional(
    t.String({
      example: 'http://gph.is/1gsWDcL',
      description: 'The unique bit.ly URL for this GIF',
    }),
  ),
  content_url: t.Optional(t.String({ description: 'Currently unused' })),
  create_datetime: t.Optional(
    t.Date({
      example: '2013-08-01 12:41:48',
      description: 'The date this GIF was added to the GIPHY database.',
    }),
  ),
  embded_url: t.Optional(
    t.String({
      example: 'http://giphy.com/embed/YsTs5ltWtEhnq',
      description: 'A URL used for embedding this GIF',
    }),
  ),
  featured_tags: t.Optional(
    t.Array(t.String({ description: 'Tag name' }), {
      description:
        'An array of featured tags for this GIF (Note: Not available when using the Public Beta Key)\n',
    }),
  ),
  id: t.Optional(t.String({ example: 'YsTs5ltWtEhnq', description: "This GIF's unique ID" })),
  images: t.Optional(
    t.Object(
      {
        downsized: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        downsized_large: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        downsized_medium: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        downsized_small: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        downsized_still: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        fixed_height: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        fixed_height_downsampled: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        fixed_height_small: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        fixed_height_small_still: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        fixed_height_still: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        fixed_width: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        fixed_width_downsampled: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        fixed_width_small: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        fixed_width_small_still: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        fixed_width_still: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        looping: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        original: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        original_still: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        preview: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
        preview_gif: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
      },
      {
        description:
          'An object containing data for various available formats and sizes of this GIF.',
      },
    ),
  ),
  import_datetime: t.Optional(
    t.Date({
      example: '2013-08-01 12:41:48',
      description: "The creation or upload date from this GIF's source.",
    }),
  ),
  rating: t.Optional(
    t.String({
      example: 'g',
      description: 'The MPAA-style rating for this content. Examples include Y, G, PG, PG-13 and R',
    }),
  ),
  slug: t.Optional(
    t.String({
      example: 'confused-flying-YsTs5ltWtEhnq',
      description: "The unique slug used in this GIF's URL",
    }),
  ),
  source: t.Optional(
    t.String({
      example: 'http://www.reddit.com/r/reactiongifs/comments/1xpyaa/superman_goes_to_hollywood/',
      description: 'The page on which this GIF was found',
    }),
  ),
  source_post_url: t.Optional(
    t.String({
      example: 'http://cheezburger.com/5282328320',
      description: 'The URL of the webpage on which this GIF was found.',
    }),
  ),
  source_tld: t.Optional(
    t.String({
      example: 'cheezburger.com',
      description: 'The top level domain of the source URL.',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String({ description: 'Tag name' }), {
      description:
        'An array of tags for this GIF (Note: Not available when using the Public Beta Key)\n',
    }),
  ),
  trending_datetime: t.Optional(
    t.Date({
      example: '2013-08-01 12:41:48',
      description: 'The date on which this gif was marked trending, if applicable.',
    }),
  ),
  type: t.Optional(
    t.Literal('gif', {
      description: 'Type of the gif. By default, this is almost always gif',
      default: 'gif',
    }),
  ),
  update_datetime: t.Optional(
    t.Date({
      example: '2013-08-01 12:41:48',
      description: 'The date on which this GIF was last updated.',
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'http://giphy.com/gifs/confused-flying-YsTs5ltWtEhnq',
      description: 'The unique URL for this GIF',
    }),
  ),
  user: t.Optional(UserSchema),
  username: t.Optional(
    t.String({
      example: 'JoeCool4000',
      description: 'The username this GIF is attached to, if applicable',
    }),
  ),
})

export const MetaSchema = t.Object(
  {
    msg: t.Optional(t.String({ example: 'OK', description: 'HTTP Response Message' })),
    response_id: t.Optional(
      t.String({
        example: '57eea03c72381f86e05c35d2',
        description: 'A unique ID paired with this response from the API.',
      }),
    ),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'HTTP Response Code',
      }),
    ),
  },
  {
    description:
      'The Meta Object contains basic information regarding the request, whether it was successful, and the response given by the API.  Check `responses` to see a description of types of response codes the API might give you under different cirumstances.\n',
  },
)

export const PaginationSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 25,
        description: 'Total number of items returned.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 75,
        description: 'Position in pagination.',
      }),
    ),
    total_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 250,
        description: 'Total number of items available.',
      }),
    ),
  },
  {
    description:
      'The Pagination Object contains information relating to the number of total results available as well as the number of results fetched and their relative positions.\n',
  },
)
