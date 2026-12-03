import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateServiceAccountBodySchema,
  CreateServiceAccountTokenBodySchema,
  PostInstancesRequestSchema,
  PostInstanceRequestSchema,
  PostInstancePluginsRequestSchema,
  PostInstancePluginRequestSchema,
} from '../components'

export const instancesHandler = new Hono()
  .get(
    '/instances',
    sValidator(
      'query',
      z.object({
        cluster: z.string().exactOptional(),
        clusterIdIn: z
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
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        hosted: z.stringbool().exactOptional(),
        id: z.string().exactOptional(),
        idIn: z.string().exactOptional(),
        idMin: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        includeLabels: z.stringbool().exactOptional(),
        includePromCurrentActiveSeries: z.stringbool().exactOptional(),
        labels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        nameIn: z.string().exactOptional(),
        orderBy: z
          .enum([
            'id',
            'name',
            'version',
            'createdAt',
            'runningVersion',
            'billingActiveUsers',
            'billingGrafanaActiveUsers',
            'billingOnCallActiveUsers',
            'currentActiveUsers',
            'currentActiveAdminUsers',
            'currentActiveEditorUsers',
            'currentActiveViewerUsers',
          ])
          .exactOptional(),
        orgId: z.string().exactOptional(),
        orgIdIn: z.string().exactOptional(),
        orgSlug: z.string().exactOptional(),
        orgSlugIn: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        plan: z.string().exactOptional(),
        planIn: z.string().exactOptional(),
        planNot: z.string().exactOptional(),
        region: z.string().exactOptional(),
        regionIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        slug: z.string().exactOptional(),
        slugIn: z.string().exactOptional(),
        status: z.string().exactOptional(),
        updatedOrCreatedAtMin: z.iso.datetime({ offset: true }).exactOptional(),
        url: z.string().exactOptional(),
        version: z.string().exactOptional(),
        versionIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        versionNot: z.string().exactOptional(),
        versionNotIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances',
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    sValidator('json', PostInstancesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId',
    sValidator('param', z.object({ instanceId: z.string() })),
    sValidator('query', z.object({ config: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId',
    sValidator('param', z.object({ instanceId: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    sValidator('json', PostInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId',
    sValidator('param', z.object({ instanceId: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/plugins',
    sValidator('param', z.object({ instanceId: z.string() })),
    sValidator(
      'query',
      z.object({
        direction: z.enum(['asc', 'desc']).exactOptional(),
        orderBy: z.enum(['instanceId', 'pluginId', 'pluginSlug', 'pluginName']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/plugins',
    sValidator('param', z.object({ instanceId: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    sValidator('json', PostInstancePluginsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    sValidator('param', z.object({ instanceId: z.string(), pluginSlugOrId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    sValidator('param', z.object({ instanceId: z.string(), pluginSlugOrId: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    sValidator('json', PostInstancePluginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    sValidator('param', z.object({ instanceId: z.string(), pluginSlugOrId: z.string() })),
    sValidator('query', z.object({ noRestart: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/readiness',
    sValidator('param', z.object({ instanceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/connections',
    sValidator(
      'param',
      z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts',
    sValidator(
      'param',
      z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    sValidator('json', CreateServiceAccountBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/search',
    sValidator(
      'param',
      z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }),
    ),
    sValidator(
      'query',
      z.object({
        perpage: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'number of service accounts per page' })
          .exactOptional(),
        page: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'page number to return' })
          .exactOptional(),
        query: z
          .string()
          .meta({ description: 'filter by service account name or login' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    sValidator(
      'param',
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    sValidator(
      'param',
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    sValidator(
      'param',
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    sValidator(
      'param',
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    sValidator('json', CreateServiceAccountTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens/:tokenId',
    sValidator(
      'param',
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
        tokenId: z.string().meta({ description: 'id of the service account token' }),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/users',
    sValidator(
      'param',
      z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }),
    ),
    sValidator(
      'query',
      z.object({
        active: z
          .string()
          .meta({
            description:
              'only return users seen in the last month, ignored when activeSince is set',
          })
          .exactOptional(),
        activeSince: z
          .string()
          .meta({ description: 'only return users seen since this timestamp' })
          .exactOptional(),
        includeInternal: z
          .string()
          .meta({ description: 'include Grafana Labs internal users' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
