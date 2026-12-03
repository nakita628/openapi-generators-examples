import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .get('/org/agents/:agent_id', sValidator('param', type({ agent_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/org/agents/:agent_id',
    sValidator('param', type({ agent_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/agents/:agent_id',
    sValidator('param', type({ agent_id: 'string.uuid' })),
    sValidator('json', AgentSiteIDSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/agents/:agent_id/update',
    sValidator('param', type({ agent_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/assets', sValidator('query', type({ 'search?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/org/assets/bulk/clearTags', sValidator('json', SearchSchema), (c) => { throw new Error('Not implemented') })
  .patch('/org/assets/bulk/tags', sValidator('json', AssetTagsWithSearchSchema), (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.hw.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.os.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.tags.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.types.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/assets/:asset_id', sValidator('param', type({ asset_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/org/assets/:asset_id',
    sValidator('param', type({ asset_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/assets/:asset_id/comments',
    sValidator('param', type({ asset_id: 'string.uuid' })),
    sValidator('json', AssetCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/assets/:asset_id/tags',
    sValidator('param', type({ asset_id: 'string.uuid' })),
    sValidator('json', AssetTagsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/key', (c) => { throw new Error('Not implemented') })
  .delete('/org/key', (c) => { throw new Error('Not implemented') })
  .patch('/org/key/rotate', (c) => { throw new Error('Not implemented') })
  .get('/org/services', sValidator('query', type({ 'search?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/org/services/subnet.stats.csv',
    sValidator('query', type({ 'mask?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/services/top.products.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/services/top.protocols.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/services/top.tcp.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/services/top.udp.csv', (c) => { throw new Error('Not implemented') })
  .get(
    '/org/services/:service_id',
    sValidator('param', type({ service_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/services/:service_id',
    sValidator('param', type({ service_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/sites', (c) => { throw new Error('Not implemented') })
  .put('/org/sites', sValidator('json', SiteOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/org/sites/:site_id', sValidator('param', type({ site_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/org/sites/:site_id', sValidator('param', type({ site_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/org/sites/:site_id',
    sValidator('param', type({ site_id: 'string.uuid' })),
    sValidator('json', SiteOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites/:site_id/import',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites/:site_id/import/nessus',
    sValidator('param', type({ site_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/org/sites/:site_id/scan', sValidator('param', type({ site_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/org/tasks',
    sValidator('query', type({ 'status?': 'string', 'search?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/tasks/:task_id', sValidator('param', type({ task_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/org/tasks/:task_id',
    sValidator('param', type({ task_id: 'string.uuid' })),
    sValidator('json', TaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id/changes',
    sValidator('param', type({ task_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/tasks/:task_id/data', sValidator('param', type({ task_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/tasks/:task_id/hide',
    sValidator('param', type({ task_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/tasks/:task_id/log', sValidator('param', type({ task_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/tasks/:task_id/stop',
    sValidator('param', type({ task_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/wireless', sValidator('query', type({ 'search?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/org/wireless/:wireless_id',
    sValidator('param', type({ wireless_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/wireless/:wireless_id',
    sValidator('param', type({ wireless_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
