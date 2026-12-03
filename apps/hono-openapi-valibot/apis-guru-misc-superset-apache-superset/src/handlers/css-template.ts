import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CssTemplateRestApiGetSchema,
  CssTemplateRestApiGetListSchema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  RelatedResponseSchemaSchema,
  _400Response,
  _401Response,
  _404Response,
  _422Response,
  _500Response,
} from '../components'

export const cssTemplateHandler = new Hono()
  .get(
    '/css_template/',
    describeRoute({
      description:
        'Get a list of CSS templates, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.number(),
                      v.description('The total record count on the backend'),
                    ),
                    description_columns: v.partial(
                      v.object({
                        column_name: v.pipe(
                          v.string(),
                          v.description(
                            'The description for the column name. Will be translated by babel',
                          ),
                          v.metadata({ examples: ['A Nice description for the column'] }),
                        ),
                      }),
                    ),
                    ids: v.pipe(
                      v.array(v.string()),
                      v.description("A list of item ids, useful when you don't know the column id"),
                    ),
                    label_columns: v.partial(
                      v.object({
                        column_name: v.pipe(
                          v.string(),
                          v.description(
                            'The label for the column name. Will be translated by babel',
                          ),
                          v.metadata({ examples: ['A Nice label for the column'] }),
                        ),
                      }),
                    ),
                    list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
                    list_title: v.pipe(
                      v.string(),
                      v.description('A title to render. Will be translated by babel'),
                      v.metadata({ examples: ['List Items'] }),
                    ),
                    order_columns: v.pipe(
                      v.array(v.string()),
                      v.description('A list of allowed columns to sort'),
                    ),
                    result: v.pipe(
                      v.array(CssTemplateRestApiGetListSchema),
                      v.description('The result from the get list query'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['CSS Templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/css_template/',
    describeRoute({
      description: 'Create a CSS template',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ id: v.string(), result: CssTemplateRestApiPostSchema })),
              ),
            },
          },
          description: 'Item inserted',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['CSS Templates'],
    }),
    validator('json', CssTemplateRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/css_template/',
    describeRoute({
      description: 'Deletes multiple css templates in a bulk operation.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'CSS templates bulk delete',
        },
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['CSS Templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/css_template/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    add_columns: v.object({}),
                    edit_columns: v.object({}),
                    filters: v.partial(
                      v.object({
                        column_name: v.array(
                          v.partial(
                            v.object({
                              name: v.pipe(
                                v.string(),
                                v.description('The filter name. Will be translated by babel'),
                              ),
                              operator: v.pipe(
                                v.string(),
                                v.description('The filter operation key to use on list filters'),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: v.pipe(
                      v.array(v.string()),
                      v.description('The user permissions for this API resource'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['CSS Templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/css_template/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelatedResponseSchemaSchema) } },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['CSS Templates'],
    }),
    validator('param', v.object({ column_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/css_template/:pk',
    describeRoute({
      description: 'Get a CSS template',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    description_columns: v.partial(
                      v.object({
                        column_name: v.pipe(
                          v.string(),
                          v.description(
                            'The description for the column name. Will be translated by babel',
                          ),
                          v.metadata({ examples: ['A Nice description for the column'] }),
                        ),
                      }),
                    ),
                    id: v.pipe(v.string(), v.description('The item id')),
                    label_columns: v.partial(
                      v.object({
                        column_name: v.pipe(
                          v.string(),
                          v.description(
                            'The label for the column name. Will be translated by babel',
                          ),
                          v.metadata({ examples: ['A Nice label for the column'] }),
                        ),
                      }),
                    ),
                    result: CssTemplateRestApiGetSchema,
                    show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
                    show_title: v.pipe(
                      v.string(),
                      v.description('A title to render. Will be translated by babel'),
                      v.metadata({ examples: ['Show Item Details'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['CSS Templates'],
    }),
    validator(
      'param',
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/css_template/:pk',
    describeRoute({
      description: 'Update a CSS template',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ result: CssTemplateRestApiPutSchema }))),
            },
          },
          description: 'Item changed',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['CSS Templates'],
    }),
    validator(
      'param',
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', CssTemplateRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/css_template/:pk',
    describeRoute({
      description: 'Delete CSS template',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Item deleted',
        },
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['CSS Templates'],
    }),
    validator(
      'param',
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
