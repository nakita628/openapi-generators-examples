import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ContactdbSegmentsSchema, ContactdbSegmentsConditionsSchema } from '../components'

export const contactdbHandler = new Hono()
  .get(
    '/contactdb/custom_fields',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/custom_fields',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ name: z.string().exactOptional(), type: z.string().exactOptional() })
        .meta({ examples: [{ name: 'pet', type: 'text' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/custom_fields/:custom_field_id',
    sValidator(
      'param',
      z.object({
        custom_field_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/custom_fields/:custom_field_id',
    sValidator(
      'param',
      z.object({
        custom_field_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/lists',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/lists',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ name: z.string() }).meta({ examples: [{ name: 'your list name' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/lists',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.array(z.int()).meta({ examples: [[1, 2, 3, 4]] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/lists/:list_id',
    sValidator('param', z.object({ list_id: z.string() })),
    sValidator(
      'query',
      z.object({
        list_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/lists/:list_id',
    sValidator('param', z.object({ list_id: z.string() })),
    sValidator(
      'query',
      z.object({
        delete_contacts: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.any().nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contactdb/lists/:list_id',
    sValidator('param', z.object({ list_id: z.string() })),
    sValidator(
      'query',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ name: z.string().meta({ description: 'The new name for your list. ' }) })
        .meta({ examples: [{ name: 'newlistname' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/lists/:list_id/recipients',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/lists/:list_id/recipients',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.array(z.int()).meta({ examples: [['recipient_id1', 'recipient_id2']] })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/lists/:list_id/recipients/:recipient_id',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        recipient_id: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/lists/:list_id/recipients/:recipient_id',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        recipient_id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        recipient_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.any().nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/recipients',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .array(
          z.object({
            age: z.int().exactOptional(),
            email: z.email().meta({ description: 'The email address of the recipient.' }),
            first_name: z
              .string()
              .meta({ description: 'The first name of the recipient.' })
              .exactOptional(),
            last_name: z
              .string()
              .meta({ description: 'The last name of the recipient.' })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [
            [
              { age: 25, email: 'example@example.com', first_name: '', last_name: 'User' },
              { age: 25, email: 'example2@example.com', first_name: 'Example', last_name: 'User' },
            ],
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/recipients',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.array(z.string()).meta({ examples: [['recipient_id1', 'recipient_id2']] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contactdb/recipients',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .array(
          z.object({
            email: z.email(),
            first_name: z
              .string()
              .meta({
                description:
                  'The first name of the recipient. This is one of the default custom fields.',
              })
              .exactOptional(),
            last_name: z
              .string()
              .meta({
                description:
                  'The last name of the recipient. This is one of the default custom fields.',
              })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [[{ email: 'jones@example.com', first_name: 'Guy', last_name: 'Jones' }]],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/billable_count',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/count',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/search',
    sValidator('query', z.object({ '{field_name}': z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/recipients/search',
    sValidator(
      'json',
      z.object({ conditions: z.array(z.any()), list_id: z.int32() }).meta({
        examples: [
          {
            conditions: [
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
              { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
            ],
            list_id: -27497588,
          },
        ],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/:recipient_id',
    sValidator('param', z.object({ recipient_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/recipients/:recipient_id',
    sValidator('param', z.object({ recipient_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/:recipient_id/lists',
    sValidator('param', z.object({ recipient_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/reserved_fields',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/segments',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/segments',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', ContactdbSegmentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/segments/:segment_id',
    sValidator('param', z.object({ segment_id: z.string() })),
    sValidator(
      'query',
      z.object({
        segment_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/segments/:segment_id',
    sValidator('param', z.object({ segment_id: z.string() })),
    sValidator('query', z.object({ delete_contacts: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.any().nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contactdb/segments/:segment_id',
    sValidator('param', z.object({ segment_id: z.string() })),
    sValidator('query', z.object({ segment_id: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          conditions: z
            .array(ContactdbSegmentsConditionsSchema)
            .meta({ description: 'The conditions by which this segment should be created.' })
            .exactOptional(),
          list_id: z
            .number()
            .meta({ description: 'The list ID you would like this segment to be built from.' })
            .exactOptional(),
          name: z.string(),
        })
        .meta({
          examples: [
            {
              conditions: [{ and_or: '', field: 'last_name', operator: 'eq', value: 'Miller' }],
              list_id: 5,
              name: 'The Millers',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/segments/:segment_id/recipients',
    sValidator(
      'param',
      z.object({
        segment_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/status',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
