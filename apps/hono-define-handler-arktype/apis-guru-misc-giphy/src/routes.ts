import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ImageSchema = type({
  'frames?': type('string').describe('The number of frames in this GIF.'),
  'height?': type('string').describe('The height of this GIF in pixels.'),
  'mp4?': type('string').describe('The URL for this GIF in .MP4 format.'),
  'mp4_size?': type('string').describe(
    'The size in bytes of the .MP4 file corresponding to this GIF.',
  ),
  'size?': type('string').describe('The size of this GIF in bytes.'),
  'url?': type('string').describe('The publicly-accessible direct URL for this GIF.'),
  'webp?': type('string').describe('The URL for this GIF in .webp format.'),
  'webp_size?': type('string').describe(
    'The size in bytes of the .webp file corresponding to this GIF.',
  ),
  'width?': type('string').describe('The width of this GIF in pixels.'),
})

export type Image = typeof ImageSchema.infer

export const UserSchema = type({
  'avatar_url?': type('string').describe("The URL for this user's avatar image."),
  'banner_url?': type('string').describe(
    "The URL for the banner image that appears atop this user's profile page.",
  ),
  'display_name?': type('string').describe(
    'The display name associated with this user (contains formatting the base username might not).',
  ),
  'profile_url?': type('string').describe("The URL for this user's profile."),
  'twitter?': type('string').describe(
    'The Twitter username associated with this user, if applicable.',
  ),
  'username?': type('string').describe('The username associated with this user.'),
}).describe(
  "The User Object contains information about the user associated with a GIF and URLs to assets such as that user's avatar image, profile, and more.",
)

export type User = typeof UserSchema.infer

export const GifSchema = type({
  'bitly_url?': type('string').describe('The unique bit.ly URL for this GIF'),
  'content_url?': type('string').describe('Currently unused'),
  'create_datetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date this GIF was added to the GIPHY database.'),
  'embded_url?': type('string').describe('A URL used for embedding this GIF'),
  'featured_tags?': type(type('string').describe('Tag name'))
    .array()
    .describe(
      'An array of featured tags for this GIF (Note: Not available when using the Public Beta Key)\n',
    ),
  'id?': type('string').describe("This GIF's unique ID"),
  'images?': type({
    'downsized?': type(ImageSchema).and(
      type('unknown').describe('Data surrounding a version of this GIF downsized to be under 2mb.'),
    ),
    'downsized_large?': type(ImageSchema).and(
      type('unknown').describe('Data surrounding a version of this GIF downsized to be under 8mb.'),
    ),
    'downsized_medium?': type(ImageSchema).and(
      type('unknown').describe('Data surrounding a version of this GIF downsized to be under 5mb.'),
    ),
    'downsized_small?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding a version of this GIF downsized to be under 200kb.',
      ),
    ),
    'downsized_still?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding a static preview image of the downsized version of this GIF.',
      ),
    ),
    'fixed_height?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding versions of this GIF with a fixed height of 200 pixels. Good for mobile use.',
      ),
    ),
    'fixed_height_downsampled?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding versions of this GIF with a fixed height of 200 pixels and the number of frames reduced to 6.',
      ),
    ),
    'fixed_height_small?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding versions of this GIF with a fixed height of 100 pixels. Good for mobile keyboards.',
      ),
    ),
    'fixed_height_small_still?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding a static image of this GIF with a fixed height of 100 pixels.',
      ),
    ),
    'fixed_height_still?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding a static image of this GIF with a fixed height of 200 pixels.',
      ),
    ),
    'fixed_width?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding versions of this GIF with a fixed width of 200 pixels. Good for mobile use.',
      ),
    ),
    'fixed_width_downsampled?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding versions of this GIF with a fixed width of 200 pixels and the number of frames reduced to 6.',
      ),
    ),
    'fixed_width_small?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding versions of this GIF with a fixed width of 100 pixels. Good for mobile keyboards.',
      ),
    ),
    'fixed_width_small_still?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding a static image of this GIF with a fixed width of 100 pixels.',
      ),
    ),
    'fixed_width_still?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding a static image of this GIF with a fixed width of 200 pixels.',
      ),
    ),
    'looping?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding a version of this GIF set to loop for 15 seconds.',
      ),
    ),
    'original?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding the original version of this GIF. Good for desktop use.',
      ),
    ),
    'original_still?': type(ImageSchema).and(
      type('unknown').describe('Data surrounding a static preview image of the original GIF.'),
    ),
    'preview?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding a version of this GIF in .MP4 format limited to 50kb that displays the first 1-2 seconds of the GIF.',
      ),
    ),
    'preview_gif?': type(ImageSchema).and(
      type('unknown').describe(
        'Data surrounding a version of this GIF limited to 50kb that displays the first 1-2 seconds of the GIF.',
      ),
    ),
  }).describe('An object containing data for various available formats and sizes of this GIF.'),
  'import_datetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The creation or upload date from this GIF's source."),
  'rating?': type('string').describe(
    'The MPAA-style rating for this content. Examples include Y, G, PG, PG-13 and R',
  ),
  'slug?': type('string').describe("The unique slug used in this GIF's URL"),
  'source?': type('string').describe('The page on which this GIF was found'),
  'source_post_url?': type('string').describe(
    'The URL of the webpage on which this GIF was found.',
  ),
  'source_tld?': type('string').describe('The top level domain of the source URL.'),
  'tags?': type(type('string').describe('Tag name'))
    .array()
    .describe(
      'An array of tags for this GIF (Note: Not available when using the Public Beta Key)\n',
    ),
  'trending_datetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date on which this gif was marked trending, if applicable.'),
  'type?': type("'gif'").describe('Type of the gif. By default, this is almost always gif'),
  'update_datetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date on which this GIF was last updated.'),
  'url?': type('string').describe('The unique URL for this GIF'),
  'user?': UserSchema,
  'username?': type('string').describe('The username this GIF is attached to, if applicable'),
})

