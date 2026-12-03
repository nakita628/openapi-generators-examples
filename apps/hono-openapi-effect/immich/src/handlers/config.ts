import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { UserConfigDtoSchema } from '../components'

export const configHandler = new Hono()
  .get(
    '/config',
    describeRoute({
      description:
        'Retrieve the system configuration properties that are visible to logged in users.',
      operationId: 'getUserConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserConfigDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get the configuration with user visibility',
      tags: ['Config (user)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config/defaults',
    describeRoute({
      description:
        'Retrieve the default value of the configuration properties that are visible to logged in users.',
      operationId: 'getUserConfigDefaults',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserConfigDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get the default configuration with user visibility',
      tags: ['Config (user)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
