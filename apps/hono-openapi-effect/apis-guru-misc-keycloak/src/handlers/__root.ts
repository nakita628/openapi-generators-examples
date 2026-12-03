import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { RealmRepresentationSchema, ServerInfoRepresentationSchema } from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServerInfoRepresentationSchema)),
            },
          },
          description: 'success',
        },
      },
      summary:
        'Get themes, social providers, auth providers, and event listeners available on this server',
      tags: ['Root'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Import a realm   Imports a realm from a full representation of that realm.',
      tags: ['Realms Admin'],
    }),
    validator('json', Schema.toStandardSchemaV1(RealmRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
