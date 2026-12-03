import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BlogPageSchema,
  GlossaryPageSchema,
  PageSchema,
  QuestionPageSchema,
  StatePageSchema,
} from '../components'

export const esHandler = new Hono()
  .get(
    '/es/blog/:pageName:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: {
            'application/html': { schema: resolver(Schema.toStandardSchemaV1(BlogPageSchema)) },
          },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/glossary/:pageName:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: {
            'application/html': { schema: resolver(Schema.toStandardSchemaV1(GlossaryPageSchema)) },
          },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/question/:pageName:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(QuestionPageSchema)) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/:pageName:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: {
            'application/html': { schema: resolver(Schema.toStandardSchemaV1(PageSchema)) },
          },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/:stateName:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(StatePageSchema)) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), stateName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
