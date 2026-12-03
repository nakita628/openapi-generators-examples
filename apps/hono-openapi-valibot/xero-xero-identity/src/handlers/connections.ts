import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ConnectionSchema } from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/Connections',
    describeRoute({
      security: [{ OAuth2: [] }],
      tags: ['identity'],
      description: 'Override the base server url that include version',
      operationId: 'getConnections',
      summary: 'Retrieves the connections for this user',
      responses: {
        '200': {
          description: 'Success - return response of type Connections array with 0 to n Connection',
          content: {
            'application/json': {
              schema: resolver(v.array(ConnectionSchema)),
              example:
                '[ { "id": "7cb59f93-2964-421d-bb5e-a0f7a4572a44", "tenantId": "fe79f7dd-b6d4-4a92-ba7b-538af6289c58", "tenantName": "Demo Company (NZ)", "tenantType": "ORGANISATION", "createdDateUtc": "2019-12-07T18:46:19.5165400", "updatedDateUtc": "2019-12-07T18:46:19.5187840" } ]',
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          authEventId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Connections/:id',
    describeRoute({
      security: [{ OAuth2: [] }],
      tags: ['identity'],
      description: 'Override the base server url that include version',
      operationId: 'deleteConnection',
      summary: 'Deletes a connection for this user (i.e. disconnect a tenant)',
      responses: {
        '204': { description: 'Success - connection has been deleted no content returned' },
        '404': { description: 'Resource not found' },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
