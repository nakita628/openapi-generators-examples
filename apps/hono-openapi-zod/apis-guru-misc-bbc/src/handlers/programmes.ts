import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorModelSchema, NitroSchema } from '../components'

export const programmesHandler = new Hono().get(
  '/programmes',
  describeRoute({
    description:
      'Fetch metadata about Programmes (brands, series, episodes, clips). By applying different filter restrictions this feed can be used in many ways, for example to retrieve all series belonging to a brand, all the episodes and/or clips for a specific series, or any TLEO objects for a masterbrand. Other filters permit restricting to specific formats and/or genres, and you can request specific versions (for example Signed or Audio-Described). Parameters may be combined in any way suitable for your application.',
    operationId: 'listProgrammes',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(NitroSchema) },
          'application/xml': { schema: resolver(NitroSchema) },
        },
        description: 'Nitro response',
      },
      default: {
        content: {
          'application/json': { schema: resolver(ErrorModelSchema) },
          'application/xml': { schema: resolver(ErrorModelSchema) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'Start here for programmes metadata: Brands, Series, Episodes and Clips',
    tags: ['feeds'],
  }),
  validator(
    'query',
    z.object({
      sort: z
        .enum([
          'group_position',
          'pid',
          'position',
          'promotion',
          'release_date',
          'relevance',
          'scheduled_start',
          'strict_title',
          'title',
          'tree',
        ])
        .exactOptional(),
      sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
      mixin: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'alternate_images',
              'ancestor_titles',
              'availability',
              'available_simulcasts',
              'available_versions',
              'available_webcasts',
              'contributions',
              'duration',
              'genre_groupings',
              'genre_groups',
              'images',
              'is_embeddable',
              'previous_next',
              'programme_type',
              'related_links',
              'titles',
              'versions_availability',
            ]),
          ),
        )
        .exactOptional(),
      audio_described: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['true', 'false'])),
        )
        .exactOptional(),
      availability: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['available', 'pending'])),
        )
        .exactOptional(),
      availability_entity_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['episode', 'clip'])),
        )
        .exactOptional(),
      availability_from: z.iso.datetime({ offset: true }).exactOptional(),
      availability_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['ondemand', 'webcast', 'simulcast'])),
        )
        .exactOptional(),
      children_of: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          ),
        )
        .exactOptional(),
      descendants_of: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          ),
        )
        .exactOptional(),
      duration: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['short', 'medium', 'long'])),
        )
        .exactOptional(),
      entity_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['brand', 'series', 'episode', 'clip'])),
        )
        .exactOptional(),
      format: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      genre: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      group: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8)
        .exactOptional(),
      initial_letter: z.string().length(1).exactOptional(),
      initial_letter_end: z.string().length(1).exactOptional(),
      initial_letter_start: z.string().length(1).exactOptional(),
      initial_letter_strict: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().length(1)),
        )
        .exactOptional(),
      item: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          ),
        )
        .exactOptional(),
      master_brand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      media_set: z.string().exactOptional(),
      media_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['audio', 'audio_video'])),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(10)
        .exactOptional(),
      partner_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          ),
        )
        .exactOptional(),
      partner_pid: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8)
              .default('s0000001'),
          ),
        )
        .exactOptional(),
      payment_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['free', 'bbcstore', 'uscansvod'])),
        )
        .exactOptional(),
      people: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8)
        .exactOptional(),
      pid: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          ),
        )
        .exactOptional(),
      promoted_for: z.string().exactOptional(),
      q: z.string().exactOptional(),
      signed: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['exclusive', 'inclusive', 'exclude'])),
        )
        .exactOptional(),
      tag_name: z.string().exactOptional(),
      tag_scheme: z.string().exactOptional(),
      tleo: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['true', 'false'])),
        )
        .exactOptional(),
      version: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          ),
        )
        .exactOptional(),
      embargoed: z.enum(['include', 'exclude', 'only']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
