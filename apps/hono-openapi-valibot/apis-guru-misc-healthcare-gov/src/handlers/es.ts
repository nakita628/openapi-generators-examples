import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/html': { schema: resolver(BlogPageSchema) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator('param', v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/glossary/:pageName:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { 'application/html': { schema: resolver(GlossaryPageSchema) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator('param', v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/question/:pageName:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': { content: { '*/*': { schema: resolver(QuestionPageSchema) } }, description: 'OK' },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator('param', v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/:pageName:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { 'application/html': { schema: resolver(PageSchema) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator('param', v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/:stateName:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': { content: { '*/*': { schema: resolver(StatePageSchema) } }, description: 'OK' },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator('param', v.object({ mediaTypeExtension: v.literal('.json'), stateName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
