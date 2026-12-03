import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ImageSchema = z.object({
  frames: z
    .string()
    .meta({ description: 'The number of frames in this GIF.', examples: ['15'] })
    .exactOptional(),
  height: z
    .string()
    .meta({ description: 'The height of this GIF in pixels.', examples: ['200'] })
    .exactOptional(),
  mp4: z
    .string()
    .meta({
      description: 'The URL for this GIF in .MP4 format.',
      examples: ['https://media1.giphy.com/media/cZ7rmKfFYOvYI/giphy.mp4'],
    })
    .exactOptional(),
  mp4_size: z
    .string()
    .meta({
      description: 'The size in bytes of the .MP4 file corresponding to this GIF.',
      examples: ['25123'],
    })
    .exactOptional(),
  size: z
    .string()
    .meta({ description: 'The size of this GIF in bytes.', examples: ['32381'] })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'The publicly-accessible direct URL for this GIF.',
      examples: ['https://media1.giphy.com/media/cZ7rmKfFYOvYI/200.gif'],
    })
    .exactOptional(),
  webp: z
    .string()
    .meta({
      description: 'The URL for this GIF in .webp format.',
      examples: ['https://media1.giphy.com/media/cZ7rmKfFYOvYI/giphy.webp'],
    })
    .exactOptional(),
  webp_size: z
    .string()
    .meta({
      description: 'The size in bytes of the .webp file corresponding to this GIF.',
      examples: ['12321'],
    })
    .exactOptional(),
  width: z
    .string()
    .meta({ description: 'The width of this GIF in pixels.', examples: ['320'] })
    .exactOptional(),
})

export type Image = z.infer<typeof ImageSchema>

