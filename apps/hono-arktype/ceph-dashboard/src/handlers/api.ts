import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .post(
    '/api/auth',
    sValidator(
      'json',
      type({
        password: type('string').describe('Password'),
        'ttl?': type('number.integer').describe('Token Time to Live (in hours)'),
        username: type('string').describe('Username'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/check',
    sValidator('query', type({ token: 'string' })),
    sValidator('json', type({ token: type('string').describe('Authentication Token') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/auth/logout', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/block/image',
    sValidator(
      'query',
      type({
        'pool_name?': 'string',
        'namespace?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image',
    sValidator(
      'json',
      type({
        'configuration?': 'string',
        'data_pool?': 'string',
        'features?': 'string',
        'metadata?': 'string',
        'mirror_mode?': 'string',
        name: 'string',
        'namespace?': 'string',
        'obj_size?': 'number.integer',
        pool_name: 'string',
        'schedule_interval?': 'string',
        size: 'number.integer',
        'stripe_count?': 'number.integer',
        'stripe_unit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/image/clone_format_version', (c) => { throw new Error('Not implemented') })
  .get('/api/block/image/default_features', (c) => { throw new Error('Not implemented') })
  .get('/api/block/image/trash', sValidator('query', type({ 'pool_name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/block/image/trash/purge',
    sValidator('query', type({ 'pool_name?': 'string' })),
    sValidator('json', type({ 'pool_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/trash/:image_id_spec',
    sValidator('param', type({ image_id_spec: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/trash/:image_id_spec/restore',
    sValidator('param', type({ image_id_spec: 'string' })),
    sValidator('json', type({ new_image_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/image/:image_spec',
    sValidator('param', type({ image_spec: 'string' })),
    sValidator(
      'query',
      type({
        'omit_usage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/image/:image_spec',
    sValidator('param', type({ image_spec: 'string' })),
    sValidator(
      'json',
      type({
        'configuration?': 'string',
        'enable_mirror?': 'string',
        'features?': 'string',
        'force?': 'boolean',
        'image_mirror_mode?': 'string',
        'metadata?': 'string',
        'mirror_mode?': 'string',
        'name?': 'string',
        'primary?': 'string',
        'remove_scheduling?': 'boolean',
        'resync?': 'boolean',
        'schedule_interval?': 'string',
        'schedule_level?': 'string',
        'size?': 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/:image_spec',
    sValidator('param', type({ image_spec: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/copy',
    sValidator('param', type({ image_spec: 'string' })),
    sValidator(
      'json',
      type({
        'configuration?': 'string',
        'data_pool?': 'string',
        dest_image_name: 'string',
        dest_namespace: 'string',
        dest_pool_name: 'string',
        'features?': 'string',
        'metadata?': 'string',
        'obj_size?': 'number.integer',
        'snapshot_name?': 'string',
        'stripe_count?': 'number.integer',
        'stripe_unit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/flatten',
    sValidator('param', type({ image_spec: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/move_trash',
    sValidator('param', type({ image_spec: 'string' })),
    sValidator('json', type({ 'delay?': 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap',
    sValidator('param', type({ image_spec: 'string' })),
    sValidator('json', type({ mirrorImageSnapshot: 'string', snapshot_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    sValidator('param', type({ image_spec: 'string', snapshot_name: 'string' })),
    sValidator('json', type({ 'is_protected?': 'boolean', 'new_snap_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    sValidator('param', type({ image_spec: 'string', snapshot_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/clone',
    sValidator('param', type({ image_spec: 'string', snapshot_name: 'string' })),
    sValidator(
      'json',
      type({
        child_image_name: 'string',
        'child_namespace?': 'string',
        child_pool_name: 'string',
        'clone_by_snap_id?': 'boolean',
        'configuration?': 'string',
        'data_pool?': 'string',
        'features?': 'string',
        'metadata?': 'string',
        'obj_size?': 'number.integer',
        'stripe_count?': 'number.integer',
        'stripe_unit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/rollback',
    sValidator('param', type({ image_spec: 'string', snapshot_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name',
    sValidator('param', type({ pool_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/pool/:pool_name',
    sValidator('param', type({ pool_name: 'string' })),
    sValidator('json', type({ 'mirror_mode?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/peer',
    sValidator('param', type({ pool_name: 'string' })),
    sValidator('json', type({ direction: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/token',
    sValidator('param', type({ pool_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer',
    sValidator('param', type({ pool_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/peer',
    sValidator('param', type({ pool_name: 'string' })),
    sValidator(
      'json',
      type({
        client_id: 'string',
        cluster_name: 'string',
        'key?': 'string',
        'mon_host?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    sValidator('param', type({ pool_name: 'string', peer_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    sValidator('param', type({ pool_name: 'string', peer_uuid: 'string' })),
    sValidator(
      'json',
      type({
        'client_id?': 'string',
        'cluster_name?': 'string',
        'key?': 'string',
        'mon_host?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    sValidator('param', type({ pool_name: 'string', peer_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/mirroring/site_name', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/block/mirroring/site_name',
    sValidator('json', type({ site_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/mirroring/summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/block/mirroring/:pool_name/:image_name/summary',
    sValidator('param', type({ pool_name: 'string', image_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group',
    sValidator('param', type({ pool_name: 'string' })),
    sValidator('query', type({ 'namespace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group',
    sValidator('param', type({ pool_name: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name for the new group'),
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name',
    sValidator('param', type({ pool_name: 'string', group_name: 'string' })),
    sValidator('query', type({ 'namespace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name',
    sValidator('param', type({ pool_name: 'string', group_name: 'string' })),
    sValidator(
      'json',
      type({
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
        new_name: type('string').describe('New name for the group'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name',
    sValidator('param', type({ pool_name: 'string', group_name: 'string' })),
    sValidator('query', type({ 'namespace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/image',
    sValidator('param', type({ pool_name: 'string', group_name: 'string' })),
    sValidator(
      'json',
      type({
        image_name: type('string').describe('Name of the image to add to the group'),
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/image',
    sValidator('param', type({ pool_name: 'string', group_name: 'string' })),
    sValidator('query', type({ image_name: 'string', 'namespace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    sValidator('param', type({ pool_name: 'string', group_name: 'string' })),
    sValidator('query', type({ 'namespace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    sValidator('param', type({ pool_name: 'string', group_name: 'string' })),
    sValidator(
      'json',
      type({
        'flags?': type('number.integer').describe('Snapshot creation flags (optional)'),
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
        snapshot_name: type('string').describe('Name for the new snapshot'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    sValidator(
      'param',
      type({ pool_name: 'string', group_name: 'string', snapshot_name: 'string' }),
    ),
    sValidator('query', type({ 'namespace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    sValidator(
      'param',
      type({ pool_name: 'string', group_name: 'string', snapshot_name: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
        'new_snap_name?': type('string').describe('New name for the snapshot'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    sValidator(
      'param',
      type({ pool_name: 'string', group_name: 'string', snapshot_name: 'string' }),
    ),
    sValidator('query', type({ 'namespace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name/rollback',
    sValidator(
      'param',
      type({ pool_name: 'string', group_name: 'string', snapshot_name: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/namespace',
    sValidator('param', type({ pool_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/namespace',
    sValidator('param', type({ pool_name: 'string' })),
    sValidator('json', type({ namespace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/namespace/:namespace',
    sValidator('param', type({ pool_name: 'string', namespace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cephfs',
    sValidator(
      'json',
      type({
        'data_pool?': 'string',
        'metadata_pool?': 'string',
        name: 'string',
        service_spec: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/auth',
    sValidator(
      'json',
      type({
        caps: type('string').describe('Path and given capabilities'),
        client_id: type('string').describe('Cephx user ID'),
        fs_name: type('string').describe('File system name'),
        root_squash: type('string').describe('File System Identifier'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror',
    sValidator(
      'json',
      type({
        fs_name: type('string').describe('File system name'),
        token: type('string').describe('Bootstrap token'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs/mirror/daemon/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cephfs/mirror/directory',
    sValidator(
      'json',
      type({
        fs_name: type('string').describe('File system name'),
        path: type('string').describe('Directory path to mirror'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/directory',
    sValidator('query', type({ fs_name: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/directory/:fs_name',
    sValidator('param', type({ fs_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/disable',
    sValidator('json', type({ fs_name: type('string').describe('File system name') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/enable',
    sValidator('json', type({ fs_name: type('string').describe('File system name') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/token',
    sValidator(
      'json',
      type({
        client_name: type('string').describe("Client entity's name"),
        fs_name: type('string').describe('File system name'),
        site_name: type('string').describe('Site name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs/mirror/:fs_name', sValidator('param', type({ fs_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    sValidator('param', type({ fs_name: 'string' })),
    sValidator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    sValidator('param', type({ fs_name: 'string' })),
    sValidator(
      'json',
      type({
        path: type('string').describe('Mirrored directory path'),
        snap_name: type('string').describe('Snapshot name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    sValidator('param', type({ fs_name: 'string' })),
    sValidator('query', type({ path: 'string', snap_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint/now',
    sValidator('param', type({ fs_name: 'string' })),
    sValidator('json', type({ path: type('string').describe('Mirrored directory path') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name/status',
    sValidator('param', type({ fs_name: 'string' })),
    sValidator('query', type({ 'path?': 'string', 'peer_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/:peer_uuid',
    sValidator('param', type({ fs_name: 'string', peer_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/cephfs/remove/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/cephfs/rename',
    sValidator(
      'json',
      type({
        name: type('string').describe('Existing FS Name'),
        new_name: type('string').describe('New FS Name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule',
    sValidator(
      'json',
      type({
        fs: 'string',
        'group?': 'string',
        path: 'string',
        'retention_policy?': 'string',
        snap_schedule: 'string',
        start: 'string',
        'subvol?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/snapshot/schedule/:fs',
    sValidator('param', type({ fs: 'string' })),
    sValidator(
      'query',
      type({
        'path?': 'string',
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/snapshot/schedule/:fs/:path',
    sValidator('param', type({ fs: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        'group?': 'string',
        'retention_to_add?': 'string',
        'retention_to_remove?': 'string',
        'subvol?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/activate',
    sValidator('param', type({ fs: 'string', path: 'string' })),
    sValidator(
      'json',
      type({ 'group?': 'string', schedule: 'string', start: 'string', 'subvol?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/deactivate',
    sValidator('param', type({ fs: 'string', path: 'string' })),
    sValidator(
      'json',
      type({ 'group?': 'string', schedule: 'string', start: 'string', 'subvol?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/snapshot/schedule/:fs/:path/delete_snapshot',
    sValidator('param', type({ fs: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        schedule: 'string',
        start: 'string',
        'retention_policy?': 'string',
        'subvol?': 'string',
        'group?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume',
    sValidator('json', type({ subvol_name: 'string', vol_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/group',
    sValidator('json', type({ group_name: 'string', vol_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name',
    sValidator('param', type({ vol_name: 'string' })),
    sValidator(
      'query',
      type({
        'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/group/:vol_name',
    sValidator('param', type({ vol_name: 'string' })),
    sValidator('json', type({ group_name: 'string', size: 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/group/:vol_name',
    sValidator('param', type({ vol_name: 'string' })),
    sValidator('query', type({ group_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name/info',
    sValidator('param', type({ vol_name: 'string' })),
    sValidator('query', type({ group_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/snapshot',
    sValidator(
      'json',
      type({
        'group_name?': 'string',
        snap_name: 'string',
        subvol_name: 'string',
        vol_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/snapshot/clone',
    sValidator(
      'json',
      type({
        clone_name: 'string',
        'group_name?': 'string',
        snap_name: 'string',
        subvol_name: 'string',
        'target_group_name?': 'string',
        vol_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    sValidator('param', type({ vol_name: 'string', subvol_name: 'string' })),
    sValidator(
      'query',
      type({
        'group_name?': 'string',
        'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    sValidator('param', type({ vol_name: 'string', subvol_name: 'string' })),
    sValidator(
      'query',
      type({
        snap_name: 'string',
        'group_name?': 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name/info',
    sValidator('param', type({ vol_name: 'string', subvol_name: 'string' })),
    sValidator('query', type({ snap_name: 'string', 'group_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name',
    sValidator('param', type({ vol_name: 'string' })),
    sValidator(
      'query',
      type({
        'group_name?': 'string',
        'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/:vol_name',
    sValidator('param', type({ vol_name: 'string' })),
    sValidator(
      'json',
      type({ 'group_name?': 'string', size: 'number.integer', subvol_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/:vol_name',
    sValidator('param', type({ vol_name: 'string' })),
    sValidator(
      'query',
      type({
        subvol_name: 'string',
        'group_name?': 'string',
        'retain_snapshots?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/exists',
    sValidator('param', type({ vol_name: 'string' })),
    sValidator('query', type({ 'group_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/info',
    sValidator('param', type({ vol_name: 'string' })),
    sValidator('query', type({ subvol_name: 'string', 'group_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    sValidator('param', type({ vol_name: 'string' })),
    sValidator('query', type({ subvol_name: 'string', 'group_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    sValidator('param', type({ vol_name: 'string' })),
    sValidator('json', type({ 'group_name?': 'string', subvol_name: 'string', value: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs/:fs_id', sValidator('param', type({ fs_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/cephfs/:fs_id/client/:client_id',
    sValidator('param', type({ fs_id: 'string', client_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs/:fs_id/clients', sValidator('param', type({ fs_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/cephfs/:fs_id/get_root_directory',
    sValidator('param', type({ fs_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/ls_dir',
    sValidator('param', type({ fs_id: 'string' })),
    sValidator(
      'query',
      type({
        'path?': 'string',
        'depth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/mds_counters',
    sValidator('param', type({ fs_id: 'string' })),
    sValidator(
      'query',
      type({
        'counters?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/quota',
    sValidator('param', type({ fs_id: 'string' })),
    sValidator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/:fs_id/quota',
    sValidator('param', type({ fs_id: 'string' })),
    sValidator('json', type({ 'max_bytes?': 'string', 'max_files?': 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/:fs_id/rename-path',
    sValidator('param', type({ fs_id: 'string' })),
    sValidator('json', type({ dst_path: 'string', src_path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/snapshot',
    sValidator('param', type({ fs_id: 'string' })),
    sValidator('json', type({ 'name?': 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/snapshot',
    sValidator('param', type({ fs_id: 'string' })),
    sValidator('query', type({ path: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/statfs',
    sValidator('param', type({ fs_id: 'string' })),
    sValidator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/tree',
    sValidator('param', type({ fs_id: 'string' })),
    sValidator('json', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/tree',
    sValidator('param', type({ fs_id: 'string' })),
    sValidator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/unlink',
    sValidator('param', type({ fs_id: 'string' })),
    sValidator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/write_to_file',
    sValidator('param', type({ fs_id: 'string' })),
    sValidator('json', type({ buf: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/cluster',
    sValidator('json', type({ status: type('string').describe('Cluster Status') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster/upgrade',
    sValidator(
      'query',
      type({
        'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'image?': 'string',
        'show_all_versions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        'daemon_types?': 'string',
        'host_placement?': 'string',
        'image?': 'string',
        'limit?': 'string',
        'services?': 'string',
        'version?': 'string',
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
      type({
        'capabilities?': type(
          type({
            cap: type('string').describe('Capability to edit; eg. allow *'),
            entity: type('string').describe('Entity to edit'),
          }),
        )
          .array()
          .describe('List of updated capabilities to user_entity'),
        'user_entity?': type('string').describe('Entity to edit'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster/user',
    sValidator(
      'json',
      type({
        'capabilities?': type(
          type({
            cap: type('string').describe('Capability to add; eg. allow *'),
            entity: type('string').describe('Entity to add'),
          }),
        )
          .array()
          .describe('List of capabilities to add to user_entity'),
        'import_data?': 'string',
        'user_entity?': type('string').describe('Entity to add'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster/user/export',
    sValidator('json', type({ entities: type('string[]').describe('List of entities to export') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cluster/user/:user_entities',
    sValidator('param', type({ user_entities: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster_conf', (c) => { throw new Error('Not implemented') })
  .put('/api/cluster_conf', sValidator('json', type({ options: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cluster_conf',
    sValidator(
      'json',
      type({
        'force_update?': type('boolean').describe('Force update the config option'),
        name: type('string').describe('Config option name'),
        value: type(
          type({
            section: type('string').describe('Section/Client where config needs to be updated'),
            value: type('string').describe('Value of the config option'),
          }),
        )
          .array()
          .describe('Section and Value of the config option'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster_conf/filter', sValidator('query', type({ 'names?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/cluster_conf/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/cluster_conf/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ section: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/crush_rule', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/crush_rule',
    sValidator(
      'json',
      type({
        'device_class?': 'string',
        failure_domain: 'string',
        name: 'string',
        'pool_type?': 'string',
        'profile?': 'string',
        'root?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/crush_rule/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/crush_rule/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/daemon', sValidator('query', type({ 'daemon_types?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/daemon/:daemon_name',
    sValidator('param', type({ daemon_name: 'string' })),
    sValidator(
      'json',
      type({
        'action?': 'string',
        'container_image?': 'string',
        'force?': type('boolean').describe(
          'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/erasure_code_profile', (c) => { throw new Error('Not implemented') })
  .post('/api/erasure_code_profile', sValidator('json', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/erasure_code_profile/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/erasure_code_profile/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/feature_toggles', (c) => { throw new Error('Not implemented') })
  .get('/api/feedback', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/feedback',
    sValidator(
      'json',
      type({
        'api_key?': 'string',
        description: 'string',
        project: 'string',
        subject: 'string',
        tracker: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/feedback/api_key', (c) => { throw new Error('Not implemented') })
  .post('/api/feedback/api_key', sValidator('json', type({ api_key: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/feedback/api_key', (c) => { throw new Error('Not implemented') })
  .post('/api/grafana/dashboards', (c) => { throw new Error('Not implemented') })
  .get('/api/grafana/url', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/grafana/validation/:params',
    sValidator('param', type({ params: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/hardware/compression', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/hardware/hosts',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/hosts/:hostname',
    sValidator('param', type({ hostname: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/summary',
    sValidator('query', type({ 'categories?': 'string', 'hostname?': 'string' })),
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
      type({
        'sources?': 'string',
        'facts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
        'include_service_instances?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/host',
    sValidator(
      'json',
      type({
        'addr?': type('string').describe('Network Address'),
        hostname: type('string').describe('Hostname'),
        'labels?': type('string[]').describe('Host Labels'),
        'status?': type('string').describe('Host Status'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/host/:hostname', sValidator('param', type({ hostname: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/host/:hostname',
    sValidator('param', type({ hostname: 'string' })),
    sValidator(
      'json',
      type({
        'drain?': type('boolean').describe('Drain Host'),
        'force?': type('boolean').describe('Force Enter Maintenance'),
        'labels?': type('string[]').describe('Host Labels'),
        'maintenance?': type('boolean').describe('Enter/Exit Maintenance'),
        'update_labels?': type('boolean').describe('Update Labels'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/host/:hostname', sValidator('param', type({ hostname: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/host/:hostname/daemons', sValidator('param', type({ hostname: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/host/:hostname/devices', sValidator('param', type({ hostname: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/host/:hostname/identify_device',
    sValidator('param', type({ hostname: 'string' })),
    sValidator('json', type({ device: 'string', duration: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/inventory',
    sValidator('param', type({ hostname: 'string' })),
    sValidator('query', type({ 'refresh?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/host/:hostname/smart', sValidator('param', type({ hostname: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/iscsi/discoveryauth', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/iscsi/discoveryauth',
    sValidator(
      'query',
      type({
        user: 'string',
        password: 'string',
        mutual_user: 'string',
        mutual_password: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        mutual_password: type('string').describe('Mutual Password'),
        mutual_user: type('string').describe('Mutual UserName'),
        password: type('string').describe('Password'),
        user: type('string').describe('Username'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/iscsi/target', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/iscsi/target',
    sValidator(
      'json',
      type({
        'acl_enabled?': 'string',
        'auth?': 'string',
        'clients?': 'string',
        'disks?': 'string',
        'groups?': 'string',
        'portals?': 'string',
        'target_controls?': 'string',
        'target_iqn?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iscsi/target/:target_iqn',
    sValidator('param', type({ target_iqn: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/iscsi/target/:target_iqn',
    sValidator('param', type({ target_iqn: 'string' })),
    sValidator(
      'json',
      type({
        'acl_enabled?': 'string',
        'auth?': 'string',
        'clients?': 'string',
        'disks?': 'string',
        'groups?': 'string',
        'new_target_iqn?': 'string',
        'portals?': 'string',
        'target_controls?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/iscsi/target/:target_iqn',
    sValidator('param', type({ target_iqn: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/logs/all', (c) => { throw new Error('Not implemented') })
  .get('/api/loki/label/:name/values', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/loki/labels', (c) => { throw new Error('Not implemented') })
  .get('/api/loki/query', (c) => { throw new Error('Not implemented') })
  .get('/api/loki/query_range', (c) => { throw new Error('Not implemented') })
  .get('/api/mgr/module', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/mgr/module/:module_name',
    sValidator('param', type({ module_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/mgr/module/:module_name',
    sValidator('param', type({ module_name: 'string' })),
    sValidator('json', type({ config: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/mgr/module/:module_name/disable',
    sValidator('param', type({ module_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/mgr/module/:module_name/enable',
    sValidator('param', type({ module_name: 'string' })),
    sValidator(
      'json',
      type({
        'force?': type('boolean').describe(
          'Force enablement when not all mgr daemons support the module',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/mgr/module/:module_name/options',
    sValidator('param', type({ module_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/monitor', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/motd',
    sValidator('json', type({ expires: 'string', message: 'string', severity: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/motd/clear', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/multi-cluster/auth',
    sValidator(
      'json',
      type({
        cluster_alias: 'string',
        'hub_url?': 'string',
        'password?': 'string',
        'ssl_certificate?': 'string',
        'ssl_verify?': 'boolean',
        'ttl?': 'string',
        url: 'string',
        username: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/multi-cluster/check_token_status', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/multi-cluster/delete_cluster/:cluster_name/:cluster_user',
    sValidator('param', type({ cluster_name: 'string', cluster_user: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/multi-cluster/edit_cluster',
    sValidator(
      'json',
      type({
        cluster_alias: 'string',
        name: 'string',
        'ssl_certificate?': 'string',
        url: 'string',
        username: 'string',
        'verify?': 'boolean',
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
      type({
        'cluster_token?': 'string',
        'password?': 'string',
        'ssl_certificate?': 'string',
        'ssl_verify?': 'boolean',
        'ttl?': 'string',
        url: 'string',
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/multi-cluster/security_config', (c) => { throw new Error('Not implemented') })
  .put('/api/multi-cluster/set_config', sValidator('json', type({ config: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/nfs-ganesha/cluster',
    sValidator(
      'query',
      type({
        'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nfs-ganesha/cluster',
    sValidator(
      'json',
      type({
        'bind_addrs?': type(type({})).array().describe('Host to IP bind address mappings'),
        cluster_id: type('string').describe('Cluster identifier'),
        'enable_nfsv3?': type('boolean').describe('Enable NFSv3 protocol'),
        'enable_rdma?': type('boolean').describe('Enable NFS over RDMA'),
        'ingress?': type('boolean').describe('Enable ingress'),
        'ingress_mode?': type('string').describe(
          'Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)',
        ),
        'ingress_placement?': type('string').describe('Ingress placement spec'),
        'monitoring_addrs?': type(type({}))
          .array()
          .describe('Host to IP monitoring address mappings'),
        'monitoring_port?': type('number.integer').describe('Monitoring port'),
        'networks?': type('string[]').describe('Public networks'),
        'placement?': type('string').describe(
          'Placement spec as string (e.g. "2 host1 host2") or object with hosts/label/count properties',
        ),
        'port?': type('number.integer').describe('Port to use'),
        'rdma_port?': type('number.integer').describe('RDMA port'),
        'virtual_ip?': type('string').describe('Virtual IP for ingress'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/cluster/:cluster_id',
    sValidator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nfs-ganesha/cluster/:cluster_id',
    sValidator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/nfs-ganesha/export', sValidator('query', type({ 'cluster_id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/nfs-ganesha/export',
    sValidator(
      'json',
      type({
        access_type: type('string').describe('Export access type'),
        clients: type(
          type({
            access_type: type('string').describe('Client access type'),
            addresses: type('string[]').describe('list of IP addresses'),
            squash: type('string').describe('Client squash policy'),
          }),
        )
          .array()
          .describe('List of client configurations'),
        cluster_id: type('string').describe('Cluster identifier'),
        fsal: type({
          'fs_name?': type('string').describe('CephFS filesystem name'),
          name: type('string').describe('name of FSAL'),
          'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
        }).describe('FSAL configuration'),
        path: type('string').describe('Export path'),
        protocols: type('number.integer[]').describe('List of protocol types'),
        pseudo: type('string').describe('Pseudo FS path'),
        security_label: type('string').describe('Security label'),
        squash: type('string').describe('Export squash policy'),
        transports: type('string[]').describe('List of transport types'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    sValidator('param', type({ cluster_id: 'string', export_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        export_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        access_type: type('string').describe('Export access type'),
        clients: type(
          type({
            access_type: type('string').describe('Client access type'),
            addresses: type('string[]').describe('list of IP addresses'),
            squash: type('string').describe('Client squash policy'),
          }),
        )
          .array()
          .describe('List of client configurations'),
        fsal: type({
          'fs_name?': type('string').describe('CephFS filesystem name'),
          name: type('string').describe('name of FSAL'),
          'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
        }).describe('FSAL configuration'),
        path: type('string').describe('Export path'),
        protocols: type('number.integer[]').describe('List of protocol types'),
        pseudo: type('string').describe('Pseudo FS path'),
        security_label: type('string').describe('Security label'),
        squash: type('string').describe('Export squash policy'),
        transports: type('string[]').describe('List of transport types'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        export_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway',
    sValidator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/nvmeof/gateway/group', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/nvmeof/gateway/io_stats',
    sValidator(
      'json',
      type({
        enabled: type('boolean').describe('Enable IO statistics collection'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/listener_info/:nqn',
    sValidator('param', type({ nqn: 'string' })),
    sValidator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/log_level',
    sValidator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/gateway/log_level',
    sValidator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        log_level: type('string').describe('Log level'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/gateway/refresh_network',
    sValidator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'nqn?': type('string').describe('NVMeoF subsystem NQN'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/stats',
    sValidator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/thread_stats',
    sValidator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/version',
    sValidator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/spdk/log_level',
    sValidator(
      'query',
      type({
        'all_log_flags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/spdk/log_level',
    sValidator(
      'json',
      type({
        'extra_log_flags?': type('string[]').describe('Extra log flags'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'log_level?': type('string').describe('SPDK log level'),
        'print_level?': type('string').describe('SPDK print level'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/spdk/log_level/disable',
    sValidator(
      'json',
      type({
        'extra_log_flags?': type('string[]').describe('Extra log flags'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem',
    sValidator(
      'query',
      type({
        'nqn?': 'string',
        'serial_number?': 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem',
    sValidator(
      'json',
      type({
        'dhchap_key?': type('string').describe('Subsystem DH-HMAC-CHAP key'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'max_namespaces?': type('number.integer').describe('Maximum number of namespaces'),
        'model_name?': type('string').describe('Subsystem model name'),
        'network_mask?': type('string[]').describe(
          'Network mask to automatically create listeners',
        ),
        'no_group_append?': type('boolean').describe('Do not append gateway group name to the NQN'),
        nqn: type('string').describe('NVMeoF subsystem NQN'),
        'port?': type('number.integer').describe('Port to use for the created listeners'),
        'secure_listeners?': type('boolean').describe(
          'Make all the auto-listeners for this subsystem secure',
        ),
        'serial_number?': type('string').describe('Subsystem serial number'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
        'use_group_config_network_masks?': type('boolean').describe(
          "Automatically create listeners for this subsystem using the gateway group config's listener network masks",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn',
    sValidator('param', type({ nqn: 'string' })),
    sValidator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn',
    sValidator('param', type({ nqn: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/change_key',
    sValidator('param', type({ nqn: 'string' })),
    sValidator(
      'json',
      type({
        dhchap_key: type('string').describe('Subsystem DH-HMAC-CHAP key'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/connection',
    sValidator('param', type({ nqn: 'string' })),
    sValidator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/host',
    sValidator('param', type({ nqn: 'string' })),
    sValidator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/host',
    sValidator('param', type({ nqn: 'string' })),
    sValidator(
      'json',
      type({
        'dhchap_controller_key?': 'string',
        'dhchap_key?': 'string',
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
        'psk?': 'string',
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn',
    sValidator('param', type({ nqn: 'string', host_nqn: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
        'keep_connections?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_controller_key',
    sValidator('param', type({ nqn: 'string', host_nqn: 'string' })),
    sValidator(
      'json',
      type({
        dhchap_controller_key: type('string').describe('Host DH-HMAC-CHAP controller key'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_key',
    sValidator('param', type({ nqn: 'string', host_nqn: 'string' })),
    sValidator(
      'json',
      type({
        dhchap_key: type('string').describe('Host DH-HMAC-CHAP key'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_controller_key',
    sValidator('param', type({ nqn: 'string', host_nqn: 'string' })),
    sValidator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_key',
    sValidator('param', type({ nqn: 'string', host_nqn: 'string' })),
    sValidator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/listener',
    sValidator('param', type({ nqn: 'string' })),
    sValidator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/listener',
    sValidator('param', type({ nqn: 'string' })),
    sValidator(
      'json',
      type({
        'adrfam?': type('number.integer').describe('NVMeoF address family (0 - IPv4, 1 - IPv6)'),
        'force?': type('boolean').describe(
          'Allow contradiction in security with existing listeners',
        ),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        host_name: type('string').describe('NVMeoF hostname'),
        'secure?': type('boolean').describe('Use a secure channel'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        traddr: type('string').describe('NVMeoF transport address'),
        'trsvcid?': type('number.integer').describe('NVMeoF transport service port'),
        'verify_host_name?': type('boolean').describe(
          "Fail if the host name doesn't match the gateway's host name",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/listener/:host_name/:traddr/:trsvcid',
    sValidator(
      'param',
      type({
        nqn: 'string',
        host_name: 'string',
        traddr: 'string',
        trsvcid: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'adrfam?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'gw_group?': 'string',
        'server_address?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace',
    sValidator('param', type({ nqn: 'string' })),
    sValidator(
      'query',
      type({
        'nsid?': 'string',
        'uuid?': 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/namespace',
    sValidator('param', type({ nqn: 'string' })),
    sValidator(
      'json',
      type({
        'block_size?': type('number.integer').describe('NVMeoF namespace block size'),
        'create_image?': type('boolean').describe('Create RBD image'),
        'disable_auto_resize?': type('string').describe('Disable auto resize'),
        'encryption_algorithm?': type('string').describe('Algorithm to use for encryption'),
        'encryption_format?': type('string[]').describe(
          'Encryption format(s) to use, LUKS1 or LUKS2, separated by commas',
        ),
        'force?': type('boolean').describe(
          'Force create namespace even it image is used by other namespace',
        ),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'key_id?': type('string[]').describe(
          'Key ID(s) to use for encryption pass phrases, separated by commas',
        ),
        'load_balancing_group?': type('number.integer').describe('Load balancing group'),
        'location?': type('string').describe('Gateway location for namespace'),
        'no_auto_visible?': type('boolean').describe(
          'Namespace will be visible only for the allowed hosts',
        ),
        'nsid?': type('string').describe('Namespace ID'),
        'rados_namespace?': type('string').describe('RADOS namespace name'),
        'rbd_data_pool?': type('string').describe('RBD data pool name'),
        rbd_image_name: type('string').describe('RBD image name'),
        'rbd_image_size?': type('number.integer').describe('RBD image size'),
        'rbd_pool?': type('string').describe('RBD pool name'),
        'read_only?': type('string').describe('Read only namespace'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'size?': type('number.integer').describe('Deprecated. Use `rbd_image_size` instead'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
        'trash_image?': type('boolean').describe('Trash the RBD image when namespace is removed'),
        'uuid?': type('string').describe('UUID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/list_hosts',
    sValidator('param', type({ nqn: 'string' })),
    sValidator(
      'query',
      type({
        'nsid?': 'string',
        'uuid?': 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/list_locations',
    sValidator('param', type({ nqn: 'string' })),
    sValidator(
      'query',
      type({
        'nsid?': 'string',
        'uuid?': 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'query',
      type({
        'force?': 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'load_balancing_group?': type('number.integer').describe('Load balancing group'),
        'location?': type('string').describe('Namespace location'),
        'r_mbytes_per_second?': type('number.integer').describe('Read MB/s'),
        'rbd_image_size?': type('number.integer').describe('RBD image size'),
        'rw_ios_per_second?': type('number.integer').describe('Read/Write IOPS'),
        'rw_mbytes_per_second?': type('number.integer').describe('Read/Write MB/s'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
        'trash_image?': type('boolean').describe('Trash RBD image after removing namespace'),
        'w_mbytes_per_second?': type('number.integer').describe('Write MB/s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/add_host',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'json',
      type({
        'force?': type('boolean').describe(
          'Allow adding the host to the namespace even if the host has no access to the subsystem',
        ),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_load_balancing_group',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'load_balancing_group?': type('number.integer').describe('Load balancing group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_location',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        location: type('string').describe('Gateway location for namespace'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_visibility',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'json',
      type({
        auto_visible: type('boolean').describe('True if visible to all hosts'),
        'force?': type('boolean').describe('True if visible to all hosts'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/del_host',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/io_stats',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/refresh_size',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/resize',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        rbd_image_size: type('number.integer').describe('RBD image size'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_auto_resize',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'json',
      type({
        auto_resize_enabled: type('boolean').describe(
          'Enable or disable auto resize of namespace when RBD image is resized',
        ),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_qos',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'json',
      type({
        'force?': type('boolean').describe('Set QOS limits even if they were changed by RBD'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'r_mbytes_per_second?': type('number.integer').describe('Read MB/s'),
        'rw_ios_per_second?': type('number.integer').describe('Read/Write IOPS'),
        'rw_mbytes_per_second?': type('number.integer').describe('Read/Write MB/s'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
        'w_mbytes_per_second?': type('number.integer').describe('Write MB/s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_rbd_trash_image',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        rbd_trash_image_on_delete: type('boolean').describe('True if active'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/unpin',
    sValidator('param', type({ nqn: 'string', nsid: 'string' })),
    sValidator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/use_group_config_network_masks',
    sValidator('param', type({ nqn: 'string' })),
    sValidator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
        use_group_config_network_masks: type('boolean').describe(
          'Enable or disable the group config network mask',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd',
    sValidator('json', type({ data: 'string', method: 'string', tracking_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/flags', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/osd/flags',
    sValidator(
      'json',
      type({
        flags: type('string[]').describe(
          'List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.',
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
      type({
        flags: type({
          'nodown?': type('boolean').describe('Sets/unsets `nodown`'),
          'noin?': type('boolean').describe('Sets/unsets `noin`'),
          'noout?': type('boolean').describe('Sets/unsets `noout`'),
          'noup?': type('boolean').describe('Sets/unsets `noup`'),
        }).describe(
          'Directory of flags to set or unset. The flags `noin`, `noout`, `noup` and `nodown` are going to be considered only.',
        ),
        ids: type('number.integer[]').describe('List of OSD ids the flags should be applied to.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/safe_to_delete', sValidator('query', type({ svc_ids: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/osd/safe_to_destroy', sValidator('query', type({ ids: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/osd/settings', (c) => { throw new Error('Not implemented') })
  .get('/api/osd/:svc_id', sValidator('param', type({ svc_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/osd/:svc_id',
    sValidator('param', type({ svc_id: 'string' })),
    sValidator('json', type({ device_class: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/osd/:svc_id',
    sValidator('param', type({ svc_id: 'string' })),
    sValidator('query', type({ 'preserve_id?': 'string', 'force?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/osd/:svc_id/destroy', sValidator('param', type({ svc_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/osd/:svc_id/devices', sValidator('param', type({ svc_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/osd/:svc_id/histogram', sValidator('param', type({ svc_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/osd/:svc_id/mark',
    sValidator('param', type({ svc_id: 'string' })),
    sValidator('json', type({ action: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/osd/:svc_id/purge', sValidator('param', type({ svc_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/osd/:svc_id/reweight',
    sValidator('param', type({ svc_id: 'string' })),
    sValidator('json', type({ weight: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/scrub',
    sValidator('param', type({ svc_id: 'string' })),
    sValidator(
      'query',
      type({
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', type({ 'deep?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/:svc_id/smart', sValidator('param', type({ svc_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/perf_counters', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/perf_counters/mds/:service_id',
    sValidator('param', type({ service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mgr/:service_id',
    sValidator('param', type({ service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mon/:service_id',
    sValidator('param', type({ service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/osd/:service_id',
    sValidator('param', type({ service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/rbd-mirror/:service_id',
    sValidator('param', type({ service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/rgw/:service_id',
    sValidator('param', type({ service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/tcmu-runner/:service_id',
    sValidator('param', type({ service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool',
    sValidator(
      'query',
      type({
        'attrs?': 'string',
        'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/pool', sValidator('json', type({ 'pool?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pool/:pool_name',
    sValidator('param', type({ pool_name: 'string' })),
    sValidator(
      'query',
      type({
        'attrs?': 'string',
        'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pool/:pool_name',
    sValidator('param', type({ pool_name: 'string' })),
    sValidator(
      'json',
      type({
        'application_metadata?': 'string',
        'configuration?': 'string',
        'flags?': 'string',
        'rbd_mirroring?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/pool/:pool_name', sValidator('param', type({ pool_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pool/:pool_name/configuration',
    sValidator('param', type({ pool_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pool/:pool_name/migrate',
    sValidator('param', type({ pool_name: 'string' })),
    sValidator(
      'json',
      type({
        'autoscale_mode?': 'string',
        'bulk?': 'string',
        'crimson?': 'string',
        'enable_ec_optimizations?': 'string',
        'erasure_code_profile?': 'string',
        'expected_num_objects?': 'number.integer',
        'force_pg_limit?': 'string',
        'pg_num?': 'number.integer',
        'pg_num_max?': 'number.integer',
        'pg_num_min?': 'number.integer',
        'pgp_num?': 'number.integer',
        'pool_type?': 'string',
        'rule?': 'string',
        'size?': 'number.integer',
        'target_size_bytes?': 'number.integer',
        'target_size_ratio?': 'number.integer',
        'yes_i_really_mean_it?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus',
    sValidator(
      'query',
      type({
        'cluster_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus/alertgroup',
    sValidator(
      'query',
      type({
        'cluster_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    sValidator('json', type({ url: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/prometheus/rules', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/prometheus/set_remote_write',
    sValidator(
      'json',
      type({ remote_write_allowed_metrics: 'string', remote_write_url: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/prometheus/silence', (c) => { throw new Error('Not implemented') })
  .delete('/api/prometheus/silence/:s_id', sValidator('param', type({ s_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/prometheus/silences', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/accounts',
    sValidator(
      'query',
      type({
        'daemon_name?': 'string',
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts',
    sValidator(
      'json',
      type({
        account_name: type('string').describe('Account name'),
        'daemon_name?': type('string').describe('Name of the daemon'),
        'email?': type('string').describe('Email'),
        'max_access_keys?': type('number.integer').describe('Max access keys'),
        'max_buckets?': type('number.integer').describe('Max buckets'),
        'max_group?': type('number.integer').describe('Max groups'),
        'max_roles?': type('number.integer').describe('Max roles'),
        'max_users?': type('number.integer').describe('Max users'),
        'tenant?': type('string').describe('Tenant'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/exists',
    sValidator('query', type({ account_name: 'string', 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id',
    sValidator('param', type({ account_id: 'string' })),
    sValidator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id',
    sValidator('param', type({ account_id: 'string' })),
    sValidator(
      'json',
      type({
        account_name: type('string').describe('Account name'),
        'daemon_name?': type('string').describe('Name of the daemon'),
        'email?': type('string').describe('Email'),
        'max_access_keys?': type('number.integer').describe('Max access keys'),
        'max_buckets?': type('number.integer').describe('Max buckets'),
        'max_group?': type('number.integer').describe('Max groups'),
        'max_roles?': type('number.integer').describe('Max roles'),
        'max_users?': type('number.integer').describe('Max users'),
        'tenant?': type('string').describe('Tenant'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id',
    sValidator('param', type({ account_id: 'string' })),
    sValidator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/quota',
    sValidator('param', type({ account_id: 'string' })),
    sValidator(
      'json',
      type({
        enabled: 'string',
        max_objects: type('string').describe('Max objects'),
        max_size: type('string').describe('Max size'),
        quota_type: type('string').describe('Quota type'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/quota/status',
    sValidator('param', type({ account_id: 'string' })),
    sValidator(
      'json',
      type({
        quota_status: type('string').describe('Quota status'),
        quota_type: type('string').describe('Quota type'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles',
    sValidator(
      'param',
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/roles',
    sValidator(
      'param',
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ max_session_duration: 'string', role_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts/:account_id/roles',
    sValidator(
      'param',
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({ 'role_assume_policy_doc?': 'string', 'role_name?': 'string', 'role_path?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    sValidator(
      'param',
      type({
        role_name: 'string',
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    sValidator(
      'param',
      type({
        role_name: 'string',
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    sValidator('param', type({ role_name: 'string', account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    sValidator('param', type({ role_name: 'string', account_id: 'string' })),
    sValidator(
      'json',
      type({
        policy_doc: type('string').describe('Policy document JSON'),
        policy_name: type('string').describe('Policy name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    sValidator('param', type({ role_name: 'string', policy_name: 'string', account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    sValidator('param', type({ role_name: 'string', policy_name: 'string', account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket',
    sValidator(
      'query',
      type({
        'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'daemon_name?': 'string',
        'uid?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/bucket',
    sValidator(
      'json',
      type({
        bucket: 'string',
        'bucket_policy?': 'string',
        'canned_acl?': 'string',
        'daemon_name?': 'string',
        'encryption_state?': 'string',
        'encryption_type?': 'string',
        'key_id?': 'string',
        'lock_enabled?': 'string',
        'lock_mode?': 'string',
        'lock_retention_period_days?': 'string',
        'lock_retention_period_years?': 'string',
        'placement_target?': 'string',
        'replication?': 'string',
        'tags?': 'string',
        uid: 'string',
        'zonegroup?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/deleteEncryption',
    sValidator(
      'query',
      type({ bucket_name: 'string', 'daemon_name?': 'string', 'owner?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/getEncryption',
    sValidator(
      'query',
      type({ bucket_name: 'string', 'daemon_name?': 'string', 'owner?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/getEncryptionConfig',
    sValidator('query', type({ 'daemon_name?': 'string', 'owner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/lifecycle',
    sValidator(
      'query',
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        'owner?': 'string',
        'tenant?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/lifecycle',
    sValidator(
      'json',
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        'lifecycle?': 'string',
        'owner?': 'string',
        'tenant?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/notification',
    sValidator(
      'query',
      type({ bucket_name: 'string', 'daemon_name?': 'string', 'owner?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/notification',
    sValidator(
      'json',
      type({
        bucket_name: 'string',
        'daemon_name?': 'string',
        'notification?': 'string',
        'owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/notification',
    sValidator(
      'query',
      type({
        bucket_name: 'string',
        notification_id: 'string',
        'daemon_name?': 'string',
        'owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/ratelimit',
    sValidator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/setEncryptionConfig',
    sValidator(
      'json',
      type({
        'config?': 'string',
        'daemon_name?': 'string',
        'encryption_type?': 'string',
        'kms_provider?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/:bucket',
    sValidator('param', type({ bucket: 'string' })),
    sValidator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/:bucket',
    sValidator('param', type({ bucket: 'string' })),
    sValidator(
      'json',
      type({
        bucket_id: 'string',
        'bucket_policy?': 'string',
        'canned_acl?': 'string',
        'daemon_name?': 'string',
        'encryption_state?': 'string',
        'encryption_type?': 'string',
        'key_id?': 'string',
        'lifecycle?': 'string',
        'lock_mode?': 'string',
        'lock_retention_period_days?': 'string',
        'lock_retention_period_years?': 'string',
        'mfa_delete?': 'string',
        'mfa_token_pin?': 'string',
        'mfa_token_serial?': 'string',
        'replication?': 'string',
        'tags?': 'string',
        'uid?': 'string',
        'versioning_state?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/:bucket',
    sValidator('param', type({ bucket: 'string' })),
    sValidator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/:uid/ratelimit',
    sValidator('param', type({ uid: 'string' })),
    sValidator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/:uid/ratelimit',
    sValidator('param', type({ uid: 'string' })),
    sValidator(
      'json',
      type({
        'daemon_name?': 'string',
        enabled: 'string',
        max_read_bytes: 'string',
        max_read_ops: 'string',
        max_write_bytes: 'string',
        max_write_ops: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/daemon', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/rgw/daemon/set_multisite_config',
    sValidator(
      'json',
      type({
        'daemon_name?': 'string',
        'realm_name?': 'string',
        'zone_name?': 'string',
        'zonegroup_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/daemon/:svc_id', sValidator('param', type({ svc_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/rgw/multisite/sync-flow',
    sValidator(
      'json',
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        'destination_zone?': 'string',
        flow_id: 'string',
        flow_type: 'string',
        group_id: 'string',
        'source_zone?': 'string',
        'zones?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-flow/:flow_id/:flow_type/:group_id',
    sValidator('param', type({ flow_id: 'string', flow_type: 'string', group_id: 'string' })),
    sValidator(
      'query',
      type({
        'source_zone?': 'string',
        'destination_zone?': 'string',
        'zones?': 'string',
        'bucket_name?': 'string',
        'daemon_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-pipe',
    sValidator(
      'json',
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        'destination_bucket?': 'string',
        destination_zones: 'string',
        group_id: 'string',
        'mode?': 'string',
        pipe_id: 'string',
        'source_bucket?': 'string',
        source_zones: 'string',
        'user?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-pipe/:group_id/:pipe_id',
    sValidator('param', type({ group_id: 'string', pipe_id: 'string' })),
    sValidator(
      'query',
      type({
        'source_zones?': 'string',
        'destination_zones?': 'string',
        'bucket_name?': 'string',
        'daemon_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync-policy',
    sValidator(
      'query',
      type({
        'bucket_name?': 'string',
        'zonegroup_name?': 'string',
        'all_policy?': 'string',
        'daemon_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-policy-group',
    sValidator(
      'json',
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        group_id: 'string',
        status: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/multisite/sync-policy-group',
    sValidator(
      'json',
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        group_id: 'string',
        status: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    sValidator('param', type({ group_id: 'string' })),
    sValidator('query', type({ 'bucket_name?': 'string', 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    sValidator('param', type({ group_id: 'string' })),
    sValidator('query', type({ 'bucket_name?': 'string', 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync_status',
    sValidator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/realm', sValidator('query', type({ 'replicable?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/realm',
    sValidator('json', type({ default: 'string', realm_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/realm/get_all_realms_info', (c) => { throw new Error('Not implemented') })
  .get('/api/rgw/realm/get_realm_tokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/realm/import_realm_token',
    sValidator(
      'json',
      type({
        'placement_spec?': 'string',
        port: 'string',
        realm_token: 'string',
        'tier_type?': 'string',
        zone_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/realm/:realm_name', sValidator('param', type({ realm_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/rgw/realm/:realm_name',
    sValidator('param', type({ realm_name: 'string' })),
    sValidator('json', type({ 'default?': 'string', new_realm_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/realm/:realm_name',
    sValidator('param', type({ realm_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/site',
    sValidator('query', type({ 'query?': 'string', 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/topic', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/topic',
    sValidator(
      'json',
      type({
        'ack_level?': type('string').describe('Amqp ack level'),
        'amqp_exchange?': type('string').describe('Amqp exchange'),
        'ca_location?': type('string').describe('Ca location'),
        'cloud_events?': type('string').describe('Cloud events'),
        'daemon_name?': type('string').describe('Name of the daemon'),
        'kafka_brokers?': type('string').describe('Kafka brokers'),
        'max_retries?': type('string').describe('Max retries'),
        'mechanism?': type('string').describe('Mechanism'),
        name: type('string').describe('Name of the topic'),
        'opaque_data?': type('string').describe('OpaqueData'),
        'owner?': type('string').describe('Name of the owner'),
        'persistent?': type('boolean').describe('Persistent'),
        'policy?': type('string').describe('Policy'),
        'push_endpoint?': type('string').describe('Push Endpoint'),
        'retry_sleep_duration?': type('string').describe('Retry sleep duration'),
        'time_to_live?': type('string').describe('Time to live'),
        'use_ssl?': type('boolean').describe('Use ssl'),
        'verify_ssl?': type('boolean').describe('Verify ssl'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/topic/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/rgw/topic/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/user',
    sValidator(
      'query',
      type({
        'daemon_name?': 'string',
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user',
    sValidator(
      'json',
      type({
        'access_key?': 'string',
        'account_id?': 'number.integer',
        'account_policies?': 'number.integer',
        'account_root_user?': 'number.integer',
        'daemon_name?': 'string',
        display_name: 'string',
        'email?': 'string',
        'generate_key?': 'string',
        'max_buckets?': 'string',
        'secret_key?': 'string',
        'suspended?': 'string',
        'system?': 'string',
        uid: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/get_emails',
    sValidator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/ratelimit',
    sValidator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid',
    sValidator('param', type({ uid: 'string' })),
    sValidator(
      'query',
      type({
        'daemon_name?': 'string',
        'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid',
    sValidator('param', type({ uid: 'string' })),
    sValidator(
      'json',
      type({
        'account_id?': 'number.integer',
        'account_policies?': 'number.integer',
        'account_root_user?': 'number.integer',
        'daemon_name?': 'string',
        'display_name?': 'string',
        'email?': 'string',
        'max_buckets?': 'string',
        'suspended?': 'string',
        'system?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid',
    sValidator('param', type({ uid: 'string' })),
    sValidator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/capability',
    sValidator('param', type({ uid: 'string' })),
    sValidator('json', type({ 'daemon_name?': 'string', perm: 'string', type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/capability',
    sValidator('param', type({ uid: 'string' })),
    sValidator('query', type({ type: 'string', perm: 'string', 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/key',
    sValidator('param', type({ uid: 'string' })),
    sValidator(
      'json',
      type({
        'access_key?': 'string',
        'daemon_name?': 'string',
        'generate_key?': 'string',
        'key_type?': 'string',
        'secret_key?': 'string',
        'subuser?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/key',
    sValidator('param', type({ uid: 'string' })),
    sValidator(
      'query',
      type({
        'key_type?': 'string',
        'subuser?': 'string',
        'access_key?': 'string',
        'daemon_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid/quota',
    sValidator('param', type({ uid: 'string' })),
    sValidator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid/quota',
    sValidator('param', type({ uid: 'string' })),
    sValidator(
      'json',
      type({
        'daemon_name?': 'string',
        enabled: 'string',
        max_objects: 'string',
        max_size_kb: 'number.integer',
        quota_type: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid/ratelimit',
    sValidator('param', type({ uid: 'string' })),
    sValidator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid/ratelimit',
    sValidator('param', type({ uid: 'string' })),
    sValidator(
      'json',
      type({
        'daemon_name?': 'string',
        'enabled?': 'boolean',
        'max_read_bytes?': 'number.integer',
        'max_read_ops?': 'number.integer',
        'max_write_bytes?': 'number.integer',
        'max_write_ops?': 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/subuser',
    sValidator('param', type({ uid: 'string' })),
    sValidator(
      'json',
      type({
        access: 'string',
        'access_key?': 'string',
        'daemon_name?': 'string',
        'generate_secret?': 'string',
        'key_type?': 'string',
        'secret_key?': 'string',
        subuser: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/subuser/:subuser',
    sValidator('param', type({ uid: 'string', subuser: 'string' })),
    sValidator('query', type({ 'purge_keys?': 'string', 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zone', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/zone',
    sValidator(
      'json',
      type({
        'access_key?': 'string',
        'default?': 'boolean',
        'master?': 'boolean',
        'secret_key?': 'string',
        'sync_from?': 'string',
        'sync_from_all?': 'string',
        'tier_type?': 'string',
        'zone_endpoints?': 'string',
        zone_name: 'string',
        'zonegroup_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/create_system_user',
    sValidator('json', type({ userName: 'string', zoneName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zone/get_all_zones_info', (c) => { throw new Error('Not implemented') })
  .get('/api/rgw/zone/get_pool_names', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/zone/get_user_list',
    sValidator('query', type({ 'zoneName?': 'string', 'realmName?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/storage-class',
    sValidator(
      'json',
      type({
        'compression?': 'string',
        data_pool: 'string',
        placement_target: 'string',
        storage_class: 'string',
        zone_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zone/storage-class',
    sValidator(
      'json',
      type({
        'compression?': 'string',
        data_pool: 'string',
        placement_target: 'string',
        storage_class: 'string',
        zone_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zone/:zone_name', sValidator('param', type({ zone_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/rgw/zone/:zone_name',
    sValidator('param', type({ zone_name: 'string' })),
    sValidator(
      'json',
      type({
        'access_key?': 'string',
        'compression?': 'string',
        'data_extra_pool?': 'string',
        'data_pool?': 'string',
        'data_pool_class?': 'string',
        'default?': 'string',
        'index_pool?': 'string',
        'master?': 'string',
        new_zone_name: 'string',
        'placement_target?': 'string',
        'secret_key?': 'string',
        'storage_class?': 'string',
        'sync_from?': 'string',
        'sync_from_all?': 'string',
        'sync_from_rm?': 'string',
        'tier_type?': 'string',
        'zone_endpoints?': 'string',
        zonegroup_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zone/:zone_name',
    sValidator('param', type({ zone_name: 'string' })),
    sValidator(
      'query',
      type({
        delete_pools: 'string',
        'pools?': 'string',
        'zonegroup_name?': 'string',
        'realm_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zonegroup', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/zonegroup',
    sValidator(
      'json',
      type({
        'default?': 'string',
        'master?': 'string',
        realm_name: 'string',
        'zonegroup_endpoints?': 'string',
        zonegroup_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zonegroup/get_all_zonegroups_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/zonegroup/get_placement_target_by_placement_id/:placement_id',
    sValidator('param', type({ placement_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zonegroup/storage-class',
    sValidator('json', type({ 'placement_targets?': 'string', zone_group: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zonegroup/storage-class',
    sValidator('json', type({ 'placement_targets?': 'string', zone_group: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zonegroup/storage-class/:placement_id/:storage_class',
    sValidator('param', type({ placement_id: 'string', storage_class: 'string' })),
    sValidator('query', type({ 'zone_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zonegroup/:zonegroup_name',
    sValidator('param', type({ zonegroup_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zonegroup/:zonegroup_name',
    sValidator('param', type({ zonegroup_name: 'string' })),
    sValidator(
      'json',
      type({
        'add_zones?': 'string',
        'default?': 'string',
        'master?': 'string',
        new_zonegroup_name: 'string',
        'placement_targets?': 'string',
        realm_name: 'string',
        'remove_zones?': 'string',
        'zonegroup_endpoints?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zonegroup/:zonegroup_name',
    sValidator('param', type({ zonegroup_name: 'string' })),
    sValidator(
      'query',
      type({ delete_pools: 'string', 'pools?': 'string', 'realm_name?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/role', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/role',
    sValidator(
      'json',
      type({ 'description?': 'string', 'name?': 'string', 'scopes_permissions?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/role/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/role/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type({ 'description?': 'string', 'scopes_permissions?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/role/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/role/:name/clone',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type({ new_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service',
    sValidator(
      'query',
      type({
        'service_name?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/service',
    sValidator('json', type({ service_name: 'string', service_spec: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/certificate',
    sValidator(
      'query',
      type({
        'status?': 'string',
        'scope?': 'string',
        'service_type?': 'string',
        'include_cephadm_signed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/service/certificate/root-ca', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/service/certificate/:service_name',
    sValidator('param', type({ service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/service/known_types', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/service/:service_name',
    sValidator('param', type({ service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/service/:service_name',
    sValidator('param', type({ service_name: 'string' })),
    sValidator('json', type({ service_spec: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/service/:service_name',
    sValidator('param', type({ service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/:service_name/daemons',
    sValidator('param', type({ service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings', sValidator('query', type({ 'names?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/api/settings', (c) => { throw new Error('Not implemented') })
  .get('/api/settings/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/settings/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type({ value: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/settings/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/smb/cluster', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/smb/cluster',
    sValidator('json', type({ cluster_resource: type('string').describe('cluster_resource') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/cluster/:cluster_id',
    sValidator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/cluster/:cluster_id',
    sValidator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/smb/joinauth', (c) => { throw new Error('Not implemented') })
  .post('/api/smb/joinauth', sValidator('json', type({ join_auth: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/smb/joinauth/:auth_id', sValidator('param', type({ auth_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/smb/joinauth/:auth_id', sValidator('param', type({ auth_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/smb/share', sValidator('query', type({ 'cluster_id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/smb/share',
    sValidator('json', type({ share_resource: type('string').describe('share_resource') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/smb/share/qos',
    sValidator(
      'json',
      type({
        cluster_id: type('string').describe('Unique identifier for the cluster'),
        'read_bw_limit?': type('number.integer').describe('Max read bandwidth B/s (0=disabled)'),
        'read_delay_max?': type('number.integer').describe('Max read delay in seconds (0-300)'),
        'read_iops_limit?': type('number.integer').describe(
          'Max read IOPS (0=disabled, 0-1000000)',
        ),
        share_id: type('string').describe('Unique identifier for the share'),
        'write_bw_limit?': type('number.integer').describe('Max write bandwidth B/s (0=disabled)'),
        'write_delay_max?': type('number.integer').describe('Max write delay in seconds (0-300)'),
        'write_iops_limit?': type('number.integer').describe(
          'Max write IOPS (0=disabled, 0-1000000)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/share/:cluster_id/:share_id',
    sValidator('param', type({ cluster_id: 'string', share_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/share/:cluster_id/:share_id',
    sValidator('param', type({ cluster_id: 'string', share_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/smb/usersgroups', (c) => { throw new Error('Not implemented') })
  .post('/api/smb/usersgroups', sValidator('json', type({ usersgroups: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/smb/usersgroups/:users_groups_id',
    sValidator('param', type({ users_groups_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/usersgroups/:users_groups_id',
    sValidator('param', type({ users_groups_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/summary', (c) => { throw new Error('Not implemented') })
  .get('/api/task', sValidator('query', type({ 'name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/telemetry',
    sValidator('json', type({ 'enable?': 'boolean', 'license_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/telemetry/report', (c) => { throw new Error('Not implemented') })
  .get('/api/user', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/user',
    sValidator(
      'json',
      type({
        'email?': 'string',
        'enabled?': 'boolean',
        'name?': 'string',
        'password?': 'string',
        'pwdExpirationDate?': 'string',
        'pwdUpdateRequired?': 'boolean',
        'roles?': 'string',
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/validate_password',
    sValidator(
      'json',
      type({ 'old_password?': 'string', password: 'string', 'username?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/user/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'json',
      type({
        'email?': 'string',
        'enabled?': 'string',
        'name?': 'string',
        'password?': 'string',
        'pwdExpirationDate?': 'string',
        'pwdUpdateRequired?': 'boolean',
        'roles?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/user/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/user/:username/change_password',
    sValidator('param', type({ username: 'string' })),
    sValidator('json', type({ new_password: 'string', old_password: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
