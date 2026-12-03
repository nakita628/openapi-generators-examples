import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '.format': v.string(),
      }),
    ),
    validator('query', v.object({ format: v.optional(v.picklist(['json', 'xml']), 'xml') })),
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
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    lastUpdated: v.string(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    lastUpdated: v.string(),
                  }),
                ),
              ),
            },
          },
          description: 'Successful response',
        },
        default: { description: 'Object not found.' },
      },
    }),
    validator('param', v.object({ '.format': v.string() })),
    validator(
      'query',
      v.object({
        updatedSince: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
