import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { WindowsHostingSchema, WindowsHostingDetailSchema } from '../components'

export const windowshostingsHandler = new Hono()
  .get(
    '/windowshostings',
    describeRoute({
      operationId: 'GetWindowsHostings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(WindowsHostingSchema).array()) } },
          description: 'Success',
          headers: {
            'X-Paging-Skipped': {
              description: 'The number of results that have been skipped.',
              schema: { type: 'integer' },
            },
            'X-Paging-Take': {
              description:
                'The number of items in the current take. The number might differ from the requested take. It represents the actual number of items returned in the response.',
              schema: { type: 'integer' },
            },
            'X-Paging-TotalResults': {
              description: 'The total number of results regardless of paging.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Overview of windows hostings',
      tags: ['Windows hostings'],
    }),
    validator(
      'query',
      type({
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The number of items to skip in the resultset.'),
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/windowshostings/:domainName',
    describeRoute({
      operationId: 'GetWindowsHosting',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WindowsHostingDetailSchema) } },
          description: 'Success',
        },
      },
      summary: 'Windows hosting detail',
      tags: ['Windows hostings'],
    }),
    validator('param', type({ domainName: 'string' })),
    validator(
      'query',
      type({ domain_name: type('string').describe('The Windows hosting domain name.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
