import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProjectSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api',
    describeRoute({
      description: 'Returns the swagger specification for the API.',
      responses: {
        '200': { description: 'Successful response' },
        default: { description: 'Object not found.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects/:id:.format',
    describeRoute({
      description: 'Returns information about a specific technology project.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ProjectSchema) },
            'application/xml': { schema: resolver(ProjectSchema) },
          },
          description: 'Successful response',
        },
        default: { description: 'Object not found.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        '.format': 'string',
      }),
    ),
    validator('query', type({ format: "'json' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects:.format',
    describeRoute({
      description: 'Returns a list of available technology project IDs.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'lastUpdated?': 'string',
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'id?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'lastUpdated?': 'string',
                }),
              ),
            },
          },
          description: 'Successful response',
        },
        default: { description: 'Object not found.' },
      },
    }),
    validator('param', type({ '.format': 'string' })),
    validator(
      'query',
      type({
        updatedSince: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        format: "'json' | 'xml'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