export const UserSchema = z
  .object({
    avatar_url: z
      .string()
      .meta({
        description: "The URL for this user's avatar image.",
        examples: ['https://media1.giphy.com/avatars/election2016/XwYrZi5H87o6.gif'],
      })
      .exactOptional(),
    banner_url: z
      .string()
      .meta({
        description: "The URL for the banner image that appears atop this user's profile page.",
        examples: ['https://media4.giphy.com/avatars/cheezburger/XkuejOhoGLE6.jpg'],
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({
        description:
          'The display name associated with this user (contains formatting the base username might not).',
        examples: ['JoeCool4000'],
      })
      .exactOptional(),
    profile_url: z
      .string()
      .meta({
        description: "The URL for this user's profile.",
        examples: ['https://giphy.com/cheezburger/'],
      })
      .exactOptional(),
    twitter: z
      .string()
      .meta({
        description: 'The Twitter username associated with this user, if applicable.',
        examples: ['@joecool4000'],
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'The username associated with this user.', examples: ['joecool4000'] })
      .exactOptional(),
  })
  .meta({
    description:
      "The User Object contains information about the user associated with a GIF and URLs to assets such as that user's avatar image, profile, and more.",
  })

export type User = z.infer<typeof UserSchema>

export const GifSchema = z.object({
  bitly_url: z
    .string()
    .meta({
      description: 'The unique bit.ly URL for this GIF',
      examples: ['http://gph.is/1gsWDcL'],
    })
    .exactOptional(),
  content_url: z.string().meta({ description: 'Currently unused' }).exactOptional(),
  create_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date this GIF was added to the GIPHY database.',
      examples: ['2013-08-01 12:41:48'],
    })
    .exactOptional(),
  embded_url: z
    .string()
    .meta({
      description: 'A URL used for embedding this GIF',
      examples: ['http://giphy.com/embed/YsTs5ltWtEhnq'],
    })
    .exactOptional(),
  featured_tags: z
    .array(z.string().meta({ description: 'Tag name' }))
    .meta({
      description:
        'An array of featured tags for this GIF (Note: Not available when using the Public Beta Key)\n',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: "This GIF's unique ID", examples: ['YsTs5ltWtEhnq'] })
    .exactOptional(),
  images: z
    .object({
      downsized: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description: 'Data surrounding a version of this GIF downsized to be under 2mb.',
            }),
        )
        .exactOptional(),
      downsized_large: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description: 'Data surrounding a version of this GIF downsized to be under 8mb.',
            }),
        )
        .exactOptional(),
      downsized_medium: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description: 'Data surrounding a version of this GIF downsized to be under 5mb.',
            }),
        )
        .exactOptional(),
      downsized_small: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description: 'Data surrounding a version of this GIF downsized to be under 200kb.',
            }),
        )
        .exactOptional(),
      downsized_still: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description:
                'Data surrounding a static preview image of the downsized version of this GIF.',
            }),
        )
        .exactOptional(),
      fixed_height: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description:
                'Data surrounding versions of this GIF with a fixed height of 200 pixels. Good for mobile use.',
            }),
        )
        .exactOptional(),
      fixed_height_downsampled: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description:
                'Data surrounding versions of this GIF with a fixed height of 200 pixels and the number of frames reduced to 6.',
            }),
        )
        .exactOptional(),
      fixed_height_small: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description:
                'Data surrounding versions of this GIF with a fixed height of 100 pixels. Good for mobile keyboards.',
            }),
        )
        .exactOptional(),
      fixed_height_small_still: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description:
                'Data surrounding a static image of this GIF with a fixed height of 100 pixels.',
            }),
        )
        .exactOptional(),
      fixed_height_still: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description:
                'Data surrounding a static image of this GIF with a fixed height of 200 pixels.',
            }),
        )
        .exactOptional(),
      fixed_width: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description:
                'Data surrounding versions of this GIF with a fixed width of 200 pixels. Good for mobile use.',
            }),
        )
        .exactOptional(),
      fixed_width_downsampled: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description:
                'Data surrounding versions of this GIF with a fixed width of 200 pixels and the number of frames reduced to 6.',
            }),
        )
        .exactOptional(),
      fixed_width_small: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description:
                'Data surrounding versions of this GIF with a fixed width of 100 pixels. Good for mobile keyboards.',
            }),
        )
        .exactOptional(),
      fixed_width_small_still: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description:
                'Data surrounding a static image of this GIF with a fixed width of 100 pixels.',
            }),
        )
        .exactOptional(),
      fixed_width_still: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description:
                'Data surrounding a static image of this GIF with a fixed width of 200 pixels.',
            }),
        )
        .exactOptional(),
      looping: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description: 'Data surrounding a version of this GIF set to loop for 15 seconds.',
            }),
        )
        .exactOptional(),
      original: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description:
                'Data surrounding the original version of this GIF. Good for desktop use.',
            }),
        )
        .exactOptional(),
      original_still: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({ description: 'Data surrounding a static preview image of the original GIF.' }),
        )
        .exactOptional(),
      preview: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description:
                'Data surrounding a version of this GIF in .MP4 format limited to 50kb that displays the first 1-2 seconds of the GIF.',
            }),
        )
        .exactOptional(),
      preview_gif: z
        .intersection(
          ImageSchema,
          z
            .any()
            .meta({
              description:
                'Data surrounding a version of this GIF limited to 50kb that displays the first 1-2 seconds of the GIF.',
            }),
        )
        .exactOptional(),
    })
    .meta({
      description: 'An object containing data for various available formats and sizes of this GIF.',
    })
    .exactOptional(),
  import_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description: "The creation or upload date from this GIF's source.",
      examples: ['2013-08-01 12:41:48'],
    })
    .exactOptional(),
  rating: z
    .string()
    .meta({
      description: 'The MPAA-style rating for this content. Examples include Y, G, PG, PG-13 and R',
      examples: ['g'],
    })
    .exactOptional(),
  slug: z
    .string()
    .meta({
      description: "The unique slug used in this GIF's URL",
      examples: ['confused-flying-YsTs5ltWtEhnq'],
    })
    .exactOptional(),
  source: z
    .string()
    .meta({
      description: 'The page on which this GIF was found',
      examples: [
        'http://www.reddit.com/r/reactiongifs/comments/1xpyaa/superman_goes_to_hollywood/',
      ],
    })
    .exactOptional(),
  source_post_url: z
    .string()
    .meta({
      description: 'The URL of the webpage on which this GIF was found.',
      examples: ['http://cheezburger.com/5282328320'],
    })
    .exactOptional(),
  source_tld: z
    .string()
    .meta({ description: 'The top level domain of the source URL.', examples: ['cheezburger.com'] })
    .exactOptional(),
  tags: z
    .array(z.string().meta({ description: 'Tag name' }))
    .meta({
      description:
        'An array of tags for this GIF (Note: Not available when using the Public Beta Key)\n',
    })
    .exactOptional(),
  trending_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date on which this gif was marked trending, if applicable.',
      examples: ['2013-08-01 12:41:48'],
    })
    .exactOptional(),
  type: z
    .literal('gif')
    .default('gif')
    .meta({ description: 'Type of the gif. By default, this is almost always gif' })
    .exactOptional(),
  update_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date on which this GIF was last updated.',
      examples: ['2013-08-01 12:41:48'],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'The unique URL for this GIF',
      examples: ['http://giphy.com/gifs/confused-flying-YsTs5ltWtEhnq'],
    })
    .exactOptional(),
  user: UserSchema.exactOptional(),
  username: z
    .string()
    .meta({
      description: 'The username this GIF is attached to, if applicable',
      examples: ['JoeCool4000'],
    })
    .exactOptional(),
})

