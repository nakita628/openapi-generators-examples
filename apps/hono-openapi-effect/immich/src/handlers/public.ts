import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { PublicConfigDtoSchema } from '../components'

export const publicHandler = new Hono()
  .get(
    '/public/config',
    describeRoute({
      description: 'Retrieve the system configuration properties that are visible to everyone.',
      operationId: 'getPublicConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicConfigDtoSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Get the public configuration',
      tags: ['Config (public)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/config/defaults',
    describeRoute({
      description:
        'Retrieve the default value of the configuration properties that are visible to everyone.',
      operationId: 'getPublicConfigDefaults',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicConfigDtoSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Get the public configuration defaults',
      tags: ['Config (public)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
