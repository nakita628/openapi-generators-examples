import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          'namespaceFilter.includeDeleted': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cluster/namespaces', sValidator('json', RegisterNamespaceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/cluster/namespaces/:namespace',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          weakConsistency: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/namespaces/:namespace/search-attributes',
    sValidator('param', v.object({ namespace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/namespaces/:namespace/update',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('json', UpdateNamespaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/nexus/endpoints',
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cluster/nexus/endpoints', sValidator('json', CreateNexusEndpointRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/cluster/nexus/endpoints/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/cluster/nexus/endpoints/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ version: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/nexus/endpoints/:id/update',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateNexusEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
