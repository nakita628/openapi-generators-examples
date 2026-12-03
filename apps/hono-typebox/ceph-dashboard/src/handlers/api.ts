import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .post(
    '/api/auth',
    tbValidator(
      'json',
      Type.Object({
        password: Type.String({ description: 'Password' }),
        ttl: Type.Optional(Type.Integer({ description: 'Token Time to Live (in hours)' })),
        username: Type.String({ description: 'Username' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/check',
    tbValidator('query', Type.Object({ token: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ token: Type.String({ description: 'Authentication Token' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/auth/logout', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/block/image',
    tbValidator(
      'query',
      Type.Object({
        pool_name: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image',
    tbValidator(
      'json',
      Type.Object({
        configuration: Type.Optional(Type.String()),
        data_pool: Type.Optional(Type.String()),
        features: Type.Optional(Type.String()),
        metadata: Type.Optional(Type.String()),
        mirror_mode: Type.Optional(Type.String()),
        name: Type.String(),
        namespace: Type.Optional(Type.String()),
        obj_size: Type.Optional(Type.Integer()),
        pool_name: Type.String(),
        schedule_interval: Type.Optional(Type.String({ default: '' })),
        size: Type.Integer(),
        stripe_count: Type.Optional(Type.Integer()),
        stripe_unit: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/image/clone_format_version', (c) => { throw new Error('Not implemented') })
  .get('/api/block/image/default_features', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/block/image/trash',
    tbValidator('query', Type.Object({ pool_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/trash/purge',
    tbValidator('query', Type.Object({ pool_name: Type.Optional(Type.String()) })),
    tbValidator('json', Type.Object({ pool_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/trash/:image_id_spec',
    tbValidator('param', Type.Object({ image_id_spec: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/trash/:image_id_spec/restore',
    tbValidator('param', Type.Object({ image_id_spec: Type.String() })),
    tbValidator('json', Type.Object({ new_image_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/image/:image_spec',
    tbValidator('param', Type.Object({ image_spec: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        omit_usage: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/image/:image_spec',
    tbValidator('param', Type.Object({ image_spec: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        configuration: Type.Optional(Type.String()),
        enable_mirror: Type.Optional(Type.String()),
        features: Type.Optional(Type.String()),
        force: Type.Optional(Type.Boolean({ default: false })),
        image_mirror_mode: Type.Optional(Type.String()),
        metadata: Type.Optional(Type.String()),
        mirror_mode: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        primary: Type.Optional(Type.String()),
        remove_scheduling: Type.Optional(Type.Boolean({ default: false })),
        resync: Type.Optional(Type.Boolean({ default: false })),
        schedule_interval: Type.Optional(Type.String({ default: '' })),
        schedule_level: Type.Optional(Type.String()),
        size: Type.Optional(Type.Integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/:image_spec',
    tbValidator('param', Type.Object({ image_spec: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/copy',
    tbValidator('param', Type.Object({ image_spec: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        configuration: Type.Optional(Type.String()),
        data_pool: Type.Optional(Type.String()),
        dest_image_name: Type.String(),
        dest_namespace: Type.String(),
        dest_pool_name: Type.String(),
        features: Type.Optional(Type.String()),
        metadata: Type.Optional(Type.String()),
        obj_size: Type.Optional(Type.Integer()),
        snapshot_name: Type.Optional(Type.String()),
        stripe_count: Type.Optional(Type.Integer()),
        stripe_unit: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/flatten',
    tbValidator('param', Type.Object({ image_spec: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/move_trash',
    tbValidator('param', Type.Object({ image_spec: Type.String() })),
    tbValidator('json', Type.Object({ delay: Type.Optional(Type.Integer({ default: 0 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap',
    tbValidator('param', Type.Object({ image_spec: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ mirrorImageSnapshot: Type.String(), snapshot_name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    tbValidator('param', Type.Object({ image_spec: Type.String(), snapshot_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        is_protected: Type.Optional(Type.Boolean()),
        new_snap_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    tbValidator('param', Type.Object({ image_spec: Type.String(), snapshot_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/clone',
    tbValidator('param', Type.Object({ image_spec: Type.String(), snapshot_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        child_image_name: Type.String(),
        child_namespace: Type.Optional(Type.String()),
        child_pool_name: Type.String(),
        clone_by_snap_id: Type.Optional(Type.Boolean({ default: false })),
        configuration: Type.Optional(Type.String()),
        data_pool: Type.Optional(Type.String()),
        features: Type.Optional(Type.String()),
        metadata: Type.Optional(Type.String()),
        obj_size: Type.Optional(Type.Integer()),
        stripe_count: Type.Optional(Type.Integer()),
        stripe_unit: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/rollback',
    tbValidator('param', Type.Object({ image_spec: Type.String(), snapshot_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/pool/:pool_name',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    tbValidator('json', Type.Object({ mirror_mode: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/peer',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    tbValidator('json', Type.Object({ direction: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/token',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/peer',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        client_id: Type.String(),
        cluster_name: Type.String(),
        key: Type.Optional(Type.String()),
        mon_host: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    tbValidator('param', Type.Object({ pool_name: Type.String(), peer_uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    tbValidator('param', Type.Object({ pool_name: Type.String(), peer_uuid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        client_id: Type.Optional(Type.String()),
        cluster_name: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        mon_host: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    tbValidator('param', Type.Object({ pool_name: Type.String(), peer_uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/mirroring/site_name', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/block/mirroring/site_name',
    tbValidator('json', Type.Object({ site_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/mirroring/summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/block/mirroring/:pool_name/:image_name/summary',
    tbValidator('param', Type.Object({ pool_name: Type.String(), image_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    tbValidator('query', Type.Object({ namespace: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'Name for the new group' }),
        namespace: Type.Optional(
          Type.String({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name',
    tbValidator('param', Type.Object({ pool_name: Type.String(), group_name: Type.String() })),
    tbValidator('query', Type.Object({ namespace: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name',
    tbValidator('param', Type.Object({ pool_name: Type.String(), group_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        namespace: Type.Optional(
          Type.String({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          }),
        ),
        new_name: Type.String({ description: 'New name for the group' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name',
    tbValidator('param', Type.Object({ pool_name: Type.String(), group_name: Type.String() })),
    tbValidator('query', Type.Object({ namespace: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/image',
    tbValidator('param', Type.Object({ pool_name: Type.String(), group_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        image_name: Type.String({ description: 'Name of the image to add to the group' }),
        namespace: Type.Optional(
          Type.String({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/image',
    tbValidator('param', Type.Object({ pool_name: Type.String(), group_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ image_name: Type.String(), namespace: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    tbValidator('param', Type.Object({ pool_name: Type.String(), group_name: Type.String() })),
    tbValidator('query', Type.Object({ namespace: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    tbValidator('param', Type.Object({ pool_name: Type.String(), group_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        flags: Type.Optional(
          Type.Integer({ description: 'Snapshot creation flags (optional)', default: 0 }),
        ),
        namespace: Type.Optional(
          Type.String({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          }),
        ),
        snapshot_name: Type.String({ description: 'Name for the new snapshot' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    tbValidator(
      'param',
      Type.Object({
        pool_name: Type.String(),
        group_name: Type.String(),
        snapshot_name: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ namespace: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    tbValidator(
      'param',
      Type.Object({
        pool_name: Type.String(),
        group_name: Type.String(),
        snapshot_name: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        namespace: Type.Optional(
          Type.String({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          }),
        ),
        new_snap_name: Type.Optional(Type.String({ description: 'New name for the snapshot' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    tbValidator(
      'param',
      Type.Object({
        pool_name: Type.String(),
        group_name: Type.String(),
        snapshot_name: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ namespace: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name/rollback',
    tbValidator(
      'param',
      Type.Object({
        pool_name: Type.String(),
        group_name: Type.String(),
        snapshot_name: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        namespace: Type.Optional(
          Type.String({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/namespace',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/namespace',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    tbValidator('json', Type.Object({ namespace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/namespace/:namespace',
    tbValidator('param', Type.Object({ pool_name: Type.String(), namespace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cephfs',
    tbValidator(
      'json',
      Type.Object({
        data_pool: Type.Optional(Type.String()),
        metadata_pool: Type.Optional(Type.String()),
        name: Type.String(),
        service_spec: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/auth',
    tbValidator(
      'json',
      Type.Object({
        caps: Type.String({ description: 'Path and given capabilities' }),
        client_id: Type.String({ description: 'Cephx user ID' }),
        fs_name: Type.String({ description: 'File system name' }),
        root_squash: Type.String({ description: 'File System Identifier' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror',
    tbValidator(
      'json',
      Type.Object({
        fs_name: Type.String({ description: 'File system name' }),
        token: Type.String({ description: 'Bootstrap token' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs/mirror/daemon/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cephfs/mirror/directory',
    tbValidator(
      'json',
      Type.Object({
        fs_name: Type.String({ description: 'File system name' }),
        path: Type.String({ description: 'Directory path to mirror' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/directory',
    tbValidator('query', Type.Object({ fs_name: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/directory/:fs_name',
    tbValidator('param', Type.Object({ fs_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/disable',
    tbValidator('json', Type.Object({ fs_name: Type.String({ description: 'File system name' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/enable',
    tbValidator('json', Type.Object({ fs_name: Type.String({ description: 'File system name' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/token',
    tbValidator(
      'json',
      Type.Object({
        client_name: Type.String({ description: "Client entity's name" }),
        fs_name: Type.String({ description: 'File system name' }),
        site_name: Type.String({ description: 'Site name' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name',
    tbValidator('param', Type.Object({ fs_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    tbValidator('param', Type.Object({ fs_name: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    tbValidator('param', Type.Object({ fs_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        path: Type.String({ description: 'Mirrored directory path' }),
        snap_name: Type.String({ description: 'Snapshot name' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    tbValidator('param', Type.Object({ fs_name: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String(), snap_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint/now',
    tbValidator('param', Type.Object({ fs_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ path: Type.String({ description: 'Mirrored directory path' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name/status',
    tbValidator('param', Type.Object({ fs_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ path: Type.Optional(Type.String()), peer_id: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/:peer_uuid',
    tbValidator('param', Type.Object({ fs_name: Type.String(), peer_uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/remove/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/rename',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'Existing FS Name' }),
        new_name: Type.String({ description: 'New FS Name' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule',
    tbValidator(
      'json',
      Type.Object({
        fs: Type.String(),
        group: Type.Optional(Type.String()),
        path: Type.String(),
        retention_policy: Type.Optional(Type.String()),
        snap_schedule: Type.String(),
        start: Type.String(),
        subvol: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/snapshot/schedule/:fs',
    tbValidator('param', Type.Object({ fs: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        path: Type.Optional(Type.String()),
        recursive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/snapshot/schedule/:fs/:path',
    tbValidator('param', Type.Object({ fs: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        group: Type.Optional(Type.String()),
        retention_to_add: Type.Optional(Type.String()),
        retention_to_remove: Type.Optional(Type.String()),
        subvol: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/activate',
    tbValidator('param', Type.Object({ fs: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        group: Type.Optional(Type.String()),
        schedule: Type.String(),
        start: Type.String(),
        subvol: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/deactivate',
    tbValidator('param', Type.Object({ fs: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        group: Type.Optional(Type.String()),
        schedule: Type.String(),
        start: Type.String(),
        subvol: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/snapshot/schedule/:fs/:path/delete_snapshot',
    tbValidator('param', Type.Object({ fs: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        schedule: Type.String(),
        start: Type.String(),
        retention_policy: Type.Optional(Type.String()),
        subvol: Type.Optional(Type.String()),
        group: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume',
    tbValidator('json', Type.Object({ subvol_name: Type.String(), vol_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/group',
    tbValidator('json', Type.Object({ group_name: Type.String(), vol_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name',
    tbValidator('param', Type.Object({ vol_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        info: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/group/:vol_name',
    tbValidator('param', Type.Object({ vol_name: Type.String() })),
    tbValidator('json', Type.Object({ group_name: Type.String(), size: Type.Integer() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/group/:vol_name',
    tbValidator('param', Type.Object({ vol_name: Type.String() })),
    tbValidator('query', Type.Object({ group_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name/info',
    tbValidator('param', Type.Object({ vol_name: Type.String() })),
    tbValidator('query', Type.Object({ group_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/snapshot',
    tbValidator(
      'json',
      Type.Object({
        group_name: Type.Optional(Type.String({ default: '' })),
        snap_name: Type.String(),
        subvol_name: Type.String(),
        vol_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/snapshot/clone',
    tbValidator(
      'json',
      Type.Object({
        clone_name: Type.String(),
        group_name: Type.Optional(Type.String({ default: '' })),
        snap_name: Type.String(),
        subvol_name: Type.String(),
        target_group_name: Type.Optional(Type.String({ default: '' })),
        vol_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    tbValidator('param', Type.Object({ vol_name: Type.String(), subvol_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        group_name: Type.Optional(Type.String()),
        info: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    tbValidator('param', Type.Object({ vol_name: Type.String(), subvol_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        snap_name: Type.String(),
        group_name: Type.Optional(Type.String()),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name/info',
    tbValidator('param', Type.Object({ vol_name: Type.String(), subvol_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ snap_name: Type.String(), group_name: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name',
    tbValidator('param', Type.Object({ vol_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        group_name: Type.Optional(Type.String()),
        info: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/:vol_name',
    tbValidator('param', Type.Object({ vol_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        group_name: Type.Optional(Type.String({ default: '' })),
        size: Type.Integer(),
        subvol_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/:vol_name',
    tbValidator('param', Type.Object({ vol_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        subvol_name: Type.String(),
        group_name: Type.Optional(Type.String()),
        retain_snapshots: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/exists',
    tbValidator('param', Type.Object({ vol_name: Type.String() })),
    tbValidator('query', Type.Object({ group_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/info',
    tbValidator('param', Type.Object({ vol_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ subvol_name: Type.String(), group_name: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    tbValidator('param', Type.Object({ vol_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ subvol_name: Type.String(), group_name: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    tbValidator('param', Type.Object({ vol_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        group_name: Type.Optional(Type.String({ default: '' })),
        subvol_name: Type.String(),
        value: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs/:fs_id', tbValidator('param', Type.Object({ fs_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/cephfs/:fs_id/client/:client_id',
    tbValidator('param', Type.Object({ fs_id: Type.String(), client_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/clients',
    tbValidator('param', Type.Object({ fs_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/get_root_directory',
    tbValidator('param', Type.Object({ fs_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/ls_dir',
    tbValidator('param', Type.Object({ fs_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        path: Type.Optional(Type.String()),
        depth: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/mds_counters',
    tbValidator('param', Type.Object({ fs_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        counters: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/quota',
    tbValidator('param', Type.Object({ fs_id: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/:fs_id/quota',
    tbValidator('param', Type.Object({ fs_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        max_bytes: Type.Optional(Type.String()),
        max_files: Type.Optional(Type.String()),
        path: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/:fs_id/rename-path',
    tbValidator('param', Type.Object({ fs_id: Type.String() })),
    tbValidator('json', Type.Object({ dst_path: Type.String(), src_path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/snapshot',
    tbValidator('param', Type.Object({ fs_id: Type.String() })),
    tbValidator('json', Type.Object({ name: Type.Optional(Type.String()), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/snapshot',
    tbValidator('param', Type.Object({ fs_id: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/statfs',
    tbValidator('param', Type.Object({ fs_id: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/tree',
    tbValidator('param', Type.Object({ fs_id: Type.String() })),
    tbValidator('json', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/tree',
    tbValidator('param', Type.Object({ fs_id: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/unlink',
    tbValidator('param', Type.Object({ fs_id: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/write_to_file',
    tbValidator('param', Type.Object({ fs_id: Type.String() })),
    tbValidator('json', Type.Object({ buf: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/cluster',
    tbValidator('json', Type.Object({ status: Type.String({ description: 'Cluster Status' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster/upgrade',
    tbValidator(
      'query',
      Type.Object({
        tags: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        image: Type.Optional(Type.String()),
        show_all_versions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/cluster/upgrade/pause', (c) => { throw new Error('Not implemented') })
  .put('/api/cluster/upgrade/resume', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cluster/upgrade/start',
    tbValidator(
      'json',
      Type.Object({
        daemon_types: Type.Optional(Type.String()),
        host_placement: Type.Optional(Type.String()),
        image: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        services: Type.Optional(Type.String()),
        version: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster/upgrade/status', (c) => { throw new Error('Not implemented') })
  .put('/api/cluster/upgrade/stop', (c) => { throw new Error('Not implemented') })
  .get('/api/cluster/user', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/cluster/user',
    tbValidator(
      'json',
      Type.Object({
        capabilities: Type.Optional(
          Type.Array(
            Type.Object({
              cap: Type.String({ description: 'Capability to edit; eg. allow *' }),
              entity: Type.String({ description: 'Entity to edit' }),
            }),
            { description: 'List of updated capabilities to user_entity' },
          ),
        ),
        user_entity: Type.Optional(Type.String({ description: 'Entity to edit', default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster/user',
    tbValidator(
      'json',
      Type.Object({
        capabilities: Type.Optional(
          Type.Array(
            Type.Object({
              cap: Type.String({ description: 'Capability to add; eg. allow *' }),
              entity: Type.String({ description: 'Entity to add' }),
            }),
            { description: 'List of capabilities to add to user_entity' },
          ),
        ),
        import_data: Type.Optional(Type.String({ default: '' })),
        user_entity: Type.Optional(Type.String({ description: 'Entity to add', default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster/user/export',
    tbValidator(
      'json',
      Type.Object({
        entities: Type.Array(Type.String(), { description: 'List of entities to export' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cluster/user/:user_entities',
    tbValidator('param', Type.Object({ user_entities: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster_conf', (c) => { throw new Error('Not implemented') })
  .put('/api/cluster_conf', tbValidator('json', Type.Object({ options: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cluster_conf',
    tbValidator(
      'json',
      Type.Object({
        force_update: Type.Optional(
          Type.Boolean({ description: 'Force update the config option' }),
        ),
        name: Type.String({ description: 'Config option name' }),
        value: Type.Array(
          Type.Object({
            section: Type.String({
              description: 'Section/Client where config needs to be updated',
            }),
            value: Type.String({ description: 'Value of the config option' }),
          }),
          { description: 'Section and Value of the config option' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster_conf/filter',
    tbValidator('query', Type.Object({ names: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster_conf/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cluster_conf/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('query', Type.Object({ section: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/crush_rule', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/crush_rule',
    tbValidator(
      'json',
      Type.Object({
        device_class: Type.Optional(Type.String()),
        failure_domain: Type.String(),
        name: Type.String(),
        pool_type: Type.Optional(Type.String({ default: 'replication' })),
        profile: Type.Optional(Type.String()),
        root: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/crush_rule/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/crush_rule/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/daemon',
    tbValidator('query', Type.Object({ daemon_types: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/daemon/:daemon_name',
    tbValidator('param', Type.Object({ daemon_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        action: Type.Optional(Type.String({ default: '' })),
        container_image: Type.Optional(Type.String()),
        force: Type.Optional(
          Type.Boolean({
            description:
              'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/erasure_code_profile', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/erasure_code_profile',
    tbValidator('json', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/erasure_code_profile/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/erasure_code_profile/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/feature_toggles', (c) => { throw new Error('Not implemented') })
  .get('/api/feedback', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/feedback',
    tbValidator(
      'json',
      Type.Object({
        api_key: Type.Optional(Type.String()),
        description: Type.String(),
        project: Type.String(),
        subject: Type.String(),
        tracker: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/feedback/api_key', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/feedback/api_key',
    tbValidator('json', Type.Object({ api_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/feedback/api_key', (c) => { throw new Error('Not implemented') })
  .post('/api/grafana/dashboards', (c) => { throw new Error('Not implemented') })
  .get('/api/grafana/url', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/grafana/validation/:params',
    tbValidator('param', Type.Object({ params: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/hardware/compression', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/hardware/hosts',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/hosts/:hostname',
    tbValidator('param', Type.Object({ hostname: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/summary',
    tbValidator(
      'query',
      Type.Object({
        categories: Type.Optional(Type.String()),
        hostname: Type.Optional(Type.String()),
      }),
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
    tbValidator(
      'query',
      Type.Object({
        sources: Type.Optional(Type.String()),
        facts: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        include_service_instances: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/host',
    tbValidator(
      'json',
      Type.Object({
        addr: Type.Optional(Type.String({ description: 'Network Address' })),
        hostname: Type.String({ description: 'Hostname' }),
        labels: Type.Optional(Type.Array(Type.String(), { description: 'Host Labels' })),
        status: Type.Optional(Type.String({ description: 'Host Status' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname',
    tbValidator('param', Type.Object({ hostname: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/host/:hostname',
    tbValidator('param', Type.Object({ hostname: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        drain: Type.Optional(Type.Boolean({ description: 'Drain Host', default: false })),
        force: Type.Optional(
          Type.Boolean({ description: 'Force Enter Maintenance', default: false }),
        ),
        labels: Type.Optional(Type.Array(Type.String(), { description: 'Host Labels' })),
        maintenance: Type.Optional(
          Type.Boolean({ description: 'Enter/Exit Maintenance', default: false }),
        ),
        update_labels: Type.Optional(
          Type.Boolean({ description: 'Update Labels', default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/host/:hostname',
    tbValidator('param', Type.Object({ hostname: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/daemons',
    tbValidator('param', Type.Object({ hostname: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/devices',
    tbValidator('param', Type.Object({ hostname: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/host/:hostname/identify_device',
    tbValidator('param', Type.Object({ hostname: Type.String() })),
    tbValidator('json', Type.Object({ device: Type.String(), duration: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/inventory',
    tbValidator('param', Type.Object({ hostname: Type.String() })),
    tbValidator('query', Type.Object({ refresh: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/smart',
    tbValidator('param', Type.Object({ hostname: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/iscsi/discoveryauth', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/iscsi/discoveryauth',
    tbValidator(
      'query',
      Type.Object({
        user: Type.String(),
        password: Type.String(),
        mutual_user: Type.String(),
        mutual_password: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        mutual_password: Type.String({ description: 'Mutual Password' }),
        mutual_user: Type.String({ description: 'Mutual UserName' }),
        password: Type.String({ description: 'Password' }),
        user: Type.String({ description: 'Username' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/iscsi/target', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/iscsi/target',
    tbValidator(
      'json',
      Type.Object({
        acl_enabled: Type.Optional(Type.String()),
        auth: Type.Optional(Type.String()),
        clients: Type.Optional(Type.String()),
        disks: Type.Optional(Type.String()),
        groups: Type.Optional(Type.String()),
        portals: Type.Optional(Type.String()),
        target_controls: Type.Optional(Type.String()),
        target_iqn: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iscsi/target/:target_iqn',
    tbValidator('param', Type.Object({ target_iqn: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/iscsi/target/:target_iqn',
    tbValidator('param', Type.Object({ target_iqn: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        acl_enabled: Type.Optional(Type.String()),
        auth: Type.Optional(Type.String()),
        clients: Type.Optional(Type.String()),
        disks: Type.Optional(Type.String()),
        groups: Type.Optional(Type.String()),
        new_target_iqn: Type.Optional(Type.String()),
        portals: Type.Optional(Type.String()),
        target_controls: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/iscsi/target/:target_iqn',
    tbValidator('param', Type.Object({ target_iqn: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/logs/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/loki/label/:name/values',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/loki/labels', (c) => { throw new Error('Not implemented') })
  .get('/api/loki/query', (c) => { throw new Error('Not implemented') })
  .get('/api/loki/query_range', (c) => { throw new Error('Not implemented') })
  .get('/api/mgr/module', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/mgr/module/:module_name',
    tbValidator('param', Type.Object({ module_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/mgr/module/:module_name',
    tbValidator('param', Type.Object({ module_name: Type.String() })),
    tbValidator('json', Type.Object({ config: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/mgr/module/:module_name/disable',
    tbValidator('param', Type.Object({ module_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/mgr/module/:module_name/enable',
    tbValidator('param', Type.Object({ module_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        force: Type.Optional(
          Type.Boolean({
            description: 'Force enablement when not all mgr daemons support the module',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/mgr/module/:module_name/options',
    tbValidator('param', Type.Object({ module_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/monitor', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/motd',
    tbValidator(
      'json',
      Type.Object({ expires: Type.String(), message: Type.String(), severity: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/motd/clear', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/multi-cluster/auth',
    tbValidator(
      'json',
      Type.Object({
        cluster_alias: Type.String(),
        hub_url: Type.Optional(Type.String()),
        password: Type.Optional(Type.String()),
        ssl_certificate: Type.Optional(Type.String()),
        ssl_verify: Type.Optional(Type.Boolean({ default: false })),
        ttl: Type.Optional(Type.String()),
        url: Type.String(),
        username: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/multi-cluster/check_token_status', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/multi-cluster/delete_cluster/:cluster_name/:cluster_user',
    tbValidator('param', Type.Object({ cluster_name: Type.String(), cluster_user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/multi-cluster/edit_cluster',
    tbValidator(
      'json',
      Type.Object({
        cluster_alias: Type.String(),
        name: Type.String(),
        ssl_certificate: Type.Optional(Type.String()),
        url: Type.String(),
        username: Type.String(),
        verify: Type.Optional(Type.Boolean({ default: false })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/multi-cluster/get_config', (c) => { throw new Error('Not implemented') })
  .get('/api/multi-cluster/get_prometheus_api_url', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/multi-cluster/reconnect_cluster',
    tbValidator(
      'json',
      Type.Object({
        cluster_token: Type.Optional(Type.String()),
        password: Type.Optional(Type.String()),
        ssl_certificate: Type.Optional(Type.String()),
        ssl_verify: Type.Optional(Type.Boolean({ default: false })),
        ttl: Type.Optional(Type.String()),
        url: Type.String(),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/multi-cluster/security_config', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/multi-cluster/set_config',
    tbValidator('json', Type.Object({ config: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/cluster',
    tbValidator(
      'query',
      Type.Object({
        info: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nfs-ganesha/cluster',
    tbValidator(
      'json',
      Type.Object({
        bind_addrs: Type.Optional(
          Type.Array(Type.Object({}), { description: 'Host to IP bind address mappings' }),
        ),
        cluster_id: Type.String({ description: 'Cluster identifier' }),
        enable_nfsv3: Type.Optional(Type.Boolean({ description: 'Enable NFSv3 protocol' })),
        enable_rdma: Type.Optional(Type.Boolean({ description: 'Enable NFS over RDMA' })),
        ingress: Type.Optional(Type.Boolean({ description: 'Enable ingress' })),
        ingress_mode: Type.Optional(
          Type.String({
            description:
              'Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)',
          }),
        ),
        ingress_placement: Type.Optional(Type.String({ description: 'Ingress placement spec' })),
        monitoring_addrs: Type.Optional(
          Type.Array(Type.Object({}), { description: 'Host to IP monitoring address mappings' }),
        ),
        monitoring_port: Type.Optional(Type.Integer({ description: 'Monitoring port' })),
        networks: Type.Optional(Type.Array(Type.String(), { description: 'Public networks' })),
        placement: Type.Optional(
          Type.String({
            description:
              'Placement spec as string (e.g. "2 host1 host2") or object with hosts/label/count properties',
          }),
        ),
        port: Type.Optional(Type.Integer({ description: 'Port to use' })),
        rdma_port: Type.Optional(Type.Integer({ description: 'RDMA port' })),
        virtual_ip: Type.Optional(Type.String({ description: 'Virtual IP for ingress' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/cluster/:cluster_id',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nfs-ganesha/cluster/:cluster_id',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/export',
    tbValidator('query', Type.Object({ cluster_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nfs-ganesha/export',
    tbValidator(
      'json',
      Type.Object({
        access_type: Type.String({ description: 'Export access type' }),
        clients: Type.Array(
          Type.Object({
            access_type: Type.String({ description: 'Client access type' }),
            addresses: Type.Array(Type.String(), { description: 'list of IP addresses' }),
            squash: Type.String({ description: 'Client squash policy' }),
          }),
          { description: 'List of client configurations' },
        ),
        cluster_id: Type.String({ description: 'Cluster identifier' }),
        fsal: Type.Object(
          {
            fs_name: Type.Optional(Type.String({ description: 'CephFS filesystem name' })),
            name: Type.String({ description: 'name of FSAL' }),
            sec_label_xattr: Type.Optional(
              Type.String({ description: 'Name of xattr for security label' }),
            ),
          },
          { description: 'FSAL configuration' },
        ),
        path: Type.String({ description: 'Export path' }),
        protocols: Type.Array(Type.Integer(), { description: 'List of protocol types' }),
        pseudo: Type.String({ description: 'Pseudo FS path' }),
        security_label: Type.String({ description: 'Security label' }),
        squash: Type.String({ description: 'Export squash policy' }),
        transports: Type.Array(Type.String(), { description: 'List of transport types' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), export_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        export_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        access_type: Type.String({ description: 'Export access type' }),
        clients: Type.Array(
          Type.Object({
            access_type: Type.String({ description: 'Client access type' }),
            addresses: Type.Array(Type.String(), { description: 'list of IP addresses' }),
            squash: Type.String({ description: 'Client squash policy' }),
          }),
          { description: 'List of client configurations' },
        ),
        fsal: Type.Object(
          {
            fs_name: Type.Optional(Type.String({ description: 'CephFS filesystem name' })),
            name: Type.String({ description: 'name of FSAL' }),
            sec_label_xattr: Type.Optional(
              Type.String({ description: 'Name of xattr for security label' }),
            ),
          },
          { description: 'FSAL configuration' },
        ),
        path: Type.String({ description: 'Export path' }),
        protocols: Type.Array(Type.Integer(), { description: 'List of protocol types' }),
        pseudo: Type.String({ description: 'Pseudo FS path' }),
        security_label: Type.String({ description: 'Security label' }),
        squash: Type.String({ description: 'Export squash policy' }),
        transports: Type.Array(Type.String(), { description: 'List of transport types' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        export_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway',
    tbValidator(
      'query',
      Type.Object({
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/nvmeof/gateway/group', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/nvmeof/gateway/io_stats',
    tbValidator(
      'json',
      Type.Object({
        enabled: Type.Boolean({ description: 'Enable IO statistics collection' }),
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/listener_info/:nqn',
    tbValidator('param', Type.Object({ nqn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/log_level',
    tbValidator(
      'query',
      Type.Object({
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/gateway/log_level',
    tbValidator(
      'json',
      Type.Object({
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        log_level: Type.String({ description: 'Log level' }),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/gateway/refresh_network',
    tbValidator(
      'json',
      Type.Object({
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        nqn: Type.Optional(Type.String({ description: 'NVMeoF subsystem NQN', default: '' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/stats',
    tbValidator(
      'query',
      Type.Object({
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/thread_stats',
    tbValidator(
      'query',
      Type.Object({
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/version',
    tbValidator(
      'query',
      Type.Object({
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/spdk/log_level',
    tbValidator(
      'query',
      Type.Object({
        all_log_flags: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/spdk/log_level',
    tbValidator(
      'json',
      Type.Object({
        extra_log_flags: Type.Optional(
          Type.Array(Type.String(), { description: 'Extra log flags' }),
        ),
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        log_level: Type.Optional(Type.String({ description: 'SPDK log level' })),
        print_level: Type.Optional(Type.String({ description: 'SPDK print level' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/spdk/log_level/disable',
    tbValidator(
      'json',
      Type.Object({
        extra_log_flags: Type.Optional(
          Type.Array(Type.String(), { description: 'Extra log flags' }),
        ),
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem',
    tbValidator(
      'query',
      Type.Object({
        nqn: Type.Optional(Type.String()),
        serial_number: Type.Optional(Type.String()),
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem',
    tbValidator(
      'json',
      Type.Object({
        dhchap_key: Type.Optional(Type.String({ description: 'Subsystem DH-HMAC-CHAP key' })),
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        max_namespaces: Type.Optional(
          Type.Integer({ description: 'Maximum number of namespaces' }),
        ),
        model_name: Type.Optional(Type.String({ description: 'Subsystem model name' })),
        network_mask: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Network mask to automatically create listeners',
          }),
        ),
        no_group_append: Type.Optional(
          Type.Boolean({
            description: 'Do not append gateway group name to the NQN',
            default: false,
          }),
        ),
        nqn: Type.String({ description: 'NVMeoF subsystem NQN' }),
        port: Type.Optional(Type.Integer({ description: 'Port to use for the created listeners' })),
        secure_listeners: Type.Optional(
          Type.Boolean({
            description: 'Make all the auto-listeners for this subsystem secure',
            default: false,
          }),
        ),
        serial_number: Type.Optional(Type.String({ description: 'Subsystem serial number' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
        use_group_config_network_masks: Type.Optional(
          Type.Boolean({
            description:
              "Automatically create listeners for this subsystem using the gateway group config's listener network masks",
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn',
    tbValidator('param', Type.Object({ nqn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn',
    tbValidator('param', Type.Object({ nqn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/change_key',
    tbValidator('param', Type.Object({ nqn: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        dhchap_key: Type.String({ description: 'Subsystem DH-HMAC-CHAP key' }),
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/connection',
    tbValidator('param', Type.Object({ nqn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/host',
    tbValidator('param', Type.Object({ nqn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/host',
    tbValidator('param', Type.Object({ nqn: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        dhchap_controller_key: Type.Optional(Type.String()),
        dhchap_key: Type.Optional(Type.String()),
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        host_nqn: Type.String({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
        psk: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn',
    tbValidator('param', Type.Object({ nqn: Type.String(), host_nqn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
        keep_connections: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_controller_key',
    tbValidator('param', Type.Object({ nqn: Type.String(), host_nqn: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        dhchap_controller_key: Type.String({ description: 'Host DH-HMAC-CHAP controller key' }),
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_key',
    tbValidator('param', Type.Object({ nqn: Type.String(), host_nqn: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        dhchap_key: Type.String({ description: 'Host DH-HMAC-CHAP key' }),
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_controller_key',
    tbValidator('param', Type.Object({ nqn: Type.String(), host_nqn: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_key',
    tbValidator('param', Type.Object({ nqn: Type.String(), host_nqn: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/listener',
    tbValidator('param', Type.Object({ nqn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/listener',
    tbValidator('param', Type.Object({ nqn: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        adrfam: Type.Optional(
          Type.Integer({ description: 'NVMeoF address family (0 - IPv4, 1 - IPv6)', default: 0 }),
        ),
        force: Type.Optional(
          Type.Boolean({
            description: 'Allow contradiction in security with existing listeners',
            default: false,
          }),
        ),
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        host_name: Type.String({ description: 'NVMeoF hostname' }),
        secure: Type.Optional(
          Type.Boolean({ description: 'Use a secure channel', default: false }),
        ),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.String({ description: 'NVMeoF transport address' }),
        trsvcid: Type.Optional(Type.Integer({ description: 'NVMeoF transport service port' })),
        verify_host_name: Type.Optional(
          Type.Boolean({
            description: "Fail if the host name doesn't match the gateway's host name",
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/listener/:host_name/:traddr/:trsvcid',
    tbValidator(
      'param',
      Type.Object({
        nqn: Type.String(),
        host_name: Type.String(),
        traddr: Type.String(),
        trsvcid: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        adrfam: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace',
    tbValidator('param', Type.Object({ nqn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        nsid: Type.Optional(Type.String()),
        uuid: Type.Optional(Type.String()),
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/namespace',
    tbValidator('param', Type.Object({ nqn: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        block_size: Type.Optional(
          Type.Integer({ description: 'NVMeoF namespace block size', default: 512 }),
        ),
        create_image: Type.Optional(
          Type.Boolean({ description: 'Create RBD image', default: false }),
        ),
        disable_auto_resize: Type.Optional(
          Type.String({ description: 'Disable auto resize', default: 'false' }),
        ),
        encryption_algorithm: Type.Optional(
          Type.String({ description: 'Algorithm to use for encryption' }),
        ),
        encryption_format: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Encryption format(s) to use, LUKS1 or LUKS2, separated by commas',
          }),
        ),
        force: Type.Optional(
          Type.Boolean({
            description: 'Force create namespace even it image is used by other namespace',
            default: false,
          }),
        ),
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        key_id: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Key ID(s) to use for encryption pass phrases, separated by commas',
          }),
        ),
        load_balancing_group: Type.Optional(Type.Integer({ description: 'Load balancing group' })),
        location: Type.Optional(Type.String({ description: 'Gateway location for namespace' })),
        no_auto_visible: Type.Optional(
          Type.Boolean({
            description: 'Namespace will be visible only for the allowed hosts',
            default: false,
          }),
        ),
        nsid: Type.Optional(Type.String({ description: 'Namespace ID' })),
        rados_namespace: Type.Optional(Type.String({ description: 'RADOS namespace name' })),
        rbd_data_pool: Type.Optional(Type.String({ description: 'RBD data pool name' })),
        rbd_image_name: Type.String({ description: 'RBD image name' }),
        rbd_image_size: Type.Optional(Type.Integer({ description: 'RBD image size' })),
        rbd_pool: Type.Optional(Type.String({ description: 'RBD pool name', default: 'rbd' })),
        read_only: Type.Optional(
          Type.String({ description: 'Read only namespace', default: 'false' }),
        ),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        size: Type.Optional(
          Type.Integer({ description: 'Deprecated. Use `rbd_image_size` instead' }),
        ),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
        trash_image: Type.Optional(
          Type.Boolean({
            description: 'Trash the RBD image when namespace is removed',
            default: false,
          }),
        ),
        uuid: Type.Optional(Type.String({ description: 'UUID' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/list_hosts',
    tbValidator('param', Type.Object({ nqn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        nsid: Type.Optional(Type.String()),
        uuid: Type.Optional(Type.String()),
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/list_locations',
    tbValidator('param', Type.Object({ nqn: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        nsid: Type.Optional(Type.String()),
        uuid: Type.Optional(Type.String()),
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(Type.String()),
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        load_balancing_group: Type.Optional(Type.Integer({ description: 'Load balancing group' })),
        location: Type.Optional(Type.String({ description: 'Namespace location' })),
        r_mbytes_per_second: Type.Optional(Type.Integer({ description: 'Read MB/s' })),
        rbd_image_size: Type.Optional(Type.Integer({ description: 'RBD image size' })),
        rw_ios_per_second: Type.Optional(Type.Integer({ description: 'Read/Write IOPS' })),
        rw_mbytes_per_second: Type.Optional(Type.Integer({ description: 'Read/Write MB/s' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
        trash_image: Type.Optional(
          Type.Boolean({ description: 'Trash RBD image after removing namespace' }),
        ),
        w_mbytes_per_second: Type.Optional(Type.Integer({ description: 'Write MB/s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/add_host',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        force: Type.Optional(
          Type.Boolean({
            description:
              'Allow adding the host to the namespace even if the host has no access to the subsystem',
          }),
        ),
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        host_nqn: Type.String({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_load_balancing_group',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        load_balancing_group: Type.Optional(Type.Integer({ description: 'Load balancing group' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_location',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        location: Type.String({ description: 'Gateway location for namespace' }),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_visibility',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        auto_visible: Type.Boolean({ description: 'True if visible to all hosts' }),
        force: Type.Optional(
          Type.Boolean({ description: 'True if visible to all hosts', default: false }),
        ),
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/del_host',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        host_nqn: Type.String({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/io_stats',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        gw_group: Type.Optional(Type.String()),
        server_address: Type.Optional(Type.String()),
        traddr: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/refresh_size',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/resize',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        rbd_image_size: Type.Integer({ description: 'RBD image size' }),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_auto_resize',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        auto_resize_enabled: Type.Boolean({
          description: 'Enable or disable auto resize of namespace when RBD image is resized',
        }),
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_qos',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        force: Type.Optional(
          Type.Boolean({
            description: 'Set QOS limits even if they were changed by RBD',
            default: false,
          }),
        ),
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        r_mbytes_per_second: Type.Optional(Type.Integer({ description: 'Read MB/s' })),
        rw_ios_per_second: Type.Optional(Type.Integer({ description: 'Read/Write IOPS' })),
        rw_mbytes_per_second: Type.Optional(Type.Integer({ description: 'Read/Write MB/s' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
        w_mbytes_per_second: Type.Optional(Type.Integer({ description: 'Write MB/s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_rbd_trash_image',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        rbd_trash_image_on_delete: Type.Boolean({ description: 'True if active' }),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/unpin',
    tbValidator('param', Type.Object({ nqn: Type.String(), nsid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/use_group_config_network_masks',
    tbValidator('param', Type.Object({ nqn: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        gw_group: Type.Optional(Type.String({ description: 'NVMeoF gateway group' })),
        server_address: Type.Optional(Type.String({ description: 'NVMeoF gateway address' })),
        traddr: Type.Optional(Type.String({ description: 'NVMeoF gateway address (deprecated)' })),
        use_group_config_network_masks: Type.Boolean({
          description: 'Enable or disable the group config network mask',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd',
    tbValidator(
      'json',
      Type.Object({ data: Type.String(), method: Type.String(), tracking_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/flags', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/osd/flags',
    tbValidator(
      'json',
      Type.Object({
        flags: Type.Array(Type.String(), {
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
    tbValidator(
      'json',
      Type.Object({
        flags: Type.Object(
          {
            nodown: Type.Optional(Type.Boolean({ description: 'Sets/unsets `nodown`' })),
            noin: Type.Optional(Type.Boolean({ description: 'Sets/unsets `noin`' })),
            noout: Type.Optional(Type.Boolean({ description: 'Sets/unsets `noout`' })),
            noup: Type.Optional(Type.Boolean({ description: 'Sets/unsets `noup`' })),
          },
          {
            description:
              'Directory of flags to set or unset. The flags `noin`, `noout`, `noup` and `nodown` are going to be considered only.',
          },
        ),
        ids: Type.Array(Type.Integer(), {
          description: 'List of OSD ids the flags should be applied to.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/safe_to_delete',
    tbValidator('query', Type.Object({ svc_ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/safe_to_destroy',
    tbValidator('query', Type.Object({ ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/settings', (c) => { throw new Error('Not implemented') })
  .get('/api/osd/:svc_id', tbValidator('param', Type.Object({ svc_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/osd/:svc_id',
    tbValidator('param', Type.Object({ svc_id: Type.String() })),
    tbValidator('json', Type.Object({ device_class: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/osd/:svc_id',
    tbValidator('param', Type.Object({ svc_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        preserve_id: Type.Optional(Type.String()),
        force: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/destroy',
    tbValidator('param', Type.Object({ svc_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/:svc_id/devices',
    tbValidator('param', Type.Object({ svc_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/:svc_id/histogram',
    tbValidator('param', Type.Object({ svc_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/osd/:svc_id/mark',
    tbValidator('param', Type.Object({ svc_id: Type.String() })),
    tbValidator('json', Type.Object({ action: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/purge',
    tbValidator('param', Type.Object({ svc_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/reweight',
    tbValidator('param', Type.Object({ svc_id: Type.String() })),
    tbValidator('json', Type.Object({ weight: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/scrub',
    tbValidator('param', Type.Object({ svc_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        deep: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ deep: Type.Optional(Type.Boolean({ default: false })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/:svc_id/smart',
    tbValidator('param', Type.Object({ svc_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/perf_counters', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/perf_counters/mds/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mgr/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mon/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/osd/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/rbd-mirror/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/rgw/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/tcmu-runner/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool',
    tbValidator(
      'query',
      Type.Object({
        attrs: Type.Optional(Type.String()),
        stats: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pool',
    tbValidator(
      'json',
      Type.Object({ pool: Type.Optional(Type.String({ default: 'rbd-mirror' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool/:pool_name',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        attrs: Type.Optional(Type.String()),
        stats: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pool/:pool_name',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        application_metadata: Type.Optional(Type.String()),
        configuration: Type.Optional(Type.String()),
        flags: Type.Optional(Type.String()),
        rbd_mirroring: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pool/:pool_name',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool/:pool_name/configuration',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pool/:pool_name/migrate',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        autoscale_mode: Type.Optional(Type.String()),
        bulk: Type.Optional(Type.String()),
        crimson: Type.Optional(Type.String()),
        enable_ec_optimizations: Type.Optional(Type.String()),
        erasure_code_profile: Type.Optional(Type.String()),
        expected_num_objects: Type.Optional(Type.Integer()),
        force_pg_limit: Type.Optional(Type.String()),
        pg_num: Type.Optional(Type.Integer()),
        pg_num_max: Type.Optional(Type.Integer()),
        pg_num_min: Type.Optional(Type.Integer()),
        pgp_num: Type.Optional(Type.Integer()),
        pool_type: Type.Optional(Type.String()),
        rule: Type.Optional(Type.String()),
        size: Type.Optional(Type.Integer()),
        target_size_bytes: Type.Optional(Type.Integer()),
        target_size_ratio: Type.Optional(Type.Integer()),
        yes_i_really_mean_it: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus',
    tbValidator(
      'query',
      Type.Object({
        cluster_filter: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus/alertgroup',
    tbValidator(
      'query',
      Type.Object({
        cluster_filter: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/prometheus/data', (c) => { throw new Error('Not implemented') })
  .get('/api/prometheus/notifications', (c) => { throw new Error('Not implemented') })
  .get('/api/prometheus/prometheus_query_data', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/prometheus/remove_remote_write',
    tbValidator('json', Type.Object({ url: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/prometheus/rules', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/prometheus/set_remote_write',
    tbValidator(
      'json',
      Type.Object({ remote_write_allowed_metrics: Type.String(), remote_write_url: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/prometheus/silence', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/prometheus/silence/:s_id',
    tbValidator('param', Type.Object({ s_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/prometheus/silences', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/accounts',
    tbValidator(
      'query',
      Type.Object({
        daemon_name: Type.Optional(Type.String()),
        detailed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts',
    tbValidator(
      'json',
      Type.Object({
        account_name: Type.String({ description: 'Account name' }),
        daemon_name: Type.Optional(Type.String({ description: 'Name of the daemon' })),
        email: Type.Optional(Type.String({ description: 'Email' })),
        max_access_keys: Type.Optional(Type.Integer({ description: 'Max access keys' })),
        max_buckets: Type.Optional(Type.Integer({ description: 'Max buckets' })),
        max_group: Type.Optional(Type.Integer({ description: 'Max groups' })),
        max_roles: Type.Optional(Type.Integer({ description: 'Max roles' })),
        max_users: Type.Optional(Type.Integer({ description: 'Max users' })),
        tenant: Type.Optional(Type.String({ description: 'Tenant' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/exists',
    tbValidator(
      'query',
      Type.Object({ account_name: Type.String(), daemon_name: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('query', Type.Object({ daemon_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        account_name: Type.String({ description: 'Account name' }),
        daemon_name: Type.Optional(Type.String({ description: 'Name of the daemon' })),
        email: Type.Optional(Type.String({ description: 'Email' })),
        max_access_keys: Type.Optional(Type.Integer({ description: 'Max access keys' })),
        max_buckets: Type.Optional(Type.Integer({ description: 'Max buckets' })),
        max_group: Type.Optional(Type.Integer({ description: 'Max groups' })),
        max_roles: Type.Optional(Type.Integer({ description: 'Max roles' })),
        max_users: Type.Optional(Type.Integer({ description: 'Max users' })),
        tenant: Type.Optional(Type.String({ description: 'Tenant' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('query', Type.Object({ daemon_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/quota',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        enabled: Type.String(),
        max_objects: Type.String({ description: 'Max objects' }),
        max_size: Type.String({ description: 'Max size' }),
        quota_type: Type.String({ description: 'Quota type' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/quota/status',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        quota_status: Type.String({ description: 'Quota status' }),
        quota_type: Type.String({ description: 'Quota type' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles',
    tbValidator(
      'param',
      Type.Object({
        account_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/roles',
    tbValidator(
      'param',
      Type.Object({
        account_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ max_session_duration: Type.String(), role_name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts/:account_id/roles',
    tbValidator(
      'param',
      Type.Object({
        account_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        role_assume_policy_doc: Type.Optional(Type.String({ default: '' })),
        role_name: Type.Optional(Type.String({ default: '' })),
        role_path: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    tbValidator(
      'param',
      Type.Object({
        role_name: Type.String(),
        account_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    tbValidator(
      'param',
      Type.Object({
        role_name: Type.String(),
        account_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    tbValidator('param', Type.Object({ role_name: Type.String(), account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    tbValidator('param', Type.Object({ role_name: Type.String(), account_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        policy_doc: Type.String({ description: 'Policy document JSON' }),
        policy_name: Type.String({ description: 'Policy name' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    tbValidator(
      'param',
      Type.Object({
        role_name: Type.String(),
        policy_name: Type.String(),
        account_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    tbValidator(
      'param',
      Type.Object({
        role_name: Type.String(),
        policy_name: Type.String(),
        account_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket',
    tbValidator(
      'query',
      Type.Object({
        stats: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        daemon_name: Type.Optional(Type.String()),
        uid: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/bucket',
    tbValidator(
      'json',
      Type.Object({
        bucket: Type.String(),
        bucket_policy: Type.Optional(Type.String()),
        canned_acl: Type.Optional(Type.String()),
        daemon_name: Type.Optional(Type.String()),
        encryption_state: Type.Optional(Type.String({ default: 'false' })),
        encryption_type: Type.Optional(Type.String()),
        key_id: Type.Optional(Type.String()),
        lock_enabled: Type.Optional(Type.String({ default: 'false' })),
        lock_mode: Type.Optional(Type.String()),
        lock_retention_period_days: Type.Optional(Type.String()),
        lock_retention_period_years: Type.Optional(Type.String()),
        placement_target: Type.Optional(Type.String()),
        replication: Type.Optional(Type.String({ default: 'false' })),
        tags: Type.Optional(Type.String()),
        uid: Type.String(),
        zonegroup: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/deleteEncryption',
    tbValidator(
      'query',
      Type.Object({
        bucket_name: Type.String(),
        daemon_name: Type.Optional(Type.String()),
        owner: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/getEncryption',
    tbValidator(
      'query',
      Type.Object({
        bucket_name: Type.String(),
        daemon_name: Type.Optional(Type.String()),
        owner: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/getEncryptionConfig',
    tbValidator(
      'query',
      Type.Object({
        daemon_name: Type.Optional(Type.String()),
        owner: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/lifecycle',
    tbValidator(
      'query',
      Type.Object({
        bucket_name: Type.Optional(Type.String()),
        daemon_name: Type.Optional(Type.String()),
        owner: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/lifecycle',
    tbValidator(
      'json',
      Type.Object({
        bucket_name: Type.Optional(Type.String({ default: '' })),
        daemon_name: Type.Optional(Type.String()),
        lifecycle: Type.Optional(Type.String({ default: '' })),
        owner: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/notification',
    tbValidator(
      'query',
      Type.Object({
        bucket_name: Type.String(),
        daemon_name: Type.Optional(Type.String()),
        owner: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/notification',
    tbValidator(
      'json',
      Type.Object({
        bucket_name: Type.String(),
        daemon_name: Type.Optional(Type.String()),
        notification: Type.Optional(Type.String({ default: '' })),
        owner: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/notification',
    tbValidator(
      'query',
      Type.Object({
        bucket_name: Type.String(),
        notification_id: Type.String(),
        daemon_name: Type.Optional(Type.String()),
        owner: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/ratelimit',
    tbValidator('query', Type.Object({ daemon_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/setEncryptionConfig',
    tbValidator(
      'json',
      Type.Object({
        config: Type.Optional(Type.String()),
        daemon_name: Type.Optional(Type.String()),
        encryption_type: Type.Optional(Type.String()),
        kms_provider: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/:bucket',
    tbValidator('param', Type.Object({ bucket: Type.String() })),
    tbValidator('query', Type.Object({ daemon_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/:bucket',
    tbValidator('param', Type.Object({ bucket: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        bucket_id: Type.String(),
        bucket_policy: Type.Optional(Type.String()),
        canned_acl: Type.Optional(Type.String()),
        daemon_name: Type.Optional(Type.String()),
        encryption_state: Type.Optional(Type.String({ default: 'false' })),
        encryption_type: Type.Optional(Type.String()),
        key_id: Type.Optional(Type.String()),
        lifecycle: Type.Optional(Type.String()),
        lock_mode: Type.Optional(Type.String()),
        lock_retention_period_days: Type.Optional(Type.String()),
        lock_retention_period_years: Type.Optional(Type.String()),
        mfa_delete: Type.Optional(Type.String()),
        mfa_token_pin: Type.Optional(Type.String()),
        mfa_token_serial: Type.Optional(Type.String()),
        replication: Type.Optional(Type.String()),
        tags: Type.Optional(Type.String()),
        uid: Type.Optional(Type.String()),
        versioning_state: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/:bucket',
    tbValidator('param', Type.Object({ bucket: Type.String() })),
    tbValidator('query', Type.Object({ daemon_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/:uid/ratelimit',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator('query', Type.Object({ daemon_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/:uid/ratelimit',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        daemon_name: Type.Optional(Type.String()),
        enabled: Type.String(),
        max_read_bytes: Type.String(),
        max_read_ops: Type.String(),
        max_write_bytes: Type.String(),
        max_write_ops: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/daemon', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/rgw/daemon/set_multisite_config',
    tbValidator(
      'json',
      Type.Object({
        daemon_name: Type.Optional(Type.String()),
        realm_name: Type.Optional(Type.String()),
        zone_name: Type.Optional(Type.String()),
        zonegroup_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/daemon/:svc_id',
    tbValidator('param', Type.Object({ svc_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-flow',
    tbValidator(
      'json',
      Type.Object({
        bucket_name: Type.Optional(Type.String({ default: '' })),
        daemon_name: Type.Optional(Type.String({ default: '' })),
        destination_zone: Type.Optional(Type.String()),
        flow_id: Type.String(),
        flow_type: Type.String(),
        group_id: Type.String(),
        source_zone: Type.Optional(Type.String()),
        zones: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-flow/:flow_id/:flow_type/:group_id',
    tbValidator(
      'param',
      Type.Object({ flow_id: Type.String(), flow_type: Type.String(), group_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        source_zone: Type.Optional(Type.String()),
        destination_zone: Type.Optional(Type.String()),
        zones: Type.Optional(Type.String()),
        bucket_name: Type.Optional(Type.String()),
        daemon_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-pipe',
    tbValidator(
      'json',
      Type.Object({
        bucket_name: Type.Optional(Type.String({ default: '' })),
        daemon_name: Type.Optional(Type.String({ default: '' })),
        destination_bucket: Type.Optional(Type.String({ default: '' })),
        destination_zones: Type.String(),
        group_id: Type.String(),
        mode: Type.Optional(Type.String({ default: '' })),
        pipe_id: Type.String(),
        source_bucket: Type.Optional(Type.String({ default: '' })),
        source_zones: Type.String(),
        user: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-pipe/:group_id/:pipe_id',
    tbValidator('param', Type.Object({ group_id: Type.String(), pipe_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        source_zones: Type.Optional(Type.String()),
        destination_zones: Type.Optional(Type.String()),
        bucket_name: Type.Optional(Type.String()),
        daemon_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync-policy',
    tbValidator(
      'query',
      Type.Object({
        bucket_name: Type.Optional(Type.String()),
        zonegroup_name: Type.Optional(Type.String()),
        all_policy: Type.Optional(Type.String()),
        daemon_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-policy-group',
    tbValidator(
      'json',
      Type.Object({
        bucket_name: Type.Optional(Type.String({ default: '' })),
        daemon_name: Type.Optional(Type.String({ default: '' })),
        group_id: Type.String(),
        status: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/multisite/sync-policy-group',
    tbValidator(
      'json',
      Type.Object({
        bucket_name: Type.Optional(Type.String({ default: '' })),
        daemon_name: Type.Optional(Type.String({ default: '' })),
        group_id: Type.String(),
        status: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        bucket_name: Type.Optional(Type.String()),
        daemon_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        bucket_name: Type.Optional(Type.String()),
        daemon_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync_status',
    tbValidator('query', Type.Object({ daemon_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/realm',
    tbValidator('query', Type.Object({ replicable: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/realm',
    tbValidator('json', Type.Object({ default: Type.String(), realm_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/realm/get_all_realms_info', (c) => { throw new Error('Not implemented') })
  .get('/api/rgw/realm/get_realm_tokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/realm/import_realm_token',
    tbValidator(
      'json',
      Type.Object({
        placement_spec: Type.Optional(Type.String()),
        port: Type.String(),
        realm_token: Type.String(),
        tier_type: Type.Optional(Type.String()),
        zone_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/realm/:realm_name',
    tbValidator('param', Type.Object({ realm_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/realm/:realm_name',
    tbValidator('param', Type.Object({ realm_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        default: Type.Optional(Type.String({ default: '' })),
        new_realm_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/realm/:realm_name',
    tbValidator('param', Type.Object({ realm_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/site',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        daemon_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/topic', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/topic',
    tbValidator(
      'json',
      Type.Object({
        ack_level: Type.Optional(Type.String({ description: 'Amqp ack level' })),
        amqp_exchange: Type.Optional(Type.String({ description: 'Amqp exchange' })),
        ca_location: Type.Optional(Type.String({ description: 'Ca location' })),
        cloud_events: Type.Optional(Type.String({ description: 'Cloud events', default: 'false' })),
        daemon_name: Type.Optional(Type.String({ description: 'Name of the daemon' })),
        kafka_brokers: Type.Optional(Type.String({ description: 'Kafka brokers' })),
        max_retries: Type.Optional(Type.String({ description: 'Max retries' })),
        mechanism: Type.Optional(Type.String({ description: 'Mechanism' })),
        name: Type.String({ description: 'Name of the topic' }),
        opaque_data: Type.Optional(Type.String({ description: 'OpaqueData' })),
        owner: Type.Optional(Type.String({ description: 'Name of the owner' })),
        persistent: Type.Optional(Type.Boolean({ description: 'Persistent', default: false })),
        policy: Type.Optional(Type.String({ description: 'Policy' })),
        push_endpoint: Type.Optional(Type.String({ description: 'Push Endpoint' })),
        retry_sleep_duration: Type.Optional(Type.String({ description: 'Retry sleep duration' })),
        time_to_live: Type.Optional(Type.String({ description: 'Time to live' })),
        use_ssl: Type.Optional(Type.Boolean({ description: 'Use ssl', default: false })),
        verify_ssl: Type.Optional(Type.Boolean({ description: 'Verify ssl', default: false })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/topic/:key', tbValidator('param', Type.Object({ key: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/rgw/topic/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user',
    tbValidator(
      'query',
      Type.Object({
        daemon_name: Type.Optional(Type.String()),
        detailed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user',
    tbValidator(
      'json',
      Type.Object({
        access_key: Type.Optional(Type.String()),
        account_id: Type.Optional(Type.Integer()),
        account_policies: Type.Optional(Type.Integer()),
        account_root_user: Type.Optional(Type.Integer()),
        daemon_name: Type.Optional(Type.String()),
        display_name: Type.String(),
        email: Type.Optional(Type.String()),
        generate_key: Type.Optional(Type.String()),
        max_buckets: Type.Optional(Type.String()),
        secret_key: Type.Optional(Type.String()),
        suspended: Type.Optional(Type.String()),
        system: Type.Optional(Type.String()),
        uid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/get_emails',
    tbValidator('query', Type.Object({ daemon_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/ratelimit',
    tbValidator('query', Type.Object({ daemon_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        daemon_name: Type.Optional(Type.String()),
        stats: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        account_id: Type.Optional(Type.Integer()),
        account_policies: Type.Optional(Type.Integer()),
        account_root_user: Type.Optional(Type.Integer()),
        daemon_name: Type.Optional(Type.String()),
        display_name: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        max_buckets: Type.Optional(Type.String()),
        suspended: Type.Optional(Type.String()),
        system: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator('query', Type.Object({ daemon_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/capability',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        daemon_name: Type.Optional(Type.String()),
        perm: Type.String(),
        type: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/capability',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.String(),
        perm: Type.String(),
        daemon_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/key',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        access_key: Type.Optional(Type.String()),
        daemon_name: Type.Optional(Type.String()),
        generate_key: Type.Optional(Type.String({ default: 'true' })),
        key_type: Type.Optional(Type.String({ default: 's3' })),
        secret_key: Type.Optional(Type.String()),
        subuser: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/key',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        key_type: Type.Optional(Type.String()),
        subuser: Type.Optional(Type.String()),
        access_key: Type.Optional(Type.String()),
        daemon_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid/quota',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator('query', Type.Object({ daemon_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid/quota',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        daemon_name: Type.Optional(Type.String()),
        enabled: Type.String(),
        max_objects: Type.String(),
        max_size_kb: Type.Integer(),
        quota_type: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid/ratelimit',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator('query', Type.Object({ daemon_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid/ratelimit',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        daemon_name: Type.Optional(Type.String()),
        enabled: Type.Optional(Type.Boolean({ default: false })),
        max_read_bytes: Type.Optional(Type.Integer({ default: 0 })),
        max_read_ops: Type.Optional(Type.Integer({ default: 0 })),
        max_write_bytes: Type.Optional(Type.Integer({ default: 0 })),
        max_write_ops: Type.Optional(Type.Integer({ default: 0 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/subuser',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        access: Type.String(),
        access_key: Type.Optional(Type.String()),
        daemon_name: Type.Optional(Type.String()),
        generate_secret: Type.Optional(Type.String({ default: 'true' })),
        key_type: Type.Optional(Type.String({ default: 's3' })),
        secret_key: Type.Optional(Type.String()),
        subuser: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/subuser/:subuser',
    tbValidator('param', Type.Object({ uid: Type.String(), subuser: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        purge_keys: Type.Optional(Type.String()),
        daemon_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zone', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/zone',
    tbValidator(
      'json',
      Type.Object({
        access_key: Type.Optional(Type.String()),
        default: Type.Optional(Type.Boolean({ default: false })),
        master: Type.Optional(Type.Boolean({ default: false })),
        secret_key: Type.Optional(Type.String()),
        sync_from: Type.Optional(Type.String({ default: '' })),
        sync_from_all: Type.Optional(Type.String({ default: '' })),
        tier_type: Type.Optional(Type.String({ default: '' })),
        zone_endpoints: Type.Optional(Type.String()),
        zone_name: Type.String(),
        zonegroup_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/create_system_user',
    tbValidator('json', Type.Object({ userName: Type.String(), zoneName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zone/get_all_zones_info', (c) => { throw new Error('Not implemented') })
  .get('/api/rgw/zone/get_pool_names', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/zone/get_user_list',
    tbValidator(
      'query',
      Type.Object({
        zoneName: Type.Optional(Type.String()),
        realmName: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/storage-class',
    tbValidator(
      'json',
      Type.Object({
        compression: Type.Optional(Type.String({ default: '' })),
        data_pool: Type.String(),
        placement_target: Type.String(),
        storage_class: Type.String(),
        zone_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zone/storage-class',
    tbValidator(
      'json',
      Type.Object({
        compression: Type.Optional(Type.String({ default: '' })),
        data_pool: Type.String(),
        placement_target: Type.String(),
        storage_class: Type.String(),
        zone_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zone/:zone_name',
    tbValidator('param', Type.Object({ zone_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/:zone_name',
    tbValidator('param', Type.Object({ zone_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        access_key: Type.Optional(Type.String({ default: '' })),
        compression: Type.Optional(Type.String({ default: '' })),
        data_extra_pool: Type.Optional(Type.String({ default: '' })),
        data_pool: Type.Optional(Type.String({ default: '' })),
        data_pool_class: Type.Optional(Type.String({ default: '' })),
        default: Type.Optional(Type.String({ default: '' })),
        index_pool: Type.Optional(Type.String({ default: '' })),
        master: Type.Optional(Type.String({ default: '' })),
        new_zone_name: Type.String(),
        placement_target: Type.Optional(Type.String({ default: '' })),
        secret_key: Type.Optional(Type.String({ default: '' })),
        storage_class: Type.Optional(Type.String({ default: '' })),
        sync_from: Type.Optional(Type.String({ default: '' })),
        sync_from_all: Type.Optional(Type.String({ default: '' })),
        sync_from_rm: Type.Optional(Type.String({ default: '' })),
        tier_type: Type.Optional(Type.String({ default: '' })),
        zone_endpoints: Type.Optional(Type.String({ default: '' })),
        zonegroup_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zone/:zone_name',
    tbValidator('param', Type.Object({ zone_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        delete_pools: Type.String(),
        pools: Type.Optional(Type.String()),
        zonegroup_name: Type.Optional(Type.String()),
        realm_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zonegroup', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/zonegroup',
    tbValidator(
      'json',
      Type.Object({
        default: Type.Optional(Type.String()),
        master: Type.Optional(Type.String()),
        realm_name: Type.String(),
        zonegroup_endpoints: Type.Optional(Type.String()),
        zonegroup_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zonegroup/get_all_zonegroups_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/zonegroup/get_placement_target_by_placement_id/:placement_id',
    tbValidator('param', Type.Object({ placement_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zonegroup/storage-class',
    tbValidator(
      'json',
      Type.Object({ placement_targets: Type.Optional(Type.String()), zone_group: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zonegroup/storage-class',
    tbValidator(
      'json',
      Type.Object({ placement_targets: Type.Optional(Type.String()), zone_group: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zonegroup/storage-class/:placement_id/:storage_class',
    tbValidator(
      'param',
      Type.Object({ placement_id: Type.String(), storage_class: Type.String() }),
    ),
    tbValidator('query', Type.Object({ zone_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zonegroup/:zonegroup_name',
    tbValidator('param', Type.Object({ zonegroup_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zonegroup/:zonegroup_name',
    tbValidator('param', Type.Object({ zonegroup_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        add_zones: Type.Optional(Type.String()),
        default: Type.Optional(Type.String({ default: '' })),
        master: Type.Optional(Type.String({ default: '' })),
        new_zonegroup_name: Type.String(),
        placement_targets: Type.Optional(Type.String()),
        realm_name: Type.String(),
        remove_zones: Type.Optional(Type.String()),
        zonegroup_endpoints: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zonegroup/:zonegroup_name',
    tbValidator('param', Type.Object({ zonegroup_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        delete_pools: Type.String(),
        pools: Type.Optional(Type.String()),
        realm_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/role', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/role',
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        scopes_permissions: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/role/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/role/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String()),
        scopes_permissions: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/role/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/role/:name/clone',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', Type.Object({ new_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service',
    tbValidator(
      'query',
      Type.Object({
        service_name: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/service',
    tbValidator('json', Type.Object({ service_name: Type.String(), service_spec: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/certificate',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String()),
        scope: Type.Optional(Type.String()),
        service_type: Type.Optional(Type.String()),
        include_cephadm_signed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/service/certificate/root-ca', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/service/certificate/:service_name',
    tbValidator('param', Type.Object({ service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/service/known_types', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/service/:service_name',
    tbValidator('param', Type.Object({ service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/service/:service_name',
    tbValidator('param', Type.Object({ service_name: Type.String() })),
    tbValidator('json', Type.Object({ service_spec: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/service/:service_name',
    tbValidator('param', Type.Object({ service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/:service_name/daemons',
    tbValidator('param', Type.Object({ service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings',
    tbValidator('query', Type.Object({ names: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/settings', (c) => { throw new Error('Not implemented') })
  .get('/api/settings/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/settings/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', Type.Object({ value: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/settings/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/smb/cluster', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/smb/cluster',
    tbValidator(
      'json',
      Type.Object({ cluster_resource: Type.String({ description: 'cluster_resource' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/cluster/:cluster_id',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/cluster/:cluster_id',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/smb/joinauth', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/smb/joinauth',
    tbValidator('json', Type.Object({ join_auth: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/joinauth/:auth_id',
    tbValidator('param', Type.Object({ auth_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/joinauth/:auth_id',
    tbValidator('param', Type.Object({ auth_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/share',
    tbValidator('query', Type.Object({ cluster_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/smb/share',
    tbValidator(
      'json',
      Type.Object({ share_resource: Type.String({ description: 'share_resource' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/smb/share/qos',
    tbValidator(
      'json',
      Type.Object({
        cluster_id: Type.String({ description: 'Unique identifier for the cluster' }),
        read_bw_limit: Type.Optional(
          Type.Integer({ description: 'Max read bandwidth B/s (0=disabled)' }),
        ),
        read_delay_max: Type.Optional(
          Type.Integer({ description: 'Max read delay in seconds (0-300)' }),
        ),
        read_iops_limit: Type.Optional(
          Type.Integer({ description: 'Max read IOPS (0=disabled, 0-1000000)' }),
        ),
        share_id: Type.String({ description: 'Unique identifier for the share' }),
        write_bw_limit: Type.Optional(
          Type.Integer({ description: 'Max write bandwidth B/s (0=disabled)' }),
        ),
        write_delay_max: Type.Optional(
          Type.Integer({ description: 'Max write delay in seconds (0-300)' }),
        ),
        write_iops_limit: Type.Optional(
          Type.Integer({ description: 'Max write IOPS (0=disabled, 0-1000000)' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/share/:cluster_id/:share_id',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), share_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/share/:cluster_id/:share_id',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), share_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/smb/usersgroups', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/smb/usersgroups',
    tbValidator('json', Type.Object({ usersgroups: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/usersgroups/:users_groups_id',
    tbValidator('param', Type.Object({ users_groups_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/usersgroups/:users_groups_id',
    tbValidator('param', Type.Object({ users_groups_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/task',
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/telemetry',
    tbValidator(
      'json',
      Type.Object({
        enable: Type.Optional(Type.Boolean({ default: true })),
        license_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/telemetry/report', (c) => { throw new Error('Not implemented') })
  .get('/api/user', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/user',
    tbValidator(
      'json',
      Type.Object({
        email: Type.Optional(Type.String()),
        enabled: Type.Optional(Type.Boolean({ default: true })),
        name: Type.Optional(Type.String()),
        password: Type.Optional(Type.String()),
        pwdExpirationDate: Type.Optional(Type.String()),
        pwdUpdateRequired: Type.Optional(Type.Boolean({ default: true })),
        roles: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/validate_password',
    tbValidator(
      'json',
      Type.Object({
        old_password: Type.Optional(Type.String()),
        password: Type.String(),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/:username',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        email: Type.Optional(Type.String()),
        enabled: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        password: Type.Optional(Type.String()),
        pwdExpirationDate: Type.Optional(Type.String()),
        pwdUpdateRequired: Type.Optional(Type.Boolean({ default: false })),
        roles: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/:username',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/:username/change_password',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator('json', Type.Object({ new_password: Type.String(), old_password: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
