import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        managed__icontains: z.string().exactOptional(),
        managed__iexact: z.string().exactOptional(),
        name__icontains: z.string().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        providers__isnull: z.stringbool().exactOptional(),
        providers_by_pk: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        service_connection__name__icontains: z.string().exactOptional(),
        service_connection__name__iexact: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/outposts/instances/', sValidator('json', OutpostRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/outposts/instances/:uuid/', sValidator('param', z.object({ uuid: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/outposts/instances/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', OutpostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outposts/instances/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/outposts/instances/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', PatchedOutpostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/instances/:uuid/health/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator(
      'query',
      z.object({
        managed__icontains: z.string().exactOptional(),
        managed__iexact: z.string().exactOptional(),
        name__icontains: z.string().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        providers__isnull: z.stringbool().exactOptional(),
        providers_by_pk: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        service_connection__name__icontains: z.string().exactOptional(),
        service_connection__name__iexact: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/outposts/instances/:uuid/rebuild_permissions/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/instances/:uuid/used_by/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/outposts/instances/default_settings/', (c) => { throw new Error('Not implemented') })
  .get(
    '/outposts/ldap/',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/ldap/:id/check_access/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ app_slug: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/proxy/',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/radius/',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/radius/:id/check_access/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ app_slug: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/all/',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/all/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outposts/service_connections/all/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/all/:uuid/state/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/all/:uuid/used_by/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/outposts/service_connections/all/types/', (c) => { throw new Error('Not implemented') })
  .get(
    '/outposts/service_connections/docker/',
    sValidator(
      'query',
      z.object({
        local: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        tls_authentication: z.uuid().exactOptional(),
        tls_verification: z.uuid().exactOptional(),
        url: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/outposts/service_connections/docker/',
    sValidator('json', DockerServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/docker/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/outposts/service_connections/docker/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', DockerServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outposts/service_connections/docker/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/outposts/service_connections/docker/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', PatchedDockerServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/docker/:uuid/used_by/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/kubernetes/',
    sValidator(
      'query',
      z.object({
        local: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/outposts/service_connections/kubernetes/',
    sValidator('json', KubernetesServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/kubernetes/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/outposts/service_connections/kubernetes/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', KubernetesServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outposts/service_connections/kubernetes/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/outposts/service_connections/kubernetes/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', PatchedKubernetesServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/kubernetes/:uuid/used_by/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
