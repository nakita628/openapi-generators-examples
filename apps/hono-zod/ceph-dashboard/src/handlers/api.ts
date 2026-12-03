import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .post(
    '/api/auth',
    sValidator(
      'json',
      z.object({
        password: z.string().meta({ description: 'Password' }),
        ttl: z.int().meta({ description: 'Token Time to Live (in hours)' }).exactOptional(),
        username: z.string().meta({ description: 'Username' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/check',
    sValidator('query', z.object({ token: z.string() })),
    sValidator(
      'json',
      z.object({ token: z.string().meta({ description: 'Authentication Token' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/auth/logout', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/block/image',
    sValidator(
      'query',
      z.object({
        pool_name: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image',
    sValidator(
      'json',
      z.object({
        configuration: z.string().exactOptional(),
        data_pool: z.string().exactOptional(),
        features: z.string().exactOptional(),
        metadata: z.string().exactOptional(),
        mirror_mode: z.string().exactOptional(),
        name: z.string(),
        namespace: z.string().exactOptional(),
        obj_size: z.int().exactOptional(),
        pool_name: z.string(),
        schedule_interval: z.string().default('').exactOptional(),
        size: z.int(),
        stripe_count: z.int().exactOptional(),
        stripe_unit: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/image/clone_format_version', (c) => { throw new Error('Not implemented') })
  .get('/api/block/image/default_features', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/block/image/trash',
    sValidator('query', z.object({ pool_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/trash/purge',
    sValidator('query', z.object({ pool_name: z.string().exactOptional() })),
    sValidator('json', z.object({ pool_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/trash/:image_id_spec',
    sValidator('param', z.object({ image_id_spec: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/trash/:image_id_spec/restore',
    sValidator('param', z.object({ image_id_spec: z.string() })),
    sValidator('json', z.object({ new_image_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/image/:image_spec',
    sValidator('param', z.object({ image_spec: z.string() })),
    sValidator('query', z.object({ omit_usage: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/image/:image_spec',
    sValidator('param', z.object({ image_spec: z.string() })),
    sValidator(
      'json',
      z.object({
        configuration: z.string().exactOptional(),
        enable_mirror: z.string().exactOptional(),
        features: z.string().exactOptional(),
        force: z.boolean().default(false).exactOptional(),
        image_mirror_mode: z.string().exactOptional(),
        metadata: z.string().exactOptional(),
        mirror_mode: z.string().exactOptional(),
        name: z.string().exactOptional(),
        primary: z.string().exactOptional(),
        remove_scheduling: z.boolean().default(false).exactOptional(),
        resync: z.boolean().default(false).exactOptional(),
        schedule_interval: z.string().default('').exactOptional(),
        schedule_level: z.string().exactOptional(),
        size: z.int().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/:image_spec',
    sValidator('param', z.object({ image_spec: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/copy',
    sValidator('param', z.object({ image_spec: z.string() })),
    sValidator(
      'json',
      z.object({
        configuration: z.string().exactOptional(),
        data_pool: z.string().exactOptional(),
        dest_image_name: z.string(),
        dest_namespace: z.string(),
        dest_pool_name: z.string(),
        features: z.string().exactOptional(),
        metadata: z.string().exactOptional(),
        obj_size: z.int().exactOptional(),
        snapshot_name: z.string().exactOptional(),
        stripe_count: z.int().exactOptional(),
        stripe_unit: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/flatten',
    sValidator('param', z.object({ image_spec: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/move_trash',
    sValidator('param', z.object({ image_spec: z.string() })),
    sValidator('json', z.object({ delay: z.int().default(0).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap',
    sValidator('param', z.object({ image_spec: z.string() })),
    sValidator('json', z.object({ mirrorImageSnapshot: z.string(), snapshot_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    sValidator('param', z.object({ image_spec: z.string(), snapshot_name: z.string() })),
    sValidator(
      'json',
      z.object({
        is_protected: z.boolean().exactOptional(),
        new_snap_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    sValidator('param', z.object({ image_spec: z.string(), snapshot_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/clone',
    sValidator('param', z.object({ image_spec: z.string(), snapshot_name: z.string() })),
    sValidator(
      'json',
      z.object({
        child_image_name: z.string(),
        child_namespace: z.string().exactOptional(),
        child_pool_name: z.string(),
        clone_by_snap_id: z.boolean().default(false).exactOptional(),
        configuration: z.string().exactOptional(),
        data_pool: z.string().exactOptional(),
        features: z.string().exactOptional(),
        metadata: z.string().exactOptional(),
        obj_size: z.int().exactOptional(),
        stripe_count: z.int().exactOptional(),
        stripe_unit: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/rollback',
    sValidator('param', z.object({ image_spec: z.string(), snapshot_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name',
    sValidator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/pool/:pool_name',
    sValidator('param', z.object({ pool_name: z.string() })),
    sValidator('json', z.object({ mirror_mode: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/peer',
    sValidator('param', z.object({ pool_name: z.string() })),
    sValidator('json', z.object({ direction: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/token',
    sValidator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer',
    sValidator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/peer',
    sValidator('param', z.object({ pool_name: z.string() })),
    sValidator(
      'json',
      z.object({
        client_id: z.string(),
        cluster_name: z.string(),
        key: z.string().exactOptional(),
        mon_host: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    sValidator('param', z.object({ pool_name: z.string(), peer_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    sValidator('param', z.object({ pool_name: z.string(), peer_uuid: z.string() })),
    sValidator(
      'json',
      z.object({
        client_id: z.string().exactOptional(),
        cluster_name: z.string().exactOptional(),
        key: z.string().exactOptional(),
        mon_host: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    sValidator('param', z.object({ pool_name: z.string(), peer_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/mirroring/site_name', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/block/mirroring/site_name',
    sValidator('json', z.object({ site_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/mirroring/summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/block/mirroring/:pool_name/:image_name/summary',
    sValidator('param', z.object({ pool_name: z.string(), image_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group',
    sValidator('param', z.object({ pool_name: z.string() })),
    sValidator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group',
    sValidator('param', z.object({ pool_name: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Name for the new group' }),
        namespace: z
          .string()
          .meta({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name',
    sValidator('param', z.object({ pool_name: z.string(), group_name: z.string() })),
    sValidator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name',
    sValidator('param', z.object({ pool_name: z.string(), group_name: z.string() })),
    sValidator(
      'json',
      z.object({
        namespace: z
          .string()
          .meta({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          })
          .exactOptional(),
        new_name: z.string().meta({ description: 'New name for the group' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name',
    sValidator('param', z.object({ pool_name: z.string(), group_name: z.string() })),
    sValidator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/image',
    sValidator('param', z.object({ pool_name: z.string(), group_name: z.string() })),
    sValidator(
      'json',
      z.object({
        image_name: z.string().meta({ description: 'Name of the image to add to the group' }),
        namespace: z
          .string()
          .meta({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/image',
    sValidator('param', z.object({ pool_name: z.string(), group_name: z.string() })),
    sValidator(
      'query',
      z.object({ image_name: z.string(), namespace: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    sValidator('param', z.object({ pool_name: z.string(), group_name: z.string() })),
    sValidator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    sValidator('param', z.object({ pool_name: z.string(), group_name: z.string() })),
    sValidator(
      'json',
      z.object({
        flags: z
          .int()
          .default(0)
          .meta({ description: 'Snapshot creation flags (optional)' })
          .exactOptional(),
        namespace: z
          .string()
          .meta({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          })
          .exactOptional(),
        snapshot_name: z.string().meta({ description: 'Name for the new snapshot' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    sValidator(
      'param',
      z.object({ pool_name: z.string(), group_name: z.string(), snapshot_name: z.string() }),
    ),
    sValidator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    sValidator(
      'param',
      z.object({ pool_name: z.string(), group_name: z.string(), snapshot_name: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        namespace: z
          .string()
          .meta({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          })
          .exactOptional(),
        new_snap_name: z
          .string()
          .meta({ description: 'New name for the snapshot' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    sValidator(
      'param',
      z.object({ pool_name: z.string(), group_name: z.string(), snapshot_name: z.string() }),
    ),
    sValidator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name/rollback',
    sValidator(
      'param',
      z.object({ pool_name: z.string(), group_name: z.string(), snapshot_name: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        namespace: z
          .string()
          .meta({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/namespace',
    sValidator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/namespace',
    sValidator('param', z.object({ pool_name: z.string() })),
    sValidator('json', z.object({ namespace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/namespace/:namespace',
    sValidator('param', z.object({ pool_name: z.string(), namespace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cephfs',
    sValidator(
      'json',
      z.object({
        data_pool: z.string().exactOptional(),
        metadata_pool: z.string().exactOptional(),
        name: z.string(),
        service_spec: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/auth',
    sValidator(
      'json',
      z.object({
        caps: z.string().meta({ description: 'Path and given capabilities' }),
        client_id: z.string().meta({ description: 'Cephx user ID' }),
        fs_name: z.string().meta({ description: 'File system name' }),
        root_squash: z.string().meta({ description: 'File System Identifier' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror',
    sValidator(
      'json',
      z.object({
        fs_name: z.string().meta({ description: 'File system name' }),
        token: z.string().meta({ description: 'Bootstrap token' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs/mirror/daemon/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cephfs/mirror/directory',
    sValidator(
      'json',
      z.object({
        fs_name: z.string().meta({ description: 'File system name' }),
        path: z.string().meta({ description: 'Directory path to mirror' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/directory',
    sValidator('query', z.object({ fs_name: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/directory/:fs_name',
    sValidator('param', z.object({ fs_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/disable',
    sValidator('json', z.object({ fs_name: z.string().meta({ description: 'File system name' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/enable',
    sValidator('json', z.object({ fs_name: z.string().meta({ description: 'File system name' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/token',
    sValidator(
      'json',
      z.object({
        client_name: z.string().meta({ description: "Client entity's name" }),
        fs_name: z.string().meta({ description: 'File system name' }),
        site_name: z.string().meta({ description: 'Site name' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name',
    sValidator('param', z.object({ fs_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    sValidator('param', z.object({ fs_name: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    sValidator('param', z.object({ fs_name: z.string() })),
    sValidator(
      'json',
      z.object({
        path: z.string().meta({ description: 'Mirrored directory path' }),
        snap_name: z.string().meta({ description: 'Snapshot name' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    sValidator('param', z.object({ fs_name: z.string() })),
    sValidator('query', z.object({ path: z.string(), snap_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint/now',
    sValidator('param', z.object({ fs_name: z.string() })),
    sValidator(
      'json',
      z.object({ path: z.string().meta({ description: 'Mirrored directory path' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name/status',
    sValidator('param', z.object({ fs_name: z.string() })),
    sValidator(
      'query',
      z.object({ path: z.string().exactOptional(), peer_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/:peer_uuid',
    sValidator('param', z.object({ fs_name: z.string(), peer_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/remove/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/rename',
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Existing FS Name' }),
        new_name: z.string().meta({ description: 'New FS Name' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule',
    sValidator(
      'json',
      z.object({
        fs: z.string(),
        group: z.string().exactOptional(),
        path: z.string(),
        retention_policy: z.string().exactOptional(),
        snap_schedule: z.string(),
        start: z.string(),
        subvol: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/snapshot/schedule/:fs',
    sValidator('param', z.object({ fs: z.string() })),
    sValidator(
      'query',
      z.object({ path: z.string().exactOptional(), recursive: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/snapshot/schedule/:fs/:path',
    sValidator('param', z.object({ fs: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        group: z.string().exactOptional(),
        retention_to_add: z.string().exactOptional(),
        retention_to_remove: z.string().exactOptional(),
        subvol: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/activate',
    sValidator('param', z.object({ fs: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        group: z.string().exactOptional(),
        schedule: z.string(),
        start: z.string(),
        subvol: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/deactivate',
    sValidator('param', z.object({ fs: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        group: z.string().exactOptional(),
        schedule: z.string(),
        start: z.string(),
        subvol: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/snapshot/schedule/:fs/:path/delete_snapshot',
    sValidator('param', z.object({ fs: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        schedule: z.string(),
        start: z.string(),
        retention_policy: z.string().exactOptional(),
        subvol: z.string().exactOptional(),
        group: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume',
    sValidator('json', z.object({ subvol_name: z.string(), vol_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/group',
    sValidator('json', z.object({ group_name: z.string(), vol_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name',
    sValidator('param', z.object({ vol_name: z.string() })),
    sValidator('query', z.object({ info: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/group/:vol_name',
    sValidator('param', z.object({ vol_name: z.string() })),
    sValidator('json', z.object({ group_name: z.string(), size: z.int() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/group/:vol_name',
    sValidator('param', z.object({ vol_name: z.string() })),
    sValidator('query', z.object({ group_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name/info',
    sValidator('param', z.object({ vol_name: z.string() })),
    sValidator('query', z.object({ group_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/snapshot',
    sValidator(
      'json',
      z.object({
        group_name: z.string().default('').exactOptional(),
        snap_name: z.string(),
        subvol_name: z.string(),
        vol_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/snapshot/clone',
    sValidator(
      'json',
      z.object({
        clone_name: z.string(),
        group_name: z.string().default('').exactOptional(),
        snap_name: z.string(),
        subvol_name: z.string(),
        target_group_name: z.string().default('').exactOptional(),
        vol_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    sValidator('param', z.object({ vol_name: z.string(), subvol_name: z.string() })),
    sValidator(
      'query',
      z.object({ group_name: z.string().exactOptional(), info: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    sValidator('param', z.object({ vol_name: z.string(), subvol_name: z.string() })),
    sValidator(
      'query',
      z.object({
        snap_name: z.string(),
        group_name: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name/info',
    sValidator('param', z.object({ vol_name: z.string(), subvol_name: z.string() })),
    sValidator(
      'query',
      z.object({ snap_name: z.string(), group_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name',
    sValidator('param', z.object({ vol_name: z.string() })),
    sValidator(
      'query',
      z.object({ group_name: z.string().exactOptional(), info: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/:vol_name',
    sValidator('param', z.object({ vol_name: z.string() })),
    sValidator(
      'json',
      z.object({
        group_name: z.string().default('').exactOptional(),
        size: z.int(),
        subvol_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/:vol_name',
    sValidator('param', z.object({ vol_name: z.string() })),
    sValidator(
      'query',
      z.object({
        subvol_name: z.string(),
        group_name: z.string().exactOptional(),
        retain_snapshots: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/exists',
    sValidator('param', z.object({ vol_name: z.string() })),
    sValidator('query', z.object({ group_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/info',
    sValidator('param', z.object({ vol_name: z.string() })),
    sValidator(
      'query',
      z.object({ subvol_name: z.string(), group_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    sValidator('param', z.object({ vol_name: z.string() })),
    sValidator(
      'query',
      z.object({ subvol_name: z.string(), group_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    sValidator('param', z.object({ vol_name: z.string() })),
    sValidator(
      'json',
      z.object({
        group_name: z.string().default('').exactOptional(),
        subvol_name: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs/:fs_id', sValidator('param', z.object({ fs_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/cephfs/:fs_id/client/:client_id',
    sValidator('param', z.object({ fs_id: z.string(), client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/clients',
    sValidator('param', z.object({ fs_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/get_root_directory',
    sValidator('param', z.object({ fs_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/ls_dir',
    sValidator('param', z.object({ fs_id: z.string() })),
    sValidator(
      'query',
      z.object({
        path: z.string().exactOptional(),
        depth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/mds_counters',
    sValidator('param', z.object({ fs_id: z.string() })),
    sValidator(
      'query',
      z.object({
        counters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/quota',
    sValidator('param', z.object({ fs_id: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/:fs_id/quota',
    sValidator('param', z.object({ fs_id: z.string() })),
    sValidator(
      'json',
      z.object({
        max_bytes: z.string().exactOptional(),
        max_files: z.string().exactOptional(),
        path: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/:fs_id/rename-path',
    sValidator('param', z.object({ fs_id: z.string() })),
    sValidator('json', z.object({ dst_path: z.string(), src_path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/snapshot',
    sValidator('param', z.object({ fs_id: z.string() })),
    sValidator('json', z.object({ name: z.string().exactOptional(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/snapshot',
    sValidator('param', z.object({ fs_id: z.string() })),
    sValidator('query', z.object({ path: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/statfs',
    sValidator('param', z.object({ fs_id: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/tree',
    sValidator('param', z.object({ fs_id: z.string() })),
    sValidator('json', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/tree',
    sValidator('param', z.object({ fs_id: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/unlink',
    sValidator('param', z.object({ fs_id: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/write_to_file',
    sValidator('param', z.object({ fs_id: z.string() })),
    sValidator('json', z.object({ buf: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/cluster',
    sValidator('json', z.object({ status: z.string().meta({ description: 'Cluster Status' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster/upgrade',
    sValidator(
      'query',
      z.object({
        tags: z.stringbool().exactOptional(),
        image: z.string().exactOptional(),
        show_all_versions: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/cluster/upgrade/pause', (c) => { throw new Error('Not implemented') })
  .put('/api/cluster/upgrade/resume', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cluster/upgrade/start',
    sValidator(
      'json',
      z.object({
        daemon_types: z.string().exactOptional(),
        host_placement: z.string().exactOptional(),
        image: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        services: z.string().exactOptional(),
        version: z.string().exactOptional(),
      }),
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
      z.object({
        capabilities: z
          .array(
            z.object({
              cap: z.string().meta({ description: 'Capability to edit; eg. allow *' }),
              entity: z.string().meta({ description: 'Entity to edit' }),
            }),
          )
          .meta({ description: 'List of updated capabilities to user_entity' })
          .exactOptional(),
        user_entity: z.string().default('').meta({ description: 'Entity to edit' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster/user',
    sValidator(
      'json',
      z.object({
        capabilities: z
          .array(
            z.object({
              cap: z.string().meta({ description: 'Capability to add; eg. allow *' }),
              entity: z.string().meta({ description: 'Entity to add' }),
            }),
          )
          .meta({ description: 'List of capabilities to add to user_entity' })
          .exactOptional(),
        import_data: z.string().default('').exactOptional(),
        user_entity: z.string().default('').meta({ description: 'Entity to add' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster/user/export',
    sValidator(
      'json',
      z.object({
        entities: z.array(z.string()).meta({ description: 'List of entities to export' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cluster/user/:user_entities',
    sValidator('param', z.object({ user_entities: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster_conf', (c) => { throw new Error('Not implemented') })
  .put('/api/cluster_conf', sValidator('json', z.object({ options: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cluster_conf',
    sValidator(
      'json',
      z.object({
        force_update: z
          .boolean()
          .meta({ description: 'Force update the config option' })
          .exactOptional(),
        name: z.string().meta({ description: 'Config option name' }),
        value: z
          .array(
            z.object({
              section: z
                .string()
                .meta({ description: 'Section/Client where config needs to be updated' }),
              value: z.string().meta({ description: 'Value of the config option' }),
            }),
          )
          .meta({ description: 'Section and Value of the config option' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster_conf/filter',
    sValidator('query', z.object({ names: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster_conf/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/cluster_conf/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('query', z.object({ section: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/crush_rule', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/crush_rule',
    sValidator(
      'json',
      z.object({
        device_class: z.string().exactOptional(),
        failure_domain: z.string(),
        name: z.string(),
        pool_type: z.string().default('replication').exactOptional(),
        profile: z.string().exactOptional(),
        root: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/crush_rule/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/crush_rule/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/daemon',
    sValidator('query', z.object({ daemon_types: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/daemon/:daemon_name',
    sValidator('param', z.object({ daemon_name: z.string() })),
    sValidator(
      'json',
      z.object({
        action: z.string().default('').exactOptional(),
        container_image: z.string().exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/erasure_code_profile', (c) => { throw new Error('Not implemented') })
  .post('/api/erasure_code_profile', sValidator('json', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/erasure_code_profile/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/erasure_code_profile/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/feature_toggles', (c) => { throw new Error('Not implemented') })
  .get('/api/feedback', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/feedback',
    sValidator(
      'json',
      z.object({
        api_key: z.string().exactOptional(),
        description: z.string(),
        project: z.string(),
        subject: z.string(),
        tracker: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/feedback/api_key', (c) => { throw new Error('Not implemented') })
  .post('/api/feedback/api_key', sValidator('json', z.object({ api_key: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/feedback/api_key', (c) => { throw new Error('Not implemented') })
  .post('/api/grafana/dashboards', (c) => { throw new Error('Not implemented') })
  .get('/api/grafana/url', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/grafana/validation/:params',
    sValidator('param', z.object({ params: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/hardware/compression', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/hardware/hosts',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/hosts/:hostname',
    sValidator('param', z.object({ hostname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/summary',
    sValidator(
      'query',
      z.object({ categories: z.string().exactOptional(), hostname: z.string().exactOptional() }),
    ),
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
      z.object({
        sources: z.string().exactOptional(),
        facts: z.stringbool().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        include_service_instances: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/host',
    sValidator(
      'json',
      z.object({
        addr: z.string().meta({ description: 'Network Address' }).exactOptional(),
        hostname: z.string().meta({ description: 'Hostname' }),
        labels: z.array(z.string()).meta({ description: 'Host Labels' }).exactOptional(),
        status: z.string().meta({ description: 'Host Status' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/host/:hostname', sValidator('param', z.object({ hostname: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/host/:hostname',
    sValidator('param', z.object({ hostname: z.string() })),
    sValidator(
      'json',
      z.object({
        drain: z.boolean().default(false).meta({ description: 'Drain Host' }).exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'Force Enter Maintenance' })
          .exactOptional(),
        labels: z.array(z.string()).meta({ description: 'Host Labels' }).exactOptional(),
        maintenance: z
          .boolean()
          .default(false)
          .meta({ description: 'Enter/Exit Maintenance' })
          .exactOptional(),
        update_labels: z
          .boolean()
          .default(false)
          .meta({ description: 'Update Labels' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/host/:hostname', sValidator('param', z.object({ hostname: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/host/:hostname/daemons',
    sValidator('param', z.object({ hostname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/devices',
    sValidator('param', z.object({ hostname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/host/:hostname/identify_device',
    sValidator('param', z.object({ hostname: z.string() })),
    sValidator('json', z.object({ device: z.string(), duration: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/inventory',
    sValidator('param', z.object({ hostname: z.string() })),
    sValidator('query', z.object({ refresh: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/smart',
    sValidator('param', z.object({ hostname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/iscsi/discoveryauth', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/iscsi/discoveryauth',
    sValidator(
      'query',
      z.object({
        user: z.string(),
        password: z.string(),
        mutual_user: z.string(),
        mutual_password: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        mutual_password: z.string().meta({ description: 'Mutual Password' }),
        mutual_user: z.string().meta({ description: 'Mutual UserName' }),
        password: z.string().meta({ description: 'Password' }),
        user: z.string().meta({ description: 'Username' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/iscsi/target', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/iscsi/target',
    sValidator(
      'json',
      z.object({
        acl_enabled: z.string().exactOptional(),
        auth: z.string().exactOptional(),
        clients: z.string().exactOptional(),
        disks: z.string().exactOptional(),
        groups: z.string().exactOptional(),
        portals: z.string().exactOptional(),
        target_controls: z.string().exactOptional(),
        target_iqn: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iscsi/target/:target_iqn',
    sValidator('param', z.object({ target_iqn: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/iscsi/target/:target_iqn',
    sValidator('param', z.object({ target_iqn: z.string() })),
    sValidator(
      'json',
      z.object({
        acl_enabled: z.string().exactOptional(),
        auth: z.string().exactOptional(),
        clients: z.string().exactOptional(),
        disks: z.string().exactOptional(),
        groups: z.string().exactOptional(),
        new_target_iqn: z.string().exactOptional(),
        portals: z.string().exactOptional(),
        target_controls: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/iscsi/target/:target_iqn',
    sValidator('param', z.object({ target_iqn: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/logs/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/loki/label/:name/values',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/loki/labels', (c) => { throw new Error('Not implemented') })
  .get('/api/loki/query', (c) => { throw new Error('Not implemented') })
  .get('/api/loki/query_range', (c) => { throw new Error('Not implemented') })
  .get('/api/mgr/module', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/mgr/module/:module_name',
    sValidator('param', z.object({ module_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/mgr/module/:module_name',
    sValidator('param', z.object({ module_name: z.string() })),
    sValidator('json', z.object({ config: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/mgr/module/:module_name/disable',
    sValidator('param', z.object({ module_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/mgr/module/:module_name/enable',
    sValidator('param', z.object({ module_name: z.string() })),
    sValidator(
      'json',
      z.object({
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'Force enablement when not all mgr daemons support the module' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/mgr/module/:module_name/options',
    sValidator('param', z.object({ module_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/monitor', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/motd',
    sValidator(
      'json',
      z.object({ expires: z.string(), message: z.string(), severity: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/motd/clear', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/multi-cluster/auth',
    sValidator(
      'json',
      z.object({
        cluster_alias: z.string(),
        hub_url: z.string().exactOptional(),
        password: z.string().exactOptional(),
        ssl_certificate: z.string().exactOptional(),
        ssl_verify: z.boolean().default(false).exactOptional(),
        ttl: z.string().exactOptional(),
        url: z.string(),
        username: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/multi-cluster/check_token_status', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/multi-cluster/delete_cluster/:cluster_name/:cluster_user',
    sValidator('param', z.object({ cluster_name: z.string(), cluster_user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/multi-cluster/edit_cluster',
    sValidator(
      'json',
      z.object({
        cluster_alias: z.string(),
        name: z.string(),
        ssl_certificate: z.string().exactOptional(),
        url: z.string(),
        username: z.string(),
        verify: z.boolean().default(false).exactOptional(),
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
      z.object({
        cluster_token: z.string().exactOptional(),
        password: z.string().exactOptional(),
        ssl_certificate: z.string().exactOptional(),
        ssl_verify: z.boolean().default(false).exactOptional(),
        ttl: z.string().exactOptional(),
        url: z.string(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/multi-cluster/security_config', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/multi-cluster/set_config',
    sValidator('json', z.object({ config: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/cluster',
    sValidator('query', z.object({ info: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nfs-ganesha/cluster',
    sValidator(
      'json',
      z.object({
        bind_addrs: z
          .array(z.object({}))
          .meta({ description: 'Host to IP bind address mappings' })
          .exactOptional(),
        cluster_id: z.string().meta({ description: 'Cluster identifier' }),
        enable_nfsv3: z.boolean().meta({ description: 'Enable NFSv3 protocol' }).exactOptional(),
        enable_rdma: z.boolean().meta({ description: 'Enable NFS over RDMA' }).exactOptional(),
        ingress: z.boolean().meta({ description: 'Enable ingress' }).exactOptional(),
        ingress_mode: z
          .string()
          .meta({
            description:
              'Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)',
          })
          .exactOptional(),
        ingress_placement: z
          .string()
          .meta({ description: 'Ingress placement spec' })
          .exactOptional(),
        monitoring_addrs: z
          .array(z.object({}))
          .meta({ description: 'Host to IP monitoring address mappings' })
          .exactOptional(),
        monitoring_port: z.int().meta({ description: 'Monitoring port' }).exactOptional(),
        networks: z.array(z.string()).meta({ description: 'Public networks' }).exactOptional(),
        placement: z
          .string()
          .meta({
            description:
              'Placement spec as string (e.g. "2 host1 host2") or object with hosts/label/count properties',
          })
          .exactOptional(),
        port: z.int().meta({ description: 'Port to use' }).exactOptional(),
        rdma_port: z.int().meta({ description: 'RDMA port' }).exactOptional(),
        virtual_ip: z.string().meta({ description: 'Virtual IP for ingress' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/cluster/:cluster_id',
    sValidator('param', z.object({ cluster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nfs-ganesha/cluster/:cluster_id',
    sValidator('param', z.object({ cluster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/export',
    sValidator('query', z.object({ cluster_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nfs-ganesha/export',
    sValidator(
      'json',
      z.object({
        access_type: z.string().meta({ description: 'Export access type' }),
        clients: z
          .array(
            z.object({
              access_type: z.string().meta({ description: 'Client access type' }),
              addresses: z.array(z.string()).meta({ description: 'list of IP addresses' }),
              squash: z.string().meta({ description: 'Client squash policy' }),
            }),
          )
          .meta({ description: 'List of client configurations' }),
        cluster_id: z.string().meta({ description: 'Cluster identifier' }),
        fsal: z
          .object({
            fs_name: z.string().meta({ description: 'CephFS filesystem name' }).exactOptional(),
            name: z.string().meta({ description: 'name of FSAL' }),
            sec_label_xattr: z
              .string()
              .meta({ description: 'Name of xattr for security label' })
              .exactOptional(),
          })
          .meta({ description: 'FSAL configuration' }),
        path: z.string().meta({ description: 'Export path' }),
        protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
        pseudo: z.string().meta({ description: 'Pseudo FS path' }),
        security_label: z.string().meta({ description: 'Security label' }),
        squash: z.string().meta({ description: 'Export squash policy' }),
        transports: z.array(z.string()).meta({ description: 'List of transport types' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    sValidator('param', z.object({ cluster_id: z.string(), export_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        export_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        access_type: z.string().meta({ description: 'Export access type' }),
        clients: z
          .array(
            z.object({
              access_type: z.string().meta({ description: 'Client access type' }),
              addresses: z.array(z.string()).meta({ description: 'list of IP addresses' }),
              squash: z.string().meta({ description: 'Client squash policy' }),
            }),
          )
          .meta({ description: 'List of client configurations' }),
        fsal: z
          .object({
            fs_name: z.string().meta({ description: 'CephFS filesystem name' }).exactOptional(),
            name: z.string().meta({ description: 'name of FSAL' }),
            sec_label_xattr: z
              .string()
              .meta({ description: 'Name of xattr for security label' })
              .exactOptional(),
          })
          .meta({ description: 'FSAL configuration' }),
        path: z.string().meta({ description: 'Export path' }),
        protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
        pseudo: z.string().meta({ description: 'Pseudo FS path' }),
        security_label: z.string().meta({ description: 'Security label' }),
        squash: z.string().meta({ description: 'Export squash policy' }),
        transports: z.array(z.string()).meta({ description: 'List of transport types' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        export_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway',
    sValidator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/nvmeof/gateway/group', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/nvmeof/gateway/io_stats',
    sValidator(
      'json',
      z.object({
        enabled: z.boolean().meta({ description: 'Enable IO statistics collection' }),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/listener_info/:nqn',
    sValidator('param', z.object({ nqn: z.string() })),
    sValidator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/log_level',
    sValidator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/gateway/log_level',
    sValidator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        log_level: z.string().meta({ description: 'Log level' }),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/gateway/refresh_network',
    sValidator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        nqn: z.string().default('').meta({ description: 'NVMeoF subsystem NQN' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/stats',
    sValidator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/thread_stats',
    sValidator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/version',
    sValidator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/spdk/log_level',
    sValidator(
      'query',
      z.object({
        all_log_flags: z.stringbool().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/spdk/log_level',
    sValidator(
      'json',
      z.object({
        extra_log_flags: z
          .array(z.string())
          .meta({ description: 'Extra log flags' })
          .exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        log_level: z.string().meta({ description: 'SPDK log level' }).exactOptional(),
        print_level: z.string().meta({ description: 'SPDK print level' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/spdk/log_level/disable',
    sValidator(
      'json',
      z.object({
        extra_log_flags: z
          .array(z.string())
          .meta({ description: 'Extra log flags' })
          .exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem',
    sValidator(
      'query',
      z.object({
        nqn: z.string().exactOptional(),
        serial_number: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem',
    sValidator(
      'json',
      z.object({
        dhchap_key: z.string().meta({ description: 'Subsystem DH-HMAC-CHAP key' }).exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        max_namespaces: z
          .int()
          .meta({ description: 'Maximum number of namespaces' })
          .exactOptional(),
        model_name: z.string().meta({ description: 'Subsystem model name' }).exactOptional(),
        network_mask: z
          .array(z.string())
          .meta({ description: 'Network mask to automatically create listeners' })
          .exactOptional(),
        no_group_append: z
          .boolean()
          .default(false)
          .meta({ description: 'Do not append gateway group name to the NQN' })
          .exactOptional(),
        nqn: z.string().meta({ description: 'NVMeoF subsystem NQN' }),
        port: z
          .int()
          .meta({ description: 'Port to use for the created listeners' })
          .exactOptional(),
        secure_listeners: z
          .boolean()
          .default(false)
          .meta({ description: 'Make all the auto-listeners for this subsystem secure' })
          .exactOptional(),
        serial_number: z.string().meta({ description: 'Subsystem serial number' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
        use_group_config_network_masks: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Automatically create listeners for this subsystem using the gateway group config's listener network masks",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn',
    sValidator('param', z.object({ nqn: z.string() })),
    sValidator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn',
    sValidator('param', z.object({ nqn: z.string() })),
    sValidator(
      'query',
      z.object({
        force: z.stringbool().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/change_key',
    sValidator('param', z.object({ nqn: z.string() })),
    sValidator(
      'json',
      z.object({
        dhchap_key: z.string().meta({ description: 'Subsystem DH-HMAC-CHAP key' }),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/connection',
    sValidator('param', z.object({ nqn: z.string() })),
    sValidator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/host',
    sValidator('param', z.object({ nqn: z.string() })),
    sValidator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/host',
    sValidator('param', z.object({ nqn: z.string() })),
    sValidator(
      'json',
      z.object({
        dhchap_controller_key: z.string().exactOptional(),
        dhchap_key: z.string().exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        host_nqn: z.string().meta({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
        psk: z.string().exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn',
    sValidator('param', z.object({ nqn: z.string(), host_nqn: z.string() })),
    sValidator(
      'query',
      z.object({
        force: z.stringbool().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
        keep_connections: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_controller_key',
    sValidator('param', z.object({ nqn: z.string(), host_nqn: z.string() })),
    sValidator(
      'json',
      z.object({
        dhchap_controller_key: z.string().meta({ description: 'Host DH-HMAC-CHAP controller key' }),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_key',
    sValidator('param', z.object({ nqn: z.string(), host_nqn: z.string() })),
    sValidator(
      'json',
      z.object({
        dhchap_key: z.string().meta({ description: 'Host DH-HMAC-CHAP key' }),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_controller_key',
    sValidator('param', z.object({ nqn: z.string(), host_nqn: z.string() })),
    sValidator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_key',
    sValidator('param', z.object({ nqn: z.string(), host_nqn: z.string() })),
    sValidator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/listener',
    sValidator('param', z.object({ nqn: z.string() })),
    sValidator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/listener',
    sValidator('param', z.object({ nqn: z.string() })),
    sValidator(
      'json',
      z.object({
        adrfam: z
          .int()
          .default(0)
          .meta({ description: 'NVMeoF address family (0 - IPv4, 1 - IPv6)' })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow contradiction in security with existing listeners' })
          .exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        host_name: z.string().meta({ description: 'NVMeoF hostname' }),
        secure: z
          .boolean()
          .default(false)
          .meta({ description: 'Use a secure channel' })
          .exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z.string().meta({ description: 'NVMeoF transport address' }),
        trsvcid: z.int().meta({ description: 'NVMeoF transport service port' }).exactOptional(),
        verify_host_name: z
          .boolean()
          .default(false)
          .meta({ description: "Fail if the host name doesn't match the gateway's host name" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/listener/:host_name/:traddr/:trsvcid',
    sValidator(
      'param',
      z.object({
        nqn: z.string(),
        host_name: z.string(),
        traddr: z.string(),
        trsvcid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        adrfam: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force: z.stringbool().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace',
    sValidator('param', z.object({ nqn: z.string() })),
    sValidator(
      'query',
      z.object({
        nsid: z.string().exactOptional(),
        uuid: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/namespace',
    sValidator('param', z.object({ nqn: z.string() })),
    sValidator(
      'json',
      z.object({
        block_size: z
          .int()
          .default(512)
          .meta({ description: 'NVMeoF namespace block size' })
          .exactOptional(),
        create_image: z
          .boolean()
          .default(false)
          .meta({ description: 'Create RBD image' })
          .exactOptional(),
        disable_auto_resize: z
          .string()
          .default('false')
          .meta({ description: 'Disable auto resize' })
          .exactOptional(),
        encryption_algorithm: z
          .string()
          .meta({ description: 'Algorithm to use for encryption' })
          .exactOptional(),
        encryption_format: z
          .array(z.string())
          .meta({ description: 'Encryption format(s) to use, LUKS1 or LUKS2, separated by commas' })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'Force create namespace even it image is used by other namespace' })
          .exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        key_id: z
          .array(z.string())
          .meta({
            description: 'Key ID(s) to use for encryption pass phrases, separated by commas',
          })
          .exactOptional(),
        load_balancing_group: z.int().meta({ description: 'Load balancing group' }).exactOptional(),
        location: z
          .string()
          .meta({ description: 'Gateway location for namespace' })
          .exactOptional(),
        no_auto_visible: z
          .boolean()
          .default(false)
          .meta({ description: 'Namespace will be visible only for the allowed hosts' })
          .exactOptional(),
        nsid: z.string().meta({ description: 'Namespace ID' }).exactOptional(),
        rados_namespace: z.string().meta({ description: 'RADOS namespace name' }).exactOptional(),
        rbd_data_pool: z.string().meta({ description: 'RBD data pool name' }).exactOptional(),
        rbd_image_name: z.string().meta({ description: 'RBD image name' }),
        rbd_image_size: z.int().meta({ description: 'RBD image size' }).exactOptional(),
        rbd_pool: z.string().default('rbd').meta({ description: 'RBD pool name' }).exactOptional(),
        read_only: z
          .string()
          .default('false')
          .meta({ description: 'Read only namespace' })
          .exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        size: z
          .int()
          .meta({ description: 'Deprecated. Use `rbd_image_size` instead' })
          .exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
        trash_image: z
          .boolean()
          .default(false)
          .meta({ description: 'Trash the RBD image when namespace is removed' })
          .exactOptional(),
        uuid: z.string().meta({ description: 'UUID' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/list_hosts',
    sValidator('param', z.object({ nqn: z.string() })),
    sValidator(
      'query',
      z.object({
        nsid: z.string().exactOptional(),
        uuid: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/list_locations',
    sValidator('param', z.object({ nqn: z.string() })),
    sValidator(
      'query',
      z.object({
        nsid: z.string().exactOptional(),
        uuid: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'query',
      z.object({
        force: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        load_balancing_group: z.int().meta({ description: 'Load balancing group' }).exactOptional(),
        location: z.string().meta({ description: 'Namespace location' }).exactOptional(),
        r_mbytes_per_second: z.int().meta({ description: 'Read MB/s' }).exactOptional(),
        rbd_image_size: z.int().meta({ description: 'RBD image size' }).exactOptional(),
        rw_ios_per_second: z.int().meta({ description: 'Read/Write IOPS' }).exactOptional(),
        rw_mbytes_per_second: z.int().meta({ description: 'Read/Write MB/s' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
        trash_image: z
          .boolean()
          .meta({ description: 'Trash RBD image after removing namespace' })
          .exactOptional(),
        w_mbytes_per_second: z.int().meta({ description: 'Write MB/s' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/add_host',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'json',
      z.object({
        force: z
          .boolean()
          .meta({
            description:
              'Allow adding the host to the namespace even if the host has no access to the subsystem',
          })
          .exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        host_nqn: z.string().meta({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_load_balancing_group',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        load_balancing_group: z.int().meta({ description: 'Load balancing group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_location',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        location: z.string().meta({ description: 'Gateway location for namespace' }),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_visibility',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'json',
      z.object({
        auto_visible: z.boolean().meta({ description: 'True if visible to all hosts' }),
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'True if visible to all hosts' })
          .exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/del_host',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        host_nqn: z.string().meta({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/io_stats',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/refresh_size',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/resize',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        rbd_image_size: z.int().meta({ description: 'RBD image size' }),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_auto_resize',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'json',
      z.object({
        auto_resize_enabled: z
          .boolean()
          .meta({
            description: 'Enable or disable auto resize of namespace when RBD image is resized',
          }),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_qos',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'json',
      z.object({
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'Set QOS limits even if they were changed by RBD' })
          .exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        r_mbytes_per_second: z.int().meta({ description: 'Read MB/s' }).exactOptional(),
        rw_ios_per_second: z.int().meta({ description: 'Read/Write IOPS' }).exactOptional(),
        rw_mbytes_per_second: z.int().meta({ description: 'Read/Write MB/s' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
        w_mbytes_per_second: z.int().meta({ description: 'Write MB/s' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_rbd_trash_image',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        rbd_trash_image_on_delete: z.boolean().meta({ description: 'True if active' }),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/unpin',
    sValidator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    sValidator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/use_group_config_network_masks',
    sValidator('param', z.object({ nqn: z.string() })),
    sValidator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
        use_group_config_network_masks: z
          .boolean()
          .meta({ description: 'Enable or disable the group config network mask' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd',
    sValidator('json', z.object({ data: z.string(), method: z.string(), tracking_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/flags', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/osd/flags',
    sValidator(
      'json',
      z.object({
        flags: z
          .array(z.string())
          .meta({
            description:
              'List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/flags/individual', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/osd/flags/individual',
    sValidator(
      'json',
      z.object({
        flags: z
          .object({
            nodown: z.boolean().meta({ description: 'Sets/unsets `nodown`' }).exactOptional(),
            noin: z.boolean().meta({ description: 'Sets/unsets `noin`' }).exactOptional(),
            noout: z.boolean().meta({ description: 'Sets/unsets `noout`' }).exactOptional(),
            noup: z.boolean().meta({ description: 'Sets/unsets `noup`' }).exactOptional(),
          })
          .meta({
            description:
              'Directory of flags to set or unset. The flags `noin`, `noout`, `noup` and `nodown` are going to be considered only.',
          }),
        ids: z
          .array(z.int())
          .meta({ description: 'List of OSD ids the flags should be applied to.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/safe_to_delete', sValidator('query', z.object({ svc_ids: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/osd/safe_to_destroy', sValidator('query', z.object({ ids: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/osd/settings', (c) => { throw new Error('Not implemented') })
  .get('/api/osd/:svc_id', sValidator('param', z.object({ svc_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/osd/:svc_id',
    sValidator('param', z.object({ svc_id: z.string() })),
    sValidator('json', z.object({ device_class: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/osd/:svc_id',
    sValidator('param', z.object({ svc_id: z.string() })),
    sValidator(
      'query',
      z.object({ preserve_id: z.string().exactOptional(), force: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/destroy',
    sValidator('param', z.object({ svc_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/:svc_id/devices', sValidator('param', z.object({ svc_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/osd/:svc_id/histogram',
    sValidator('param', z.object({ svc_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/osd/:svc_id/mark',
    sValidator('param', z.object({ svc_id: z.string() })),
    sValidator('json', z.object({ action: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/osd/:svc_id/purge', sValidator('param', z.object({ svc_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/osd/:svc_id/reweight',
    sValidator('param', z.object({ svc_id: z.string() })),
    sValidator('json', z.object({ weight: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/scrub',
    sValidator('param', z.object({ svc_id: z.string() })),
    sValidator('query', z.object({ deep: z.stringbool().exactOptional() })),
    sValidator('json', z.object({ deep: z.boolean().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/:svc_id/smart', sValidator('param', z.object({ svc_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/perf_counters', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/perf_counters/mds/:service_id',
    sValidator('param', z.object({ service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mgr/:service_id',
    sValidator('param', z.object({ service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mon/:service_id',
    sValidator('param', z.object({ service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/osd/:service_id',
    sValidator('param', z.object({ service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/rbd-mirror/:service_id',
    sValidator('param', z.object({ service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/rgw/:service_id',
    sValidator('param', z.object({ service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/tcmu-runner/:service_id',
    sValidator('param', z.object({ service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool',
    sValidator(
      'query',
      z.object({ attrs: z.string().exactOptional(), stats: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pool',
    sValidator('json', z.object({ pool: z.string().default('rbd-mirror').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool/:pool_name',
    sValidator('param', z.object({ pool_name: z.string() })),
    sValidator(
      'query',
      z.object({ attrs: z.string().exactOptional(), stats: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pool/:pool_name',
    sValidator('param', z.object({ pool_name: z.string() })),
    sValidator(
      'json',
      z.object({
        application_metadata: z.string().exactOptional(),
        configuration: z.string().exactOptional(),
        flags: z.string().exactOptional(),
        rbd_mirroring: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pool/:pool_name',
    sValidator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool/:pool_name/configuration',
    sValidator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pool/:pool_name/migrate',
    sValidator('param', z.object({ pool_name: z.string() })),
    sValidator(
      'json',
      z.object({
        autoscale_mode: z.string().exactOptional(),
        bulk: z.string().exactOptional(),
        crimson: z.string().exactOptional(),
        enable_ec_optimizations: z.string().exactOptional(),
        erasure_code_profile: z.string().exactOptional(),
        expected_num_objects: z.int().exactOptional(),
        force_pg_limit: z.string().exactOptional(),
        pg_num: z.int().exactOptional(),
        pg_num_max: z.int().exactOptional(),
        pg_num_min: z.int().exactOptional(),
        pgp_num: z.int().exactOptional(),
        pool_type: z.string().exactOptional(),
        rule: z.string().exactOptional(),
        size: z.int().exactOptional(),
        target_size_bytes: z.int().exactOptional(),
        target_size_ratio: z.int().exactOptional(),
        yes_i_really_mean_it: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus',
    sValidator('query', z.object({ cluster_filter: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus/alertgroup',
    sValidator('query', z.object({ cluster_filter: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/prometheus/data', (c) => { throw new Error('Not implemented') })
  .get('/api/prometheus/notifications', (c) => { throw new Error('Not implemented') })
  .get('/api/prometheus/prometheus_query_data', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/prometheus/remove_remote_write',
    sValidator('json', z.object({ url: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/prometheus/rules', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/prometheus/set_remote_write',
    sValidator(
      'json',
      z.object({ remote_write_allowed_metrics: z.string(), remote_write_url: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/prometheus/silence', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/prometheus/silence/:s_id',
    sValidator('param', z.object({ s_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/prometheus/silences', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/accounts',
    sValidator(
      'query',
      z.object({
        daemon_name: z.string().exactOptional(),
        detailed: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts',
    sValidator(
      'json',
      z.object({
        account_name: z.string().meta({ description: 'Account name' }),
        daemon_name: z.string().meta({ description: 'Name of the daemon' }).exactOptional(),
        email: z.string().meta({ description: 'Email' }).exactOptional(),
        max_access_keys: z.int().meta({ description: 'Max access keys' }).exactOptional(),
        max_buckets: z.int().meta({ description: 'Max buckets' }).exactOptional(),
        max_group: z.int().meta({ description: 'Max groups' }).exactOptional(),
        max_roles: z.int().meta({ description: 'Max roles' }).exactOptional(),
        max_users: z.int().meta({ description: 'Max users' }).exactOptional(),
        tenant: z.string().meta({ description: 'Tenant' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/exists',
    sValidator(
      'query',
      z.object({ account_name: z.string(), daemon_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator(
      'json',
      z.object({
        account_name: z.string().meta({ description: 'Account name' }),
        daemon_name: z.string().meta({ description: 'Name of the daemon' }).exactOptional(),
        email: z.string().meta({ description: 'Email' }).exactOptional(),
        max_access_keys: z.int().meta({ description: 'Max access keys' }).exactOptional(),
        max_buckets: z.int().meta({ description: 'Max buckets' }).exactOptional(),
        max_group: z.int().meta({ description: 'Max groups' }).exactOptional(),
        max_roles: z.int().meta({ description: 'Max roles' }).exactOptional(),
        max_users: z.int().meta({ description: 'Max users' }).exactOptional(),
        tenant: z.string().meta({ description: 'Tenant' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/quota',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator(
      'json',
      z.object({
        enabled: z.string(),
        max_objects: z.string().meta({ description: 'Max objects' }),
        max_size: z.string().meta({ description: 'Max size' }),
        quota_type: z.string().meta({ description: 'Quota type' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/quota/status',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator(
      'json',
      z.object({
        quota_status: z.string().meta({ description: 'Quota status' }),
        quota_type: z.string().meta({ description: 'Quota type' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/roles',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ max_session_duration: z.string(), role_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts/:account_id/roles',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        role_assume_policy_doc: z.string().default('').exactOptional(),
        role_name: z.string().default('').exactOptional(),
        role_path: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    sValidator(
      'param',
      z.object({
        role_name: z.string(),
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    sValidator(
      'param',
      z.object({
        role_name: z.string(),
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    sValidator('param', z.object({ role_name: z.string(), account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    sValidator('param', z.object({ role_name: z.string(), account_id: z.string() })),
    sValidator(
      'json',
      z.object({
        policy_doc: z.string().meta({ description: 'Policy document JSON' }),
        policy_name: z.string().meta({ description: 'Policy name' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    sValidator(
      'param',
      z.object({ role_name: z.string(), policy_name: z.string(), account_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    sValidator(
      'param',
      z.object({ role_name: z.string(), policy_name: z.string(), account_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket',
    sValidator(
      'query',
      z.object({
        stats: z.stringbool().exactOptional(),
        daemon_name: z.string().exactOptional(),
        uid: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/bucket',
    sValidator(
      'json',
      z.object({
        bucket: z.string(),
        bucket_policy: z.string().exactOptional(),
        canned_acl: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
        encryption_state: z.string().default('false').exactOptional(),
        encryption_type: z.string().exactOptional(),
        key_id: z.string().exactOptional(),
        lock_enabled: z.string().default('false').exactOptional(),
        lock_mode: z.string().exactOptional(),
        lock_retention_period_days: z.string().exactOptional(),
        lock_retention_period_years: z.string().exactOptional(),
        placement_target: z.string().exactOptional(),
        replication: z.string().default('false').exactOptional(),
        tags: z.string().exactOptional(),
        uid: z.string(),
        zonegroup: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/deleteEncryption',
    sValidator(
      'query',
      z.object({
        bucket_name: z.string(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/getEncryption',
    sValidator(
      'query',
      z.object({
        bucket_name: z.string(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/getEncryptionConfig',
    sValidator(
      'query',
      z.object({ daemon_name: z.string().exactOptional(), owner: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/lifecycle',
    sValidator(
      'query',
      z.object({
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/lifecycle',
    sValidator(
      'json',
      z.object({
        bucket_name: z.string().default('').exactOptional(),
        daemon_name: z.string().exactOptional(),
        lifecycle: z.string().default('').exactOptional(),
        owner: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/notification',
    sValidator(
      'query',
      z.object({
        bucket_name: z.string(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/notification',
    sValidator(
      'json',
      z.object({
        bucket_name: z.string(),
        daemon_name: z.string().exactOptional(),
        notification: z.string().default('').exactOptional(),
        owner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/notification',
    sValidator(
      'query',
      z.object({
        bucket_name: z.string(),
        notification_id: z.string(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/ratelimit',
    sValidator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/setEncryptionConfig',
    sValidator(
      'json',
      z.object({
        config: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
        encryption_type: z.string().exactOptional(),
        kms_provider: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/:bucket',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/:bucket',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator(
      'json',
      z.object({
        bucket_id: z.string(),
        bucket_policy: z.string().exactOptional(),
        canned_acl: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
        encryption_state: z.string().default('false').exactOptional(),
        encryption_type: z.string().exactOptional(),
        key_id: z.string().exactOptional(),
        lifecycle: z.string().exactOptional(),
        lock_mode: z.string().exactOptional(),
        lock_retention_period_days: z.string().exactOptional(),
        lock_retention_period_years: z.string().exactOptional(),
        mfa_delete: z.string().exactOptional(),
        mfa_token_pin: z.string().exactOptional(),
        mfa_token_serial: z.string().exactOptional(),
        replication: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        uid: z.string().exactOptional(),
        versioning_state: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/:bucket',
    sValidator('param', z.object({ bucket: z.string() })),
    sValidator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/:uid/ratelimit',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/:uid/ratelimit',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator(
      'json',
      z.object({
        daemon_name: z.string().exactOptional(),
        enabled: z.string(),
        max_read_bytes: z.string(),
        max_read_ops: z.string(),
        max_write_bytes: z.string(),
        max_write_ops: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/daemon', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/rgw/daemon/set_multisite_config',
    sValidator(
      'json',
      z.object({
        daemon_name: z.string().exactOptional(),
        realm_name: z.string().exactOptional(),
        zone_name: z.string().exactOptional(),
        zonegroup_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/daemon/:svc_id', sValidator('param', z.object({ svc_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/rgw/multisite/sync-flow',
    sValidator(
      'json',
      z.object({
        bucket_name: z.string().default('').exactOptional(),
        daemon_name: z.string().default('').exactOptional(),
        destination_zone: z.string().exactOptional(),
        flow_id: z.string(),
        flow_type: z.string(),
        group_id: z.string(),
        source_zone: z.string().exactOptional(),
        zones: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-flow/:flow_id/:flow_type/:group_id',
    sValidator(
      'param',
      z.object({ flow_id: z.string(), flow_type: z.string(), group_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        source_zone: z.string().exactOptional(),
        destination_zone: z.string().exactOptional(),
        zones: z.string().exactOptional(),
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-pipe',
    sValidator(
      'json',
      z.object({
        bucket_name: z.string().default('').exactOptional(),
        daemon_name: z.string().default('').exactOptional(),
        destination_bucket: z.string().default('').exactOptional(),
        destination_zones: z.string(),
        group_id: z.string(),
        mode: z.string().default('').exactOptional(),
        pipe_id: z.string(),
        source_bucket: z.string().default('').exactOptional(),
        source_zones: z.string(),
        user: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-pipe/:group_id/:pipe_id',
    sValidator('param', z.object({ group_id: z.string(), pipe_id: z.string() })),
    sValidator(
      'query',
      z.object({
        source_zones: z.string().exactOptional(),
        destination_zones: z.string().exactOptional(),
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync-policy',
    sValidator(
      'query',
      z.object({
        bucket_name: z.string().exactOptional(),
        zonegroup_name: z.string().exactOptional(),
        all_policy: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-policy-group',
    sValidator(
      'json',
      z.object({
        bucket_name: z.string().default('').exactOptional(),
        daemon_name: z.string().default('').exactOptional(),
        group_id: z.string(),
        status: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/multisite/sync-policy-group',
    sValidator(
      'json',
      z.object({
        bucket_name: z.string().default('').exactOptional(),
        daemon_name: z.string().default('').exactOptional(),
        group_id: z.string(),
        status: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    sValidator('param', z.object({ group_id: z.string() })),
    sValidator(
      'query',
      z.object({
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    sValidator('param', z.object({ group_id: z.string() })),
    sValidator(
      'query',
      z.object({
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync_status',
    sValidator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/realm',
    sValidator('query', z.object({ replicable: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/realm',
    sValidator('json', z.object({ default: z.string(), realm_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/realm/get_all_realms_info', (c) => { throw new Error('Not implemented') })
  .get('/api/rgw/realm/get_realm_tokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/realm/import_realm_token',
    sValidator(
      'json',
      z.object({
        placement_spec: z.string().exactOptional(),
        port: z.string(),
        realm_token: z.string(),
        tier_type: z.string().exactOptional(),
        zone_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/realm/:realm_name',
    sValidator('param', z.object({ realm_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/realm/:realm_name',
    sValidator('param', z.object({ realm_name: z.string() })),
    sValidator(
      'json',
      z.object({ default: z.string().default('').exactOptional(), new_realm_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/realm/:realm_name',
    sValidator('param', z.object({ realm_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/site',
    sValidator(
      'query',
      z.object({ query: z.string().exactOptional(), daemon_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/topic', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/topic',
    sValidator(
      'json',
      z.object({
        ack_level: z.string().meta({ description: 'Amqp ack level' }).exactOptional(),
        amqp_exchange: z.string().meta({ description: 'Amqp exchange' }).exactOptional(),
        ca_location: z.string().meta({ description: 'Ca location' }).exactOptional(),
        cloud_events: z
          .string()
          .default('false')
          .meta({ description: 'Cloud events' })
          .exactOptional(),
        daemon_name: z.string().meta({ description: 'Name of the daemon' }).exactOptional(),
        kafka_brokers: z.string().meta({ description: 'Kafka brokers' }).exactOptional(),
        max_retries: z.string().meta({ description: 'Max retries' }).exactOptional(),
        mechanism: z.string().meta({ description: 'Mechanism' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the topic' }),
        opaque_data: z.string().meta({ description: 'OpaqueData' }).exactOptional(),
        owner: z.string().meta({ description: 'Name of the owner' }).exactOptional(),
        persistent: z.boolean().default(false).meta({ description: 'Persistent' }).exactOptional(),
        policy: z.string().meta({ description: 'Policy' }).exactOptional(),
        push_endpoint: z.string().meta({ description: 'Push Endpoint' }).exactOptional(),
        retry_sleep_duration: z
          .string()
          .meta({ description: 'Retry sleep duration' })
          .exactOptional(),
        time_to_live: z.string().meta({ description: 'Time to live' }).exactOptional(),
        use_ssl: z.boolean().default(false).meta({ description: 'Use ssl' }).exactOptional(),
        verify_ssl: z.boolean().default(false).meta({ description: 'Verify ssl' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/topic/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/rgw/topic/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/user',
    sValidator(
      'query',
      z.object({
        daemon_name: z.string().exactOptional(),
        detailed: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user',
    sValidator(
      'json',
      z.object({
        access_key: z.string().exactOptional(),
        account_id: z.int().exactOptional(),
        account_policies: z.int().exactOptional(),
        account_root_user: z.int().exactOptional(),
        daemon_name: z.string().exactOptional(),
        display_name: z.string(),
        email: z.string().exactOptional(),
        generate_key: z.string().exactOptional(),
        max_buckets: z.string().exactOptional(),
        secret_key: z.string().exactOptional(),
        suspended: z.string().exactOptional(),
        system: z.string().exactOptional(),
        uid: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/get_emails',
    sValidator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/ratelimit',
    sValidator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator(
      'query',
      z.object({ daemon_name: z.string().exactOptional(), stats: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator(
      'json',
      z.object({
        account_id: z.int().exactOptional(),
        account_policies: z.int().exactOptional(),
        account_root_user: z.int().exactOptional(),
        daemon_name: z.string().exactOptional(),
        display_name: z.string().exactOptional(),
        email: z.string().exactOptional(),
        max_buckets: z.string().exactOptional(),
        suspended: z.string().exactOptional(),
        system: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/capability',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator(
      'json',
      z.object({ daemon_name: z.string().exactOptional(), perm: z.string(), type: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/capability',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator(
      'query',
      z.object({ type: z.string(), perm: z.string(), daemon_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/key',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator(
      'json',
      z.object({
        access_key: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
        generate_key: z.string().default('true').exactOptional(),
        key_type: z.string().default('s3').exactOptional(),
        secret_key: z.string().exactOptional(),
        subuser: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/key',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator(
      'query',
      z.object({
        key_type: z.string().exactOptional(),
        subuser: z.string().exactOptional(),
        access_key: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid/quota',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid/quota',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator(
      'json',
      z.object({
        daemon_name: z.string().exactOptional(),
        enabled: z.string(),
        max_objects: z.string(),
        max_size_kb: z.int(),
        quota_type: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid/ratelimit',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid/ratelimit',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator(
      'json',
      z.object({
        daemon_name: z.string().exactOptional(),
        enabled: z.boolean().default(false).exactOptional(),
        max_read_bytes: z.int().default(0).exactOptional(),
        max_read_ops: z.int().default(0).exactOptional(),
        max_write_bytes: z.int().default(0).exactOptional(),
        max_write_ops: z.int().default(0).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/subuser',
    sValidator('param', z.object({ uid: z.string() })),
    sValidator(
      'json',
      z.object({
        access: z.string(),
        access_key: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
        generate_secret: z.string().default('true').exactOptional(),
        key_type: z.string().default('s3').exactOptional(),
        secret_key: z.string().exactOptional(),
        subuser: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/subuser/:subuser',
    sValidator('param', z.object({ uid: z.string(), subuser: z.string() })),
    sValidator(
      'query',
      z.object({ purge_keys: z.string().exactOptional(), daemon_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zone', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/zone',
    sValidator(
      'json',
      z.object({
        access_key: z.string().exactOptional(),
        default: z.boolean().default(false).exactOptional(),
        master: z.boolean().default(false).exactOptional(),
        secret_key: z.string().exactOptional(),
        sync_from: z.string().default('').exactOptional(),
        sync_from_all: z.string().default('').exactOptional(),
        tier_type: z.string().default('').exactOptional(),
        zone_endpoints: z.string().exactOptional(),
        zone_name: z.string(),
        zonegroup_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/create_system_user',
    sValidator('json', z.object({ userName: z.string(), zoneName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zone/get_all_zones_info', (c) => { throw new Error('Not implemented') })
  .get('/api/rgw/zone/get_pool_names', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/zone/get_user_list',
    sValidator(
      'query',
      z.object({ zoneName: z.string().exactOptional(), realmName: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/storage-class',
    sValidator(
      'json',
      z.object({
        compression: z.string().default('').exactOptional(),
        data_pool: z.string(),
        placement_target: z.string(),
        storage_class: z.string(),
        zone_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zone/storage-class',
    sValidator(
      'json',
      z.object({
        compression: z.string().default('').exactOptional(),
        data_pool: z.string(),
        placement_target: z.string(),
        storage_class: z.string(),
        zone_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zone/:zone_name',
    sValidator('param', z.object({ zone_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/:zone_name',
    sValidator('param', z.object({ zone_name: z.string() })),
    sValidator(
      'json',
      z.object({
        access_key: z.string().default('').exactOptional(),
        compression: z.string().default('').exactOptional(),
        data_extra_pool: z.string().default('').exactOptional(),
        data_pool: z.string().default('').exactOptional(),
        data_pool_class: z.string().default('').exactOptional(),
        default: z.string().default('').exactOptional(),
        index_pool: z.string().default('').exactOptional(),
        master: z.string().default('').exactOptional(),
        new_zone_name: z.string(),
        placement_target: z.string().default('').exactOptional(),
        secret_key: z.string().default('').exactOptional(),
        storage_class: z.string().default('').exactOptional(),
        sync_from: z.string().default('').exactOptional(),
        sync_from_all: z.string().default('').exactOptional(),
        sync_from_rm: z.string().default('').exactOptional(),
        tier_type: z.string().default('').exactOptional(),
        zone_endpoints: z.string().default('').exactOptional(),
        zonegroup_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zone/:zone_name',
    sValidator('param', z.object({ zone_name: z.string() })),
    sValidator(
      'query',
      z.object({
        delete_pools: z.string(),
        pools: z.string().exactOptional(),
        zonegroup_name: z.string().exactOptional(),
        realm_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zonegroup', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/zonegroup',
    sValidator(
      'json',
      z.object({
        default: z.string().exactOptional(),
        master: z.string().exactOptional(),
        realm_name: z.string(),
        zonegroup_endpoints: z.string().exactOptional(),
        zonegroup_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zonegroup/get_all_zonegroups_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/zonegroup/get_placement_target_by_placement_id/:placement_id',
    sValidator('param', z.object({ placement_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zonegroup/storage-class',
    sValidator(
      'json',
      z.object({ placement_targets: z.string().exactOptional(), zone_group: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zonegroup/storage-class',
    sValidator(
      'json',
      z.object({ placement_targets: z.string().exactOptional(), zone_group: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zonegroup/storage-class/:placement_id/:storage_class',
    sValidator('param', z.object({ placement_id: z.string(), storage_class: z.string() })),
    sValidator('query', z.object({ zone_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zonegroup/:zonegroup_name',
    sValidator('param', z.object({ zonegroup_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zonegroup/:zonegroup_name',
    sValidator('param', z.object({ zonegroup_name: z.string() })),
    sValidator(
      'json',
      z.object({
        add_zones: z.string().exactOptional(),
        default: z.string().default('').exactOptional(),
        master: z.string().default('').exactOptional(),
        new_zonegroup_name: z.string(),
        placement_targets: z.string().exactOptional(),
        realm_name: z.string(),
        remove_zones: z.string().exactOptional(),
        zonegroup_endpoints: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zonegroup/:zonegroup_name',
    sValidator('param', z.object({ zonegroup_name: z.string() })),
    sValidator(
      'query',
      z.object({
        delete_pools: z.string(),
        pools: z.string().exactOptional(),
        realm_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/role', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/role',
    sValidator(
      'json',
      z.object({
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        scopes_permissions: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/role/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/role/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
        description: z.string().exactOptional(),
        scopes_permissions: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/role/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/role/:name/clone',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', z.object({ new_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service',
    sValidator(
      'query',
      z.object({
        service_name: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/service',
    sValidator('json', z.object({ service_name: z.string(), service_spec: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/certificate',
    sValidator(
      'query',
      z.object({
        status: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        service_type: z.string().exactOptional(),
        include_cephadm_signed: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/service/certificate/root-ca', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/service/certificate/:service_name',
    sValidator('param', z.object({ service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/service/known_types', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/service/:service_name',
    sValidator('param', z.object({ service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/service/:service_name',
    sValidator('param', z.object({ service_name: z.string() })),
    sValidator('json', z.object({ service_spec: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/service/:service_name',
    sValidator('param', z.object({ service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/:service_name/daemons',
    sValidator('param', z.object({ service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings',
    sValidator('query', z.object({ names: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/settings', (c) => { throw new Error('Not implemented') })
  .get('/api/settings/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/settings/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', z.object({ value: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/settings/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/smb/cluster', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/smb/cluster',
    sValidator(
      'json',
      z.object({ cluster_resource: z.string().meta({ description: 'cluster_resource' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/cluster/:cluster_id',
    sValidator('param', z.object({ cluster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/cluster/:cluster_id',
    sValidator('param', z.object({ cluster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/smb/joinauth', (c) => { throw new Error('Not implemented') })
  .post('/api/smb/joinauth', sValidator('json', z.object({ join_auth: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/smb/joinauth/:auth_id',
    sValidator('param', z.object({ auth_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/joinauth/:auth_id',
    sValidator('param', z.object({ auth_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/share',
    sValidator('query', z.object({ cluster_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/smb/share',
    sValidator(
      'json',
      z.object({ share_resource: z.string().meta({ description: 'share_resource' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/smb/share/qos',
    sValidator(
      'json',
      z.object({
        cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
        read_bw_limit: z
          .int()
          .meta({ description: 'Max read bandwidth B/s (0=disabled)' })
          .exactOptional(),
        read_delay_max: z
          .int()
          .meta({ description: 'Max read delay in seconds (0-300)' })
          .exactOptional(),
        read_iops_limit: z
          .int()
          .meta({ description: 'Max read IOPS (0=disabled, 0-1000000)' })
          .exactOptional(),
        share_id: z.string().meta({ description: 'Unique identifier for the share' }),
        write_bw_limit: z
          .int()
          .meta({ description: 'Max write bandwidth B/s (0=disabled)' })
          .exactOptional(),
        write_delay_max: z
          .int()
          .meta({ description: 'Max write delay in seconds (0-300)' })
          .exactOptional(),
        write_iops_limit: z
          .int()
          .meta({ description: 'Max write IOPS (0=disabled, 0-1000000)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/share/:cluster_id/:share_id',
    sValidator('param', z.object({ cluster_id: z.string(), share_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/share/:cluster_id/:share_id',
    sValidator('param', z.object({ cluster_id: z.string(), share_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/smb/usersgroups', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/smb/usersgroups',
    sValidator('json', z.object({ usersgroups: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/usersgroups/:users_groups_id',
    sValidator('param', z.object({ users_groups_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/usersgroups/:users_groups_id',
    sValidator('param', z.object({ users_groups_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/summary', (c) => { throw new Error('Not implemented') })
  .get('/api/task', sValidator('query', z.object({ name: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/telemetry',
    sValidator(
      'json',
      z.object({
        enable: z.boolean().default(true).exactOptional(),
        license_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/telemetry/report', (c) => { throw new Error('Not implemented') })
  .get('/api/user', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/user',
    sValidator(
      'json',
      z.object({
        email: z.string().exactOptional(),
        enabled: z.boolean().default(true).exactOptional(),
        name: z.string().exactOptional(),
        password: z.string().exactOptional(),
        pwdExpirationDate: z.string().exactOptional(),
        pwdUpdateRequired: z.boolean().default(true).exactOptional(),
        roles: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/validate_password',
    sValidator(
      'json',
      z.object({
        old_password: z.string().exactOptional(),
        password: z.string(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/:username', sValidator('param', z.object({ username: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/user/:username',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'json',
      z.object({
        email: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        name: z.string().exactOptional(),
        password: z.string().exactOptional(),
        pwdExpirationDate: z.string().exactOptional(),
        pwdUpdateRequired: z.boolean().default(false).exactOptional(),
        roles: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/user/:username', sValidator('param', z.object({ username: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/user/:username/change_password',
    sValidator('param', z.object({ username: z.string() })),
    sValidator('json', z.object({ new_password: z.string(), old_password: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
