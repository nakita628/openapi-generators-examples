import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['US', 'CA', 'UK']),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['US', 'CA', 'UK']),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          csvfile: Schema.instanceOf(File).annotate({ description: 'csv file with filters' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
