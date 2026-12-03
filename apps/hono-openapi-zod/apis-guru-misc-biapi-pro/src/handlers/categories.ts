import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CategorySchema, KeywordSchema } from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    describeRoute({
      description: 'Ressource to get all existing categories<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  categories: z.array(CategorySchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'categories',
        },
      },
      summary: 'Get all categories',
      tags: ['Banks'],
    }),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/keywords',
    describeRoute({
      description:
        'If the keyword already exists the keyword is not added. Used for the categorization of transactions.<br><br>Form params: - id_category (integer): a reference towards the category associated with the keyword - keyword (string): the searched keyword - income (bool): 1 if the associated category represents an income else 0 - priority (integer): sets the priority for the keyword, used when categorizing<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KeywordSchema) } },
          description: 'Successful POST on Keyword resource',
        },
      },
      summary: 'Add a new keyword associated with a category in the database.',
      tags: ['Banks'],
    }),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/keywords/:id_keyword',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KeywordSchema) } },
          description: 'Successful DELETE on Keyword resource',
        },
      },
      summary: 'Delete a particular key-value pair on a transaction.',
      tags: ['Banks'],
    }),
    validator(
      'param',
      z.object({
        id_keyword: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