export type Gif = typeof GifSchema.infer

export const MetaSchema = type({
  'msg?': type('string').describe('HTTP Response Message'),
  'response_id?': type('string').describe('A unique ID paired with this response from the API.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'HTTP Response Code',
  ),
}).describe(
  'The Meta Object contains basic information regarding the request, whether it was successful, and the response given by the API.  Check `responses` to see a description of types of response codes the API might give you under different cirumstances.\n',
)

export type Meta = typeof MetaSchema.infer

export const PaginationSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items returned.',
  ),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Position in pagination.',
  ),
  'total_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items available.',
  ),
}).describe(
  'The Pagination Object contains information relating to the number of total results available as well as the number of results fetched and their relative positions.\n',
)

export type Pagination = typeof PaginationSchema.infer

export const GifIdParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const GifIdsParamsSchema = type('string')
export const LangParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const OffsetParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const QueryParamsSchema = type('string')
export const RatingParamsSchema = type('string')
export const TagParamsSchema = type('string')
export const TermParamsSchema = type('string')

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
  query: { '~standard': type({ 'ids?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'data?': type(GifSchema).array(),
      'meta?': MetaSchema,
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const getGifsRandomHandler = defineHandler({
  query: { '~standard': type({ 'tag?': 'string', 'rating?': 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': GifSchema, 'meta?': MetaSchema })['~standard'] },
})

export const getGifsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rating?': 'string',
      'lang?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(GifSchema).array(),
      'meta?': MetaSchema,
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const getGifsTranslateHandler = defineHandler({
  query: { '~standard': type({ s: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': GifSchema, 'meta?': MetaSchema })['~standard'] },
})

export const getGifsTrendingHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rating?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(GifSchema).array(),
      'meta?': MetaSchema,
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const getGifsGifIdHandler = defineHandler({
  param: {
    '~standard': type({
      gifId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': GifSchema, 'meta?': MetaSchema })['~standard'] },
})

export const getStickersRandomHandler = defineHandler({
  query: { '~standard': type({ 'tag?': 'string', 'rating?': 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': GifSchema, 'meta?': MetaSchema })['~standard'] },
})

export const getStickersSearchHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rating?': 'string',
      'lang?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(GifSchema).array(),
      'meta?': MetaSchema,
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})

export const getStickersTranslateHandler = defineHandler({
  query: { '~standard': type({ s: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': GifSchema, 'meta?': MetaSchema })['~standard'] },
})

export const getStickersTrendingHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rating?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(GifSchema).array(),
      'meta?': MetaSchema,
      'pagination?': PaginationSchema,
    })['~standard'],
  },
})
