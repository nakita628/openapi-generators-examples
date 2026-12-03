import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .post(
    '/api/auth',
    sValidator(
      'json',
      v.object({
        password: v.pipe(v.string(), v.description('Password')),
        ttl: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Token Time to Live (in hours)')),
        ),
        username: v.pipe(v.string(), v.description('Username')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/check',
    sValidator('query', v.object({ token: v.string() })),
    sValidator(
      'json',
      v.object({ token: v.pipe(v.string(), v.description('Authentication Token')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/auth/logout', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/block/image',
    sValidator(
      'query',
      v.partial(
        v.object({
          pool_name: v.string(),
          namespace: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image',
    sValidator(
      'json',
      v.object({
        configuration: v.optional(v.string()),
        data_pool: v.optional(v.string()),
        features: v.optional(v.string()),
        metadata: v.optional(v.string()),
        mirror_mode: v.optional(v.string()),
        name: v.string(),
        namespace: v.optional(v.string()),
        obj_size: v.optional(v.pipe(v.number(), v.integer())),
        pool_name: v.string(),
        schedule_interval: v.optional(v.string(), ''),
        size: v.pipe(v.number(), v.integer()),
        stripe_count: v.optional(v.pipe(v.number(), v.integer())),
        stripe_unit: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/image/clone_format_version', (c) => { throw new Error('Not implemented') })
  .get('/api/block/image/default_features', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/block/image/trash',
    sValidator('query', v.partial(v.object({ pool_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/trash/purge',
    sValidator('query', v.partial(v.object({ pool_name: v.string() }))),
    sValidator('json', v.partial(v.object({ pool_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/trash/:image_id_spec',
    sValidator('param', v.object({ image_id_spec: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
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
    '/api/block/image/trash/:image_id_spec/restore',
    sValidator('param', v.object({ image_id_spec: v.string() })),
    sValidator('json', v.object({ new_image_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/image/:image_spec',
    sValidator('param', v.object({ image_spec: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          omit_usage: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/image/:image_spec',
    sValidator('param', v.object({ image_spec: v.string() })),
    sValidator(
      'json',
      v.object({
        configuration: v.optional(v.string()),
        enable_mirror: v.optional(v.string()),
        features: v.optional(v.string()),
        force: v.optional(v.boolean(), false),
        image_mirror_mode: v.optional(v.string()),
        metadata: v.optional(v.string()),
        mirror_mode: v.optional(v.string()),
        name: v.optional(v.string()),
        primary: v.optional(v.string()),
        remove_scheduling: v.optional(v.boolean(), false),
        resync: v.optional(v.boolean(), false),
        schedule_interval: v.optional(v.string(), ''),
        schedule_level: v.optional(v.string()),
        size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/:image_spec',
    sValidator('param', v.object({ image_spec: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/copy',
    sValidator('param', v.object({ image_spec: v.string() })),
    sValidator(
      'json',
      v.object({
        configuration: v.optional(v.string()),
        data_pool: v.optional(v.string()),
        dest_image_name: v.string(),
        dest_namespace: v.string(),
        dest_pool_name: v.string(),
        features: v.optional(v.string()),
        metadata: v.optional(v.string()),
        obj_size: v.optional(v.pipe(v.number(), v.integer())),
        snapshot_name: v.optional(v.string()),
        stripe_count: v.optional(v.pipe(v.number(), v.integer())),
        stripe_unit: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/flatten',
    sValidator('param', v.object({ image_spec: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/move_trash',
    sValidator('param', v.object({ image_spec: v.string() })),
    sValidator('json', v.object({ delay: v.optional(v.pipe(v.number(), v.integer()), 0) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap',
    sValidator('param', v.object({ image_spec: v.string() })),
    sValidator('json', v.object({ mirrorImageSnapshot: v.string(), snapshot_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    sValidator('param', v.object({ image_spec: v.string(), snapshot_name: v.string() })),
    sValidator(
      'json',
      v.partial(v.object({ is_protected: v.boolean(), new_snap_name: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    sValidator('param', v.object({ image_spec: v.string(), snapshot_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/clone',
    sValidator('param', v.object({ image_spec: v.string(), snapshot_name: v.string() })),
    sValidator(
      'json',
      v.object({
        child_image_name: v.string(),
        child_namespace: v.optional(v.string()),
        child_pool_name: v.string(),
        clone_by_snap_id: v.optional(v.boolean(), false),
        configuration: v.optional(v.string()),
        data_pool: v.optional(v.string()),
        features: v.optional(v.string()),
        metadata: v.optional(v.string()),
        obj_size: v.optional(v.pipe(v.number(), v.integer())),
        stripe_count: v.optional(v.pipe(v.number(), v.integer())),
        stripe_unit: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/rollback',
    sValidator('param', v.object({ image_spec: v.string(), snapshot_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name',
    sValidator('param', v.object({ pool_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/pool/:pool_name',
    sValidator('param', v.object({ pool_name: v.string() })),
    sValidator('json', v.partial(v.object({ mirror_mode: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/peer',
    sValidator('param', v.object({ pool_name: v.string() })),
    sValidator('json', v.object({ direction: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/token',
    sValidator('param', v.object({ pool_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer',
    sValidator('param', v.object({ pool_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/peer',
    sValidator('param', v.object({ pool_name: v.string() })),
    sValidator(
      'json',
      v.object({
        client_id: v.string(),
        cluster_name: v.string(),
        key: v.optional(v.string()),
        mon_host: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    sValidator('param', v.object({ pool_name: v.string(), peer_uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    sValidator('param', v.object({ pool_name: v.string(), peer_uuid: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          client_id: v.string(),
          cluster_name: v.string(),
          key: v.string(),
          mon_host: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    sValidator('param', v.object({ pool_name: v.string(), peer_uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/mirroring/site_name', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/block/mirroring/site_name',
    sValidator('json', v.object({ site_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/mirroring/summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/block/mirroring/:pool_name/:image_name/summary',
    sValidator('param', v.object({ pool_name: v.string(), image_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group',
    sValidator('param', v.object({ pool_name: v.string() })),
    sValidator('query', v.partial(v.object({ namespace: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group',
    sValidator('param', v.object({ pool_name: v.string() })),
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Name for the new group')),
        namespace: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name',
    sValidator('param', v.object({ pool_name: v.string(), group_name: v.string() })),
    sValidator('query', v.partial(v.object({ namespace: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name',
    sValidator('param', v.object({ pool_name: v.string(), group_name: v.string() })),
    sValidator(
      'json',
      v.object({
        namespace: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            ),
          ),
        ),
        new_name: v.pipe(v.string(), v.description('New name for the group')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name',
    sValidator('param', v.object({ pool_name: v.string(), group_name: v.string() })),
    sValidator('query', v.partial(v.object({ namespace: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/image',
    sValidator('param', v.object({ pool_name: v.string(), group_name: v.string() })),
    sValidator(
      'json',
      v.object({
        image_name: v.pipe(v.string(), v.description('Name of the image to add to the group')),
        namespace: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/image',
    sValidator('param', v.object({ pool_name: v.string(), group_name: v.string() })),
    sValidator('query', v.object({ image_name: v.string(), namespace: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    sValidator('param', v.object({ pool_name: v.string(), group_name: v.string() })),
    sValidator('query', v.partial(v.object({ namespace: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    sValidator('param', v.object({ pool_name: v.string(), group_name: v.string() })),
    sValidator(
      'json',
      v.object({
        flags: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description('Snapshot creation flags (optional)'),
        ),
        namespace: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            ),
          ),
        ),
        snapshot_name: v.pipe(v.string(), v.description('Name for the new snapshot')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    sValidator(
      'param',
      v.object({ pool_name: v.string(), group_name: v.string(), snapshot_name: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ namespace: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    sValidator(
      'param',
      v.object({ pool_name: v.string(), group_name: v.string(), snapshot_name: v.string() }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          namespace: v.pipe(
            v.string(),
            v.description(
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            ),
          ),
          new_snap_name: v.pipe(v.string(), v.description('New name for the snapshot')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    sValidator(
      'param',
      v.object({ pool_name: v.string(), group_name: v.string(), snapshot_name: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ namespace: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name/rollback',
    sValidator(
      'param',
      v.object({ pool_name: v.string(), group_name: v.string(), snapshot_name: v.string() }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          namespace: v.pipe(
            v.string(),
            v.description(
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/namespace',
    sValidator('param', v.object({ pool_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/namespace',
    sValidator('param', v.object({ pool_name: v.string() })),
    sValidator('json', v.object({ namespace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/namespace/:namespace',
    sValidator('param', v.object({ pool_name: v.string(), namespace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cephfs',
    sValidator(
      'json',
      v.object({
        data_pool: v.optional(v.string()),
        metadata_pool: v.optional(v.string()),
        name: v.string(),
        service_spec: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/auth',
    sValidator(
      'json',
      v.object({
        caps: v.pipe(v.string(), v.description('Path and given capabilities')),
        client_id: v.pipe(v.string(), v.description('Cephx user ID')),
        fs_name: v.pipe(v.string(), v.description('File system name')),
        root_squash: v.pipe(v.string(), v.description('File System Identifier')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror',
    sValidator(
      'json',
      v.object({
        fs_name: v.pipe(v.string(), v.description('File system name')),
        token: v.pipe(v.string(), v.description('Bootstrap token')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs/mirror/daemon/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cephfs/mirror/directory',
    sValidator(
      'json',
      v.object({
        fs_name: v.pipe(v.string(), v.description('File system name')),
        path: v.pipe(v.string(), v.description('Directory path to mirror')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/directory',
    sValidator('query', v.object({ fs_name: v.string(), path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/directory/:fs_name',
    sValidator('param', v.object({ fs_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/disable',
    sValidator(
      'json',
      v.object({ fs_name: v.pipe(v.string(), v.description('File system name')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/enable',
    sValidator(
      'json',
      v.object({ fs_name: v.pipe(v.string(), v.description('File system name')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/token',
    sValidator(
      'json',
      v.object({
        client_name: v.pipe(v.string(), v.description("Client entity's name")),
        fs_name: v.pipe(v.string(), v.description('File system name')),
        site_name: v.pipe(v.string(), v.description('Site name')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name',
    sValidator('param', v.object({ fs_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    sValidator('param', v.object({ fs_name: v.string() })),
    sValidator('query', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    sValidator('param', v.object({ fs_name: v.string() })),
    sValidator(
      'json',
      v.object({
        path: v.pipe(v.string(), v.description('Mirrored directory path')),
        snap_name: v.pipe(v.string(), v.description('Snapshot name')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    sValidator('param', v.object({ fs_name: v.string() })),
    sValidator('query', v.object({ path: v.string(), snap_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint/now',
    sValidator('param', v.object({ fs_name: v.string() })),
    sValidator(
      'json',
      v.object({ path: v.pipe(v.string(), v.description('Mirrored directory path')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name/status',
    sValidator('param', v.object({ fs_name: v.string() })),
    sValidator('query', v.partial(v.object({ path: v.string(), peer_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/:peer_uuid',
    sValidator('param', v.object({ fs_name: v.string(), peer_uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/remove/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/rename',
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Existing FS Name')),
        new_name: v.pipe(v.string(), v.description('New FS Name')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule',
    sValidator(
      'json',
      v.object({
        fs: v.string(),
        group: v.optional(v.string()),
        path: v.string(),
        retention_policy: v.optional(v.string()),
        snap_schedule: v.string(),
        start: v.string(),
        subvol: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/snapshot/schedule/:fs',
    sValidator('param', v.object({ fs: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          path: v.string(),
          recursive: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/snapshot/schedule/:fs/:path',
    sValidator('param', v.object({ fs: v.string(), path: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          group: v.string(),
          retention_to_add: v.string(),
          retention_to_remove: v.string(),
          subvol: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/activate',
    sValidator('param', v.object({ fs: v.string(), path: v.string() })),
    sValidator(
      'json',
      v.object({
        group: v.optional(v.string()),
        schedule: v.string(),
        start: v.string(),
        subvol: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/deactivate',
    sValidator('param', v.object({ fs: v.string(), path: v.string() })),
    sValidator(
      'json',
      v.object({
        group: v.optional(v.string()),
        schedule: v.string(),
        start: v.string(),
        subvol: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/snapshot/schedule/:fs/:path/delete_snapshot',
    sValidator('param', v.object({ fs: v.string(), path: v.string() })),
    sValidator(
      'query',
      v.object({
        schedule: v.string(),
        start: v.string(),
        retention_policy: v.optional(v.string()),
        subvol: v.optional(v.string()),
        group: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume',
    sValidator('json', v.object({ subvol_name: v.string(), vol_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/group',
    sValidator('json', v.object({ group_name: v.string(), vol_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name',
    sValidator('param', v.object({ vol_name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          info: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/group/:vol_name',
    sValidator('param', v.object({ vol_name: v.string() })),
    sValidator('json', v.object({ group_name: v.string(), size: v.pipe(v.number(), v.integer()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/group/:vol_name',
    sValidator('param', v.object({ vol_name: v.string() })),
    sValidator('query', v.object({ group_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name/info',
    sValidator('param', v.object({ vol_name: v.string() })),
    sValidator('query', v.object({ group_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/snapshot',
    sValidator(
      'json',
      v.object({
        group_name: v.optional(v.string(), ''),
        snap_name: v.string(),
        subvol_name: v.string(),
        vol_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/snapshot/clone',
    sValidator(
      'json',
      v.object({
        clone_name: v.string(),
        group_name: v.optional(v.string(), ''),
        snap_name: v.string(),
        subvol_name: v.string(),
        target_group_name: v.optional(v.string(), ''),
        vol_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    sValidator('param', v.object({ vol_name: v.string(), subvol_name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          group_name: v.string(),
          info: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    sValidator('param', v.object({ vol_name: v.string(), subvol_name: v.string() })),
    sValidator(
      'query',
      v.object({
        snap_name: v.string(),
        group_name: v.optional(v.string()),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name/info',
    sValidator('param', v.object({ vol_name: v.string(), subvol_name: v.string() })),
    sValidator('query', v.object({ snap_name: v.string(), group_name: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name',
    sValidator('param', v.object({ vol_name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          group_name: v.string(),
          info: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/:vol_name',
    sValidator('param', v.object({ vol_name: v.string() })),
    sValidator(
      'json',
      v.object({
        group_name: v.optional(v.string(), ''),
        size: v.pipe(v.number(), v.integer()),
        subvol_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/:vol_name',
    sValidator('param', v.object({ vol_name: v.string() })),
    sValidator(
      'query',
      v.object({
        subvol_name: v.string(),
        group_name: v.optional(v.string()),
        retain_snapshots: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/exists',
    sValidator('param', v.object({ vol_name: v.string() })),
    sValidator('query', v.partial(v.object({ group_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/info',
    sValidator('param', v.object({ vol_name: v.string() })),
    sValidator('query', v.object({ subvol_name: v.string(), group_name: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    sValidator('param', v.object({ vol_name: v.string() })),
    sValidator('query', v.object({ subvol_name: v.string(), group_name: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    sValidator('param', v.object({ vol_name: v.string() })),
    sValidator(
      'json',
      v.object({
        group_name: v.optional(v.string(), ''),
        subvol_name: v.string(),
        value: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs/:fs_id', sValidator('param', v.object({ fs_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/cephfs/:fs_id/client/:client_id',
    sValidator('param', v.object({ fs_id: v.string(), client_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/clients',
    sValidator('param', v.object({ fs_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/get_root_directory',
    sValidator('param', v.object({ fs_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/ls_dir',
    sValidator('param', v.object({ fs_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          path: v.string(),
          depth: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/mds_counters',
    sValidator('param', v.object({ fs_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          counters: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/quota',
    sValidator('param', v.object({ fs_id: v.string() })),
    sValidator('query', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/:fs_id/quota',
    sValidator('param', v.object({ fs_id: v.string() })),
    sValidator(
      'json',
      v.object({
        max_bytes: v.optional(v.string()),
        max_files: v.optional(v.string()),
        path: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/:fs_id/rename-path',
    sValidator('param', v.object({ fs_id: v.string() })),
    sValidator('json', v.object({ dst_path: v.string(), src_path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/snapshot',
    sValidator('param', v.object({ fs_id: v.string() })),
    sValidator('json', v.object({ name: v.optional(v.string()), path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/snapshot',
    sValidator('param', v.object({ fs_id: v.string() })),
    sValidator('query', v.object({ path: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/statfs',
    sValidator('param', v.object({ fs_id: v.string() })),
    sValidator('query', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/tree',
    sValidator('param', v.object({ fs_id: v.string() })),
    sValidator('json', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/tree',
    sValidator('param', v.object({ fs_id: v.string() })),
    sValidator('query', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/unlink',
    sValidator('param', v.object({ fs_id: v.string() })),
    sValidator('query', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/write_to_file',
    sValidator('param', v.object({ fs_id: v.string() })),
    sValidator('json', v.object({ buf: v.string(), path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/cluster',
    sValidator('json', v.object({ status: v.pipe(v.string(), v.description('Cluster Status')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster/upgrade',
    sValidator(
      'query',
      v.partial(
        v.object({
          tags: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          image: v.string(),
          show_all_versions: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/cluster/upgrade/pause', (c) => { throw new Error('Not implemented') })
  .put('/api/cluster/upgrade/resume', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cluster/upgrade/start',
    sValidator(
      'json',
      v.partial(
        v.object({
          daemon_types: v.string(),
          host_placement: v.string(),
          image: v.string(),
          limit: v.string(),
          services: v.string(),
          version: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster/upgrade/status', (c) => { throw new Error('Not implemented') })
  .put('/api/cluster/upgrade/stop', (c) => { throw new Error('Not implemented') })
  .get('/api/cluster/user', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/cluster/user',
    sValidator(
      'json',
      v.object({
        capabilities: v.optional(
          v.pipe(
            v.array(
              v.object({
                cap: v.pipe(v.string(), v.description('Capability to edit; eg. allow *')),
                entity: v.pipe(v.string(), v.description('Entity to edit')),
              }),
            ),
            v.description('List of updated capabilities to user_entity'),
          ),
        ),
        user_entity: v.pipe(v.optional(v.string(), ''), v.description('Entity to edit')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster/user',
    sValidator(
      'json',
      v.object({
        capabilities: v.optional(
          v.pipe(
            v.array(
              v.object({
                cap: v.pipe(v.string(), v.description('Capability to add; eg. allow *')),
                entity: v.pipe(v.string(), v.description('Entity to add')),
              }),
            ),
            v.description('List of capabilities to add to user_entity'),
          ),
        ),
        import_data: v.optional(v.string(), ''),
        user_entity: v.pipe(v.optional(v.string(), ''), v.description('Entity to add')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster/user/export',
    sValidator(
      'json',
      v.object({
        entities: v.pipe(v.array(v.string()), v.description('List of entities to export')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cluster/user/:user_entities',
    sValidator('param', v.object({ user_entities: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster_conf', (c) => { throw new Error('Not implemented') })
  .put('/api/cluster_conf', sValidator('json', v.object({ options: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cluster_conf',
    sValidator(
      'json',
      v.object({
        force_update: v.optional(
          v.pipe(v.boolean(), v.description('Force update the config option')),
        ),
        name: v.pipe(v.string(), v.description('Config option name')),
        value: v.pipe(
          v.array(
            v.object({
              section: v.pipe(
                v.string(),
                v.description('Section/Client where config needs to be updated'),
              ),
              value: v.pipe(v.string(), v.description('Value of the config option')),
            }),
          ),
          v.description('Section and Value of the config option'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster_conf/filter',
    sValidator('query', v.partial(v.object({ names: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster_conf/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/cluster_conf/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('query', v.object({ section: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/crush_rule', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/crush_rule',
    sValidator(
      'json',
      v.object({
        device_class: v.optional(v.string()),
        failure_domain: v.string(),
        name: v.string(),
        pool_type: v.optional(v.string(), 'replication'),
        profile: v.optional(v.string()),
        root: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/crush_rule/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/crush_rule/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/daemon',
    sValidator('query', v.partial(v.object({ daemon_types: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/daemon/:daemon_name',
    sValidator('param', v.object({ daemon_name: v.string() })),
    sValidator(
      'json',
      v.object({
        action: v.optional(v.string(), ''),
        container_image: v.optional(v.string()),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/erasure_code_profile', (c) => { throw new Error('Not implemented') })
  .post('/api/erasure_code_profile', sValidator('json', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/erasure_code_profile/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/erasure_code_profile/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/feature_toggles', (c) => { throw new Error('Not implemented') })
  .get('/api/feedback', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/feedback',
    sValidator(
      'json',
      v.object({
        api_key: v.optional(v.string()),
        description: v.string(),
        project: v.string(),
        subject: v.string(),
        tracker: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/feedback/api_key', (c) => { throw new Error('Not implemented') })
  .post('/api/feedback/api_key', sValidator('json', v.object({ api_key: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/feedback/api_key', (c) => { throw new Error('Not implemented') })
  .post('/api/grafana/dashboards', (c) => { throw new Error('Not implemented') })
  .get('/api/grafana/url', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/grafana/validation/:params',
    sValidator('param', v.object({ params: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/hardware/compression', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/hardware/hosts',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/hosts/:hostname',
    sValidator('param', v.object({ hostname: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/summary',
    sValidator('query', v.partial(v.object({ categories: v.string(), hostname: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/health/full', (c) => { throw new Error('Not implemented') })
  .get('/api/health/get_cluster_capacity', (c) => { throw new Error('Not implemented') })
  .get('/api/health/get_cluster_fsid', (c) => { throw new Error('Not implemented') })
  .get('/api/health/get_telemetry_status', (c) => { throw new Error('Not implemented') })
  .get('/api/health/minimal', (c) => { throw new Error('Not implemented') })
  .get('/api/health/snapshot', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/host',
    sValidator(
      'query',
      v.partial(
        v.object({
          sources: v.string(),
          facts: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          sort: v.string(),
          include_service_instances: v.pipe(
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
    '/api/host',
    sValidator(
      'json',
      v.object({
        addr: v.optional(v.pipe(v.string(), v.description('Network Address'))),
        hostname: v.pipe(v.string(), v.description('Hostname')),
        labels: v.optional(v.pipe(v.array(v.string()), v.description('Host Labels'))),
        status: v.optional(v.pipe(v.string(), v.description('Host Status'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/host/:hostname', sValidator('param', v.object({ hostname: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/host/:hostname',
    sValidator('param', v.object({ hostname: v.string() })),
    sValidator(
      'json',
      v.object({
        drain: v.pipe(v.optional(v.boolean(), false), v.description('Drain Host')),
        force: v.pipe(v.optional(v.boolean(), false), v.description('Force Enter Maintenance')),
        labels: v.optional(v.pipe(v.array(v.string()), v.description('Host Labels'))),
        maintenance: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enter/Exit Maintenance'),
        ),
        update_labels: v.pipe(v.optional(v.boolean(), false), v.description('Update Labels')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/host/:hostname', sValidator('param', v.object({ hostname: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/host/:hostname/daemons',
    sValidator('param', v.object({ hostname: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/devices',
    sValidator('param', v.object({ hostname: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/host/:hostname/identify_device',
    sValidator('param', v.object({ hostname: v.string() })),
    sValidator('json', v.object({ device: v.string(), duration: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/inventory',
    sValidator('param', v.object({ hostname: v.string() })),
    sValidator('query', v.partial(v.object({ refresh: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/smart',
    sValidator('param', v.object({ hostname: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/iscsi/discoveryauth', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/iscsi/discoveryauth',
    sValidator(
      'query',
      v.object({
        user: v.string(),
        password: v.string(),
        mutual_user: v.string(),
        mutual_password: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.object({
        mutual_password: v.pipe(v.string(), v.description('Mutual Password')),
        mutual_user: v.pipe(v.string(), v.description('Mutual UserName')),
        password: v.pipe(v.string(), v.description('Password')),
        user: v.pipe(v.string(), v.description('Username')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/iscsi/target', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/iscsi/target',
    sValidator(
      'json',
      v.partial(
        v.object({
          acl_enabled: v.string(),
          auth: v.string(),
          clients: v.string(),
          disks: v.string(),
          groups: v.string(),
          portals: v.string(),
          target_controls: v.string(),
          target_iqn: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iscsi/target/:target_iqn',
    sValidator('param', v.object({ target_iqn: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/iscsi/target/:target_iqn',
    sValidator('param', v.object({ target_iqn: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          acl_enabled: v.string(),
          auth: v.string(),
          clients: v.string(),
          disks: v.string(),
          groups: v.string(),
          new_target_iqn: v.string(),
          portals: v.string(),
          target_controls: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/iscsi/target/:target_iqn',
    sValidator('param', v.object({ target_iqn: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/logs/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/loki/label/:name/values',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/loki/labels', (c) => { throw new Error('Not implemented') })
  .get('/api/loki/query', (c) => { throw new Error('Not implemented') })
  .get('/api/loki/query_range', (c) => { throw new Error('Not implemented') })
  .get('/api/mgr/module', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/mgr/module/:module_name',
    sValidator('param', v.object({ module_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/mgr/module/:module_name',
    sValidator('param', v.object({ module_name: v.string() })),
    sValidator('json', v.object({ config: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/mgr/module/:module_name/disable',
    sValidator('param', v.object({ module_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/mgr/module/:module_name/enable',
    sValidator('param', v.object({ module_name: v.string() })),
    sValidator(
      'json',
      v.object({
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Force enablement when not all mgr daemons support the module'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/mgr/module/:module_name/options',
    sValidator('param', v.object({ module_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/monitor', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/motd',
    sValidator(
      'json',
      v.object({ expires: v.string(), message: v.string(), severity: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/motd/clear', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/multi-cluster/auth',
    sValidator(
      'json',
      v.object({
        cluster_alias: v.string(),
        hub_url: v.optional(v.string()),
        password: v.optional(v.string()),
        ssl_certificate: v.optional(v.string()),
        ssl_verify: v.optional(v.boolean(), false),
        ttl: v.optional(v.string()),
        url: v.string(),
        username: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/multi-cluster/check_token_status', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/multi-cluster/delete_cluster/:cluster_name/:cluster_user',
    sValidator('param', v.object({ cluster_name: v.string(), cluster_user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/multi-cluster/edit_cluster',
    sValidator(
      'json',
      v.object({
        cluster_alias: v.string(),
        name: v.string(),
        ssl_certificate: v.optional(v.string()),
        url: v.string(),
        username: v.string(),
        verify: v.optional(v.boolean(), false),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/multi-cluster/get_config', (c) => { throw new Error('Not implemented') })
  .get('/api/multi-cluster/get_prometheus_api_url', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/multi-cluster/reconnect_cluster',
    sValidator(
      'json',
      v.object({
        cluster_token: v.optional(v.string()),
        password: v.optional(v.string()),
        ssl_certificate: v.optional(v.string()),
        ssl_verify: v.optional(v.boolean(), false),
        ttl: v.optional(v.string()),
        url: v.string(),
        username: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/multi-cluster/security_config', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/multi-cluster/set_config',
    sValidator('json', v.object({ config: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/cluster',
    sValidator(
      'query',
      v.partial(
        v.object({
          info: v.pipe(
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
    '/api/nfs-ganesha/cluster',
    sValidator(
      'json',
      v.object({
        bind_addrs: v.optional(
          v.pipe(v.array(v.object({})), v.description('Host to IP bind address mappings')),
        ),
        cluster_id: v.pipe(v.string(), v.description('Cluster identifier')),
        enable_nfsv3: v.optional(v.pipe(v.boolean(), v.description('Enable NFSv3 protocol'))),
        enable_rdma: v.optional(v.pipe(v.boolean(), v.description('Enable NFS over RDMA'))),
        ingress: v.optional(v.pipe(v.boolean(), v.description('Enable ingress'))),
        ingress_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)',
            ),
          ),
        ),
        ingress_placement: v.optional(v.pipe(v.string(), v.description('Ingress placement spec'))),
        monitoring_addrs: v.optional(
          v.pipe(v.array(v.object({})), v.description('Host to IP monitoring address mappings')),
        ),
        monitoring_port: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Monitoring port')),
        ),
        networks: v.optional(v.pipe(v.array(v.string()), v.description('Public networks'))),
        placement: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Placement spec as string (e.g. "2 host1 host2") or object with hosts/label/count properties',
            ),
          ),
        ),
        port: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Port to use'))),
        rdma_port: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('RDMA port'))),
        virtual_ip: v.optional(v.pipe(v.string(), v.description('Virtual IP for ingress'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/cluster/:cluster_id',
    sValidator('param', v.object({ cluster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nfs-ganesha/cluster/:cluster_id',
    sValidator('param', v.object({ cluster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/export',
    sValidator('query', v.partial(v.object({ cluster_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nfs-ganesha/export',
    sValidator(
      'json',
      v.object({
        access_type: v.pipe(v.string(), v.description('Export access type')),
        clients: v.pipe(
          v.array(
            v.object({
              access_type: v.pipe(v.string(), v.description('Client access type')),
              addresses: v.pipe(v.array(v.string()), v.description('list of IP addresses')),
              squash: v.pipe(v.string(), v.description('Client squash policy')),
            }),
          ),
          v.description('List of client configurations'),
        ),
        cluster_id: v.pipe(v.string(), v.description('Cluster identifier')),
        fsal: v.pipe(
          v.object({
            fs_name: v.optional(v.pipe(v.string(), v.description('CephFS filesystem name'))),
            name: v.pipe(v.string(), v.description('name of FSAL')),
            sec_label_xattr: v.optional(
              v.pipe(v.string(), v.description('Name of xattr for security label')),
            ),
          }),
          v.description('FSAL configuration'),
        ),
        path: v.pipe(v.string(), v.description('Export path')),
        protocols: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('List of protocol types'),
        ),
        pseudo: v.pipe(v.string(), v.description('Pseudo FS path')),
        security_label: v.pipe(v.string(), v.description('Security label')),
        squash: v.pipe(v.string(), v.description('Export squash policy')),
        transports: v.pipe(v.array(v.string()), v.description('List of transport types')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    sValidator('param', v.object({ cluster_id: v.string(), export_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        export_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        access_type: v.pipe(v.string(), v.description('Export access type')),
        clients: v.pipe(
          v.array(
            v.object({
              access_type: v.pipe(v.string(), v.description('Client access type')),
              addresses: v.pipe(v.array(v.string()), v.description('list of IP addresses')),
              squash: v.pipe(v.string(), v.description('Client squash policy')),
            }),
          ),
          v.description('List of client configurations'),
        ),
        fsal: v.pipe(
          v.object({
            fs_name: v.optional(v.pipe(v.string(), v.description('CephFS filesystem name'))),
            name: v.pipe(v.string(), v.description('name of FSAL')),
            sec_label_xattr: v.optional(
              v.pipe(v.string(), v.description('Name of xattr for security label')),
            ),
          }),
          v.description('FSAL configuration'),
        ),
        path: v.pipe(v.string(), v.description('Export path')),
        protocols: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('List of protocol types'),
        ),
        pseudo: v.pipe(v.string(), v.description('Pseudo FS path')),
        security_label: v.pipe(v.string(), v.description('Security label')),
        squash: v.pipe(v.string(), v.description('Export squash policy')),
        transports: v.pipe(v.array(v.string()), v.description('List of transport types')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        export_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway',
    sValidator(
      'query',
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/nvmeof/gateway/group', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/nvmeof/gateway/io_stats',
    sValidator(
      'json',
      v.object({
        enabled: v.pipe(v.boolean(), v.description('Enable IO statistics collection')),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/listener_info/:nqn',
    sValidator('param', v.object({ nqn: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/log_level',
    sValidator(
      'query',
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/gateway/log_level',
    sValidator(
      'json',
      v.object({
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        log_level: v.pipe(v.string(), v.description('Log level')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/gateway/refresh_network',
    sValidator(
      'json',
      v.object({
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        nqn: v.pipe(v.optional(v.string(), ''), v.description('NVMeoF subsystem NQN')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/stats',
    sValidator(
      'query',
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/thread_stats',
    sValidator(
      'query',
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/version',
    sValidator(
      'query',
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/spdk/log_level',
    sValidator(
      'query',
      v.partial(
        v.object({
          all_log_flags: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          gw_group: v.string(),
          server_address: v.string(),
          traddr: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/spdk/log_level',
    sValidator(
      'json',
      v.partial(
        v.object({
          extra_log_flags: v.pipe(v.array(v.string()), v.description('Extra log flags')),
          gw_group: v.pipe(v.string(), v.description('NVMeoF gateway group')),
          log_level: v.pipe(v.string(), v.description('SPDK log level')),
          print_level: v.pipe(v.string(), v.description('SPDK print level')),
          server_address: v.pipe(v.string(), v.description('NVMeoF gateway address')),
          traddr: v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/spdk/log_level/disable',
    sValidator(
      'json',
      v.partial(
        v.object({
          extra_log_flags: v.pipe(v.array(v.string()), v.description('Extra log flags')),
          gw_group: v.pipe(v.string(), v.description('NVMeoF gateway group')),
          server_address: v.pipe(v.string(), v.description('NVMeoF gateway address')),
          traddr: v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem',
    sValidator(
      'query',
      v.partial(
        v.object({
          nqn: v.string(),
          serial_number: v.string(),
          gw_group: v.string(),
          server_address: v.string(),
          traddr: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem',
    sValidator(
      'json',
      v.object({
        dhchap_key: v.optional(v.pipe(v.string(), v.description('Subsystem DH-HMAC-CHAP key'))),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        max_namespaces: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Maximum number of namespaces')),
        ),
        model_name: v.optional(v.pipe(v.string(), v.description('Subsystem model name'))),
        network_mask: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Network mask to automatically create listeners'),
          ),
        ),
        no_group_append: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Do not append gateway group name to the NQN'),
        ),
        nqn: v.pipe(v.string(), v.description('NVMeoF subsystem NQN')),
        port: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Port to use for the created listeners'),
          ),
        ),
        secure_listeners: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Make all the auto-listeners for this subsystem secure'),
        ),
        serial_number: v.optional(v.pipe(v.string(), v.description('Subsystem serial number'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
        use_group_config_network_masks: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Automatically create listeners for this subsystem using the gateway group config's listener network masks",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn',
    sValidator('param', v.object({ nqn: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn',
    sValidator('param', v.object({ nqn: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          gw_group: v.string(),
          server_address: v.string(),
          traddr: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/change_key',
    sValidator('param', v.object({ nqn: v.string() })),
    sValidator(
      'json',
      v.object({
        dhchap_key: v.pipe(v.string(), v.description('Subsystem DH-HMAC-CHAP key')),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/connection',
    sValidator('param', v.object({ nqn: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/host',
    sValidator('param', v.object({ nqn: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/host',
    sValidator('param', v.object({ nqn: v.string() })),
    sValidator(
      'json',
      v.object({
        dhchap_controller_key: v.optional(v.string()),
        dhchap_key: v.optional(v.string()),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        host_nqn: v.pipe(v.string(), v.description('NVMeoF host NQN. Use "*" to allow any host.')),
        psk: v.optional(v.string()),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn',
    sValidator('param', v.object({ nqn: v.string(), host_nqn: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          gw_group: v.string(),
          server_address: v.string(),
          traddr: v.string(),
          keep_connections: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_controller_key',
    sValidator('param', v.object({ nqn: v.string(), host_nqn: v.string() })),
    sValidator(
      'json',
      v.object({
        dhchap_controller_key: v.pipe(
          v.string(),
          v.description('Host DH-HMAC-CHAP controller key'),
        ),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_key',
    sValidator('param', v.object({ nqn: v.string(), host_nqn: v.string() })),
    sValidator(
      'json',
      v.object({
        dhchap_key: v.pipe(v.string(), v.description('Host DH-HMAC-CHAP key')),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_controller_key',
    sValidator('param', v.object({ nqn: v.string(), host_nqn: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          gw_group: v.pipe(v.string(), v.description('NVMeoF gateway group')),
          server_address: v.pipe(v.string(), v.description('NVMeoF gateway address')),
          traddr: v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_key',
    sValidator('param', v.object({ nqn: v.string(), host_nqn: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          gw_group: v.pipe(v.string(), v.description('NVMeoF gateway group')),
          server_address: v.pipe(v.string(), v.description('NVMeoF gateway address')),
          traddr: v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/listener',
    sValidator('param', v.object({ nqn: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/listener',
    sValidator('param', v.object({ nqn: v.string() })),
    sValidator(
      'json',
      v.object({
        adrfam: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description('NVMeoF address family (0 - IPv4, 1 - IPv6)'),
        ),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Allow contradiction in security with existing listeners'),
        ),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        host_name: v.pipe(v.string(), v.description('NVMeoF hostname')),
        secure: v.pipe(v.optional(v.boolean(), false), v.description('Use a secure channel')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.pipe(v.string(), v.description('NVMeoF transport address')),
        trsvcid: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('NVMeoF transport service port')),
        ),
        verify_host_name: v.pipe(
          v.optional(v.boolean(), false),
          v.description("Fail if the host name doesn't match the gateway's host name"),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/listener/:host_name/:traddr/:trsvcid',
    sValidator(
      'param',
      v.object({
        nqn: v.string(),
        host_name: v.string(),
        traddr: v.string(),
        trsvcid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          adrfam: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          gw_group: v.string(),
          server_address: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace',
    sValidator('param', v.object({ nqn: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          nsid: v.string(),
          uuid: v.string(),
          gw_group: v.string(),
          server_address: v.string(),
          traddr: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/namespace',
    sValidator('param', v.object({ nqn: v.string() })),
    sValidator(
      'json',
      v.object({
        block_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 512),
          v.description('NVMeoF namespace block size'),
        ),
        create_image: v.pipe(v.optional(v.boolean(), false), v.description('Create RBD image')),
        disable_auto_resize: v.pipe(
          v.optional(v.string(), 'false'),
          v.description('Disable auto resize'),
        ),
        encryption_algorithm: v.optional(
          v.pipe(v.string(), v.description('Algorithm to use for encryption')),
        ),
        encryption_format: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Encryption format(s) to use, LUKS1 or LUKS2, separated by commas'),
          ),
        ),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Force create namespace even it image is used by other namespace'),
        ),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        key_id: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Key ID(s) to use for encryption pass phrases, separated by commas'),
          ),
        ),
        load_balancing_group: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Load balancing group')),
        ),
        location: v.optional(v.pipe(v.string(), v.description('Gateway location for namespace'))),
        no_auto_visible: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Namespace will be visible only for the allowed hosts'),
        ),
        nsid: v.optional(v.pipe(v.string(), v.description('Namespace ID'))),
        rados_namespace: v.optional(v.pipe(v.string(), v.description('RADOS namespace name'))),
        rbd_data_pool: v.optional(v.pipe(v.string(), v.description('RBD data pool name'))),
        rbd_image_name: v.pipe(v.string(), v.description('RBD image name')),
        rbd_image_size: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('RBD image size')),
        ),
        rbd_pool: v.pipe(v.optional(v.string(), 'rbd'), v.description('RBD pool name')),
        read_only: v.pipe(v.optional(v.string(), 'false'), v.description('Read only namespace')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Deprecated. Use `rbd_image_size` instead'),
          ),
        ),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
        trash_image: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Trash the RBD image when namespace is removed'),
        ),
        uuid: v.optional(v.pipe(v.string(), v.description('UUID'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/list_hosts',
    sValidator('param', v.object({ nqn: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          nsid: v.string(),
          uuid: v.string(),
          gw_group: v.string(),
          server_address: v.string(),
          traddr: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/list_locations',
    sValidator('param', v.object({ nqn: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          nsid: v.string(),
          uuid: v.string(),
          gw_group: v.string(),
          server_address: v.string(),
          traddr: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          force: v.string(),
          gw_group: v.string(),
          server_address: v.string(),
          traddr: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          gw_group: v.pipe(v.string(), v.description('NVMeoF gateway group')),
          load_balancing_group: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Load balancing group'),
          ),
          location: v.pipe(v.string(), v.description('Namespace location')),
          r_mbytes_per_second: v.pipe(v.pipe(v.number(), v.integer()), v.description('Read MB/s')),
          rbd_image_size: v.pipe(v.pipe(v.number(), v.integer()), v.description('RBD image size')),
          rw_ios_per_second: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Read/Write IOPS'),
          ),
          rw_mbytes_per_second: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Read/Write MB/s'),
          ),
          server_address: v.pipe(v.string(), v.description('NVMeoF gateway address')),
          traddr: v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
          trash_image: v.pipe(
            v.boolean(),
            v.description('Trash RBD image after removing namespace'),
          ),
          w_mbytes_per_second: v.pipe(v.pipe(v.number(), v.integer()), v.description('Write MB/s')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/add_host',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'json',
      v.object({
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow adding the host to the namespace even if the host has no access to the subsystem',
            ),
          ),
        ),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        host_nqn: v.pipe(v.string(), v.description('NVMeoF host NQN. Use "*" to allow any host.')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_load_balancing_group',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          gw_group: v.pipe(v.string(), v.description('NVMeoF gateway group')),
          load_balancing_group: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Load balancing group'),
          ),
          server_address: v.pipe(v.string(), v.description('NVMeoF gateway address')),
          traddr: v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_location',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'json',
      v.object({
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        location: v.pipe(v.string(), v.description('Gateway location for namespace')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_visibility',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'json',
      v.object({
        auto_visible: v.pipe(v.boolean(), v.description('True if visible to all hosts')),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description('True if visible to all hosts'),
        ),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/del_host',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'json',
      v.object({
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        host_nqn: v.pipe(v.string(), v.description('NVMeoF host NQN. Use "*" to allow any host.')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/io_stats',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ gw_group: v.string(), server_address: v.string(), traddr: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/refresh_size',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          gw_group: v.pipe(v.string(), v.description('NVMeoF gateway group')),
          server_address: v.pipe(v.string(), v.description('NVMeoF gateway address')),
          traddr: v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/resize',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'json',
      v.object({
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        rbd_image_size: v.pipe(v.pipe(v.number(), v.integer()), v.description('RBD image size')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_auto_resize',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'json',
      v.object({
        auto_resize_enabled: v.pipe(
          v.boolean(),
          v.description('Enable or disable auto resize of namespace when RBD image is resized'),
        ),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_qos',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'json',
      v.object({
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Set QOS limits even if they were changed by RBD'),
        ),
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        r_mbytes_per_second: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Read MB/s')),
        ),
        rw_ios_per_second: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Read/Write IOPS')),
        ),
        rw_mbytes_per_second: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Read/Write MB/s')),
        ),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
        w_mbytes_per_second: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Write MB/s')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_rbd_trash_image',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'json',
      v.object({
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        rbd_trash_image_on_delete: v.pipe(v.boolean(), v.description('True if active')),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/unpin',
    sValidator('param', v.object({ nqn: v.string(), nsid: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          gw_group: v.pipe(v.string(), v.description('NVMeoF gateway group')),
          server_address: v.pipe(v.string(), v.description('NVMeoF gateway address')),
          traddr: v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/use_group_config_network_masks',
    sValidator('param', v.object({ nqn: v.string() })),
    sValidator(
      'json',
      v.object({
        gw_group: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway group'))),
        server_address: v.optional(v.pipe(v.string(), v.description('NVMeoF gateway address'))),
        traddr: v.optional(
          v.pipe(v.string(), v.description('NVMeoF gateway address (deprecated)')),
        ),
        use_group_config_network_masks: v.pipe(
          v.boolean(),
          v.description('Enable or disable the group config network mask'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd',
    sValidator('json', v.object({ data: v.string(), method: v.string(), tracking_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/flags', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/osd/flags',
    sValidator(
      'json',
      v.object({
        flags: v.pipe(
          v.array(v.string()),
          v.description(
            'List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/flags/individual', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/osd/flags/individual',
    sValidator(
      'json',
      v.object({
        flags: v.pipe(
          v.partial(
            v.object({
              nodown: v.pipe(v.boolean(), v.description('Sets/unsets `nodown`')),
              noin: v.pipe(v.boolean(), v.description('Sets/unsets `noin`')),
              noout: v.pipe(v.boolean(), v.description('Sets/unsets `noout`')),
              noup: v.pipe(v.boolean(), v.description('Sets/unsets `noup`')),
            }),
          ),
          v.description(
            'Directory of flags to set or unset. The flags `noin`, `noout`, `noup` and `nodown` are going to be considered only.',
          ),
        ),
        ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('List of OSD ids the flags should be applied to.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/safe_to_delete', sValidator('query', v.object({ svc_ids: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/osd/safe_to_destroy', sValidator('query', v.object({ ids: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/osd/settings', (c) => { throw new Error('Not implemented') })
  .get('/api/osd/:svc_id', sValidator('param', v.object({ svc_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/osd/:svc_id',
    sValidator('param', v.object({ svc_id: v.string() })),
    sValidator('json', v.object({ device_class: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/osd/:svc_id',
    sValidator('param', v.object({ svc_id: v.string() })),
    sValidator('query', v.partial(v.object({ preserve_id: v.string(), force: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/destroy',
    sValidator('param', v.object({ svc_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/:svc_id/devices', sValidator('param', v.object({ svc_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/osd/:svc_id/histogram',
    sValidator('param', v.object({ svc_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/osd/:svc_id/mark',
    sValidator('param', v.object({ svc_id: v.string() })),
    sValidator('json', v.object({ action: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/osd/:svc_id/purge', sValidator('param', v.object({ svc_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/osd/:svc_id/reweight',
    sValidator('param', v.object({ svc_id: v.string() })),
    sValidator('json', v.object({ weight: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/scrub',
    sValidator('param', v.object({ svc_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          deep: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', v.object({ deep: v.optional(v.boolean(), false) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/:svc_id/smart', sValidator('param', v.object({ svc_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/perf_counters', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/perf_counters/mds/:service_id',
    sValidator('param', v.object({ service_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mgr/:service_id',
    sValidator('param', v.object({ service_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mon/:service_id',
    sValidator('param', v.object({ service_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/osd/:service_id',
    sValidator('param', v.object({ service_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/rbd-mirror/:service_id',
    sValidator('param', v.object({ service_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/rgw/:service_id',
    sValidator('param', v.object({ service_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/tcmu-runner/:service_id',
    sValidator('param', v.object({ service_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool',
    sValidator(
      'query',
      v.partial(
        v.object({
          attrs: v.string(),
          stats: v.pipe(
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
    '/api/pool',
    sValidator('json', v.object({ pool: v.optional(v.string(), 'rbd-mirror') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool/:pool_name',
    sValidator('param', v.object({ pool_name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          attrs: v.string(),
          stats: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pool/:pool_name',
    sValidator('param', v.object({ pool_name: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          application_metadata: v.string(),
          configuration: v.string(),
          flags: v.string(),
          rbd_mirroring: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pool/:pool_name',
    sValidator('param', v.object({ pool_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool/:pool_name/configuration',
    sValidator('param', v.object({ pool_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pool/:pool_name/migrate',
    sValidator('param', v.object({ pool_name: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          autoscale_mode: v.string(),
          bulk: v.string(),
          crimson: v.string(),
          enable_ec_optimizations: v.string(),
          erasure_code_profile: v.string(),
          expected_num_objects: v.pipe(v.number(), v.integer()),
          force_pg_limit: v.string(),
          pg_num: v.pipe(v.number(), v.integer()),
          pg_num_max: v.pipe(v.number(), v.integer()),
          pg_num_min: v.pipe(v.number(), v.integer()),
          pgp_num: v.pipe(v.number(), v.integer()),
          pool_type: v.string(),
          rule: v.string(),
          size: v.pipe(v.number(), v.integer()),
          target_size_bytes: v.pipe(v.number(), v.integer()),
          target_size_ratio: v.pipe(v.number(), v.integer()),
          yes_i_really_mean_it: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus',
    sValidator(
      'query',
      v.partial(
        v.object({
          cluster_filter: v.pipe(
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
    '/api/prometheus/alertgroup',
    sValidator(
      'query',
      v.partial(
        v.object({
          cluster_filter: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/prometheus/data', (c) => { throw new Error('Not implemented') })
  .get('/api/prometheus/notifications', (c) => { throw new Error('Not implemented') })
  .get('/api/prometheus/prometheus_query_data', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/prometheus/remove_remote_write',
    sValidator('json', v.object({ url: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/prometheus/rules', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/prometheus/set_remote_write',
    sValidator(
      'json',
      v.object({ remote_write_allowed_metrics: v.string(), remote_write_url: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/prometheus/silence', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/prometheus/silence/:s_id',
    sValidator('param', v.object({ s_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/prometheus/silences', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/accounts',
    sValidator(
      'query',
      v.partial(
        v.object({
          daemon_name: v.string(),
          detailed: v.pipe(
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
    '/api/rgw/accounts',
    sValidator(
      'json',
      v.object({
        account_name: v.pipe(v.string(), v.description('Account name')),
        daemon_name: v.optional(v.pipe(v.string(), v.description('Name of the daemon'))),
        email: v.optional(v.pipe(v.string(), v.description('Email'))),
        max_access_keys: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Max access keys')),
        ),
        max_buckets: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Max buckets')),
        ),
        max_group: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Max groups'))),
        max_roles: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Max roles'))),
        max_users: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Max users'))),
        tenant: v.optional(v.pipe(v.string(), v.description('Tenant'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/exists',
    sValidator(
      'query',
      v.object({ account_name: v.string(), daemon_name: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator('query', v.partial(v.object({ daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator(
      'json',
      v.object({
        account_name: v.pipe(v.string(), v.description('Account name')),
        daemon_name: v.optional(v.pipe(v.string(), v.description('Name of the daemon'))),
        email: v.optional(v.pipe(v.string(), v.description('Email'))),
        max_access_keys: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Max access keys')),
        ),
        max_buckets: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Max buckets')),
        ),
        max_group: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Max groups'))),
        max_roles: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Max roles'))),
        max_users: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Max users'))),
        tenant: v.optional(v.pipe(v.string(), v.description('Tenant'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator('query', v.partial(v.object({ daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/quota',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator(
      'json',
      v.object({
        enabled: v.string(),
        max_objects: v.pipe(v.string(), v.description('Max objects')),
        max_size: v.pipe(v.string(), v.description('Max size')),
        quota_type: v.pipe(v.string(), v.description('Quota type')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/quota/status',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator(
      'json',
      v.object({
        quota_status: v.pipe(v.string(), v.description('Quota status')),
        quota_type: v.pipe(v.string(), v.description('Quota type')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles',
    sValidator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/roles',
    sValidator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ max_session_duration: v.string(), role_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts/:account_id/roles',
    sValidator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        role_assume_policy_doc: v.optional(v.string(), ''),
        role_name: v.optional(v.string(), ''),
        role_path: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    sValidator(
      'param',
      v.object({
        role_name: v.string(),
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    sValidator(
      'param',
      v.object({
        role_name: v.string(),
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    sValidator('param', v.object({ role_name: v.string(), account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    sValidator('param', v.object({ role_name: v.string(), account_id: v.string() })),
    sValidator(
      'json',
      v.object({
        policy_doc: v.pipe(v.string(), v.description('Policy document JSON')),
        policy_name: v.pipe(v.string(), v.description('Policy name')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    sValidator(
      'param',
      v.object({ role_name: v.string(), policy_name: v.string(), account_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    sValidator(
      'param',
      v.object({ role_name: v.string(), policy_name: v.string(), account_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket',
    sValidator(
      'query',
      v.partial(
        v.object({
          stats: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          daemon_name: v.string(),
          uid: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/bucket',
    sValidator(
      'json',
      v.object({
        bucket: v.string(),
        bucket_policy: v.optional(v.string()),
        canned_acl: v.optional(v.string()),
        daemon_name: v.optional(v.string()),
        encryption_state: v.optional(v.string(), 'false'),
        encryption_type: v.optional(v.string()),
        key_id: v.optional(v.string()),
        lock_enabled: v.optional(v.string(), 'false'),
        lock_mode: v.optional(v.string()),
        lock_retention_period_days: v.optional(v.string()),
        lock_retention_period_years: v.optional(v.string()),
        placement_target: v.optional(v.string()),
        replication: v.optional(v.string(), 'false'),
        tags: v.optional(v.string()),
        uid: v.string(),
        zonegroup: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/deleteEncryption',
    sValidator(
      'query',
      v.object({
        bucket_name: v.string(),
        daemon_name: v.optional(v.string()),
        owner: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/getEncryption',
    sValidator(
      'query',
      v.object({
        bucket_name: v.string(),
        daemon_name: v.optional(v.string()),
        owner: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/getEncryptionConfig',
    sValidator('query', v.partial(v.object({ daemon_name: v.string(), owner: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/lifecycle',
    sValidator(
      'query',
      v.partial(
        v.object({
          bucket_name: v.string(),
          daemon_name: v.string(),
          owner: v.string(),
          tenant: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/lifecycle',
    sValidator(
      'json',
      v.object({
        bucket_name: v.optional(v.string(), ''),
        daemon_name: v.optional(v.string()),
        lifecycle: v.optional(v.string(), ''),
        owner: v.optional(v.string()),
        tenant: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/notification',
    sValidator(
      'query',
      v.object({
        bucket_name: v.string(),
        daemon_name: v.optional(v.string()),
        owner: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/notification',
    sValidator(
      'json',
      v.object({
        bucket_name: v.string(),
        daemon_name: v.optional(v.string()),
        notification: v.optional(v.string(), ''),
        owner: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/notification',
    sValidator(
      'query',
      v.object({
        bucket_name: v.string(),
        notification_id: v.string(),
        daemon_name: v.optional(v.string()),
        owner: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/ratelimit',
    sValidator('query', v.partial(v.object({ daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/setEncryptionConfig',
    sValidator(
      'json',
      v.partial(
        v.object({
          config: v.string(),
          daemon_name: v.string(),
          encryption_type: v.string(),
          kms_provider: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/:bucket',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator('query', v.partial(v.object({ daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/:bucket',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator(
      'json',
      v.object({
        bucket_id: v.string(),
        bucket_policy: v.optional(v.string()),
        canned_acl: v.optional(v.string()),
        daemon_name: v.optional(v.string()),
        encryption_state: v.optional(v.string(), 'false'),
        encryption_type: v.optional(v.string()),
        key_id: v.optional(v.string()),
        lifecycle: v.optional(v.string()),
        lock_mode: v.optional(v.string()),
        lock_retention_period_days: v.optional(v.string()),
        lock_retention_period_years: v.optional(v.string()),
        mfa_delete: v.optional(v.string()),
        mfa_token_pin: v.optional(v.string()),
        mfa_token_serial: v.optional(v.string()),
        replication: v.optional(v.string()),
        tags: v.optional(v.string()),
        uid: v.optional(v.string()),
        versioning_state: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/:bucket',
    sValidator('param', v.object({ bucket: v.string() })),
    sValidator('query', v.partial(v.object({ daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/:uid/ratelimit',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator('query', v.partial(v.object({ daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/:uid/ratelimit',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator(
      'json',
      v.object({
        daemon_name: v.optional(v.string()),
        enabled: v.string(),
        max_read_bytes: v.string(),
        max_read_ops: v.string(),
        max_write_bytes: v.string(),
        max_write_ops: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/daemon', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/rgw/daemon/set_multisite_config',
    sValidator(
      'json',
      v.partial(
        v.object({
          daemon_name: v.string(),
          realm_name: v.string(),
          zone_name: v.string(),
          zonegroup_name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/daemon/:svc_id', sValidator('param', v.object({ svc_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/rgw/multisite/sync-flow',
    sValidator(
      'json',
      v.object({
        bucket_name: v.optional(v.string(), ''),
        daemon_name: v.optional(v.string(), ''),
        destination_zone: v.optional(v.string()),
        flow_id: v.string(),
        flow_type: v.string(),
        group_id: v.string(),
        source_zone: v.optional(v.string()),
        zones: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-flow/:flow_id/:flow_type/:group_id',
    sValidator(
      'param',
      v.object({ flow_id: v.string(), flow_type: v.string(), group_id: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          source_zone: v.string(),
          destination_zone: v.string(),
          zones: v.string(),
          bucket_name: v.string(),
          daemon_name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-pipe',
    sValidator(
      'json',
      v.object({
        bucket_name: v.optional(v.string(), ''),
        daemon_name: v.optional(v.string(), ''),
        destination_bucket: v.optional(v.string(), ''),
        destination_zones: v.string(),
        group_id: v.string(),
        mode: v.optional(v.string(), ''),
        pipe_id: v.string(),
        source_bucket: v.optional(v.string(), ''),
        source_zones: v.string(),
        user: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-pipe/:group_id/:pipe_id',
    sValidator('param', v.object({ group_id: v.string(), pipe_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          source_zones: v.string(),
          destination_zones: v.string(),
          bucket_name: v.string(),
          daemon_name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync-policy',
    sValidator(
      'query',
      v.partial(
        v.object({
          bucket_name: v.string(),
          zonegroup_name: v.string(),
          all_policy: v.string(),
          daemon_name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-policy-group',
    sValidator(
      'json',
      v.object({
        bucket_name: v.optional(v.string(), ''),
        daemon_name: v.optional(v.string(), ''),
        group_id: v.string(),
        status: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/multisite/sync-policy-group',
    sValidator(
      'json',
      v.object({
        bucket_name: v.optional(v.string(), ''),
        daemon_name: v.optional(v.string(), ''),
        group_id: v.string(),
        status: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    sValidator('param', v.object({ group_id: v.string() })),
    sValidator('query', v.partial(v.object({ bucket_name: v.string(), daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    sValidator('param', v.object({ group_id: v.string() })),
    sValidator('query', v.partial(v.object({ bucket_name: v.string(), daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync_status',
    sValidator('query', v.partial(v.object({ daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/realm',
    sValidator('query', v.partial(v.object({ replicable: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/realm',
    sValidator('json', v.object({ default: v.string(), realm_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/realm/get_all_realms_info', (c) => { throw new Error('Not implemented') })
  .get('/api/rgw/realm/get_realm_tokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/realm/import_realm_token',
    sValidator(
      'json',
      v.object({
        placement_spec: v.optional(v.string()),
        port: v.string(),
        realm_token: v.string(),
        tier_type: v.optional(v.string()),
        zone_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/realm/:realm_name',
    sValidator('param', v.object({ realm_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/realm/:realm_name',
    sValidator('param', v.object({ realm_name: v.string() })),
    sValidator(
      'json',
      v.object({ default: v.optional(v.string(), ''), new_realm_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/realm/:realm_name',
    sValidator('param', v.object({ realm_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/site',
    sValidator('query', v.partial(v.object({ query: v.string(), daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/topic', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/topic',
    sValidator(
      'json',
      v.object({
        ack_level: v.optional(v.pipe(v.string(), v.description('Amqp ack level'))),
        amqp_exchange: v.optional(v.pipe(v.string(), v.description('Amqp exchange'))),
        ca_location: v.optional(v.pipe(v.string(), v.description('Ca location'))),
        cloud_events: v.pipe(v.optional(v.string(), 'false'), v.description('Cloud events')),
        daemon_name: v.optional(v.pipe(v.string(), v.description('Name of the daemon'))),
        kafka_brokers: v.optional(v.pipe(v.string(), v.description('Kafka brokers'))),
        max_retries: v.optional(v.pipe(v.string(), v.description('Max retries'))),
        mechanism: v.optional(v.pipe(v.string(), v.description('Mechanism'))),
        name: v.pipe(v.string(), v.description('Name of the topic')),
        opaque_data: v.optional(v.pipe(v.string(), v.description('OpaqueData'))),
        owner: v.optional(v.pipe(v.string(), v.description('Name of the owner'))),
        persistent: v.pipe(v.optional(v.boolean(), false), v.description('Persistent')),
        policy: v.optional(v.pipe(v.string(), v.description('Policy'))),
        push_endpoint: v.optional(v.pipe(v.string(), v.description('Push Endpoint'))),
        retry_sleep_duration: v.optional(v.pipe(v.string(), v.description('Retry sleep duration'))),
        time_to_live: v.optional(v.pipe(v.string(), v.description('Time to live'))),
        use_ssl: v.pipe(v.optional(v.boolean(), false), v.description('Use ssl')),
        verify_ssl: v.pipe(v.optional(v.boolean(), false), v.description('Verify ssl')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/topic/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/rgw/topic/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/user',
    sValidator(
      'query',
      v.partial(
        v.object({
          daemon_name: v.string(),
          detailed: v.pipe(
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
    '/api/rgw/user',
    sValidator(
      'json',
      v.object({
        access_key: v.optional(v.string()),
        account_id: v.optional(v.pipe(v.number(), v.integer())),
        account_policies: v.optional(v.pipe(v.number(), v.integer())),
        account_root_user: v.optional(v.pipe(v.number(), v.integer())),
        daemon_name: v.optional(v.string()),
        display_name: v.string(),
        email: v.optional(v.string()),
        generate_key: v.optional(v.string()),
        max_buckets: v.optional(v.string()),
        secret_key: v.optional(v.string()),
        suspended: v.optional(v.string()),
        system: v.optional(v.string()),
        uid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/get_emails',
    sValidator('query', v.partial(v.object({ daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/ratelimit',
    sValidator('query', v.partial(v.object({ daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          daemon_name: v.string(),
          stats: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          account_id: v.pipe(v.number(), v.integer()),
          account_policies: v.pipe(v.number(), v.integer()),
          account_root_user: v.pipe(v.number(), v.integer()),
          daemon_name: v.string(),
          display_name: v.string(),
          email: v.string(),
          max_buckets: v.string(),
          suspended: v.string(),
          system: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator('query', v.partial(v.object({ daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/capability',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator(
      'json',
      v.object({ daemon_name: v.optional(v.string()), perm: v.string(), type: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/capability',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator(
      'query',
      v.object({ type: v.string(), perm: v.string(), daemon_name: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/key',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator(
      'json',
      v.object({
        access_key: v.optional(v.string()),
        daemon_name: v.optional(v.string()),
        generate_key: v.optional(v.string(), 'true'),
        key_type: v.optional(v.string(), 's3'),
        secret_key: v.optional(v.string()),
        subuser: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/key',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          key_type: v.string(),
          subuser: v.string(),
          access_key: v.string(),
          daemon_name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid/quota',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator('query', v.partial(v.object({ daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid/quota',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator(
      'json',
      v.object({
        daemon_name: v.optional(v.string()),
        enabled: v.string(),
        max_objects: v.string(),
        max_size_kb: v.pipe(v.number(), v.integer()),
        quota_type: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid/ratelimit',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator('query', v.partial(v.object({ daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid/ratelimit',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator(
      'json',
      v.object({
        daemon_name: v.optional(v.string()),
        enabled: v.optional(v.boolean(), false),
        max_read_bytes: v.optional(v.pipe(v.number(), v.integer()), 0),
        max_read_ops: v.optional(v.pipe(v.number(), v.integer()), 0),
        max_write_bytes: v.optional(v.pipe(v.number(), v.integer()), 0),
        max_write_ops: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/subuser',
    sValidator('param', v.object({ uid: v.string() })),
    sValidator(
      'json',
      v.object({
        access: v.string(),
        access_key: v.optional(v.string()),
        daemon_name: v.optional(v.string()),
        generate_secret: v.optional(v.string(), 'true'),
        key_type: v.optional(v.string(), 's3'),
        secret_key: v.optional(v.string()),
        subuser: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/subuser/:subuser',
    sValidator('param', v.object({ uid: v.string(), subuser: v.string() })),
    sValidator('query', v.partial(v.object({ purge_keys: v.string(), daemon_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zone', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/zone',
    sValidator(
      'json',
      v.object({
        access_key: v.optional(v.string()),
        default: v.optional(v.boolean(), false),
        master: v.optional(v.boolean(), false),
        secret_key: v.optional(v.string()),
        sync_from: v.optional(v.string(), ''),
        sync_from_all: v.optional(v.string(), ''),
        tier_type: v.optional(v.string(), ''),
        zone_endpoints: v.optional(v.string()),
        zone_name: v.string(),
        zonegroup_name: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/create_system_user',
    sValidator('json', v.object({ userName: v.string(), zoneName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zone/get_all_zones_info', (c) => { throw new Error('Not implemented') })
  .get('/api/rgw/zone/get_pool_names', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/zone/get_user_list',
    sValidator('query', v.partial(v.object({ zoneName: v.string(), realmName: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/storage-class',
    sValidator(
      'json',
      v.object({
        compression: v.optional(v.string(), ''),
        data_pool: v.string(),
        placement_target: v.string(),
        storage_class: v.string(),
        zone_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zone/storage-class',
    sValidator(
      'json',
      v.object({
        compression: v.optional(v.string(), ''),
        data_pool: v.string(),
        placement_target: v.string(),
        storage_class: v.string(),
        zone_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zone/:zone_name',
    sValidator('param', v.object({ zone_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/:zone_name',
    sValidator('param', v.object({ zone_name: v.string() })),
    sValidator(
      'json',
      v.object({
        access_key: v.optional(v.string(), ''),
        compression: v.optional(v.string(), ''),
        data_extra_pool: v.optional(v.string(), ''),
        data_pool: v.optional(v.string(), ''),
        data_pool_class: v.optional(v.string(), ''),
        default: v.optional(v.string(), ''),
        index_pool: v.optional(v.string(), ''),
        master: v.optional(v.string(), ''),
        new_zone_name: v.string(),
        placement_target: v.optional(v.string(), ''),
        secret_key: v.optional(v.string(), ''),
        storage_class: v.optional(v.string(), ''),
        sync_from: v.optional(v.string(), ''),
        sync_from_all: v.optional(v.string(), ''),
        sync_from_rm: v.optional(v.string(), ''),
        tier_type: v.optional(v.string(), ''),
        zone_endpoints: v.optional(v.string(), ''),
        zonegroup_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zone/:zone_name',
    sValidator('param', v.object({ zone_name: v.string() })),
    sValidator(
      'query',
      v.object({
        delete_pools: v.string(),
        pools: v.optional(v.string()),
        zonegroup_name: v.optional(v.string()),
        realm_name: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zonegroup', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/zonegroup',
    sValidator(
      'json',
      v.object({
        default: v.optional(v.string()),
        master: v.optional(v.string()),
        realm_name: v.string(),
        zonegroup_endpoints: v.optional(v.string()),
        zonegroup_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zonegroup/get_all_zonegroups_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/zonegroup/get_placement_target_by_placement_id/:placement_id',
    sValidator('param', v.object({ placement_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zonegroup/storage-class',
    sValidator(
      'json',
      v.object({ placement_targets: v.optional(v.string()), zone_group: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zonegroup/storage-class',
    sValidator(
      'json',
      v.object({ placement_targets: v.optional(v.string()), zone_group: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zonegroup/storage-class/:placement_id/:storage_class',
    sValidator('param', v.object({ placement_id: v.string(), storage_class: v.string() })),
    sValidator('query', v.partial(v.object({ zone_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zonegroup/:zonegroup_name',
    sValidator('param', v.object({ zonegroup_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zonegroup/:zonegroup_name',
    sValidator('param', v.object({ zonegroup_name: v.string() })),
    sValidator(
      'json',
      v.object({
        add_zones: v.optional(v.string()),
        default: v.optional(v.string(), ''),
        master: v.optional(v.string(), ''),
        new_zonegroup_name: v.string(),
        placement_targets: v.optional(v.string()),
        realm_name: v.string(),
        remove_zones: v.optional(v.string()),
        zonegroup_endpoints: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zonegroup/:zonegroup_name',
    sValidator('param', v.object({ zonegroup_name: v.string() })),
    sValidator(
      'query',
      v.object({
        delete_pools: v.string(),
        pools: v.optional(v.string()),
        realm_name: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/role', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/role',
    sValidator(
      'json',
      v.partial(
        v.object({ description: v.string(), name: v.string(), scopes_permissions: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/role/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/role/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.partial(v.object({ description: v.string(), scopes_permissions: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/role/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/role/:name/clone',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', v.object({ new_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service',
    sValidator(
      'query',
      v.partial(
        v.object({
          service_name: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/service',
    sValidator('json', v.object({ service_name: v.string(), service_spec: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/certificate',
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.string(),
          scope: v.string(),
          service_type: v.string(),
          include_cephadm_signed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/service/certificate/root-ca', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/service/certificate/:service_name',
    sValidator('param', v.object({ service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/service/known_types', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/service/:service_name',
    sValidator('param', v.object({ service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/service/:service_name',
    sValidator('param', v.object({ service_name: v.string() })),
    sValidator('json', v.object({ service_spec: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/service/:service_name',
    sValidator('param', v.object({ service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/:service_name/daemons',
    sValidator('param', v.object({ service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings', sValidator('query', v.partial(v.object({ names: v.string() }))), (c) => { throw new Error('Not implemented') })
  .put('/api/settings', (c) => { throw new Error('Not implemented') })
  .get('/api/settings/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/settings/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', v.object({ value: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/settings/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/smb/cluster', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/smb/cluster',
    sValidator(
      'json',
      v.object({ cluster_resource: v.pipe(v.string(), v.description('cluster_resource')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/cluster/:cluster_id',
    sValidator('param', v.object({ cluster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/cluster/:cluster_id',
    sValidator('param', v.object({ cluster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/smb/joinauth', (c) => { throw new Error('Not implemented') })
  .post('/api/smb/joinauth', sValidator('json', v.object({ join_auth: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/smb/joinauth/:auth_id',
    sValidator('param', v.object({ auth_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/joinauth/:auth_id',
    sValidator('param', v.object({ auth_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/share',
    sValidator('query', v.partial(v.object({ cluster_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/smb/share',
    sValidator(
      'json',
      v.object({ share_resource: v.pipe(v.string(), v.description('share_resource')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/smb/share/qos',
    sValidator(
      'json',
      v.object({
        cluster_id: v.pipe(v.string(), v.description('Unique identifier for the cluster')),
        read_bw_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Max read bandwidth B/s (0=disabled)'),
          ),
        ),
        read_delay_max: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Max read delay in seconds (0-300)'),
          ),
        ),
        read_iops_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Max read IOPS (0=disabled, 0-1000000)'),
          ),
        ),
        share_id: v.pipe(v.string(), v.description('Unique identifier for the share')),
        write_bw_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Max write bandwidth B/s (0=disabled)'),
          ),
        ),
        write_delay_max: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Max write delay in seconds (0-300)'),
          ),
        ),
        write_iops_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Max write IOPS (0=disabled, 0-1000000)'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/share/:cluster_id/:share_id',
    sValidator('param', v.object({ cluster_id: v.string(), share_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/share/:cluster_id/:share_id',
    sValidator('param', v.object({ cluster_id: v.string(), share_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/smb/usersgroups', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/smb/usersgroups',
    sValidator('json', v.object({ usersgroups: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/usersgroups/:users_groups_id',
    sValidator('param', v.object({ users_groups_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/usersgroups/:users_groups_id',
    sValidator('param', v.object({ users_groups_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/summary', (c) => { throw new Error('Not implemented') })
  .get('/api/task', sValidator('query', v.partial(v.object({ name: v.string() }))), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/telemetry',
    sValidator(
      'json',
      v.object({ enable: v.optional(v.boolean(), true), license_name: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/telemetry/report', (c) => { throw new Error('Not implemented') })
  .get('/api/user', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/user',
    sValidator(
      'json',
      v.object({
        email: v.optional(v.string()),
        enabled: v.optional(v.boolean(), true),
        name: v.optional(v.string()),
        password: v.optional(v.string()),
        pwdExpirationDate: v.optional(v.string()),
        pwdUpdateRequired: v.optional(v.boolean(), true),
        roles: v.optional(v.string()),
        username: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/validate_password',
    sValidator(
      'json',
      v.object({
        old_password: v.optional(v.string()),
        password: v.string(),
        username: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/:username', sValidator('param', v.object({ username: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/user/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'json',
      v.object({
        email: v.optional(v.string()),
        enabled: v.optional(v.string()),
        name: v.optional(v.string()),
        password: v.optional(v.string()),
        pwdExpirationDate: v.optional(v.string()),
        pwdUpdateRequired: v.optional(v.boolean(), false),
        roles: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/user/:username', sValidator('param', v.object({ username: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/user/:username/change_password',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', v.object({ new_password: v.string(), old_password: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
