import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        '200': { content: { '*/*': { schema: resolver(ArticlesListSchema) } }, description: 'OK' },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator('param', v.object({ mediaTypeExtension: v.literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': { content: { '*/*': { schema: resolver(BlogListSchema) } }, description: 'OK' },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator('param', v.object({ mediaTypeExtension: v.literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/glossary:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': { content: { '*/*': { schema: resolver(GlossaryListSchema) } }, description: 'OK' },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator('param', v.object({ mediaTypeExtension: v.literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/questions:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': { content: { '*/*': { schema: resolver(QuestionsListSchema) } }, description: 'OK' },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator('param', v.object({ mediaTypeExtension: v.literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/states:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': { content: { '*/*': { schema: resolver(StatesListSchema) } }, description: 'OK' },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator('param', v.object({ mediaTypeExtension: v.literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/topics:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': { content: { '*/*': { schema: resolver(TopicsListSchema) } }, description: 'OK' },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator('param', v.object({ mediaTypeExtension: v.literal('.json') })),
    (c) => { throw new Error('Not implemented') },
  )
