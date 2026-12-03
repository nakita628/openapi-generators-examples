import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ConnectionSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(Type.Array(ConnectionSchema))),
              example:
                '[ { "id": "7cb59f93-2964-421d-bb5e-a0f7a4572a44", "tenantId": "fe79f7dd-b6d4-4a92-ba7b-538af6289c58", "tenantName": "Demo Company (NZ)", "tenantType": "ORGANISATION", "createdDateUtc": "2019-12-07T18:46:19.5165400", "updatedDateUtc": "2019-12-07T18:46:19.5187840" } ]',
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ authEventId: Type.Optional(Type.String({ format: 'uuid' })) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
