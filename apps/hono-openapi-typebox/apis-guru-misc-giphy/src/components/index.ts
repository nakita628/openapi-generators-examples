import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ImageSchema = Type.Object(
  {
    frames: Type.Optional(
      Type.String({ description: 'The number of frames in this GIF.', examples: ['15'] }),
    ),
    height: Type.Optional(
      Type.String({ description: 'The height of this GIF in pixels.', examples: ['200'] }),
    ),
    mp4: Type.Optional(
      Type.String({
        description: 'The URL for this GIF in .MP4 format.',
        examples: ['https://media1.giphy.com/media/cZ7rmKfFYOvYI/giphy.mp4'],
      }),
    ),
    mp4_size: Type.Optional(
      Type.String({
        description: 'The size in bytes of the .MP4 file corresponding to this GIF.',
        examples: ['25123'],
      }),
    ),
    size: Type.Optional(
      Type.String({ description: 'The size of this GIF in bytes.', examples: ['32381'] }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The publicly-accessible direct URL for this GIF.',
        examples: ['https://media1.giphy.com/media/cZ7rmKfFYOvYI/200.gif'],
      }),
    ),
    webp: Type.Optional(
      Type.String({
        description: 'The URL for this GIF in .webp format.',
        examples: ['https://media1.giphy.com/media/cZ7rmKfFYOvYI/giphy.webp'],
      }),
    ),
    webp_size: Type.Optional(
      Type.String({
        description: 'The size in bytes of the .webp file corresponding to this GIF.',
        examples: ['12321'],
      }),
    ),
    width: Type.Optional(
      Type.String({ description: 'The width of this GIF in pixels.', examples: ['320'] }),
    ),
  },
  { ref: 'Image' },
)

export type Image = Static<typeof ImageSchema>

export const UserSchema = Type.Object(
  {
    avatar_url: Type.Optional(
      Type.String({
        description: "The URL for this user's avatar image.",
        examples: ['https://media1.giphy.com/avatars/election2016/XwYrZi5H87o6.gif'],
      }),
    ),
    banner_url: Type.Optional(
      Type.String({
        description: "The URL for the banner image that appears atop this user's profile page.",
        examples: ['https://media4.giphy.com/avatars/cheezburger/XkuejOhoGLE6.jpg'],
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description:
          'The display name associated with this user (contains formatting the base username might not).',
        examples: ['JoeCool4000'],
      }),
    ),
    profile_url: Type.Optional(
      Type.String({
        description: "The URL for this user's profile.",
        examples: ['https://giphy.com/cheezburger/'],
      }),
    ),
    twitter: Type.Optional(
      Type.String({
        description: 'The Twitter username associated with this user, if applicable.',
        examples: ['@joecool4000'],
      }),
    ),
    username: Type.Optional(
      Type.String({
        description: 'The username associated with this user.',
        examples: ['joecool4000'],
      }),
    ),
  },
  {
    ref: 'User',
    description:
      "The User Object contains information about the user associated with a GIF and URLs to assets such as that user's avatar image, profile, and more.",
  },
)

export type User = Static<typeof UserSchema>

