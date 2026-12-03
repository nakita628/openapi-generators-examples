import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  DockerServiceConnectionRequestSchema,
  KubernetesServiceConnectionRequestSchema,
  OutpostRequestSchema,
  PatchedDockerServiceConnectionRequestSchema,
  PatchedKubernetesServiceConnectionRequestSchema,
  PatchedOutpostRequestSchema,
} from '../components'

export const outpostsHandler = new Hono()
  .get(
    '/outposts/instances/',
    tbValidator(
      'query',
      Type.Object({
        managed__icontains: Type.Optional(Type.String()),
        managed__iexact: Type.Optional(Type.String()),
        name__icontains: Type.Optional(Type.String()),
        name__iexact: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        providers__isnull: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        providers_by_pk: Type.Optional(
          Type.Array(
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
        ),
        search: Type.Optional(Type.String()),
        service_connection__name__icontains: Type.Optional(Type.String()),
        service_connection__name__iexact: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/outposts/instances/', tbValidator('json', OutpostRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/outposts/instances/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/outposts/instances/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', OutpostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outposts/instances/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/outposts/instances/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedOutpostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/instances/:uuid/health/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        managed__icontains: Type.Optional(Type.String()),
        managed__iexact: Type.Optional(Type.String()),
        name__icontains: Type.Optional(Type.String()),
        name__iexact: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        providers__isnull: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        providers_by_pk: Type.Optional(
          Type.Array(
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
        ),
        search: Type.Optional(Type.String()),
        service_connection__name__icontains: Type.Optional(Type.String()),
        service_connection__name__iexact: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/outposts/instances/:uuid/rebuild_permissions/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/instances/:uuid/used_by/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/outposts/instances/default_settings/', (c) => { throw new Error('Not implemented') })
  .get(
    '/outposts/ldap/',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/ldap/:id/check_access/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ app_slug: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/proxy/',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/radius/',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/radius/:id/check_access/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ app_slug: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/all/',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/all/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outposts/service_connections/all/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/all/:uuid/state/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/all/:uuid/used_by/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/outposts/service_connections/all/types/', (c) => { throw new Error('Not implemented') })
  .get(
    '/outposts/service_connections/docker/',
    tbValidator(
      'query',
      Type.Object({
        local: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
        tls_authentication: Type.Optional(Type.String({ format: 'uuid' })),
        tls_verification: Type.Optional(Type.String({ format: 'uuid' })),
        url: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/outposts/service_connections/docker/',
    tbValidator('json', DockerServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/docker/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/outposts/service_connections/docker/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DockerServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outposts/service_connections/docker/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/outposts/service_connections/docker/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedDockerServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/docker/:uuid/used_by/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/kubernetes/',
    tbValidator(
      'query',
      Type.Object({
        local: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/outposts/service_connections/kubernetes/',
    tbValidator('json', KubernetesServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/kubernetes/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/outposts/service_connections/kubernetes/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', KubernetesServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outposts/service_connections/kubernetes/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/outposts/service_connections/kubernetes/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedKubernetesServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/kubernetes/:uuid/used_by/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
