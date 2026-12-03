import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AnnotationLayerRestApiGetSchema,
  AnnotationLayerRestApiGetListSchema,
  AnnotationLayerRestApiPostSchema,
  AnnotationLayerRestApiPutSchema,
  AnnotationRestApiGetSchema,
  AnnotationRestApiGetListSchema,
  AnnotationRestApiPostSchema,
  AnnotationRestApiPutSchema,
  RelatedResponseSchemaSchema,
  _400Response,
  _401Response,
  _404Response,
  _422Response,
  _500Response,
} from '../components'

export const annotationLayerHandler = new Hono()
  .get(
    '/annotation_layer/',
    describeRoute({
      description:
        'Get a list of Annotation layers, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
                      v.array(AnnotationLayerRestApiGetListSchema),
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
      tags: ['Annotation Layers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/annotation_layer/',
    describeRoute({
      description: 'Create an Annotation layer',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ id: v.number(), result: AnnotationLayerRestApiPostSchema })),
              ),
            },
          },
          description: 'Annotation added',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Annotation Layers'],
    }),
    validator('json', AnnotationLayerRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/annotation_layer/',
    describeRoute({
      description: 'Deletes multiple annotation layers in a bulk operation.',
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
      tags: ['Annotation Layers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotation_layer/_info',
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
      tags: ['Annotation Layers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotation_layer/related/:column_name',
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
      tags: ['Annotation Layers'],
    }),
    validator('param', v.object({ column_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotation_layer/:pk',
    describeRoute({
      description: 'Get an Annotation layer',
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
                    result: AnnotationLayerRestApiGetSchema,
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
      tags: ['Annotation Layers'],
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
    '/annotation_layer/:pk',
    describeRoute({
      description: 'Update an Annotation layer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ id: v.number(), result: AnnotationLayerRestApiPutSchema })),
              ),
            },
          },
          description: 'Annotation changed',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Annotation Layers'],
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
    validator('json', AnnotationLayerRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/annotation_layer/:pk',
    describeRoute({
      description: 'Delete Annotation layer',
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
      tags: ['Annotation Layers'],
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
  .get(
    '/annotation_layer/:pk/annotation/',
    describeRoute({
      description:
        'Get a list of Annotation layers, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
                    ids: v.pipe(v.array(v.string()), v.description('A list of annotation ids')),
                    result: v.pipe(
                      v.array(AnnotationRestApiGetListSchema),
                      v.description('The result from the get list query'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Annotations',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Annotation Layers'],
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
  .post(
    '/annotation_layer/:pk/annotation/',
    describeRoute({
      description: 'Create an Annotation layer',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ id: v.number(), result: AnnotationRestApiPostSchema })),
              ),
            },
          },
          description: 'Annotation added',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Annotation Layers'],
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
    validator('json', AnnotationRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/annotation_layer/:pk/annotation/',
    describeRoute({
      description: 'Deletes multiple annotation in a bulk operation.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Annotations bulk delete',
        },
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Annotation Layers'],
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
  .get(
    '/annotation_layer/:pk/annotation/:annotation_id',
    describeRoute({
      description: 'Get an Annotation layer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('The item id')),
                    result: AnnotationRestApiGetSchema,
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
      tags: ['Annotation Layers'],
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
        annotation_id: v.pipe(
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
    '/annotation_layer/:pk/annotation/:annotation_id',
    describeRoute({
      description: 'Update an Annotation layer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ id: v.number(), result: AnnotationRestApiPutSchema })),
              ),
            },
          },
          description: 'Annotation changed',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Annotation Layers'],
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
        annotation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', AnnotationRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/annotation_layer/:pk/annotation/:annotation_id',
    describeRoute({
      description: 'Delete Annotation layer',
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
      tags: ['Annotation Layers'],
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
        annotation_id: v.pipe(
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