export const GifSchema = Type.Object(
  {
    bitly_url: Type.Optional(
      Type.String({
        description: 'The unique bit.ly URL for this GIF',
        examples: ['http://gph.is/1gsWDcL'],
      }),
    ),
    content_url: Type.Optional(Type.String({ description: 'Currently unused' })),
    create_datetime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date this GIF was added to the GIPHY database.',
        examples: ['2013-08-01 12:41:48'],
      }),
    ),
    embded_url: Type.Optional(
      Type.String({
        description: 'A URL used for embedding this GIF',
        examples: ['http://giphy.com/embed/YsTs5ltWtEhnq'],
      }),
    ),
    featured_tags: Type.Optional(
      Type.Array(Type.String({ description: 'Tag name' }), {
        description:
          'An array of featured tags for this GIF (Note: Not available when using the Public Beta Key)\n',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: "This GIF's unique ID", examples: ['YsTs5ltWtEhnq'] }),
    ),
    images: Type.Optional(
      Type.Object(
        {
          downsized: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description: 'Data surrounding a version of this GIF downsized to be under 2mb.',
              }),
            ]),
          ),
          downsized_large: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description: 'Data surrounding a version of this GIF downsized to be under 8mb.',
              }),
            ]),
          ),
          downsized_medium: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description: 'Data surrounding a version of this GIF downsized to be under 5mb.',
              }),
            ]),
          ),
          downsized_small: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description: 'Data surrounding a version of this GIF downsized to be under 200kb.',
              }),
            ]),
          ),
          downsized_still: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description:
                  'Data surrounding a static preview image of the downsized version of this GIF.',
              }),
            ]),
          ),
          fixed_height: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description:
                  'Data surrounding versions of this GIF with a fixed height of 200 pixels. Good for mobile use.',
              }),
            ]),
          ),
          fixed_height_downsampled: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description:
                  'Data surrounding versions of this GIF with a fixed height of 200 pixels and the number of frames reduced to 6.',
              }),
            ]),
          ),
          fixed_height_small: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description:
                  'Data surrounding versions of this GIF with a fixed height of 100 pixels. Good for mobile keyboards.',
              }),
            ]),
          ),
          fixed_height_small_still: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description:
                  'Data surrounding a static image of this GIF with a fixed height of 100 pixels.',
              }),
            ]),
          ),
          fixed_height_still: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description:
                  'Data surrounding a static image of this GIF with a fixed height of 200 pixels.',
              }),
            ]),
          ),
          fixed_width: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description:
                  'Data surrounding versions of this GIF with a fixed width of 200 pixels. Good for mobile use.',
              }),
            ]),
          ),
          fixed_width_downsampled: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description:
                  'Data surrounding versions of this GIF with a fixed width of 200 pixels and the number of frames reduced to 6.',
              }),
            ]),
          ),
          fixed_width_small: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description:
                  'Data surrounding versions of this GIF with a fixed width of 100 pixels. Good for mobile keyboards.',
              }),
            ]),
          ),
          fixed_width_small_still: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description:
                  'Data surrounding a static image of this GIF with a fixed width of 100 pixels.',
              }),
            ]),
          ),
          fixed_width_still: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description:
                  'Data surrounding a static image of this GIF with a fixed width of 200 pixels.',
              }),
            ]),
          ),
          looping: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description: 'Data surrounding a version of this GIF set to loop for 15 seconds.',
              }),
            ]),
          ),
          original: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description:
                  'Data surrounding the original version of this GIF. Good for desktop use.',
              }),
            ]),
          ),
          original_still: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description: 'Data surrounding a static preview image of the original GIF.',
              }),
            ]),
          ),
          preview: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description:
                  'Data surrounding a version of this GIF in .MP4 format limited to 50kb that displays the first 1-2 seconds of the GIF.',
              }),
            ]),
          ),
          preview_gif: Type.Optional(
            Type.Intersect([
              ImageSchema,
              Type.Any({
                description:
                  'Data surrounding a version of this GIF limited to 50kb that displays the first 1-2 seconds of the GIF.',
              }),
            ]),
          ),
        },
        {
          description:
            'An object containing data for various available formats and sizes of this GIF.',
        },
      ),
    ),
    import_datetime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "The creation or upload date from this GIF's source.",
        examples: ['2013-08-01 12:41:48'],
      }),
    ),
    rating: Type.Optional(
      Type.String({
        description:
          'The MPAA-style rating for this content. Examples include Y, G, PG, PG-13 and R',
        examples: ['g'],
      }),
    ),
    slug: Type.Optional(
      Type.String({
        description: "The unique slug used in this GIF's URL",
        examples: ['confused-flying-YsTs5ltWtEhnq'],
      }),
    ),
    source: Type.Optional(
      Type.String({
        description: 'The page on which this GIF was found',
        examples: [
          'http://www.reddit.com/r/reactiongifs/comments/1xpyaa/superman_goes_to_hollywood/',
        ],
      }),
    ),
    source_post_url: Type.Optional(
      Type.String({
        description: 'The URL of the webpage on which this GIF was found.',
        examples: ['http://cheezburger.com/5282328320'],
      }),
    ),
    source_tld: Type.Optional(
      Type.String({
        description: 'The top level domain of the source URL.',
        examples: ['cheezburger.com'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ description: 'Tag name' }), {
        description:
          'An array of tags for this GIF (Note: Not available when using the Public Beta Key)\n',
      }),
    ),
    trending_datetime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date on which this gif was marked trending, if applicable.',
        examples: ['2013-08-01 12:41:48'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('gif', {
        description: 'Type of the gif. By default, this is almost always gif',
        default: 'gif',
      }),
    ),
    update_datetime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date on which this GIF was last updated.',
        examples: ['2013-08-01 12:41:48'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The unique URL for this GIF',
        examples: ['http://giphy.com/gifs/confused-flying-YsTs5ltWtEhnq'],
      }),
    ),
    user: Type.Optional(UserSchema),
    username: Type.Optional(
      Type.String({
        description: 'The username this GIF is attached to, if applicable',
        examples: ['JoeCool4000'],
      }),
    ),
  },
  { ref: 'Gif' },
)

export type Gif = Static<typeof GifSchema>

export const MetaSchema = Type.Object(
  {
    msg: Type.Optional(Type.String({ description: 'HTTP Response Message', examples: ['OK'] })),
    response_id: Type.Optional(
      Type.String({
        description: 'A unique ID paired with this response from the API.',
        examples: ['57eea03c72381f86e05c35d2'],
      }),
    ),
    status: Type.Optional(Type.Integer({ description: 'HTTP Response Code', examples: [200] })),
  },
  {
    ref: 'Meta',
    description:
      'The Meta Object contains basic information regarding the request, whether it was successful, and the response given by the API.  Check `responses` to see a description of types of response codes the API might give you under different cirumstances.\n',
  },
)

export type Meta = Static<typeof MetaSchema>

export const PaginationSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ description: 'Total number of items returned.', examples: [25] }),
    ),
    offset: Type.Optional(Type.Integer({ description: 'Position in pagination.', examples: [75] })),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total number of items available.', examples: [250] }),
    ),
  },
  {
    ref: 'Pagination',
    description:
      'The Pagination Object contains information relating to the number of total results available as well as the number of results fetched and their relative positions.\n',
  },
)

export type Pagination = Static<typeof PaginationSchema>

export const GifIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const GifIdsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LangParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const QueryParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RatingParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TagParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TermParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
