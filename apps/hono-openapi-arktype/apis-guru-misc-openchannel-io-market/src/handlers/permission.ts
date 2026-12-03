import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ appId: 'string' })),
    validator('query', type({ userId: 'string' })),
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
    validator('param', type({ appId: 'string' })),
    validator(
      'query',
      type({
        userId: 'string',
        'date?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ip?': 'string',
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
    validator('param', type({ appId: 'string' })),
    validator('query', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
