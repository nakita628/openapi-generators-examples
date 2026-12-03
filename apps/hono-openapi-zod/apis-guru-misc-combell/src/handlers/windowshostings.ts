import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { WindowsHostingSchema, WindowsHostingDetailSchema } from '../components'

export const windowshostingsHandler = new Hono()
  .get(
    '/windowshostings',
    describeRoute({
      operationId: 'GetWindowsHostings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(WindowsHostingSchema)) } },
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
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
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
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'The Windows hosting domain name.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
