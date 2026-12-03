import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ArticlesListSchema,
  BlogListSchema,
  GlossaryListSchema,
  QuestionsListSchema,
  StatesListSchema,
  TopicsListSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/articles:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ArticlesListSchema)) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(BlogListSchema)) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/glossary:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(GlossaryListSchema)) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/questions:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(QuestionsListSchema)) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/states:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(StatesListSchema)) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/topics:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TopicsListSchema)) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
