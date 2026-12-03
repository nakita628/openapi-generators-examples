import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { WindowsHostingSchema, WindowsHostingDetailSchema } from '../components'

export const windowshostingsHandler = new Hono()
  .get(
    '/windowshostings',
    describeRoute({
      operationId: 'GetWindowsHostings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(WindowsHostingSchema)) } },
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
      v.partial(
        v.object({
          skip: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The number of items to skip in the resultset.'),
          ),
          take: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ domainName: v.string() })),
    validator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('The Windows hosting domain name.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
