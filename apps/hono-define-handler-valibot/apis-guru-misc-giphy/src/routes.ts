import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ImageSchema = v.partial(
  v.object({
    frames: v.pipe(
      v.string(),
      v.description('The number of frames in this GIF.'),
      v.metadata({ examples: ['15'] }),
    ),
    height: v.pipe(
      v.string(),
      v.description('The height of this GIF in pixels.'),
      v.metadata({ examples: ['200'] }),
    ),
    mp4: v.pipe(
      v.string(),
      v.description('The URL for this GIF in .MP4 format.'),
      v.metadata({ examples: ['https://media1.giphy.com/media/cZ7rmKfFYOvYI/giphy.mp4'] }),
    ),
    mp4_size: v.pipe(
      v.string(),
      v.description('The size in bytes of the .MP4 file corresponding to this GIF.'),
      v.metadata({ examples: ['25123'] }),
    ),
    size: v.pipe(
      v.string(),
      v.description('The size of this GIF in bytes.'),
      v.metadata({ examples: ['32381'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The publicly-accessible direct URL for this GIF.'),
      v.metadata({ examples: ['https://media1.giphy.com/media/cZ7rmKfFYOvYI/200.gif'] }),
    ),
    webp: v.pipe(
      v.string(),
      v.description('The URL for this GIF in .webp format.'),
      v.metadata({ examples: ['https://media1.giphy.com/media/cZ7rmKfFYOvYI/giphy.webp'] }),
    ),
    webp_size: v.pipe(
      v.string(),
      v.description('The size in bytes of the .webp file corresponding to this GIF.'),
      v.metadata({ examples: ['12321'] }),
    ),
    width: v.pipe(
      v.string(),
      v.description('The width of this GIF in pixels.'),
      v.metadata({ examples: ['320'] }),
    ),
  }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      avatar_url: v.pipe(
        v.string(),
        v.description("The URL for this user's avatar image."),
        v.metadata({
          examples: ['https://media1.giphy.com/avatars/election2016/XwYrZi5H87o6.gif'],
        }),
      ),
      banner_url: v.pipe(
        v.string(),
        v.description("The URL for the banner image that appears atop this user's profile page."),
        v.metadata({ examples: ['https://media4.giphy.com/avatars/cheezburger/XkuejOhoGLE6.jpg'] }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description(
          'The display name associated with this user (contains formatting the base username might not).',
        ),
        v.metadata({ examples: ['JoeCool4000'] }),
      ),
      profile_url: v.pipe(
        v.string(),
        v.description("The URL for this user's profile."),
        v.metadata({ examples: ['https://giphy.com/cheezburger/'] }),
      ),
      twitter: v.pipe(
        v.string(),
        v.description('The Twitter username associated with this user, if applicable.'),
        v.metadata({ examples: ['@joecool4000'] }),
      ),
      username: v.pipe(
        v.string(),
        v.description('The username associated with this user.'),
        v.metadata({ examples: ['joecool4000'] }),
      ),
    }),
  ),
  v.description(
    "The User Object contains information about the user associated with a GIF and URLs to assets such as that user's avatar image, profile, and more.",
  ),
)

export type User = v.InferOutput<typeof UserSchema>

export const GifSchema = v.object({
  bitly_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique bit.ly URL for this GIF'),
      v.metadata({ examples: ['http://gph.is/1gsWDcL'] }),
    ),
  ),
  content_url: v.optional(v.pipe(v.string(), v.description('Currently unused'))),
  create_datetime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date this GIF was added to the GIPHY database.'),
      v.metadata({ examples: ['2013-08-01 12:41:48'] }),
    ),
  ),
  embded_url: v.optional(
    v.pipe(
      v.string(),
      v.description('A URL used for embedding this GIF'),
      v.metadata({ examples: ['http://giphy.com/embed/YsTs5ltWtEhnq'] }),
    ),
  ),
  featured_tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.description('Tag name'))),
      v.description(
        'An array of featured tags for this GIF (Note: Not available when using the Public Beta Key)\n',
      ),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description("This GIF's unique ID"),
      v.metadata({ examples: ['YsTs5ltWtEhnq'] }),
    ),
  ),
  images: v.optional(
    v.pipe(
      v.partial(
        v.object({
          downsized: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description('Data surrounding a version of this GIF downsized to be under 2mb.'),
            ),
          ]),
          downsized_large: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description('Data surrounding a version of this GIF downsized to be under 8mb.'),
            ),
          ]),
          downsized_medium: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description('Data surrounding a version of this GIF downsized to be under 5mb.'),
            ),
          ]),
          downsized_small: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description('Data surrounding a version of this GIF downsized to be under 200kb.'),
            ),
          ]),
          downsized_still: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description(
                'Data surrounding a static preview image of the downsized version of this GIF.',
              ),
            ),
          ]),
          fixed_height: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description(
                'Data surrounding versions of this GIF with a fixed height of 200 pixels. Good for mobile use.',
              ),
            ),
          ]),
          fixed_height_downsampled: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description(
                'Data surrounding versions of this GIF with a fixed height of 200 pixels and the number of frames reduced to 6.',
              ),
            ),
          ]),
          fixed_height_small: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description(
                'Data surrounding versions of this GIF with a fixed height of 100 pixels. Good for mobile keyboards.',
              ),
            ),
          ]),
          fixed_height_small_still: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description(
                'Data surrounding a static image of this GIF with a fixed height of 100 pixels.',
              ),
            ),
          ]),
          fixed_height_still: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description(
                'Data surrounding a static image of this GIF with a fixed height of 200 pixels.',
              ),
            ),
          ]),
          fixed_width: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description(
                'Data surrounding versions of this GIF with a fixed width of 200 pixels. Good for mobile use.',
              ),
            ),
          ]),
          fixed_width_downsampled: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description(
                'Data surrounding versions of this GIF with a fixed width of 200 pixels and the number of frames reduced to 6.',
              ),
            ),
          ]),
          fixed_width_small: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description(
                'Data surrounding versions of this GIF with a fixed width of 100 pixels. Good for mobile keyboards.',
              ),
            ),
          ]),
          fixed_width_small_still: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description(
                'Data surrounding a static image of this GIF with a fixed width of 100 pixels.',
              ),
            ),
          ]),
          fixed_width_still: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description(
                'Data surrounding a static image of this GIF with a fixed width of 200 pixels.',
              ),
            ),
          ]),
          looping: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description('Data surrounding a version of this GIF set to loop for 15 seconds.'),
            ),
          ]),
          original: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description(
                'Data surrounding the original version of this GIF. Good for desktop use.',
              ),
            ),
          ]),
          original_still: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description('Data surrounding a static preview image of the original GIF.'),
            ),
          ]),
          preview: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description(
                'Data surrounding a version of this GIF in .MP4 format limited to 50kb that displays the first 1-2 seconds of the GIF.',
              ),
            ),
          ]),
          preview_gif: v.intersect([
            ImageSchema,
            v.pipe(
              v.any(),
              v.description(
                'Data surrounding a version of this GIF limited to 50kb that displays the first 1-2 seconds of the GIF.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'An object containing data for various available formats and sizes of this GIF.',
      ),
    ),
  ),
  import_datetime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The creation or upload date from this GIF's source."),
      v.metadata({ examples: ['2013-08-01 12:41:48'] }),
    ),
  ),
  rating: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The MPAA-style rating for this content. Examples include Y, G, PG, PG-13 and R',
      ),
      v.metadata({ examples: ['g'] }),
    ),
  ),
  slug: v.optional(
    v.pipe(
      v.string(),
      v.description("The unique slug used in this GIF's URL"),
      v.metadata({ examples: ['confused-flying-YsTs5ltWtEhnq'] }),
    ),
  ),
  source: v.optional(
    v.pipe(
      v.string(),
      v.description('The page on which this GIF was found'),
      v.metadata({
        examples: [
          'http://www.reddit.com/r/reactiongifs/comments/1xpyaa/superman_goes_to_hollywood/',
        ],
      }),
    ),
  ),
  source_post_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The URL of the webpage on which this GIF was found.'),
      v.metadata({ examples: ['http://cheezburger.com/5282328320'] }),
    ),
  ),
  source_tld: v.optional(
    v.pipe(
      v.string(),
      v.description('The top level domain of the source URL.'),
      v.metadata({ examples: ['cheezburger.com'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.description('Tag name'))),
      v.description(
        'An array of tags for this GIF (Note: Not available when using the Public Beta Key)\n',
      ),
    ),
  ),
  trending_datetime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date on which this gif was marked trending, if applicable.'),
      v.metadata({ examples: ['2013-08-01 12:41:48'] }),
    ),
  ),
  type: v.pipe(
    v.optional(v.literal('gif'), 'gif'),
    v.description('Type of the gif. By default, this is almost always gif'),
  ),
  update_datetime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date on which this GIF was last updated.'),
      v.metadata({ examples: ['2013-08-01 12:41:48'] }),
    ),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique URL for this GIF'),
      v.metadata({ examples: ['http://giphy.com/gifs/confused-flying-YsTs5ltWtEhnq'] }),
    ),
  ),
  user: v.optional(UserSchema),
  username: v.optional(
    v.pipe(
      v.string(),
      v.description('The username this GIF is attached to, if applicable'),
      v.metadata({ examples: ['JoeCool4000'] }),
    ),
  ),
})