export type Gif = z.infer<typeof GifSchema>

export const MetaSchema = z
  .object({
    msg: z
      .string()
      .meta({ description: 'HTTP Response Message', examples: ['OK'] })
      .exactOptional(),
    response_id: z
      .string()
      .meta({
        description: 'A unique ID paired with this response from the API.',
        examples: ['57eea03c72381f86e05c35d2'],
      })
      .exactOptional(),
    status: z
      .int32()
      .meta({ description: 'HTTP Response Code', examples: [200] })
      .exactOptional(),
  })
  .meta({
    description:
      'The Meta Object contains basic information regarding the request, whether it was successful, and the response given by the API.  Check `responses` to see a description of types of response codes the API might give you under different cirumstances.\n',
  })

export type Meta = z.infer<typeof MetaSchema>

export const PaginationSchema = z
  .object({
    count: z
      .int32()
      .meta({ description: 'Total number of items returned.', examples: [25] })
      .exactOptional(),
    offset: z
      .int32()
      .meta({ description: 'Position in pagination.', examples: [75] })
      .exactOptional(),
    total_count: z
      .int32()
      .meta({ description: 'Total number of items available.', examples: [250] })
      .exactOptional(),
  })
  .meta({
    description:
      'The Pagination Object contains information relating to the number of total results available as well as the number of results fetched and their relative positions.\n',
  })

export type Pagination = z.infer<typeof PaginationSchema>

export const GifIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32(),
)
export const GifIdsParamsSchema = z.string()
export const LangParamsSchema = z.string()
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  )
  .default(25)
export const OffsetParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  )
  .default(0)
export const QueryParamsSchema = z.string()
export const RatingParamsSchema = z.string()
export const TagParamsSchema = z.string()
export const TermParamsSchema = z.string()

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
  query: z.object({ ids: z.string().exactOptional() }),
  response: z.object({
    data: z.array(GifSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const getGifsRandomHandler = defineHandler({
  query: z.object({ tag: z.string().exactOptional(), rating: z.string().exactOptional() }),
  response: z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() }),
})

export const getGifsSearchHandler = defineHandler({
  query: z.object({
    q: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(25)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    rating: z.string().exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: z.object({
    data: z.array(GifSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const getGifsTranslateHandler = defineHandler({
  query: z.object({ s: z.string() }),
  response: z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() }),
})

export const getGifsTrendingHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(25)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    rating: z.string().exactOptional(),
  }),
  response: z.object({
    data: z.array(GifSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const getGifsGifIdHandler = defineHandler({
  param: z.object({
    gifId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() }),
})

export const getStickersRandomHandler = defineHandler({
  query: z.object({ tag: z.string().exactOptional(), rating: z.string().exactOptional() }),
  response: z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() }),
})

export const getStickersSearchHandler = defineHandler({
  query: z.object({
    q: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(25)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    rating: z.string().exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: z.object({
    data: z.array(GifSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})

export const getStickersTranslateHandler = defineHandler({
  query: z.object({ s: z.string() }),
  response: z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() }),
})

export const getStickersTrendingHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(25)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    rating: z.string().exactOptional(),
  }),
  response: z.object({
    data: z.array(GifSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  }),
})
