import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ServiceDTOSchema } from '../components'

export const servicesHandler = new Hono()
  .get(
    '/services/active',
    describeRoute({
      description: 'Returns active workflows list',
      operationId: 'getAllActive',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/services/active-v1.json#responseBody',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ServiceDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns active services list',
      tags: ['Dictionaries'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ nameEquals: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/all',
    describeRoute({
      description: 'Returns workflows list. Both active and not active ones.',
      operationId: 'getAll_3',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/services/all-v1.json#responseBody',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ServiceDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns services list',
      tags: ['Dictionaries'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ nameEquals: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
