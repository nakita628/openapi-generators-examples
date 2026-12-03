import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        isDeleted: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories',
    sValidator(
      'json',
      z.object({
        deletedAt: z
          .string()
          .meta({
            description:
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
            examples: ['2017-05-12T12:30:00Z'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Unique Category ID as saved in the shop\n', examples: ['CAT123'] }),
        isDeleted: z
          .boolean()
          .meta({ description: "category deleted from the shop's database", examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
            examples: ['Electronics'],
          })
          .exactOptional(),
        updateEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Facilitate to update the existing category in the same request (updateEnabled = true)',
            examples: [false],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'URL to the category',
            examples: ['http://mydomain.com/category/electronics'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/batch',
    sValidator(
      'json',
      z.object({
        categories: z
          .array(
            z.object({
              deletedAt: z
                .string()
                .meta({
                  description:
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
                  examples: ['2017-05-12T12:30:00Z'],
                })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'Unique Category ID as saved in the shop\n',
                  examples: ['CAT123'],
                }),
              isDeleted: z
                .boolean()
                .meta({
                  description: "category deleted from the shop's database",
                  examples: [true],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
                  examples: ['Electronics'],
                })
                .exactOptional(),
              url: z
                .string()
                .meta({
                  description: 'URL to the category',
                  examples: ['http://mydomain.com/category/electronics'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'array of categories objects' }),
        updateEnabled: z
          .boolean()
          .meta({
            description:
              'Facilitate to update the existing categories in the same request (updateEnabled = true)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/categories/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
