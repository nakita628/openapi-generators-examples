import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          cluster: v.string(),
          clusterIdIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          cursor: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          direction: v.picklist(['asc', 'desc']),
          hosted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          id: v.string(),
          idIn: v.string(),
          idMin: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          includeLabels: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includePromCurrentActiveSeries: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          labels: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          name: v.string(),
          nameIn: v.string(),
          orderBy: v.picklist([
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
          ]),
          orgId: v.string(),
          orgIdIn: v.string(),
          orgSlug: v.string(),
          orgSlugIn: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          plan: v.string(),
          planIn: v.string(),
          planNot: v.string(),
          region: v.string(),
          regionIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          slug: v.string(),
          slugIn: v.string(),
          status: v.string(),
          updatedOrCreatedAtMin: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          url: v.string(),
          version: v.string(),
          versionIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          versionNot: v.string(),
          versionNotIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances',
    sValidator('header', v.object({ 'x-request-id': v.string() })),
    sValidator('json', PostInstancesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId',
    sValidator('param', v.object({ instanceId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          config: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId',
    sValidator('param', v.object({ instanceId: v.string() })),
    sValidator('header', v.object({ 'x-request-id': v.string() })),
    sValidator('json', PostInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId',
    sValidator('param', v.object({ instanceId: v.string() })),
    sValidator('header', v.object({ 'x-request-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/plugins',
    sValidator('param', v.object({ instanceId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          direction: v.picklist(['asc', 'desc']),
          orderBy: v.picklist(['instanceId', 'pluginId', 'pluginSlug', 'pluginName']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/plugins',
    sValidator('param', v.object({ instanceId: v.string() })),
    sValidator('header', v.object({ 'x-request-id': v.string() })),
    sValidator('json', PostInstancePluginsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    sValidator('param', v.object({ instanceId: v.string(), pluginSlugOrId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    sValidator('param', v.object({ instanceId: v.string(), pluginSlugOrId: v.string() })),
    sValidator('header', v.object({ 'x-request-id': v.string() })),
    sValidator('json', PostInstancePluginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    sValidator('param', v.object({ instanceId: v.string(), pluginSlugOrId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          noRestart: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-request-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/readiness',
    sValidator('param', v.object({ instanceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/connections',
    sValidator(
      'param',
      v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts',
    sValidator(
      'param',
      v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }),
    ),
    sValidator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    sValidator('json', CreateServiceAccountBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/search',
    sValidator(
      'param',
      v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          perpage: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('number of service accounts per page'),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('page number to return'),
          ),
          query: v.pipe(v.string(), v.description('filter by service account name or login')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    sValidator(
      'param',
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    sValidator(
      'param',
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    sValidator(
      'param',
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    sValidator(
      'param',
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    sValidator('json', CreateServiceAccountTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens/:tokenId',
    sValidator(
      'param',
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
        tokenId: v.pipe(v.string(), v.description('id of the service account token')),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/users',
    sValidator(
      'param',
      v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          active: v.pipe(
            v.string(),
            v.description(
              'only return users seen in the last month, ignored when activeSince is set',
            ),
          ),
          activeSince: v.pipe(
            v.string(),
            v.description('only return users seen since this timestamp'),
          ),
          includeInternal: v.pipe(v.string(), v.description('include Grafana Labs internal users')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
