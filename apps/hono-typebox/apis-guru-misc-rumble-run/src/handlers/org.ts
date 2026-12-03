import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
  .patch('/org', tbValidator('json', OrgOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/org/agents', (c) => { throw new Error('Not implemented') })
  .get(
    '/org/agents/:agent_id',
    tbValidator('param', Type.Object({ agent_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/agents/:agent_id',
    tbValidator('param', Type.Object({ agent_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/agents/:agent_id',
    tbValidator('param', Type.Object({ agent_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AgentSiteIDSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/agents/:agent_id/update',
    tbValidator('param', Type.Object({ agent_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/assets',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/org/assets/bulk/clearTags', tbValidator('json', SearchSchema), (c) => { throw new Error('Not implemented') })
  .patch('/org/assets/bulk/tags', tbValidator('json', AssetTagsWithSearchSchema), (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.hw.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.os.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.tags.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.types.csv', (c) => { throw new Error('Not implemented') })
  .get(
    '/org/assets/:asset_id',
    tbValidator('param', Type.Object({ asset_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/assets/:asset_id',
    tbValidator('param', Type.Object({ asset_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/assets/:asset_id/comments',
    tbValidator('param', Type.Object({ asset_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AssetCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/assets/:asset_id/tags',
    tbValidator('param', Type.Object({ asset_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AssetTagsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/key', (c) => { throw new Error('Not implemented') })
  .delete('/org/key', (c) => { throw new Error('Not implemented') })
  .patch('/org/key/rotate', (c) => { throw new Error('Not implemented') })
  .get(
    '/org/services',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/services/subnet.stats.csv',
    tbValidator('query', Type.Object({ mask: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/services/top.products.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/services/top.protocols.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/services/top.tcp.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/services/top.udp.csv', (c) => { throw new Error('Not implemented') })
  .get(
    '/org/services/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/services/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/sites', (c) => { throw new Error('Not implemented') })
  .put('/org/sites', tbValidator('json', SiteOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/org/sites/:site_id',
    tbValidator('param', Type.Object({ site_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/sites/:site_id',
    tbValidator('param', Type.Object({ site_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/sites/:site_id',
    tbValidator('param', Type.Object({ site_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', SiteOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites/:site_id/import',
    tbValidator('param', Type.Object({ site_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites/:site_id/import/nessus',
    tbValidator('param', Type.Object({ site_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites/:site_id/scan',
    tbValidator('param', Type.Object({ site_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks',
    tbValidator(
      'query',
      Type.Object({ status: Type.Optional(Type.String()), search: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id',
    tbValidator('param', Type.Object({ task_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/tasks/:task_id',
    tbValidator('param', Type.Object({ task_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', TaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id/changes',
    tbValidator('param', Type.Object({ task_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id/data',
    tbValidator('param', Type.Object({ task_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/tasks/:task_id/hide',
    tbValidator('param', Type.Object({ task_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id/log',
    tbValidator('param', Type.Object({ task_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/tasks/:task_id/stop',
    tbValidator('param', Type.Object({ task_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/wireless',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/wireless/:wireless_id',
    tbValidator('param', Type.Object({ wireless_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/wireless/:wireless_id',
    tbValidator('param', Type.Object({ wireless_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
