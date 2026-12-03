import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AgentSiteIDSchema,
  AssetCommentsSchema,
  AssetTagsSchema,
  AssetTagsWithSearchSchema,
  OrgOptionsSchema,
  SearchSchema,
  SiteOptionsSchema,
  TaskSchema,
} from '../components'

export const orgHandler = new Hono()
  .get('/org', (c) => { throw new Error('Not implemented') })
  .patch('/org', sValidator('json', OrgOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/org/agents', (c) => { throw new Error('Not implemented') })
  .get(
    '/org/agents/:agent_id',
    sValidator(
      'param',
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/agents/:agent_id',
    sValidator(
      'param',
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/agents/:agent_id',
    sValidator(
      'param',
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', AgentSiteIDSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/agents/:agent_id/update',
    sValidator(
      'param',
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/assets', sValidator('query', v.partial(v.object({ search: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post('/org/assets/bulk/clearTags', sValidator('json', SearchSchema), (c) => { throw new Error('Not implemented') })
  .patch('/org/assets/bulk/tags', sValidator('json', AssetTagsWithSearchSchema), (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.hw.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.os.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.tags.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.types.csv', (c) => { throw new Error('Not implemented') })
  .get(
    '/org/assets/:asset_id',
    sValidator(
      'param',
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/assets/:asset_id',
    sValidator(
      'param',
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/assets/:asset_id/comments',
    sValidator(
      'param',
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', AssetCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/assets/:asset_id/tags',
    sValidator(
      'param',
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', AssetTagsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/key', (c) => { throw new Error('Not implemented') })
  .delete('/org/key', (c) => { throw new Error('Not implemented') })
  .patch('/org/key/rotate', (c) => { throw new Error('Not implemented') })
  .get('/org/services', sValidator('query', v.partial(v.object({ search: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get(
    '/org/services/subnet.stats.csv',
    sValidator('query', v.partial(v.object({ mask: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/services/top.products.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/services/top.protocols.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/services/top.tcp.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/services/top.udp.csv', (c) => { throw new Error('Not implemented') })
  .get(
    '/org/services/:service_id',
    sValidator(
      'param',
      v.object({
        service_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/services/:service_id',
    sValidator(
      'param',
      v.object({
        service_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/sites', (c) => { throw new Error('Not implemented') })
  .put('/org/sites', sValidator('json', SiteOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/org/sites/:site_id',
    sValidator(
      'param',
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/sites/:site_id',
    sValidator(
      'param',
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/sites/:site_id',
    sValidator(
      'param',
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', SiteOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites/:site_id/import',
    sValidator(
      'param',
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites/:site_id/import/nessus',
    sValidator(
      'param',
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites/:site_id/scan',
    sValidator(
      'param',
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks',
    sValidator('query', v.partial(v.object({ status: v.string(), search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id',
    sValidator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/tasks/:task_id',
    sValidator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', TaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id/changes',
    sValidator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id/data',
    sValidator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/tasks/:task_id/hide',
    sValidator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id/log',
    sValidator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/tasks/:task_id/stop',
    sValidator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/wireless', sValidator('query', v.partial(v.object({ search: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get(
    '/org/wireless/:wireless_id',
    sValidator(
      'param',
      v.object({
        wireless_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/wireless/:wireless_id',
    sValidator(
      'param',
      v.object({
        wireless_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
