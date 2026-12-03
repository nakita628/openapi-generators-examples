import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({ api_key: v.optional(v.string()), country: v.picklist(['US', 'CA', 'UK']) }),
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
      v.object({ api_key: v.optional(v.string()), country: v.picklist(['US', 'CA', 'UK']) }),
    ),
    validator(
      'form',
      v.object({ csvfile: v.pipe(v.file(), v.description('csv file with filters')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
