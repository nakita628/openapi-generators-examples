import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateCredentialConnectionRequestSchema,
  UpdateCredentialConnectionRequestSchema,
  CredentialConnectionResponseResponse,
  ListCredentialConnectionsResponseResponse,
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

export const credentialConnectionsHandler = new Hono()
  .get(
    '/credential_connections',
    describeRoute({
      description: 'Returns a list of your credential connections.',
      operationId: 'listCredentialConnections',
      responses: {
        '200': ListCredentialConnectionsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List credential connections',
      tags: ['Credential Connections'],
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
          'filter[outbound.outbound_voice_profile_id]': Type.Optional(
            Type.String({ examples: ['1293384261075731499'] }),
          ),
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
    '/credential_connections',
    describeRoute({
      description: 'Creates a credential connection.',
      operationId: 'createCredentialConnection',
      responses: {
        '201': CredentialConnectionResponseResponse,
        '422': { description: 'Bad request' },
      },
      summary: 'Create a credential connection',
      tags: ['Credential Connections'],
    }),
    validator('json', toStandardSchemaV1(CreateCredentialConnectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/credential_connections/:id',
    describeRoute({
      description: 'Retrieves the details of an existing credential connection.',
      operationId: 'retrieveCredentialConnection',
      responses: {
        '200': CredentialConnectionResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'Retrieve a credential connection',
      tags: ['Credential Connections'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/credential_connections/:id',
    describeRoute({
      description: 'Deletes an existing credential connection.',
      operationId: 'deleteCredentialConnection',
      responses: {
        '200': CredentialConnectionResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Delete a credential connection',
      tags: ['Credential Connections'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/credential_connections/:id',
    describeRoute({
      description: 'Updates settings of an existing credential connection.',
      operationId: 'updateCredentialConnection',
      responses: {
        '200': CredentialConnectionResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Update a credential connection',
      tags: ['Credential Connections'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateCredentialConnectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
