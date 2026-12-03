import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DeveloperSchema, DeveloperPagesSchema } from '../components'

export const developersHandler = new Hono()
  .get(
    '/developers',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(DeveloperPagesSchema) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of developers',
      tags: ['developers : Find and modify developers'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/developers/:developerId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - Developer is not found' },
        default: { content: { '*/*': { schema: resolver(DeveloperSchema) } }, description: 'OK' },
      },
      summary: 'Returns a single developer',
      tags: ['developers : Find and modify developers'],
    }),
    validator('param', v.object({ developerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/developers/:developerId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { content: { '*/*': { schema: resolver(DeveloperSchema) } }, description: 'OK' },
      },
      summary: "Updates the developer record or adds the developer if it doesn't exist",
      tags: ['developers : Find and modify developers'],
    }),
    validator('param', v.object({ developerId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          type: v.string(),
          email: v.string(),
          username: v.string(),
          name: v.string(),
          customData: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/developers/:developerId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - Developer is not found' },
        default: { description: 'OK' },
      },
      summary: 'Removes a single developer',
      tags: ['developers : Find and modify developers'],
    }),
    validator('param', v.object({ developerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/developers/:developerId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The developer is not found' },
        default: { content: { '*/*': { schema: resolver(DeveloperSchema) } }, description: 'OK' },
      },
      summary: 'Updates the developer fields',
      tags: ['developers : Find and modify developers'],
    }),
    validator('param', v.object({ developerId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          type: v.string(),
          email: v.string(),
          username: v.string(),
          name: v.string(),
          customData: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
