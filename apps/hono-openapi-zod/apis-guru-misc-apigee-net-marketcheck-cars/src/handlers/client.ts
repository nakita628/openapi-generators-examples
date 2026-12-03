import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const clientHandler = new Hono()
  .get(
    '/client/configure/get',
    describeRoute({
      description: 'get client filters',
      operationId: 'get',
      responses: {
        '200': {
          content: {
            'text/csv': {
              examples: {
                response: {
                  value: 'rule_type,field,value,factor\nexclude,source,arnoldclark.com,',
                },
              },
            },
          },
          description: 'Successfully get client filters',
        },
      },
      summary: 'get client filters',
      tags: ['client filters'],
    }),
    validator(
      'query',
      z.object({ api_key: z.string().exactOptional(), country: z.enum(['US', 'CA', 'UK']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/client/configure/set',
    describeRoute({
      description: 'set client filters',
      operationId: 'set',
      responses: { '200': { description: 'Successfully set client filters' } },
      summary: 'set client filters',
      tags: ['client filters'],
    }),
    validator(
      'query',
      z.object({ api_key: z.string().exactOptional(), country: z.enum(['US', 'CA', 'UK']) }),
    ),
    validator(
      'form',
      z.object({ csvfile: z.file().meta({ description: 'csv file with filters' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
