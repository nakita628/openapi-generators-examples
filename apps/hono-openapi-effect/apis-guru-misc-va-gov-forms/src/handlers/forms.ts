import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { FormShowSchema, FormsIndexSchema } from '../components'

export const formsHandler = new Hono()
  .get(
    '/forms',
    describeRoute({
      description:
        'Returns an index of all available VA forms. Optionally, pass a query parameter to filter forms by form number or title.',
      operationId: 'findForms',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Array(FormsIndexSchema) })),
              ),
            },
          },
          description: 'VA Forms index response',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Invalid authentication credentials'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['API rate limit exceeded'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Too many requests',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Returns all VA Forms and their last revision date',
      tags: ['Forms'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/:form_name',
    describeRoute({
      description: 'Returns a single form and the full revision history',
      operationId: 'findFormByFormName',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ data: FormShowSchema }))),
            },
          },
          description: 'VA Form Show response',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Invalid authentication credentials'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Form not found'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['API rate limit exceeded'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Too many requests',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Find form by form name',
      tags: ['Forms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ form_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
