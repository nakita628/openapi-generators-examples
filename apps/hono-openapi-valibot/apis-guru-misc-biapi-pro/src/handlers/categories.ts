import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  categories: v.array(CategorySchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
      v.object({
        id_keyword: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
