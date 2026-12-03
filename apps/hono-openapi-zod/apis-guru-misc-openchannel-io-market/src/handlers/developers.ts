import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ developerId: z.string() })),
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
    validator('param', z.object({ developerId: z.string() })),
    validator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        email: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ developerId: z.string() })),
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
    validator('param', z.object({ developerId: z.string() })),
    validator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        email: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
