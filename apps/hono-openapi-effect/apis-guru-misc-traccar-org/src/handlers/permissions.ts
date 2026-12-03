import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PermissionSchema } from '../components'

export const permissionsHandler = new Hono()
  .post(
    '/permissions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PermissionSchema)) },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'No permission' },
      },
      summary: 'Link an Object to another Object',
      tags: ['Permissions'],
    }),
    validator('json', Schema.toStandardSchemaV1(PermissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permissions',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Unlink an Object from another Object',
      tags: ['Permissions'],
    }),
    validator('json', Schema.toStandardSchemaV1(PermissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