export type Gif = v.InferOutput<typeof GifSchema>

export const MetaSchema = v.pipe(
  v.partial(
    v.object({
      msg: v.pipe(
        v.string(),
        v.description('HTTP Response Message'),
        v.metadata({ examples: ['OK'] }),
      ),
      response_id: v.pipe(
        v.string(),
        v.description('A unique ID paired with this response from the API.'),
        v.metadata({ examples: ['57eea03c72381f86e05c35d2'] }),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('HTTP Response Code'),
        v.metadata({ examples: [200] }),
      ),
    }),
  ),
  v.description(
    'The Meta Object contains basic information regarding the request, whether it was successful, and the response given by the API.  Check `responses` to see a description of types of response codes the API might give you under different cirumstances.\n',
  ),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const PaginationSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of items returned.'),
        v.metadata({ examples: [25] }),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Position in pagination.'),
        v.metadata({ examples: [75] }),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of items available.'),
        v.metadata({ examples: [250] }),
      ),
    }),
  ),
  v.description(
    'The Pagination Object contains information relating to the number of total results available as well as the number of results fetched and their relative positions.\n',
  ),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const GifIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)
export const GifIdsParamsSchema = v.string()
export const LangParamsSchema = v.string()
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    '25',
  ),
  v.metadata({ default: 25 }),
)
export const OffsetParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const QueryParamsSchema = v.string()
export const RatingParamsSchema = v.string()
export const TagParamsSchema = v.string()
export const TermParamsSchema = v.string()

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const BadRequestResponse = {
  description: 'Your request was formatted incorrectly or missing required parameters.',
}
export const ForbiddenResponse = {
  description:
    "You weren't authorized to make your request; most likely this indicates an issue with your API Key.",
}
export const NotFoundResponse = {
  description:
    'The particular GIF you are requesting was not found. This occurs, for example, if you request a GIF by an id that does not exist.',
}
export const TooManyRequestsResponse = {
  description:
    'Your API Key is making too many requests. Read about [requesting a Production Key](https://developers.giphy.com/docs/#access) to upgrade your API Key rate limits.\n',
}

