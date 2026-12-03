import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const presetsHandler = new Hono()
  .get(
    '/presets',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/presets',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        collection: z
          .string()
          .meta({
            description: 'What collection this collection preset is used for.',
            examples: ['articles'],
          }),
        title: z
          .string()
          .meta({
            description:
              'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
            examples: ['Highly rated articles'],
          })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
            examples: [null],
          })
          .exactOptional(),
        search: z
          .string()
          .meta({ description: 'What the user searched for in search/filter in the header bar.' })
          .exactOptional(),
        filters: z
          .array(
            z.object({
              key: z
                .string()
                .meta({ examples: ['aHKLAakdVghzD'] })
                .exactOptional(),
              field: z
                .string()
                .meta({ examples: ['rating'] })
                .exactOptional(),
              operator: z
                .string()
                .meta({ examples: ['gte'] })
                .exactOptional(),
              value: z
                .int()
                .meta({ examples: [4.5] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        layout: z
          .string()
          .meta({ description: 'Name of the view type that is used.' })
          .exactOptional(),
        layout_query: z
          .string()
          .meta({
            description:
              "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
          })
          .exactOptional(),
        layout_options: z
          .string()
          .meta({
            description:
              'Options of the views. The properties in here are controlled by the layout.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/presets', (c) => { throw new Error('Not implemented') })
  .patch(
    '/presets',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        keys: z.array(z.string()).exactOptional(),
        data: z
          .object({
            collection: z
              .string()
              .meta({
                description: 'What collection this collection preset is used for.',
                examples: ['articles'],
              }),
            title: z
              .string()
              .meta({
                description:
                  'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
                examples: ['Highly rated articles'],
              })
              .exactOptional(),
            role: z
              .string()
              .meta({
                description:
                  'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
                examples: [null],
              })
              .exactOptional(),
            search: z
              .string()
              .meta({
                description: 'What the user searched for in search/filter in the header bar.',
              })
              .exactOptional(),
            filters: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ examples: ['aHKLAakdVghzD'] })
                    .exactOptional(),
                  field: z
                    .string()
                    .meta({ examples: ['rating'] })
                    .exactOptional(),
                  operator: z
                    .string()
                    .meta({ examples: ['gte'] })
                    .exactOptional(),
                  value: z
                    .int()
                    .meta({ examples: [4.5] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            layout: z
              .string()
              .meta({ description: 'Name of the view type that is used.' })
              .exactOptional(),
            layout_query: z
              .string()
              .meta({
                description:
                  "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
              })
              .exactOptional(),
            layout_options: z
              .string()
              .meta({
                description:
                  'Options of the views. The properties in here are controlled by the layout.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/presets/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/presets/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/presets/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        collection: z
          .string()
          .meta({
            description: 'What collection this collection preset is used for.',
            examples: ['articles'],
          }),
        title: z
          .string()
          .meta({
            description:
              'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
            examples: ['Highly rated articles'],
          })
          .exactOptional(),
        role: z
          .int()
          .meta({
            description:
              'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
          })
          .exactOptional(),
        search_query: z
          .string()
          .meta({ description: 'What the user searched for in search/filter in the header bar.' })
          .exactOptional(),
        filters: z
          .array(
            z.object({
              field: z
                .string()
                .meta({ examples: ['rating'] })
                .exactOptional(),
              operator: z
                .string()
                .meta({ examples: ['gte'] })
                .exactOptional(),
              value: z
                .int()
                .meta({ examples: [4.5] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        view_type: z
          .string()
          .meta({ description: 'Name of the view type that is used. Defaults to tabular.' })
          .exactOptional(),
        view_query: z
          .string()
          .meta({
            description:
              "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
          })
          .exactOptional(),
        view_options: z
          .string()
          .meta({
            description:
              'Options of the views. The properties in here are controlled by the layout.',
          })
          .exactOptional(),
        translation: z
          .object({})
          .meta({
            description:
              'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
