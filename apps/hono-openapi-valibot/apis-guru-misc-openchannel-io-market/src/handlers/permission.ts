import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ appId: v.string() })),
    validator('query', v.object({ userId: v.string() })),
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
    validator('param', v.object({ appId: v.string() })),
    validator(
      'query',
      v.object({
        userId: v.string(),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        ip: v.optional(v.string()),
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
    validator('param', v.object({ appId: v.string() })),
    validator('query', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