export const getGifsHandler = defineHandler({
  query: v.partial(v.object({ ids: v.string() })),
  response: v.partial(
    v.object({ data: v.array(GifSchema), meta: MetaSchema, pagination: PaginationSchema }),
  ),
})

export const getGifsRandomHandler = defineHandler({
  query: v.partial(v.object({ tag: v.string(), rating: v.string() })),
  response: v.partial(v.object({ data: GifSchema, meta: MetaSchema })),
})

export const getGifsSearchHandler = defineHandler({
  query: v.object({
    q: v.string(),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    rating: v.optional(v.string()),
    lang: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({ data: v.array(GifSchema), meta: MetaSchema, pagination: PaginationSchema }),
  ),
})

export const getGifsTranslateHandler = defineHandler({
  query: v.object({ s: v.string() }),
  response: v.partial(v.object({ data: GifSchema, meta: MetaSchema })),
})

export const getGifsTrendingHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    rating: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({ data: v.array(GifSchema), meta: MetaSchema, pagination: PaginationSchema }),
  ),
})

export const getGifsGifIdHandler = defineHandler({
  param: v.object({
    gifId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.partial(v.object({ data: GifSchema, meta: MetaSchema })),
})

export const getStickersRandomHandler = defineHandler({
  query: v.partial(v.object({ tag: v.string(), rating: v.string() })),
  response: v.partial(v.object({ data: GifSchema, meta: MetaSchema })),
})

export const getStickersSearchHandler = defineHandler({
  query: v.object({
    q: v.string(),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    rating: v.optional(v.string()),
    lang: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({ data: v.array(GifSchema), meta: MetaSchema, pagination: PaginationSchema }),
  ),
})

export const getStickersTranslateHandler = defineHandler({
  query: v.object({ s: v.string() }),
  response: v.partial(v.object({ data: GifSchema, meta: MetaSchema })),
})

export const getStickersTrendingHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    rating: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({ data: v.array(GifSchema), meta: MetaSchema, pagination: PaginationSchema }),
  ),
})
