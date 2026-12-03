import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
  .patch('/org', sValidator('json', Schema.toStandardSchemaV1(OrgOptionsSchema)), (c) => { throw new Error('Not implemented') })
  .get('/org/agents', (c) => { throw new Error('Not implemented') })
  .get(
    '/org/agents/:agent_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/agents/:agent_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/agents/:agent_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgentSiteIDSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/agents/:agent_id/update',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/assets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/assets/bulk/clearTags',
    sValidator('json', Schema.toStandardSchemaV1(SearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/assets/bulk/tags',
    sValidator('json', Schema.toStandardSchemaV1(AssetTagsWithSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/assets/top.hw.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.os.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.tags.csv', (c) => { throw new Error('Not implemented') })
  .get('/org/assets/top.types.csv', (c) => { throw new Error('Not implemented') })
  .get(
    '/org/assets/:asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/assets/:asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/assets/:asset_id/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetCommentsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/assets/:asset_id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetTagsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/key', (c) => { throw new Error('Not implemented') })
  .delete('/org/key', (c) => { throw new Error('Not implemented') })
  .patch('/org/key/rotate', (c) => { throw new Error('Not implemented') })
  .get(
    '/org/services',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/services/subnet.stats.csv',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ mask: Schema.optionalKey(Schema.String) })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/services/:service_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/sites', (c) => { throw new Error('Not implemented') })
  .put('/org/sites', sValidator('json', Schema.toStandardSchemaV1(SiteOptionsSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/org/sites/:site_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/sites/:site_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/sites/:site_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SiteOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites/:site_id/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites/:site_id/import/nessus',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites/:site_id/scan',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/tasks/:task_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id/changes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id/data',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/tasks/:task_id/hide',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id/log',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/tasks/:task_id/stop',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/wireless',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/wireless/:wireless_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ wireless_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/wireless/:wireless_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ wireless_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
