import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateFqdnConnectionRequestSchema,
  UpdateFqdnConnectionRequestSchema,
  FqdnConnectionResponseResponse,
  ListFqdnConnectionsResponseResponse,
} from '../components'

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

export const fqdnConnectionsHandler = new Hono()
  .get(
    '/fqdn_connections',
    describeRoute({
      description: 'Returns a list of your FQDN connections.',
      operationId: 'listFqdnConnections',
      responses: {
        '200': ListFqdnConnectionsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List FQDN connections',
      tags: ['FQDN Connections'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'filter[connection_name][contains]': Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union(
              [Type.Literal('created_at'), Type.Literal('connection_name'), Type.Literal('active')],
              { examples: ['connection_name'], default: 'created_at' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fqdn_connections',
    describeRoute({
      description: 'Creates a FQDN connection.',
      operationId: 'createFqdnConnection',
      responses: { '201': FqdnConnectionResponseResponse, '422': { description: 'Bad request' } },
      summary: 'Create an FQDN connection',
      tags: ['FQDN Connections'],
    }),
    validator('json', toStandardSchemaV1(CreateFqdnConnectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fqdn_connections/:id',
    describeRoute({
      description: 'Retrieves the details of an existing FQDN connection.',
      operationId: 'retrieveFqdnConnection',
      responses: {
        '200': FqdnConnectionResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Retrieve an FQDN connection',
      tags: ['FQDN Connections'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fqdn_connections/:id',
    describeRoute({
      description: 'Deletes an FQDN connection.',
      operationId: 'deleteFqdnConnection',
      responses: {
        '200': FqdnConnectionResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Delete an FQDN connection',
      tags: ['FQDN Connections'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fqdn_connections/:id',
    describeRoute({
      description: 'Updates settings of an existing FQDN connection.',
      operationId: 'updateFqdnConnection',
      responses: {
        '200': FqdnConnectionResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Update an FQDN connection',
      tags: ['FQDN Connections'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateFqdnConnectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
