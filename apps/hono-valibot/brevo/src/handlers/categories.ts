import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(100n),
          ),
          '50',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.optional(v.string()),
        modifiedSince: v.optional(v.string()),
        createdSince: v.optional(v.string()),
        isDeleted: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories',
    sValidator(
      'json',
      v.object({
        deletedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
            ),
            v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('Unique Category ID as saved in the shop\n'),
          v.metadata({ examples: ['CAT123'] }),
        ),
        isDeleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description("category deleted from the shop's database"),
            v.metadata({ examples: [true] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
            ),
            v.metadata({ examples: ['Electronics'] }),
          ),
        ),
        updateEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Facilitate to update the existing category in the same request (updateEnabled = true)',
          ),
          v.metadata({ examples: [false] }),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('URL to the category'),
            v.metadata({ examples: ['http://mydomain.com/category/electronics'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/batch',
    sValidator(
      'json',
      v.object({
        categories: v.pipe(
          v.array(
            v.object({
              deletedAt: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
                  ),
                  v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('Unique Category ID as saved in the shop\n'),
                v.metadata({ examples: ['CAT123'] }),
              ),
              isDeleted: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description("category deleted from the shop's database"),
                  v.metadata({ examples: [true] }),
                ),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
                  ),
                  v.metadata({ examples: ['Electronics'] }),
                ),
              ),
              url: v.optional(
                v.pipe(
                  v.string(),
                  v.description('URL to the category'),
                  v.metadata({ examples: ['http://mydomain.com/category/electronics'] }),
                ),
              ),
            }),
          ),
          v.description('array of categories objects'),
        ),
        updateEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Facilitate to update the existing categories in the same request (updateEnabled = true)',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/categories/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
