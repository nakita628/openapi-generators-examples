import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AccessSchema } from '../components'

export const permissionHandler = new Hono()
  .get(
    '/permission/apps/:appId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The access is not found' },
        default: { content: { '*/*': { schema: resolver(AccessSchema) } }, description: 'OK' },
      },
      summary: "Returns permission that allows the app to access this user's data",
      tags: ['permission : Add and remove permissions '],
    }),
    validator('param', z.object({ appId: z.string() })),
    validator('query', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permission/apps/:appId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - App not found' },
        default: { content: { '*/*': { schema: resolver(AccessSchema) } }, description: 'OK' },
      },
      summary: "Adds permission to allow the app to access this user's data",
      tags: ['permission : Add and remove permissions '],
    }),
    validator('param', z.object({ appId: z.string() })),
    validator(
      'query',
      z.object({
        userId: z.string(),
        date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        ip: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permission/apps/:appId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The access is not found' },
      },
      summary: "Removes permission that allows the app to access this user's data",
      tags: ['permission : Add and remove permissions '],
    }),
    validator('param', z.object({ appId: z.string() })),
    validator('query', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
