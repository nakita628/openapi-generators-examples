import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateNexusEndpointRequestSchema,
  RegisterNamespaceRequestSchema,
  UpdateNamespaceRequestSchema,
  UpdateNexusEndpointRequestSchema,
} from '../components'

export const clusterHandler = new Hono()
  .get('/cluster', (c) => { throw new Error('Not implemented') })
  .get(
    '/cluster/namespaces',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
        'namespaceFilter.includeDeleted': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cluster/namespaces', tbValidator('json', RegisterNamespaceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/cluster/namespaces/:namespace',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        weakConsistency: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/namespaces/:namespace/search-attributes',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/namespaces/:namespace/update',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('json', UpdateNamespaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/nexus/endpoints',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/nexus/endpoints',
    tbValidator('json', CreateNexusEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/nexus/endpoints/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cluster/nexus/endpoints/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ version: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/nexus/endpoints/:id/update',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateNexusEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
