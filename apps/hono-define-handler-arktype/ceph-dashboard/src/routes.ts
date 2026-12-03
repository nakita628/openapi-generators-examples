import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const postApiAuthHandler = defineHandler({
  json: {
    '~standard': type({
      password: type('string').describe('Password'),
      'ttl?': type('number.integer').describe('Token Time to Live (in hours)'),
      username: type('string').describe('Username'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        permissions: type({ cephfs: type('string[]').describe('') }).describe(
          'List of permissions acquired',
        ),
        pwdExpirationDate: type('string').describe('Password expiration date'),
        pwdUpdateRequired: type('boolean').describe('Is password update required?'),
        sso: type('boolean').describe('Uses single sign on?'),
        token: type('string').describe('Authentication Token'),
        username: type('string').describe('Username'),
      }),
    ).or(type({}))['~standard'],
  },
})

export const postApiAuthCheckHandler = defineHandler({
  query: { '~standard': type({ token: 'string' })['~standard'] },
  json: {
    '~standard': type({ token: type('string').describe('Authentication Token') })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        permissions: type({ cephfs: type('string[]').describe('') }).describe(
          'List of permissions acquired',
        ),
        pwdUpdateRequired: type('boolean').describe('Is password update required?'),
        sso: type('boolean').describe('Uses single sign on?'),
        username: type('string').describe('Username'),
      }),
    ).or(type({}))['~standard'],
  },
})

export const postApiAuthLogoutHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockImageHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'pool_name?': type('string').describe('pool name'),
        'value?': type('string[]').describe(''),
      }),
    ).array()['~standard'],
  },
})

export const postApiBlockImageHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockImageCloneFormatVersionHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockImageDefaultFeaturesHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockImageTrashHandler = defineHandler({
  query: { '~standard': type({ 'pool_name?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'pool_name?': type('string').describe('pool name'),
        'status?': type('number.integer').describe(''),
        'value?': type('string[]').describe(''),
      }),
    ).array()['~standard'],
  },
})

export const postApiBlockImageTrashPurgeHandler = defineHandler({
  query: { '~standard': type({ 'pool_name?': 'string' })['~standard'] },
  json: { '~standard': type({ 'pool_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiBlockImageTrashImageIdSpecHandler = defineHandler({
  param: { '~standard': type({ image_id_spec: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiBlockImageTrashImageIdSpecRestoreHandler = defineHandler({
  param: { '~standard': type({ image_id_spec: 'string' })['~standard'] },
  json: { '~standard': type({ new_image_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockImageImageSpecHandler = defineHandler({
  param: { '~standard': type({ image_spec: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'omit_usage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'pool_name?': type('string').describe('pool name'),
        'value?': type('string[]').describe(''),
      }),
    ).array()['~standard'],
  },
})

export const putApiBlockImageImageSpecHandler = defineHandler({
  param: { '~standard': type({ image_spec: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiBlockImageImageSpecHandler = defineHandler({
  param: { '~standard': type({ image_spec: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiBlockImageImageSpecCopyHandler = defineHandler({
  param: { '~standard': type({ image_spec: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiBlockImageImageSpecFlattenHandler = defineHandler({
  param: { '~standard': type({ image_spec: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiBlockImageImageSpecMoveTrashHandler = defineHandler({
  param: { '~standard': type({ image_spec: 'string' })['~standard'] },
  json: { '~standard': type({ 'delay?': 'number.integer' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiBlockImageImageSpecSnapHandler = defineHandler({
  param: { '~standard': type({ image_spec: 'string' })['~standard'] },
  json: {
    '~standard': type({ mirrorImageSnapshot: 'string', snapshot_name: 'string' })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiBlockImageImageSpecSnapSnapshotNameHandler = defineHandler({
  param: { '~standard': type({ image_spec: 'string', snapshot_name: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'is_protected?': 'boolean', 'new_snap_name?': 'string' })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiBlockImageImageSpecSnapSnapshotNameHandler = defineHandler({
  param: { '~standard': type({ image_spec: 'string', snapshot_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiBlockImageImageSpecSnapSnapshotNameCloneHandler = defineHandler({
  param: { '~standard': type({ image_spec: 'string', snapshot_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiBlockImageImageSpecSnapSnapshotNameRollbackHandler = defineHandler({
  param: { '~standard': type({ image_spec: 'string', snapshot_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockMirroringPoolPoolNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  response: {
    '~standard': type({ mirror_mode: type('string').describe('Mirror Mode') })['~standard'],
  },
})

export const putApiBlockMirroringPoolPoolNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  json: { '~standard': type({ 'mirror_mode?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiBlockMirroringPoolPoolNameBootstrapPeerHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  json: { '~standard': type({ direction: 'string', token: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiBlockMirroringPoolPoolNameBootstrapTokenHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockMirroringPoolPoolNamePeerHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiBlockMirroringPoolPoolNamePeerHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      client_id: 'string',
      cluster_name: 'string',
      'key?': 'string',
      'mon_host?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockMirroringPoolPoolNamePeerPeerUuidHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string', peer_uuid: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiBlockMirroringPoolPoolNamePeerPeerUuidHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string', peer_uuid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'client_id?': 'string',
      'cluster_name?': 'string',
      'key?': 'string',
      'mon_host?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiBlockMirroringPoolPoolNamePeerPeerUuidHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string', peer_uuid: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockMirroringSiteNameHandler = defineHandler({
  response: { '~standard': type({ site_name: type('string').describe('Site Name') })['~standard'] },
})

export const putApiBlockMirroringSiteNameHandler = defineHandler({
  json: { '~standard': type({ site_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockMirroringSummaryHandler = defineHandler({
  response: {
    '~standard': type({
      content_data: type({
        daemons: type('string[]').describe(''),
        image_error: type('string[]').describe(''),
        image_ready: type('string[]').describe(''),
        image_syncing: type('string[]').describe(''),
        pools: type(
          type({
            health: type('string').describe('pool health'),
            health_color: type('string').describe(''),
            mirror_mode: type('string').describe('status'),
            name: type('string').describe('Pool name'),
            peer_uuids: type('string[]').describe(''),
          }),
        )
          .array()
          .describe('Pools'),
      }).describe(''),
      site_name: type('string').describe('site name'),
      status: type('number.integer').describe(''),
    })['~standard'],
  },
})

export const getApiBlockMirroringPoolNameImageNameSummaryHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string', image_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockPoolPoolNameGroupHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  query: { '~standard': type({ 'namespace?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'group?': type('string').describe('group name'),
        'num_images?': type('number.integer').describe(''),
      }),
    ).array()['~standard'],
  },
})

export const postApiBlockPoolPoolNameGroupHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('Name for the new group'),
      'namespace?': type('string').describe(
        'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockPoolPoolNameGroupGroupNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string', group_name: 'string' })['~standard'] },
  query: { '~standard': type({ 'namespace?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      images: type(type({}))
        .array()
        .describe('List of images in the group with their pool, namespace, and name'),
    })['~standard'],
  },
})

export const putApiBlockPoolPoolNameGroupGroupNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string', group_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'namespace?': type('string').describe(
        'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      ),
      new_name: type('string').describe('New name for the group'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiBlockPoolPoolNameGroupGroupNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string', group_name: 'string' })['~standard'] },
  query: { '~standard': type({ 'namespace?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiBlockPoolPoolNameGroupGroupNameImageHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string', group_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      image_name: type('string').describe('Name of the image to add to the group'),
      'namespace?': type('string').describe(
        'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiBlockPoolPoolNameGroupGroupNameImageHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string', group_name: 'string' })['~standard'] },
  query: { '~standard': type({ image_name: 'string', 'namespace?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockPoolPoolNameGroupGroupNameSnapHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string', group_name: 'string' })['~standard'] },
  query: { '~standard': type({ 'namespace?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'id?': type('string').describe('snapshot id'),
        'name?': type('string').describe('snapshot name'),
        'namespace_type?': type('number.integer').describe('namespace type'),
        'state?': type('number.integer').describe('snapshot state'),
      }),
    ).array()['~standard'],
  },
})

export const postApiBlockPoolPoolNameGroupGroupNameSnapHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string', group_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'flags?': type('number.integer').describe('Snapshot creation flags (optional)'),
      'namespace?': type('string').describe(
        'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      ),
      snapshot_name: type('string').describe('Name for the new snapshot'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameHandler = defineHandler({
  param: {
    '~standard': type({ pool_name: 'string', group_name: 'string', snapshot_name: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'namespace?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: type('string').describe('snapshot id'),
      image_snap_name: type('string').describe('image snapshot name'),
      image_snaps: type(type({})).array().describe('image snapshots'),
      name: type('string').describe('snapshot name'),
      namespace_type: type('number.integer').describe('namespace type'),
      state: type('number.integer').describe('snapshot state'),
    })['~standard'],
  },
})

export const putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameHandler = defineHandler({
  param: {
    '~standard': type({ pool_name: 'string', group_name: 'string', snapshot_name: 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'namespace?': type('string').describe(
        'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      ),
      'new_snap_name?': type('string').describe('New name for the snapshot'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameHandler = defineHandler({
  param: {
    '~standard': type({ pool_name: 'string', group_name: 'string', snapshot_name: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'namespace?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackHandler = defineHandler({
  param: {
    '~standard': type({ pool_name: 'string', group_name: 'string', snapshot_name: 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'namespace?': type('string').describe(
        'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiBlockPoolPoolNameNamespaceHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiBlockPoolPoolNameNamespaceHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  json: { '~standard': type({ namespace: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiBlockPoolPoolNameNamespaceNamespaceHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string', namespace: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsHandler = defineHandler({
  json: {
    '~standard': type({
      'data_pool?': 'string',
      'metadata_pool?': 'string',
      name: 'string',
      service_spec: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiCephfsAuthHandler = defineHandler({
  json: {
    '~standard': type({
      caps: type('string').describe('Path and given capabilities'),
      client_id: type('string').describe('Cephx user ID'),
      fs_name: type('string').describe('File system name'),
      root_squash: type('string').describe('File System Identifier'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsMirrorHandler = defineHandler({
  json: {
    '~standard': type({
      fs_name: type('string').describe('File system name'),
      token: type('string').describe('Bootstrap token'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsMirrorDaemonStatusHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'daemon_id?': type('number.integer').describe('Daemon ID'),
        'filesystems?': type(
          type({
            directory_count: type('number.integer').describe('Directory count'),
            filesystem_id: type('number.integer').describe('Filesystem ID'),
            name: type('string').describe('Filesystem name'),
            peers: type(
              type({
                remote: type({
                  client_name: type('string').describe('Ceph client name'),
                  cluster_name: type('string').describe('Remote site name'),
                  fs_name: type('string').describe('Remote filesystem name'),
                }).describe('Remote peer information'),
                stats: type({
                  failure_count: type('number.integer').describe('Number of sync failures'),
                  recovery_count: type('number.integer').describe('Number of peer recoveries'),
                }).describe('Peer statistics'),
                uuid: type('string').describe('Peer UUID'),
              }),
            )
              .array()
              .describe('List of peer objects'),
          }),
        )
          .array()
          .describe('List of filesystems on daemon'),
      }),
    ).array()['~standard'],
  },
})

export const postApiCephfsMirrorDirectoryHandler = defineHandler({
  json: {
    '~standard': type({
      fs_name: type('string').describe('File system name'),
      path: type('string').describe('Directory path to mirror'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiCephfsMirrorDirectoryHandler = defineHandler({
  query: { '~standard': type({ fs_name: 'string', path: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsMirrorDirectoryFsNameHandler = defineHandler({
  param: { '~standard': type({ fs_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsMirrorDisableHandler = defineHandler({
  json: {
    '~standard': type({ fs_name: type('string').describe('File system name') })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsMirrorEnableHandler = defineHandler({
  json: {
    '~standard': type({ fs_name: type('string').describe('File system name') })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsMirrorTokenHandler = defineHandler({
  json: {
    '~standard': type({
      client_name: type('string').describe("Client entity's name"),
      fs_name: type('string').describe('File system name'),
      site_name: type('string').describe('Site name'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsMirrorFsNameHandler = defineHandler({
  param: { '~standard': type({ fs_name: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'uuid?': type({
          client_name: type('string').describe('Ceph client name'),
          fs_name: type('string').describe('File system name'),
          site_name: type('string').describe('Remote site name'),
        }).describe('Peer ID'),
      }),
    ).array()['~standard'],
  },
})

export const getApiCephfsMirrorFsNameCheckpointHandler = defineHandler({
  param: { '~standard': type({ fs_name: 'string' })['~standard'] },
  query: { '~standard': type({ path: 'string' })['~standard'] },
  response: {
    '~standard': type({
      checkpoints: type(
        type({
          created_at: type('string').describe('Checkpoint creation time'),
          error_msg: type('string').describe('Checkpoint error message'),
          snap_id: type('number.integer').describe('Snapshot ID'),
          snap_name: type('string').describe('Snapshot name'),
          status: type('string').describe('Checkpoint status'),
          updated_at: type('string').describe('Checkpoint last update time'),
        }),
      )
        .array()
        .describe('Checkpoints for the directory'),
      dir_root: type('string').describe('Mirrored directory path'),
    })['~standard'],
  },
})

export const postApiCephfsMirrorFsNameCheckpointHandler = defineHandler({
  param: { '~standard': type({ fs_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      path: type('string').describe('Mirrored directory path'),
      snap_name: type('string').describe('Snapshot name'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiCephfsMirrorFsNameCheckpointHandler = defineHandler({
  param: { '~standard': type({ fs_name: 'string' })['~standard'] },
  query: { '~standard': type({ path: 'string', snap_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsMirrorFsNameCheckpointNowHandler = defineHandler({
  param: { '~standard': type({ fs_name: 'string' })['~standard'] },
  json: {
    '~standard': type({ path: type('string').describe('Mirrored directory path') })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsMirrorFsNameStatusHandler = defineHandler({
  param: { '~standard': type({ fs_name: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string', 'peer_id?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      metrics: type({
        '/dir_path': type({
          peer: type({
            peer_uuid: type({
              current_syncing_snap: type({
                avg_read_throughput_bytes: type('string').describe('Average read throughput'),
                avg_write_throughput_bytes: type('string').describe('Average write throughput'),
                bytes: type({
                  sync_bytes: type('string').describe('Bytes synced so far'),
                  sync_percent: type('string').describe('Sync completion percentage'),
                  total_bytes: type('string').describe('Total bytes to sync'),
                }).describe('Byte sync progress'),
                crawl: type({
                  duration: type('string').describe('Phase duration'),
                  state: type('string').describe(
                    'Phase state, e.g. completed, in-progress, or waiting',
                  ),
                }).describe('Directory crawl progress'),
                datasync_queue_wait: type({
                  duration: type('string').describe('Phase duration'),
                  state: type('string').describe(
                    'Phase state, e.g. completed, in-progress, or waiting',
                  ),
                }).describe('Data sync queue wait progress'),
                eta: type('string').describe('Estimated time remaining for the current sync'),
                files: type({
                  sync_files: type('string').describe('Files synced so far'),
                  sync_percent: type('string').describe('Sync completion percentage'),
                  total_files: type('string').describe('Total files to sync'),
                }).describe('File sync progress'),
                id: type('number.integer').describe('Snapshot ID'),
                name: type('string').describe('Snapshot name'),
                'sync-mode': type('string').describe('Snapshot sync mode: full or delta'),
              }).describe('Snapshot currently being synchronized'),
              failure_reason: type('string').describe(
                'Last sync failure reason when state is failed',
              ),
              last_synced_snap: type({
                crawl_duration: type('string').describe('Time taken to scan directory'),
                datasync_queue_wait_duration: type('string').describe('Time in data sync queue'),
                id: type('number.integer').describe('Snapshot ID'),
                name: type('string').describe('Snapshot name'),
                sync_bytes: type('string').describe('Bytes synced for the snapshot'),
                sync_duration: type('string').describe('Snapshot sync duration'),
                sync_files: type('number.integer').describe(
                  'Number of files synced for the snapshot',
                ),
                sync_time_stamp: type('string').describe(
                  'Wall-clock time when the snapshot sync finished',
                ),
              }).describe('Last successfully synchronized snapshot'),
              metrics_updated_at: type('number').describe(
                'Wall-clock time when metrics were last updated',
              ),
              snaps_deleted: type('number.integer').describe(
                'Total number of snapshots deleted on the peer',
              ),
              snaps_renamed: type('number.integer').describe(
                'Total number of snapshots renamed on the peer',
              ),
              snaps_synced: type('number.integer').describe(
                'Total number of snapshots synchronized',
              ),
              state: type('string').describe('Mirror sync state: idle, syncing, stale, or failed'),
            }).describe('Sync statistics keyed by peer UUID'),
          }).describe('Peer sync statistics for the mirrored directory'),
        }).describe('Mirror directory metrics keyed by absolute path'),
      }).describe('Snapshot mirror sync metrics grouped by mirrored directory path'),
    })['~standard'],
  },
})

export const deleteApiCephfsMirrorFsNamePeerUuidHandler = defineHandler({
  param: { '~standard': type({ fs_name: 'string', peer_uuid: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiCephfsRemoveNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiCephfsRenameHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').describe('Existing FS Name'),
      new_name: type('string').describe('New FS Name'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsSnapshotScheduleHandler = defineHandler({
  json: {
    '~standard': type({
      fs: 'string',
      'group?': 'string',
      path: 'string',
      'retention_policy?': 'string',
      snap_schedule: 'string',
      start: 'string',
      'subvol?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsSnapshotScheduleFsHandler = defineHandler({
  param: { '~standard': type({ fs: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'path?': 'string',
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiCephfsSnapshotScheduleFsPathHandler = defineHandler({
  param: { '~standard': type({ fs: 'string', path: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'group?': 'string',
      'retention_to_add?': 'string',
      'retention_to_remove?': 'string',
      'subvol?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsSnapshotScheduleFsPathActivateHandler = defineHandler({
  param: { '~standard': type({ fs: 'string', path: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'group?': 'string',
      schedule: 'string',
      start: 'string',
      'subvol?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsSnapshotScheduleFsPathDeactivateHandler = defineHandler({
  param: { '~standard': type({ fs: 'string', path: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'group?': 'string',
      schedule: 'string',
      start: 'string',
      'subvol?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotHandler = defineHandler({
  param: { '~standard': type({ fs: 'string', path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      schedule: 'string',
      start: 'string',
      'retention_policy?': 'string',
      'subvol?': 'string',
      'group?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsSubvolumeHandler = defineHandler({
  json: { '~standard': type({ subvol_name: 'string', vol_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsSubvolumeGroupHandler = defineHandler({
  json: { '~standard': type({ group_name: 'string', vol_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsSubvolumeGroupVolNameHandler = defineHandler({
  param: { '~standard': type({ vol_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiCephfsSubvolumeGroupVolNameHandler = defineHandler({
  param: { '~standard': type({ vol_name: 'string' })['~standard'] },
  json: { '~standard': type({ group_name: 'string', size: 'number.integer' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiCephfsSubvolumeGroupVolNameHandler = defineHandler({
  param: { '~standard': type({ vol_name: 'string' })['~standard'] },
  query: { '~standard': type({ group_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsSubvolumeGroupVolNameInfoHandler = defineHandler({
  param: { '~standard': type({ vol_name: 'string' })['~standard'] },
  query: { '~standard': type({ group_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsSubvolumeSnapshotHandler = defineHandler({
  json: {
    '~standard': type({
      'group_name?': 'string',
      snap_name: 'string',
      subvol_name: 'string',
      vol_name: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsSubvolumeSnapshotCloneHandler = defineHandler({
  json: {
    '~standard': type({
      clone_name: 'string',
      'group_name?': 'string',
      snap_name: 'string',
      subvol_name: 'string',
      'target_group_name?': 'string',
      vol_name: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsSubvolumeSnapshotVolNameSubvolNameHandler = defineHandler({
  param: { '~standard': type({ vol_name: 'string', subvol_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'group_name?': 'string',
      'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiCephfsSubvolumeSnapshotVolNameSubvolNameHandler = defineHandler({
  param: { '~standard': type({ vol_name: 'string', subvol_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      snap_name: 'string',
      'group_name?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoHandler = defineHandler({
  param: { '~standard': type({ vol_name: 'string', subvol_name: 'string' })['~standard'] },
  query: { '~standard': type({ snap_name: 'string', 'group_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsSubvolumeVolNameHandler = defineHandler({
  param: { '~standard': type({ vol_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'group_name?': 'string',
      'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiCephfsSubvolumeVolNameHandler = defineHandler({
  param: { '~standard': type({ vol_name: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'group_name?': 'string', size: 'number.integer', subvol_name: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiCephfsSubvolumeVolNameHandler = defineHandler({
  param: { '~standard': type({ vol_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      subvol_name: 'string',
      'group_name?': 'string',
      'retain_snapshots?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsSubvolumeVolNameExistsHandler = defineHandler({
  param: { '~standard': type({ vol_name: 'string' })['~standard'] },
  query: { '~standard': type({ 'group_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsSubvolumeVolNameInfoHandler = defineHandler({
  param: { '~standard': type({ vol_name: 'string' })['~standard'] },
  query: { '~standard': type({ subvol_name: 'string', 'group_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsSubvolumeVolNameSnapshotVisibilityHandler = defineHandler({
  param: { '~standard': type({ vol_name: 'string' })['~standard'] },
  query: { '~standard': type({ subvol_name: 'string', 'group_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiCephfsSubvolumeVolNameSnapshotVisibilityHandler = defineHandler({
  param: { '~standard': type({ vol_name: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'group_name?': 'string', subvol_name: 'string', value: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsFsIdHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiCephfsFsIdClientClientIdHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string', client_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsFsIdClientsHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsFsIdGetRootDirectoryHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsFsIdLsDirHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'path?': 'string',
      'depth?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsFsIdMdsCountersHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'counters?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsFsIdQuotaHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  query: { '~standard': type({ path: 'string' })['~standard'] },
  response: {
    '~standard': type({
      max_bytes: type('number.integer').describe(''),
      max_files: type('number.integer').describe(''),
    })['~standard'],
  },
})

export const putApiCephfsFsIdQuotaHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'max_bytes?': 'string', 'max_files?': 'string', path: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiCephfsFsIdRenamePathHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  json: { '~standard': type({ dst_path: 'string', src_path: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsFsIdSnapshotHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  json: { '~standard': type({ 'name?': 'string', path: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiCephfsFsIdSnapshotHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  query: { '~standard': type({ path: 'string', name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCephfsFsIdStatfsHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  query: { '~standard': type({ path: 'string' })['~standard'] },
  response: {
    '~standard': type({
      bytes: type('number.integer').describe(''),
      files: type('number.integer').describe(''),
      subdirs: type('number.integer').describe(''),
    })['~standard'],
  },
})

export const postApiCephfsFsIdTreeHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  json: { '~standard': type({ path: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiCephfsFsIdTreeHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  query: { '~standard': type({ path: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiCephfsFsIdUnlinkHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  query: { '~standard': type({ path: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCephfsFsIdWriteToFileHandler = defineHandler({
  param: { '~standard': type({ fs_id: 'string' })['~standard'] },
  json: { '~standard': type({ buf: 'string', path: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiClusterHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const putApiClusterHandler = defineHandler({
  json: { '~standard': type({ status: type('string').describe('Cluster Status') })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiClusterUpgradeHandler = defineHandler({
  query: {
    '~standard': type({
      'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'image?': 'string',
      'show_all_versions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiClusterUpgradePauseHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const putApiClusterUpgradeResumeHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postApiClusterUpgradeStartHandler = defineHandler({
  json: {
    '~standard': type({
      'daemon_types?': 'string',
      'host_placement?': 'string',
      'image?': 'string',
      'limit?': 'string',
      'services?': 'string',
      'version?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiClusterUpgradeStatusHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const putApiClusterUpgradeStopHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiClusterUserHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const putApiClusterUserHandler = defineHandler({
  json: {
    '~standard': type({
      'capabilities?': type(
        type({
          cap: type('string').describe('Capability to edit; eg. allow *'),
          entity: type('string').describe('Entity to edit'),
        }),
      )
        .array()
        .describe('List of updated capabilities to user_entity'),
      'user_entity?': type('string').describe('Entity to edit'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiClusterUserHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiClusterUserExportHandler = defineHandler({
  json: {
    '~standard': type({ entities: type('string[]').describe('List of entities to export') })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiClusterUserUserEntitiesHandler = defineHandler({
  param: { '~standard': type({ user_entities: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiClusterConfHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const putApiClusterConfHandler = defineHandler({
  json: { '~standard': type({ options: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiClusterConfHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiClusterConfFilterHandler = defineHandler({
  query: { '~standard': type({ 'names?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'can_update_at_runtime?': type('boolean').describe('Check if can update at runtime'),
        'daemon_default?': type('string').describe('Daemon specific default value'),
        'default?': type('string').describe('Default value for the config option'),
        'desc?': type('string').describe('Description of the configuration'),
        'enum_values?': type('string[]').describe('List of enums allowed'),
        'flags?': type('string[]').describe('List of flags associated'),
        'level?': type('string').describe('Config option level'),
        'long_desc?': type('string').describe('Elaborated description'),
        'max?': type('string').describe('Maximum value'),
        'min?': type('string').describe('Minimum value'),
        'name?': type('string').describe('Name of the config option'),
        'see_also?': type('string[]').describe('Related config options'),
        'services?': type('string[]').describe('Services associated with the config option'),
        'tags?': type('string[]').describe('Tags associated with the cluster'),
        'type?': type('string').describe('Config option type'),
      }),
    ).array()['~standard'],
  },
})

export const getApiClusterConfNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiClusterConfNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ section: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCrushRuleHandler = defineHandler({
  response: {
    '~standard': type({
      max_size: type('number.integer').describe('Maximum size of Rule'),
      min_size: type('number.integer').describe('Minimum size of Rule'),
      rule_id: type('number.integer').describe('Rule ID'),
      rule_name: type('string').describe('Rule Name'),
      ruleset: type('number.integer').describe('RuleSet related to the rule'),
      steps: type(type({})).array().describe('Steps included in the rule'),
      type: type('number.integer').describe('Type of Rule'),
    })['~standard'],
  },
})

export const postApiCrushRuleHandler = defineHandler({
  json: {
    '~standard': type({
      'device_class?': 'string',
      failure_domain: 'string',
      name: 'string',
      'pool_type?': 'string',
      'profile?': 'string',
      'root?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiCrushRuleNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiCrushRuleNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiDaemonHandler = defineHandler({
  query: { '~standard': type({ 'daemon_types?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiDaemonDaemonNameHandler = defineHandler({
  param: { '~standard': type({ daemon_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'action?': 'string',
      'container_image?': 'string',
      'force?': type('boolean').describe(
        'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiErasureCodeProfileHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'crush-failure-domain?': type('string').describe(''),
        'k?': type('number.integer').describe('Number of data chunks'),
        'm?': type('number.integer').describe('Number of coding chunks'),
        'name?': type('string').describe('Name of the profile'),
        'plugin?': type('string').describe('Plugin Info'),
        'technique?': type('string').describe(''),
      }),
    ).array()['~standard'],
  },
})

export const postApiErasureCodeProfileHandler = defineHandler({
  json: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiErasureCodeProfileNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiErasureCodeProfileNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiFeatureTogglesHandler = defineHandler({
  response: {
    '~standard': type({
      cephfs: type('boolean').describe(''),
      iscsi: type('boolean').describe(''),
      mirroring: type('boolean').describe(''),
      nfs: type('boolean').describe(''),
      rbd: type('boolean').describe(''),
      rgw: type('boolean').describe(''),
    })['~standard'],
  },
})

export const getApiFeedbackHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postApiFeedbackHandler = defineHandler({
  json: {
    '~standard': type({
      'api_key?': 'string',
      description: 'string',
      project: 'string',
      subject: 'string',
      tracker: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiFeedbackApiKeyHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postApiFeedbackApiKeyHandler = defineHandler({
  json: { '~standard': type({ api_key: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiFeedbackApiKeyHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postApiGrafanaDashboardsHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiGrafanaUrlHandler = defineHandler({
  response: {
    '~standard': type({ instance: type('string').describe('grafana instance') })['~standard'],
  },
})

export const getApiGrafanaValidationParamsHandler = defineHandler({
  param: { '~standard': type({ params: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiHardwareCompressionHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiHardwareHostsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'compression?': type({
          compression_ratio: type('number').describe('Logical / physical bytes used'),
          efficiency_percent: type('number').describe('Space saved, in percent'),
          fcm_drive_count: type('number.integer').describe('Number of FCM drives'),
          log_util_percent: type('number').describe('Logical space used, in percent'),
          phy_util_percent: type('number').describe('Physical space used, in percent'),
          savings_bytes: type('number.integer').describe('Logical minus physical bytes used'),
        }).describe(
          'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
        ),
        'firmware?': type(type({})).array().describe('Installed firmware: name -> version'),
        'health?': type('string').describe('Worst health of the categories that have components'),
        'hostname?': type('string').describe('Host name'),
        'sn?': type('string').describe('Serial number'),
        'status?': type({
          fans: type({
            components: type(
              type({
                chassis_id: type('string').describe('Chassis id'),
                health: type('string').describe('OK, Unknown, Warning or Critical'),
                id: type('string').describe('Component id'),
                state: type('string').describe('Redfish state, e.g. Enabled'),
              }),
            )
              .array()
              .describe('Components; each also carries the fields its category reports'),
            critical: type('number.integer').describe('Components with health Critical'),
            health: type('string').describe(
              'Worst health of the components: OK, Unknown, Warning or Critical',
            ),
            ok: type('number.integer').describe('Components with health OK'),
            total: type('number.integer').describe('Number of components'),
            unknown: type('number.integer').describe('Components whose health is not reported'),
            warning: type('number.integer').describe('Components with health Warning'),
          }).describe('fans components'),
          memory: type({
            components: type(
              type({
                chassis_id: type('string').describe('Chassis id'),
                health: type('string').describe('OK, Unknown, Warning or Critical'),
                id: type('string').describe('Component id'),
                state: type('string').describe('Redfish state, e.g. Enabled'),
              }),
            )
              .array()
              .describe('Components; each also carries the fields its category reports'),
            critical: type('number.integer').describe('Components with health Critical'),
            health: type('string').describe(
              'Worst health of the components: OK, Unknown, Warning or Critical',
            ),
            ok: type('number.integer').describe('Components with health OK'),
            total: type('number.integer').describe('Number of components'),
            unknown: type('number.integer').describe('Components whose health is not reported'),
            warning: type('number.integer').describe('Components with health Warning'),
          }).describe('memory components'),
          network: type({
            components: type(
              type({
                chassis_id: type('string').describe('Chassis id'),
                health: type('string').describe('OK, Unknown, Warning or Critical'),
                id: type('string').describe('Component id'),
                state: type('string').describe('Redfish state, e.g. Enabled'),
              }),
            )
              .array()
              .describe('Components; each also carries the fields its category reports'),
            critical: type('number.integer').describe('Components with health Critical'),
            health: type('string').describe(
              'Worst health of the components: OK, Unknown, Warning or Critical',
            ),
            ok: type('number.integer').describe('Components with health OK'),
            total: type('number.integer').describe('Number of components'),
            unknown: type('number.integer').describe('Components whose health is not reported'),
            warning: type('number.integer').describe('Components with health Warning'),
          }).describe('network components'),
          power: type({
            components: type(
              type({
                chassis_id: type('string').describe('Chassis id'),
                health: type('string').describe('OK, Unknown, Warning or Critical'),
                id: type('string').describe('Component id'),
                state: type('string').describe('Redfish state, e.g. Enabled'),
              }),
            )
              .array()
              .describe('Components; each also carries the fields its category reports'),
            critical: type('number.integer').describe('Components with health Critical'),
            health: type('string').describe(
              'Worst health of the components: OK, Unknown, Warning or Critical',
            ),
            ok: type('number.integer').describe('Components with health OK'),
            total: type('number.integer').describe('Number of components'),
            unknown: type('number.integer').describe('Components whose health is not reported'),
            warning: type('number.integer').describe('Components with health Warning'),
          }).describe('power components'),
          processors: type({
            components: type(
              type({
                chassis_id: type('string').describe('Chassis id'),
                health: type('string').describe('OK, Unknown, Warning or Critical'),
                id: type('string').describe('Component id'),
                state: type('string').describe('Redfish state, e.g. Enabled'),
              }),
            )
              .array()
              .describe('Components; each also carries the fields its category reports'),
            critical: type('number.integer').describe('Components with health Critical'),
            health: type('string').describe(
              'Worst health of the components: OK, Unknown, Warning or Critical',
            ),
            ok: type('number.integer').describe('Components with health OK'),
            total: type('number.integer').describe('Number of components'),
            unknown: type('number.integer').describe('Components whose health is not reported'),
            warning: type('number.integer').describe('Components with health Warning'),
          }).describe('processors components'),
          storage: type({
            components: type(
              type({
                chassis_id: type('string').describe('Chassis id'),
                health: type('string').describe('OK, Unknown, Warning or Critical'),
                id: type('string').describe('Component id'),
                state: type('string').describe('Redfish state, e.g. Enabled'),
              }),
            )
              .array()
              .describe('Components; each also carries the fields its category reports'),
            critical: type('number.integer').describe('Components with health Critical'),
            health: type('string').describe(
              'Worst health of the components: OK, Unknown, Warning or Critical',
            ),
            ok: type('number.integer').describe('Components with health OK'),
            total: type('number.integer').describe('Number of components'),
            unknown: type('number.integer').describe('Components whose health is not reported'),
            warning: type('number.integer').describe('Components with health Warning'),
          }).describe('storage components'),
          temperatures: type({
            components: type(
              type({
                chassis_id: type('string').describe('Chassis id'),
                health: type('string').describe('OK, Unknown, Warning or Critical'),
                id: type('string').describe('Component id'),
                state: type('string').describe('Redfish state, e.g. Enabled'),
              }),
            )
              .array()
              .describe('Components; each also carries the fields its category reports'),
            critical: type('number.integer').describe('Components with health Critical'),
            health: type('string').describe(
              'Worst health of the components: OK, Unknown, Warning or Critical',
            ),
            ok: type('number.integer').describe('Components with health OK'),
            total: type('number.integer').describe('Number of components'),
            unknown: type('number.integer').describe('Components whose health is not reported'),
            warning: type('number.integer').describe('Components with health Warning'),
          }).describe('temperatures components'),
        }).describe('Hardware per category'),
      }),
    ).array()['~standard'],
  },
})

export const getApiHardwareHostsHostnameHandler = defineHandler({
  param: { '~standard': type({ hostname: 'string' })['~standard'] },
  response: {
    '~standard': type({
      compression: type({
        compression_ratio: type('number').describe('Logical / physical bytes used'),
        efficiency_percent: type('number').describe('Space saved, in percent'),
        fcm_drive_count: type('number.integer').describe('Number of FCM drives'),
        log_util_percent: type('number').describe('Logical space used, in percent'),
        phy_util_percent: type('number').describe('Physical space used, in percent'),
        savings_bytes: type('number.integer').describe('Logical minus physical bytes used'),
      }).describe(
        'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
      ),
      firmware: type(type({})).array().describe('Installed firmware: name -> version'),
      health: type('string').describe('Worst health of the categories that have components'),
      hostname: type('string').describe('Host name'),
      sn: type('string').describe('Serial number'),
      status: type({
        fans: type({
          components: type(
            type({
              chassis_id: type('string').describe('Chassis id'),
              health: type('string').describe('OK, Unknown, Warning or Critical'),
              id: type('string').describe('Component id'),
              state: type('string').describe('Redfish state, e.g. Enabled'),
            }),
          )
            .array()
            .describe('Components; each also carries the fields its category reports'),
          critical: type('number.integer').describe('Components with health Critical'),
          health: type('string').describe(
            'Worst health of the components: OK, Unknown, Warning or Critical',
          ),
          ok: type('number.integer').describe('Components with health OK'),
          total: type('number.integer').describe('Number of components'),
          unknown: type('number.integer').describe('Components whose health is not reported'),
          warning: type('number.integer').describe('Components with health Warning'),
        }).describe('fans components'),
        memory: type({
          components: type(
            type({
              chassis_id: type('string').describe('Chassis id'),
              health: type('string').describe('OK, Unknown, Warning or Critical'),
              id: type('string').describe('Component id'),
              state: type('string').describe('Redfish state, e.g. Enabled'),
            }),
          )
            .array()
            .describe('Components; each also carries the fields its category reports'),
          critical: type('number.integer').describe('Components with health Critical'),
          health: type('string').describe(
            'Worst health of the components: OK, Unknown, Warning or Critical',
          ),
          ok: type('number.integer').describe('Components with health OK'),
          total: type('number.integer').describe('Number of components'),
          unknown: type('number.integer').describe('Components whose health is not reported'),
          warning: type('number.integer').describe('Components with health Warning'),
        }).describe('memory components'),
        network: type({
          components: type(
            type({
              chassis_id: type('string').describe('Chassis id'),
              health: type('string').describe('OK, Unknown, Warning or Critical'),
              id: type('string').describe('Component id'),
              state: type('string').describe('Redfish state, e.g. Enabled'),
            }),
          )
            .array()
            .describe('Components; each also carries the fields its category reports'),
          critical: type('number.integer').describe('Components with health Critical'),
          health: type('string').describe(
            'Worst health of the components: OK, Unknown, Warning or Critical',
          ),
          ok: type('number.integer').describe('Components with health OK'),
          total: type('number.integer').describe('Number of components'),
          unknown: type('number.integer').describe('Components whose health is not reported'),
          warning: type('number.integer').describe('Components with health Warning'),
        }).describe('network components'),
        power: type({
          components: type(
            type({
              chassis_id: type('string').describe('Chassis id'),
              health: type('string').describe('OK, Unknown, Warning or Critical'),
              id: type('string').describe('Component id'),
              state: type('string').describe('Redfish state, e.g. Enabled'),
            }),
          )
            .array()
            .describe('Components; each also carries the fields its category reports'),
          critical: type('number.integer').describe('Components with health Critical'),
          health: type('string').describe(
            'Worst health of the components: OK, Unknown, Warning or Critical',
          ),
          ok: type('number.integer').describe('Components with health OK'),
          total: type('number.integer').describe('Number of components'),
          unknown: type('number.integer').describe('Components whose health is not reported'),
          warning: type('number.integer').describe('Components with health Warning'),
        }).describe('power components'),
        processors: type({
          components: type(
            type({
              chassis_id: type('string').describe('Chassis id'),
              health: type('string').describe('OK, Unknown, Warning or Critical'),
              id: type('string').describe('Component id'),
              state: type('string').describe('Redfish state, e.g. Enabled'),
            }),
          )
            .array()
            .describe('Components; each also carries the fields its category reports'),
          critical: type('number.integer').describe('Components with health Critical'),
          health: type('string').describe(
            'Worst health of the components: OK, Unknown, Warning or Critical',
          ),
          ok: type('number.integer').describe('Components with health OK'),
          total: type('number.integer').describe('Number of components'),
          unknown: type('number.integer').describe('Components whose health is not reported'),
          warning: type('number.integer').describe('Components with health Warning'),
        }).describe('processors components'),
        storage: type({
          components: type(
            type({
              chassis_id: type('string').describe('Chassis id'),
              health: type('string').describe('OK, Unknown, Warning or Critical'),
              id: type('string').describe('Component id'),
              state: type('string').describe('Redfish state, e.g. Enabled'),
            }),
          )
            .array()
            .describe('Components; each also carries the fields its category reports'),
          critical: type('number.integer').describe('Components with health Critical'),
          health: type('string').describe(
            'Worst health of the components: OK, Unknown, Warning or Critical',
          ),
          ok: type('number.integer').describe('Components with health OK'),
          total: type('number.integer').describe('Number of components'),
          unknown: type('number.integer').describe('Components whose health is not reported'),
          warning: type('number.integer').describe('Components with health Warning'),
        }).describe('storage components'),
        temperatures: type({
          components: type(
            type({
              chassis_id: type('string').describe('Chassis id'),
              health: type('string').describe('OK, Unknown, Warning or Critical'),
              id: type('string').describe('Component id'),
              state: type('string').describe('Redfish state, e.g. Enabled'),
            }),
          )
            .array()
            .describe('Components; each also carries the fields its category reports'),
          critical: type('number.integer').describe('Components with health Critical'),
          health: type('string').describe(
            'Worst health of the components: OK, Unknown, Warning or Critical',
          ),
          ok: type('number.integer').describe('Components with health OK'),
          total: type('number.integer').describe('Number of components'),
          unknown: type('number.integer').describe('Components whose health is not reported'),
          warning: type('number.integer').describe('Components with health Warning'),
        }).describe('temperatures components'),
      }).describe('Hardware per category'),
    })['~standard'],
  },
})

export const getApiHardwareSummaryHandler = defineHandler({
  query: { '~standard': type({ 'categories?': 'string', 'hostname?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiHealthFullHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiHealthGetClusterCapacityHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiHealthGetClusterFsidHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiHealthGetTelemetryStatusHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiHealthMinimalHandler = defineHandler({
  response: {
    '~standard': type({
      client_perf: type({
        read_bytes_sec: type('number.integer').describe(''),
        read_op_per_sec: type('number.integer').describe(''),
        recovering_bytes_per_sec: type('number.integer').describe(''),
        write_bytes_sec: type('number.integer').describe(''),
        write_op_per_sec: type('number.integer').describe(''),
      }).describe(''),
      df: type({
        stats: type({
          total_avail_bytes: type('number.integer').describe(''),
          total_bytes: type('number.integer').describe(''),
          total_used_raw_bytes: type('number.integer').describe(''),
        }).describe(''),
      }).describe(''),
      fs_map: type({
        filesystems: type(
          type({
            mdsmap: type({
              balancer: type('string').describe(''),
              btime: type('string').describe(''),
              compat: type({
                compat: type('string').describe(''),
                incompat: type('string').describe(''),
                ro_compat: type('string').describe(''),
              }).describe(''),
              created: type('string').describe(''),
              damaged: type('number.integer[]').describe(''),
              data_pools: type('number.integer[]').describe(''),
              enabled: type('boolean').describe(''),
              epoch: type('number.integer').describe(''),
              ever_allowed_features: type('number.integer').describe(''),
              explicitly_allowed_features: type('number.integer').describe(''),
              failed: type('number.integer[]').describe(''),
              flags: type('number.integer').describe(''),
              fs_name: type('string').describe(''),
              in: type('number.integer[]').describe(''),
              info: type('string').describe(''),
              last_failure: type('number.integer').describe(''),
              last_failure_osd_epoch: type('number.integer').describe(''),
              max_file_size: type('number.integer').describe(''),
              max_mds: type('number.integer').describe(''),
              metadata_pool: type('number.integer').describe(''),
              modified: type('string').describe(''),
              required_client_features: type('string').describe(''),
              root: type('number.integer').describe(''),
              session_autoclose: type('number.integer').describe(''),
              session_timeout: type('number.integer').describe(''),
              standby_count_wanted: type('number.integer').describe(''),
              stopped: type('number.integer[]').describe(''),
              tableserver: type('number.integer').describe(''),
              up: type('string').describe(''),
            }).describe(''),
            standbys: type('string').describe(''),
          }),
        )
          .array()
          .describe(''),
      }).describe(''),
      health: type({
        checks: type('string').describe(''),
        mutes: type('string').describe(''),
        status: type('string').describe(''),
      }).describe(''),
      hosts: type('number.integer').describe(''),
      iscsi_daemons: type({
        down: type('number.integer').describe(''),
        up: type('number.integer').describe(''),
      }).describe(''),
      mgr_map: type({
        active_name: type('string').describe(''),
        standbys: type('string').describe(''),
      }).describe(''),
      mon_status: type({
        monmap: type({ mons: type('string').describe('') }).describe(''),
        quorum: type('number.integer[]').describe(''),
      }).describe(''),
      osd_map: type({
        osds: type(
          type({
            in: type('number.integer').describe(''),
            up: type('number.integer').describe(''),
          }),
        )
          .array()
          .describe(''),
      }).describe(''),
      pg_info: type({
        object_stats: type({
          num_object_copies: type('number.integer').describe(''),
          num_objects: type('number.integer').describe(''),
          num_objects_degraded: type('number.integer').describe(''),
          num_objects_misplaced: type('number.integer').describe(''),
          num_objects_unfound: type('number.integer').describe(''),
        }).describe(''),
        pgs_per_osd: type('number.integer').describe(''),
        statuses: type('string').describe(''),
      }).describe(''),
      pools: type('string').describe(''),
      rgw: type('number.integer').describe(''),
      scrub_status: type('string').describe(''),
    })['~standard'],
  },
})

export const getApiHealthSnapshotHandler = defineHandler({
  response: {
    '~standard': type({
      fsid: type('string').describe('Cluster filesystem ID'),
      fsmap: type({
        num_active: type('number.integer').describe('Number of active mds'),
        num_standbys: type('number.integer').describe('Standby MDS count'),
      }).describe('Filesystem map details'),
      health: type({
        checks: type({
          '<check_name>': type({
            muted: type('boolean').describe('Whether the check is muted'),
            severity: type('string').describe('Health severity level'),
            summary: type({
              count: type('number.integer').describe('Occurrence count'),
              message: type('string').describe('Human-readable summary'),
            }).describe('Summary details'),
          }).describe('Individual health check object'),
        }).describe('Health checks keyed by name'),
        mutes: type('string[]').describe('List of muted check names'),
        status: type('string').describe('Overall health status'),
      }).describe('Cluster health overview'),
      mgrmap: type({
        num_active: type('number.integer').describe('Number of active managers'),
        num_standbys: type('number.integer').describe('Standby manager count'),
      }).describe('Manager map details'),
      monmap: type({
        num_mons: type('number.integer').describe('Number of monitors'),
        quorum: type('number.integer[]').describe('List of monitors in quorum'),
      }).describe('Monitor map details'),
      num_hosts: type('number.integer').describe('Count of hosts'),
      num_hosts_available: type('number.integer').describe('Count of available hosts'),
      num_iscsi_gateways: type({
        down: type('number.integer').describe('Count of iSCSI gateways not running'),
        up: type('number.integer').describe('Count of iSCSI gateways running'),
      }).describe('Iscsi gateways status'),
      num_rgw_gateways: type('number.integer').describe('Count of RGW gateway daemons running'),
      osdmap: type({
        in: type('number.integer').describe('Number of OSDs in'),
        num_osds: type('number.integer').describe('Total OSD count'),
        up: type('number.integer').describe('Number of OSDs up'),
      }).describe('OSD map details'),
      pgmap: type({
        bytes_total: type('number.integer').describe('Total capacity in bytes'),
        bytes_used: type('number.integer').describe('Used capacity in bytes'),
        num_pgs: type('number.integer').describe('Total PG count'),
        num_pools: type('number.integer').describe('Number of pools'),
        pgs_by_state: type(
          type({
            count: type('number.integer').describe('Count of PGs in this state'),
            state_name: type('string').describe('Placement group state'),
          }),
        )
          .array()
          .describe('List of PG counts by state'),
        recovering_bytes_per_sec: type('number.integer').describe('Total recovery in bytes'),
      }).describe('Placement group map details'),
    })['~standard'],
  },
})

export const getApiHostHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      addr: type('string').describe('Host address'),
      ceph_version: type('string').describe('Ceph version'),
      hostname: type('string').describe('Hostname'),
      labels: type('string[]').describe('Labels related to the host'),
      service_instances: type(
        type({
          count: type('number.integer').describe('Number of instances of the service'),
          type: type('string').describe('type of service'),
        }),
      )
        .array()
        .describe('Service instances related to the host'),
      service_type: type('string').describe(''),
      services: type(
        type({
          id: type('string').describe('Service Id'),
          type: type('string').describe('type of service'),
        }),
      )
        .array()
        .describe('Services related to the host'),
      sources: type({
        ceph: type('boolean').describe(''),
        orchestrator: type('boolean').describe(''),
      }).describe('Host Sources'),
      status: type('string').describe(''),
    })['~standard'],
  },
})

export const postApiHostHandler = defineHandler({
  json: {
    '~standard': type({
      'addr?': type('string').describe('Network Address'),
      hostname: type('string').describe('Hostname'),
      'labels?': type('string[]').describe('Host Labels'),
      'status?': type('string').describe('Host Status'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiHostHostnameHandler = defineHandler({
  param: { '~standard': type({ hostname: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiHostHostnameHandler = defineHandler({
  param: { '~standard': type({ hostname: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'drain?': type('boolean').describe('Drain Host'),
      'force?': type('boolean').describe('Force Enter Maintenance'),
      'labels?': type('string[]').describe('Host Labels'),
      'maintenance?': type('boolean').describe('Enter/Exit Maintenance'),
      'update_labels?': type('boolean').describe('Update Labels'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiHostHostnameHandler = defineHandler({
  param: { '~standard': type({ hostname: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiHostHostnameDaemonsHandler = defineHandler({
  param: { '~standard': type({ hostname: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiHostHostnameDevicesHandler = defineHandler({
  param: { '~standard': type({ hostname: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiHostHostnameIdentifyDeviceHandler = defineHandler({
  param: { '~standard': type({ hostname: 'string' })['~standard'] },
  json: { '~standard': type({ device: 'string', duration: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiHostHostnameInventoryHandler = defineHandler({
  param: { '~standard': type({ hostname: 'string' })['~standard'] },
  query: { '~standard': type({ 'refresh?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      addr: type('string').describe('Host address'),
      devices: type(
        type({
          available: type('boolean').describe('If the device can be provisioned to an OSD'),
          device_id: type('string').describe("Device's udev ID"),
          human_readable_type: type('string').describe('Device type. ssd or hdd'),
          lsm_data: type({
            errors: type('string[]').describe(''),
            health: type('string').describe(''),
            ledSupport: type({
              FAILstatus: type('string').describe(''),
              FAILsupport: type('string').describe(''),
              IDENTstatus: type('string').describe(''),
              IDENTsupport: type('string').describe(''),
            }).describe(''),
            linkSpeed: type('string').describe(''),
            mediaType: type('string').describe(''),
            rpm: type('string').describe(''),
            serialNum: type('string').describe(''),
            transport: type('string').describe(''),
          }).describe(''),
          lvs: type(
            type({
              block_uuid: type('string').describe(''),
              cluster_fsid: type('string').describe(''),
              cluster_name: type('string').describe(''),
              name: type('string').describe(''),
              osd_fsid: type('string').describe(''),
              osd_id: type('string').describe(''),
              osdspec_affinity: type('string').describe(''),
              type: type('string').describe(''),
            }),
          )
            .array()
            .describe(''),
          osd_ids: type('number.integer[]').describe('Device OSD IDs'),
          path: type('string').describe('Device path'),
          rejected_reasons: type('string[]').describe(''),
          sys_api: type({
            human_readable_size: type('string').describe(''),
            locked: type('number.integer').describe(''),
            model: type('string').describe(''),
            nr_requests: type('string').describe(''),
            partitions: type({
              partition_name: type({
                holders: type('string[]').describe(''),
                human_readable_size: type('string').describe(''),
                sectors: type('string').describe(''),
                sectorsize: type('number.integer').describe(''),
                size: type('number.integer').describe(''),
                start: type('string').describe(''),
              }).describe(''),
            }).describe(''),
            path: type('string').describe(''),
            removable: type('string').describe(''),
            rev: type('string').describe(''),
            ro: type('string').describe(''),
            rotational: type('string').describe(''),
            sas_address: type('string').describe(''),
            sas_device_handle: type('string').describe(''),
            scheduler_mode: type('string').describe(''),
            sectors: type('number.integer').describe(''),
            sectorsize: type('string').describe(''),
            size: type('number.integer').describe(''),
            support_discard: type('string').describe(''),
            vendor: type('string').describe(''),
          }).describe(''),
        }),
      )
        .array()
        .describe('Host devices'),
      labels: type('string[]').describe('Host labels'),
      name: type('string').describe('Hostname'),
    })['~standard'],
  },
})

export const getApiHostHostnameSmartHandler = defineHandler({
  param: { '~standard': type({ hostname: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiIscsiDiscoveryauthHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'mutual_password?': type('string').describe(''),
        'mutual_user?': type('string').describe(''),
        'password?': type('string').describe('password'),
        'user?': type('string').describe('username'),
      }),
    ).array()['~standard'],
  },
})

export const putApiIscsiDiscoveryauthHandler = defineHandler({
  query: {
    '~standard': type({
      user: 'string',
      password: 'string',
      mutual_user: 'string',
      mutual_password: 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      mutual_password: type('string').describe('Mutual Password'),
      mutual_user: type('string').describe('Mutual UserName'),
      password: type('string').describe('Password'),
      user: type('string').describe('Username'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiIscsiTargetHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postApiIscsiTargetHandler = defineHandler({
  json: {
    '~standard': type({
      'acl_enabled?': 'string',
      'auth?': 'string',
      'clients?': 'string',
      'disks?': 'string',
      'groups?': 'string',
      'portals?': 'string',
      'target_controls?': 'string',
      'target_iqn?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiIscsiTargetTargetIqnHandler = defineHandler({
  param: { '~standard': type({ target_iqn: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiIscsiTargetTargetIqnHandler = defineHandler({
  param: { '~standard': type({ target_iqn: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'acl_enabled?': 'string',
      'auth?': 'string',
      'clients?': 'string',
      'disks?': 'string',
      'groups?': 'string',
      'new_target_iqn?': 'string',
      'portals?': 'string',
      'target_controls?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiIscsiTargetTargetIqnHandler = defineHandler({
  param: { '~standard': type({ target_iqn: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiLogsAllHandler = defineHandler({
  response: {
    '~standard': type({
      audit_log: type(
        type({
          addrs: type({
            addrvec: type(
              type({
                addr: type('string').describe('IP Address'),
                nonce: type('number.integer').describe(''),
                type: type('string').describe(''),
              }),
            )
              .array()
              .describe(''),
          }).describe(''),
          channel: type('string').describe(''),
          message: type('string').describe(''),
          name: type('string').describe(''),
          priority: type('string').describe(''),
          rank: type('string').describe(''),
          seq: type('number.integer').describe(''),
          stamp: type('string').describe(''),
        }),
      )
        .array()
        .describe('Audit log'),
      clog: type('string[]').describe(''),
    })['~standard'],
  },
})

export const getApiLokiLabelNameValuesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiLokiLabelsHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiLokiQueryHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiLokiQueryRangeHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiMgrModuleHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'always_on?': type('boolean').describe('Is it an always on module?'),
        'enabled?': type('boolean').describe('Is Module Enabled'),
        'name?': type('string').describe('Module Name'),
        'options?': type({
          Option_name: type({
            default_value: type('number.integer').describe('Default value for the option'),
            desc: type('string').describe('Description of the option'),
            enum_allowed: type('string[]').describe(''),
            flags: type('number.integer').describe('List of flags associated'),
            level: type('string').describe('Option level'),
            long_desc: type('string').describe('Elaborated description'),
            max: type('string').describe('Maximum value'),
            min: type('string').describe('Minimum value'),
            name: type('string').describe('Name of the option'),
            see_also: type('string[]').describe('Related options'),
            tags: type('string[]').describe('Tags associated with the option'),
            type: type('string').describe('Type of the option'),
          }).describe('Options'),
        }).describe('Module Options'),
      }),
    ).array()['~standard'],
  },
})

export const getApiMgrModuleModuleNameHandler = defineHandler({
  param: { '~standard': type({ module_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiMgrModuleModuleNameHandler = defineHandler({
  param: { '~standard': type({ module_name: 'string' })['~standard'] },
  json: { '~standard': type({ config: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiMgrModuleModuleNameDisableHandler = defineHandler({
  param: { '~standard': type({ module_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiMgrModuleModuleNameEnableHandler = defineHandler({
  param: { '~standard': type({ module_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'force?': type('boolean').describe(
        'Force enablement when not all mgr daemons support the module',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiMgrModuleModuleNameOptionsHandler = defineHandler({
  param: { '~standard': type({ module_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiMonitorHandler = defineHandler({
  response: {
    '~standard': type({
      in_quorum: type(
        type({
          addr: type('string').describe(''),
          name: type('string').describe(''),
          priority: type('number.integer').describe(''),
          public_addr: type('string').describe(''),
          public_addrs: type({
            addrvec: type(
              type({
                addr: type('string').describe(''),
                nonce: type('number.integer').describe(''),
                type: type('string').describe(''),
              }),
            )
              .array()
              .describe(''),
          }).describe(''),
          rank: type('number.integer').describe(''),
          stats: type({ num_sessions: type('number.integer[]').describe('') }).describe(''),
          weight: type('number.integer').describe(''),
        }),
      )
        .array()
        .describe(''),
      mon_status: type({
        election_epoch: type('number.integer').describe(''),
        extra_probe_peers: type('string[]').describe(''),
        feature_map: type({
          client: type(
            type({
              features: type('string').describe(''),
              num: type('number.integer').describe(''),
              release: type('string').describe(''),
            }),
          )
            .array()
            .describe(''),
          mds: type(
            type({
              features: type('string').describe(''),
              num: type('number.integer').describe(''),
              release: type('string').describe(''),
            }),
          )
            .array()
            .describe(''),
          mgr: type(
            type({
              features: type('string').describe(''),
              num: type('number.integer').describe(''),
              release: type('string').describe(''),
            }),
          )
            .array()
            .describe(''),
          mon: type(
            type({
              features: type('string').describe(''),
              num: type('number.integer').describe(''),
              release: type('string').describe(''),
            }),
          )
            .array()
            .describe(''),
        }).describe(''),
        features: type({
          quorum_con: type('string').describe(''),
          quorum_mon: type('string[]').describe(''),
          required_con: type('string').describe(''),
          required_mon: type('number.integer[]').describe(''),
        }).describe(''),
        monmap: type({
          created: type('string').describe(''),
          epoch: type('number.integer').describe(''),
          features: type({
            optional: type('string[]').describe(''),
            persistent: type('string[]').describe(''),
          }).describe(''),
          fsid: type('string').describe(''),
          min_mon_release: type('number.integer').describe(''),
          min_mon_release_name: type('string').describe(''),
          modified: type('string').describe(''),
          mons: type(
            type({
              addr: type('string').describe(''),
              name: type('string').describe(''),
              priority: type('number.integer').describe(''),
              public_addr: type('string').describe(''),
              public_addrs: type({
                addrvec: type(
                  type({
                    addr: type('string').describe(''),
                    nonce: type('number.integer').describe(''),
                    type: type('string').describe(''),
                  }),
                )
                  .array()
                  .describe(''),
              }).describe(''),
              rank: type('number.integer').describe(''),
              stats: type({ num_sessions: type('number.integer[]').describe('') }).describe(''),
              weight: type('number.integer').describe(''),
            }),
          )
            .array()
            .describe(''),
        }).describe(''),
        name: type('string').describe(''),
        outside_quorum: type('string[]').describe(''),
        quorum: type('number.integer[]').describe(''),
        quorum_age: type('number.integer').describe(''),
        rank: type('number.integer').describe(''),
        state: type('string').describe(''),
        sync_provider: type('string[]').describe(''),
      }).describe(''),
      out_quorum: type('number.integer[]').describe(''),
    })['~standard'],
  },
})

export const postApiMotdHandler = defineHandler({
  json: {
    '~standard': type({ expires: 'string', message: 'string', severity: 'string' })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiMotdClearHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postApiMultiClusterAuthHandler = defineHandler({
  json: {
    '~standard': type({
      cluster_alias: 'string',
      'hub_url?': 'string',
      'password?': 'string',
      'ssl_certificate?': 'string',
      'ssl_verify?': 'boolean',
      'ttl?': 'string',
      url: 'string',
      username: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiMultiClusterCheckTokenStatusHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiMultiClusterDeleteClusterClusterNameClusterUserHandler = defineHandler({
  param: { '~standard': type({ cluster_name: 'string', cluster_user: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiMultiClusterEditClusterHandler = defineHandler({
  json: {
    '~standard': type({
      cluster_alias: 'string',
      name: 'string',
      'ssl_certificate?': 'string',
      url: 'string',
      username: 'string',
      'verify?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiMultiClusterGetConfigHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiMultiClusterGetPrometheusApiUrlHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const putApiMultiClusterReconnectClusterHandler = defineHandler({
  json: {
    '~standard': type({
      'cluster_token?': 'string',
      'password?': 'string',
      'ssl_certificate?': 'string',
      'ssl_verify?': 'boolean',
      'ttl?': 'string',
      url: 'string',
      'username?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiMultiClusterSecurityConfigHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const putApiMultiClusterSetConfigHandler = defineHandler({
  json: { '~standard': type({ config: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNfsGaneshaClusterHandler = defineHandler({
  query: {
    '~standard': type({
      'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'backend?': type(
          type({
            hostname: type('string').describe('Backend hostname'),
            ip: type('string').describe('Backend IP address'),
            'port?': type('number.integer').describe('Backend port'),
            'status?': type('string').describe('Backend daemon status'),
          }),
        )
          .array()
          .describe('List of NFS backend daemons'),
        'deployment_type?': type('string').describe(
          'Deployment type (standalone, active-active, or active-passive)',
        ),
        'enable_nfsv3?': type('boolean').describe('Whether NFSv3 is enabled for the cluster'),
        'enable_rdma?': type('boolean').describe(
          'Whether RDMA transport is enabled for the cluster',
        ),
        'error?': type('string').describe('Error encountered while fetching the cluster info'),
        'ingress_mode?': type('string').describe('Ingress mode'),
        'monitor_port?': type('number.integer').describe('Monitor port'),
        'name?': type('string').describe('Cluster identifier'),
        'placement?': type({
          'count?': type('number.integer').describe('Number of daemons'),
          'hosts?': type('string[]').describe('List of hosts'),
          'label?': type('string').describe('Host label'),
        }).describe('Orchestrator placement specification'),
        'port?': type('number.integer').describe('Ingress port'),
        'virtual_ip?': type('string').describe('Virtual IP address'),
      }),
    ).array()['~standard'],
  },
})

export const postApiNfsGaneshaClusterHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNfsGaneshaClusterClusterIdHandler = defineHandler({
  param: { '~standard': type({ cluster_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      backend: type(
        type({
          hostname: type('string').describe('Backend hostname'),
          ip: type('string').describe('Backend IP address'),
          'port?': type('number.integer').describe('Backend port'),
          'status?': type('string').describe('Backend daemon status'),
        }),
      )
        .array()
        .describe('List of NFS backend daemons'),
      'deployment_type?': type('string').describe(
        'Deployment type (standalone, active-active, or active-passive)',
      ),
      'enable_nfsv3?': type('boolean').describe('Whether NFSv3 is enabled for the cluster'),
      'enable_rdma?': type('boolean').describe('Whether RDMA transport is enabled for the cluster'),
      'error?': type('string').describe('Error encountered while fetching the cluster info'),
      'ingress_mode?': type('string').describe('Ingress mode'),
      'monitor_port?': type('number.integer').describe('Monitor port'),
      name: type('string').describe('Cluster identifier'),
      placement: type({
        'count?': type('number.integer').describe('Number of daemons'),
        'hosts?': type('string[]').describe('List of hosts'),
        'label?': type('string').describe('Host label'),
      }).describe('Orchestrator placement specification'),
      'port?': type('number.integer').describe('Ingress port'),
      'virtual_ip?': type('string').describe('Virtual IP address'),
    })['~standard'],
  },
})

export const deleteApiNfsGaneshaClusterClusterIdHandler = defineHandler({
  param: { '~standard': type({ cluster_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNfsGaneshaExportHandler = defineHandler({
  query: { '~standard': type({ 'cluster_id?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'access_type?': type('string').describe('Export access type'),
        'clients?': type(
          type({
            access_type: type('string').describe('Client access type'),
            addresses: type('string[]').describe('list of IP addresses'),
            squash: type('string').describe('Client squash policy'),
          }),
        )
          .array()
          .describe('List of client configurations'),
        'cluster_id?': type('string').describe('Cluster identifier'),
        'export_id?': type('number.integer').describe('Export ID'),
        'fsal?': type({
          'fs_name?': type('string').describe('CephFS filesystem name'),
          name: type('string').describe('name of FSAL'),
          'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
          'user_id?': type('string').describe('User id'),
        }).describe('FSAL configuration'),
        'path?': type('string').describe('Export path'),
        'protocols?': type('number.integer[]').describe('List of protocol types'),
        'pseudo?': type('string').describe('Pseudo FS path'),
        'security_label?': type('string').describe('Security label'),
        'squash?': type('string').describe('Export squash policy'),
        'transports?': type('string[]').describe('List of transport types'),
      }),
    ).array()['~standard'],
  },
})

export const postApiNfsGaneshaExportHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type(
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
        export_id: type('number.integer').describe('Export ID'),
        fsal: type({
          'fs_name?': type('string').describe('CephFS filesystem name'),
          name: type('string').describe('name of FSAL'),
          'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
          'user_id?': type('string').describe('User id'),
        }).describe('FSAL configuration'),
        path: type('string').describe('Export path'),
        protocols: type('number.integer[]').describe('List of protocol types'),
        pseudo: type('string').describe('Pseudo FS path'),
        security_label: type('string').describe('Security label'),
        squash: type('string').describe('Export squash policy'),
        transports: type('string[]').describe('List of transport types'),
      }),
    ).or(type({}))['~standard'],
  },
})

export const getApiNfsGaneshaExportClusterIdExportIdHandler = defineHandler({
  param: { '~standard': type({ cluster_id: 'string', export_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
      export_id: type('number.integer').describe('Export ID'),
      fsal: type({
        'fs_name?': type('string').describe('CephFS filesystem name'),
        name: type('string').describe('name of FSAL'),
        'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
        'user_id?': type('string').describe('User id'),
      }).describe('FSAL configuration'),
      path: type('string').describe('Export path'),
      protocols: type('number.integer[]').describe('List of protocol types'),
      pseudo: type('string').describe('Pseudo FS path'),
      security_label: type('string').describe('Security label'),
      squash: type('string').describe('Export squash policy'),
      transports: type('string[]').describe('List of transport types'),
    })['~standard'],
  },
})

export const putApiNfsGaneshaExportClusterIdExportIdHandler = defineHandler({
  param: {
    '~standard': type({
      cluster_id: 'string',
      export_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type(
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
        export_id: type('number.integer').describe('Export ID'),
        fsal: type({
          'fs_name?': type('string').describe('CephFS filesystem name'),
          name: type('string').describe('name of FSAL'),
          'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
          'user_id?': type('string').describe('User id'),
        }).describe('FSAL configuration'),
        path: type('string').describe('Export path'),
        protocols: type('number.integer[]').describe('List of protocol types'),
        pseudo: type('string').describe('Pseudo FS path'),
        security_label: type('string').describe('Security label'),
        squash: type('string').describe('Export squash policy'),
        transports: type('string[]').describe('List of transport types'),
      }),
    ).or(type({}))['~standard'],
  },
})

export const deleteApiNfsGaneshaExportClusterIdExportIdHandler = defineHandler({
  param: {
    '~standard': type({
      cluster_id: 'string',
      export_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofGatewayHandler = defineHandler({
  query: {
    '~standard': type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofGatewayGroupHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofGatewayIoStatsHandler = defineHandler({
  json: {
    '~standard': type({
      enabled: type('boolean').describe('Enable IO statistics collection'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofGatewayListenerInfoNqnHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofGatewayLogLevelHandler = defineHandler({
  query: {
    '~standard': type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofGatewayLogLevelHandler = defineHandler({
  json: {
    '~standard': type({
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      log_level: type('string').describe('Log level'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofGatewayRefreshNetworkHandler = defineHandler({
  json: {
    '~standard': type({
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'nqn?': type('string').describe('NVMeoF subsystem NQN'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofGatewayStatsHandler = defineHandler({
  query: {
    '~standard': type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofGatewayThreadStatsHandler = defineHandler({
  query: {
    '~standard': type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofGatewayVersionHandler = defineHandler({
  query: {
    '~standard': type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofSpdkLogLevelHandler = defineHandler({
  query: {
    '~standard': type({
      'all_log_flags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'gw_group?': 'string',
      'server_address?': 'string',
      'traddr?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSpdkLogLevelHandler = defineHandler({
  json: {
    '~standard': type({
      'extra_log_flags?': type('string[]').describe('Extra log flags'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'log_level?': type('string').describe('SPDK log level'),
      'print_level?': type('string').describe('SPDK print level'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSpdkLogLevelDisableHandler = defineHandler({
  json: {
    '~standard': type({
      'extra_log_flags?': type('string[]').describe('Extra log flags'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofSubsystemHandler = defineHandler({
  query: {
    '~standard': type({
      'nqn?': 'string',
      'serial_number?': 'string',
      'gw_group?': 'string',
      'server_address?': 'string',
      'traddr?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiNvmeofSubsystemHandler = defineHandler({
  json: {
    '~standard': type({
      'dhchap_key?': type('string').describe('Subsystem DH-HMAC-CHAP key'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'max_namespaces?': type('number.integer').describe('Maximum number of namespaces'),
      'model_name?': type('string').describe('Subsystem model name'),
      'network_mask?': type('string[]').describe('Network mask to automatically create listeners'),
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofSubsystemNqnHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiNvmeofSubsystemNqnHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'gw_group?': 'string',
      'server_address?': 'string',
      'traddr?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnChangeKeyHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string' })['~standard'] },
  json: {
    '~standard': type({
      dhchap_key: type('string').describe('Subsystem DH-HMAC-CHAP key'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofSubsystemNqnConnectionHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofSubsystemNqnHostHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiNvmeofSubsystemNqnHostHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'dhchap_controller_key?': 'string',
      'dhchap_key?': 'string',
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
      'psk?': 'string',
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiNvmeofSubsystemNqnHostHostNqnHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', host_nqn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'gw_group?': 'string',
      'server_address?': 'string',
      'traddr?': 'string',
      'keep_connections?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', host_nqn: 'string' })['~standard'] },
  json: {
    '~standard': type({
      dhchap_controller_key: type('string').describe('Host DH-HMAC-CHAP controller key'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnHostHostNqnChangeKeyHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', host_nqn: 'string' })['~standard'] },
  json: {
    '~standard': type({
      dhchap_key: type('string').describe('Host DH-HMAC-CHAP key'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', host_nqn: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnHostHostNqnDelKeyHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', host_nqn: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofSubsystemNqnListenerHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiNvmeofSubsystemNqnListenerHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'adrfam?': type('number.integer').describe('NVMeoF address family (0 - IPv4, 1 - IPv6)'),
      'force?': type('boolean').describe('Allow contradiction in security with existing listeners'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      host_name: type('string').describe('NVMeoF hostname'),
      'secure?': type('boolean').describe('Use a secure channel'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      traddr: type('string').describe('NVMeoF transport address'),
      'trsvcid?': type('number.integer').describe('NVMeoF transport service port'),
      'verify_host_name?': type('boolean').describe(
        "Fail if the host name doesn't match the gateway's host name",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidHandler = defineHandler({
  param: {
    '~standard': type({
      nqn: 'string',
      host_name: 'string',
      traddr: 'string',
      trsvcid: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'adrfam?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'gw_group?': 'string',
      'server_address?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofSubsystemNqnNamespaceHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'nsid?': 'string',
      'uuid?': 'string',
      'gw_group?': 'string',
      'server_address?': 'string',
      'traddr?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiNvmeofSubsystemNqnNamespaceHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofSubsystemNqnNamespaceListHostsHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'nsid?': 'string',
      'uuid?': 'string',
      'gw_group?': 'string',
      'server_address?': 'string',
      'traddr?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofSubsystemNqnNamespaceListLocationsHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'nsid?': 'string',
      'uuid?': 'string',
      'gw_group?': 'string',
      'server_address?': 'string',
      'traddr?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofSubsystemNqnNamespaceNsidHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiNvmeofSubsystemNqnNamespaceNsidHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'gw_group?': 'string',
      'server_address?': 'string',
      'traddr?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const patchApiNvmeofSubsystemNqnNamespaceNsidHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnNamespaceNsidAddHostHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'force?': type('boolean').describe(
        'Allow adding the host to the namespace even if the host has no access to the subsystem',
      ),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'load_balancing_group?': type('number.integer').describe('Load balancing group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnNamespaceNsidChangeLocationHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      location: type('string').describe('Gateway location for namespace'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      auto_visible: type('boolean').describe('True if visible to all hosts'),
      'force?': type('boolean').describe('True if visible to all hosts'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnNamespaceNsidDelHostHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiNvmeofSubsystemNqnNamespaceNsidIoStatsHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnNamespaceNsidResizeHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      rbd_image_size: type('number.integer').describe('RBD image size'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      auto_resize_enabled: type('boolean').describe(
        'Enable or disable auto resize of namespace when RBD image is resized',
      ),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnNamespaceNsidSetQosHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'force?': type('boolean').describe('Set QOS limits even if they were changed by RBD'),
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'r_mbytes_per_second?': type('number.integer').describe('Read MB/s'),
      'rw_ios_per_second?': type('number.integer').describe('Read/Write IOPS'),
      'rw_mbytes_per_second?': type('number.integer').describe('Read/Write MB/s'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      'w_mbytes_per_second?': type('number.integer').describe('Write MB/s'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      rbd_trash_image_on_delete: type('boolean').describe('True if active'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnNamespaceNsidUnpinHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string', nsid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksHandler = defineHandler({
  param: { '~standard': type({ nqn: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'gw_group?': type('string').describe('NVMeoF gateway group'),
      'server_address?': type('string').describe('NVMeoF gateway address'),
      'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      use_group_config_network_masks: type('boolean').describe(
        'Enable or disable the group config network mask',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiOsdHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiOsdHandler = defineHandler({
  json: {
    '~standard': type({ data: 'string', method: 'string', tracking_id: 'string' })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiOsdFlagsHandler = defineHandler({
  response: { '~standard': type({ list_of_flags: type('string[]').describe('') })['~standard'] },
})

export const putApiOsdFlagsHandler = defineHandler({
  json: {
    '~standard': type({
      flags: type('string[]').describe(
        'List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(type({ list_of_flags: type('string[]').describe('') })).or(type({}))[
      '~standard'
    ],
  },
})

export const getApiOsdFlagsIndividualHandler = defineHandler({
  response: {
    '~standard': type({
      flags: type('string[]').describe('List of active flags'),
      osd: type('number.integer').describe('OSD ID'),
    })['~standard'],
  },
})

export const putApiOsdFlagsIndividualHandler = defineHandler({
  json: {
    '~standard': type({
      flags: type({
        'nodown?': type('boolean').describe('Sets/unsets `nodown`'),
        'noin?': type('boolean').describe('Sets/unsets `noin`'),
        'noout?': type('boolean').describe('Sets/unsets `noout`'),
        'noup?': type('boolean').describe('Sets/unsets `noup`'),
      }).describe(
        'Directory of flags to set or unset. The flags `noin`, `noout`, `noup` and `nodown` are going to be considered only.',
      ),
      ids: type('number.integer[]').describe('List of OSD ids the flags should be applied to.'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        added: type('string[]').describe('List of added flags'),
        ids: type('number.integer[]').describe('List of updated OSDs'),
        removed: type('string[]').describe('List of removed flags'),
      }),
    ).or(type({}))['~standard'],
  },
})

export const getApiOsdSafeToDeleteHandler = defineHandler({
  query: { '~standard': type({ svc_ids: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiOsdSafeToDestroyHandler = defineHandler({
  query: { '~standard': type({ ids: 'string' })['~standard'] },
  response: {
    '~standard': type({
      active: type('number.integer[]').describe(''),
      is_safe_to_destroy: type('boolean').describe('Is OSD safe to destroy?'),
      missing_stats: type('string[]').describe(''),
      safe_to_destroy: type('string[]').describe('Is OSD safe to destroy?'),
      stored_pgs: type('string[]').describe('Stored Pool groups in Osd'),
    })['~standard'],
  },
})

export const getApiOsdSettingsHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiOsdSvcIdHandler = defineHandler({
  param: { '~standard': type({ svc_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiOsdSvcIdHandler = defineHandler({
  param: { '~standard': type({ svc_id: 'string' })['~standard'] },
  json: { '~standard': type({ device_class: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiOsdSvcIdHandler = defineHandler({
  param: { '~standard': type({ svc_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'preserve_id?': 'string', 'force?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiOsdSvcIdDestroyHandler = defineHandler({
  param: { '~standard': type({ svc_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiOsdSvcIdDevicesHandler = defineHandler({
  param: { '~standard': type({ svc_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiOsdSvcIdHistogramHandler = defineHandler({
  param: { '~standard': type({ svc_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiOsdSvcIdMarkHandler = defineHandler({
  param: { '~standard': type({ svc_id: 'string' })['~standard'] },
  json: { '~standard': type({ action: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiOsdSvcIdPurgeHandler = defineHandler({
  param: { '~standard': type({ svc_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiOsdSvcIdReweightHandler = defineHandler({
  param: { '~standard': type({ svc_id: 'string' })['~standard'] },
  json: { '~standard': type({ weight: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiOsdSvcIdScrubHandler = defineHandler({
  param: { '~standard': type({ svc_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'deep?': 'boolean' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiOsdSvcIdSmartHandler = defineHandler({
  param: { '~standard': type({ svc_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPerfCountersHandler = defineHandler({
  response: {
    '~standard': type({
      'mon.a': type({
        '.cache_bytes': type({
          description: type('string').describe(''),
          nick: type('string').describe(''),
          priority: type('number.integer').describe(''),
          type: type('number.integer').describe(''),
          units: type('number.integer').describe(''),
          value: type('number.integer').describe(''),
        }).describe(''),
      }).describe('Service ID'),
    })['~standard'],
  },
})

export const getApiPerfCountersMdsServiceIdHandler = defineHandler({
  param: { '~standard': type({ service_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPerfCountersMgrServiceIdHandler = defineHandler({
  param: { '~standard': type({ service_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPerfCountersMonServiceIdHandler = defineHandler({
  param: { '~standard': type({ service_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPerfCountersOsdServiceIdHandler = defineHandler({
  param: { '~standard': type({ service_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPerfCountersRbdMirrorServiceIdHandler = defineHandler({
  param: { '~standard': type({ service_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPerfCountersRgwServiceIdHandler = defineHandler({
  param: { '~standard': type({ service_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPerfCountersTcmuRunnerServiceIdHandler = defineHandler({
  param: { '~standard': type({ service_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPoolHandler = defineHandler({
  query: {
    '~standard': type({
      'attrs?': 'string',
      'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'application_metadata?': type('string[]').describe(''),
        'auid?': type('number.integer').describe(''),
        'cache_min_evict_age?': type('number.integer').describe(''),
        'cache_min_flush_age?': type('number.integer').describe(''),
        'cache_mode?': type('string').describe(''),
        'cache_target_dirty_high_ratio_micro?': type('number.integer').describe(''),
        'cache_target_dirty_ratio_micro?': type('number.integer').describe(''),
        'cache_target_full_ratio_micro?': type('number.integer').describe(''),
        'create_time?': type('string').describe(''),
        'crush_rule?': type('string').describe(''),
        'erasure_code_profile?': type('string').describe(''),
        'expected_num_objects?': type('number.integer').describe(''),
        'fast_read?': type('boolean').describe(''),
        'flags?': type('number.integer').describe(''),
        'flags_names?': type('string').describe('flags name'),
        'grade_table?': type('string[]').describe(''),
        'hit_set_count?': type('number.integer').describe(''),
        'hit_set_grade_decay_rate?': type('number.integer').describe(''),
        'hit_set_params?': type({ type: type('string').describe('') }).describe(''),
        'hit_set_period?': type('number.integer').describe(''),
        'hit_set_search_last_n?': type('number.integer').describe(''),
        'last_change?': type('string').describe(''),
        'last_force_op_resend?': type('string').describe(''),
        'last_force_op_resend_preluminous?': type('string').describe(''),
        'last_force_op_resend_prenautilus?': type('string').describe(''),
        'last_pg_merge_meta?': type({
          last_epoch_clean: type('number.integer').describe(''),
          last_epoch_started: type('number.integer').describe(''),
          ready_epoch: type('number.integer').describe(''),
          source_pgid: type('string').describe(''),
          source_version: type('string').describe(''),
          target_version: type('string').describe(''),
        }).describe(''),
        'min_read_recency_for_promote?': type('number.integer').describe(''),
        'min_size?': type('number.integer').describe(''),
        'min_write_recency_for_promote?': type('number.integer').describe(''),
        'object_hash?': type('number.integer').describe(''),
        'options?': type({
          pg_num_max: type('number.integer').describe(''),
          pg_num_min: type('number.integer').describe(''),
        }).describe(''),
        'pg_autoscale_mode?': type('string').describe(''),
        'pg_num?': type('number.integer').describe(''),
        'pg_num_pending?': type('number.integer').describe(''),
        'pg_num_target?': type('number.integer').describe(''),
        'pg_placement_num?': type('number.integer').describe(''),
        'pg_placement_num_target?': type('number.integer').describe(''),
        'pool?': type('number.integer').describe('pool id'),
        'pool_name?': type('string').describe('pool name'),
        'pool_snaps?': type('string[]').describe(''),
        'quota_max_bytes?': type('number.integer').describe(''),
        'quota_max_objects?': type('number.integer').describe(''),
        'read_tier?': type('number.integer').describe(''),
        'removed_snaps?': type('string[]').describe(''),
        'size?': type('number.integer').describe('pool size'),
        'snap_epoch?': type('number.integer').describe(''),
        'snap_mode?': type('string').describe(''),
        'snap_seq?': type('number.integer').describe(''),
        'stripe_width?': type('number.integer').describe(''),
        'target_max_bytes?': type('number.integer').describe(''),
        'target_max_objects?': type('number.integer').describe(''),
        'tier_of?': type('number.integer').describe(''),
        'tiers?': type('string[]').describe(''),
        'type?': type('string').describe('type of pool'),
        'use_gmt_hitset?': type('boolean').describe(''),
        'write_tier?': type('number.integer').describe(''),
      }),
    ).array()['~standard'],
  },
})

export const postApiPoolHandler = defineHandler({
  json: { '~standard': type({ 'pool?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPoolPoolNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'attrs?': 'string',
      'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiPoolPoolNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'application_metadata?': 'string',
      'configuration?': 'string',
      'flags?': 'string',
      'rbd_mirroring?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiPoolPoolNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPoolPoolNameConfigurationHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiPoolPoolNameMigrateHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPrometheusHandler = defineHandler({
  query: {
    '~standard': type({
      'cluster_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPrometheusAlertgroupHandler = defineHandler({
  query: {
    '~standard': type({
      'cluster_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPrometheusDataHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiPrometheusNotificationsHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiPrometheusPrometheusQueryDataHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const putApiPrometheusRemoveRemoteWriteHandler = defineHandler({
  json: { '~standard': type({ url: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPrometheusRulesHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const putApiPrometheusSetRemoteWriteHandler = defineHandler({
  json: {
    '~standard': type({ remote_write_allowed_metrics: 'string', remote_write_url: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiPrometheusSilenceHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiPrometheusSilenceSIdHandler = defineHandler({
  param: { '~standard': type({ s_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiPrometheusSilencesHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'daemon_name?': 'string',
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwAccountsHandler = defineHandler({
  json: {
    '~standard': type({
      account_name: type('string').describe('Account name'),
      'daemon_name?': type('string').describe('Name of the daemon'),
      'email?': type('string').describe('Email'),
      'max_access_keys?': type('number.integer').describe('Max access keys'),
      'max_buckets?': type('number.integer').describe('Max buckets'),
      'max_group?': type('number.integer').describe('Max groups'),
      'max_roles?': type('number.integer').describe('Max roles'),
      'max_users?': type('number.integer').describe('Max users'),
      'tenant?': type('string').describe('Tenant'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwAccountsExistsHandler = defineHandler({
  query: { '~standard': type({ account_name: 'string', 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwAccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwAccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      account_name: type('string').describe('Account name'),
      'daemon_name?': type('string').describe('Name of the daemon'),
      'email?': type('string').describe('Email'),
      'max_access_keys?': type('number.integer').describe('Max access keys'),
      'max_buckets?': type('number.integer').describe('Max buckets'),
      'max_group?': type('number.integer').describe('Max groups'),
      'max_roles?': type('number.integer').describe('Max roles'),
      'max_users?': type('number.integer').describe('Max users'),
      'tenant?': type('string').describe('Tenant'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwAccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwAccountsAccountIdQuotaHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      enabled: 'string',
      max_objects: type('string').describe('Max objects'),
      max_size: type('string').describe('Max size'),
      quota_type: type('string').describe('Quota type'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwAccountsAccountIdQuotaStatusHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      quota_status: type('string').describe('Quota status'),
      quota_type: type('string').describe('Quota type'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwAccountsAccountIdRolesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwAccountsAccountIdRolesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ max_session_duration: 'string', role_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwAccountsAccountIdRolesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'role_assume_policy_doc?': 'string',
      'role_name?': 'string',
      'role_path?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwAccountsAccountIdRolesRoleNameHandler = defineHandler({
  param: {
    '~standard': type({
      role_name: 'string',
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwAccountsAccountIdRolesRoleNameHandler = defineHandler({
  param: {
    '~standard': type({
      role_name: 'string',
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwAccountsAccountIdRolesRoleNamePolicyHandler = defineHandler({
  param: { '~standard': type({ role_name: 'string', account_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwAccountsAccountIdRolesRoleNamePolicyHandler = defineHandler({
  param: { '~standard': type({ role_name: 'string', account_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      policy_doc: type('string').describe('Policy document JSON'),
      policy_name: type('string').describe('Policy name'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameHandler = defineHandler({
  param: {
    '~standard': type({ role_name: 'string', policy_name: 'string', account_id: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameHandler = defineHandler({
  param: {
    '~standard': type({ role_name: 'string', policy_name: 'string', account_id: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwBucketHandler = defineHandler({
  query: {
    '~standard': type({
      'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'daemon_name?': 'string',
      'uid?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwBucketHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwBucketDeleteEncryptionHandler = defineHandler({
  query: {
    '~standard': type({ bucket_name: 'string', 'daemon_name?': 'string', 'owner?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwBucketGetEncryptionHandler = defineHandler({
  query: {
    '~standard': type({ bucket_name: 'string', 'daemon_name?': 'string', 'owner?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwBucketGetEncryptionConfigHandler = defineHandler({
  query: { '~standard': type({ 'daemon_name?': 'string', 'owner?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwBucketLifecycleHandler = defineHandler({
  query: {
    '~standard': type({
      'bucket_name?': 'string',
      'daemon_name?': 'string',
      'owner?': 'string',
      'tenant?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwBucketLifecycleHandler = defineHandler({
  json: {
    '~standard': type({
      'bucket_name?': 'string',
      'daemon_name?': 'string',
      'lifecycle?': 'string',
      'owner?': 'string',
      'tenant?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwBucketNotificationHandler = defineHandler({
  query: {
    '~standard': type({ bucket_name: 'string', 'daemon_name?': 'string', 'owner?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwBucketNotificationHandler = defineHandler({
  json: {
    '~standard': type({
      bucket_name: 'string',
      'daemon_name?': 'string',
      'notification?': 'string',
      'owner?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwBucketNotificationHandler = defineHandler({
  query: {
    '~standard': type({
      bucket_name: 'string',
      notification_id: 'string',
      'daemon_name?': 'string',
      'owner?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwBucketRatelimitHandler = defineHandler({
  query: { '~standard': type({ 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwBucketSetEncryptionConfigHandler = defineHandler({
  json: {
    '~standard': type({
      'config?': 'string',
      'daemon_name?': 'string',
      'encryption_type?': 'string',
      'kms_provider?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwBucketBucketHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: { '~standard': type({ 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwBucketBucketHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwBucketBucketHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: { '~standard': type({ 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwBucketUidRatelimitHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  query: { '~standard': type({ 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwBucketUidRatelimitHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'daemon_name?': 'string',
      enabled: 'string',
      max_read_bytes: 'string',
      max_read_ops: 'string',
      max_write_bytes: 'string',
      max_write_ops: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwDaemonHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'http_port?': type('number.integer').describe('HTTP Port'),
        'id?': type('string').describe('Daemon ID'),
        'port?': type('number.integer').describe('Port'),
        'server_hostname?': type('string').describe(''),
        'version?': type('string').describe('Ceph Version'),
        'zone_name?': type('string').describe('Zone'),
        'zonegroup_name?': type('string').describe('Zone Group'),
      }),
    ).array()['~standard'],
  },
})

export const putApiRgwDaemonSetMultisiteConfigHandler = defineHandler({
  json: {
    '~standard': type({
      'daemon_name?': 'string',
      'realm_name?': 'string',
      'zone_name?': 'string',
      'zonegroup_name?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwDaemonSvcIdHandler = defineHandler({
  param: { '~standard': type({ svc_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwMultisiteSyncFlowHandler = defineHandler({
  json: {
    '~standard': type({
      'bucket_name?': 'string',
      'daemon_name?': 'string',
      'destination_zone?': 'string',
      flow_id: 'string',
      flow_type: 'string',
      group_id: 'string',
      'source_zone?': 'string',
      'zones?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdHandler = defineHandler({
  param: {
    '~standard': type({ flow_id: 'string', flow_type: 'string', group_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'source_zone?': 'string',
      'destination_zone?': 'string',
      'zones?': 'string',
      'bucket_name?': 'string',
      'daemon_name?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwMultisiteSyncPipeHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwMultisiteSyncPipeGroupIdPipeIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string', pipe_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'source_zones?': 'string',
      'destination_zones?': 'string',
      'bucket_name?': 'string',
      'daemon_name?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwMultisiteSyncPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      'bucket_name?': 'string',
      'zonegroup_name?': 'string',
      'all_policy?': 'string',
      'daemon_name?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwMultisiteSyncPolicyGroupHandler = defineHandler({
  json: {
    '~standard': type({
      'bucket_name?': 'string',
      'daemon_name?': 'string',
      group_id: 'string',
      status: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwMultisiteSyncPolicyGroupHandler = defineHandler({
  json: {
    '~standard': type({
      'bucket_name?': 'string',
      'daemon_name?': 'string',
      group_id: 'string',
      status: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwMultisiteSyncPolicyGroupGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'bucket_name?': 'string', 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwMultisiteSyncPolicyGroupGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'bucket_name?': 'string', 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwMultisiteSyncStatusHandler = defineHandler({
  query: { '~standard': type({ 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwRealmHandler = defineHandler({
  query: { '~standard': type({ 'replicable?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwRealmHandler = defineHandler({
  json: { '~standard': type({ default: 'string', realm_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwRealmGetAllRealmsInfoHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwRealmGetRealmTokensHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwRealmImportRealmTokenHandler = defineHandler({
  json: {
    '~standard': type({
      'placement_spec?': 'string',
      port: 'string',
      realm_token: 'string',
      'tier_type?': 'string',
      zone_name: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwRealmRealmNameHandler = defineHandler({
  param: { '~standard': type({ realm_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwRealmRealmNameHandler = defineHandler({
  param: { '~standard': type({ realm_name: 'string' })['~standard'] },
  json: { '~standard': type({ 'default?': 'string', new_realm_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwRealmRealmNameHandler = defineHandler({
  param: { '~standard': type({ realm_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwSiteHandler = defineHandler({
  query: { '~standard': type({ 'query?': 'string', 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwTopicHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwTopicHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwTopicKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwTopicKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwUserHandler = defineHandler({
  query: {
    '~standard': type({
      'daemon_name?': 'string',
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ list_of_users: type('string[]').describe('list of rgw users') })[
      '~standard'
    ],
  },
})

export const postApiRgwUserHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwUserGetEmailsHandler = defineHandler({
  query: { '~standard': type({ 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwUserRatelimitHandler = defineHandler({
  query: { '~standard': type({ 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwUserUidHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'daemon_name?': 'string',
      'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwUserUidHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'account_id?': 'number.integer',
      'account_policies?': 'number.integer',
      'account_root_user?': 'number.integer',
      'daemon_name?': 'string',
      'display_name?': 'string',
      'email?': 'string',
      'max_buckets?': 'string',
      'suspended?': 'string',
      'system?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwUserUidHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  query: { '~standard': type({ 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwUserUidCapabilityHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'daemon_name?': 'string', perm: 'string', type: 'string' })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwUserUidCapabilityHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  query: {
    '~standard': type({ type: 'string', perm: 'string', 'daemon_name?': 'string' })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwUserUidKeyHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'access_key?': 'string',
      'daemon_name?': 'string',
      'generate_key?': 'string',
      'key_type?': 'string',
      'secret_key?': 'string',
      'subuser?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwUserUidKeyHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'key_type?': 'string',
      'subuser?': 'string',
      'access_key?': 'string',
      'daemon_name?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwUserUidQuotaHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  query: { '~standard': type({ 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwUserUidQuotaHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'daemon_name?': 'string',
      enabled: 'string',
      max_objects: 'string',
      max_size_kb: 'number.integer',
      quota_type: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwUserUidRatelimitHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  query: { '~standard': type({ 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwUserUidRatelimitHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'daemon_name?': 'string',
      'enabled?': 'boolean',
      'max_read_bytes?': 'number.integer',
      'max_read_ops?': 'number.integer',
      'max_write_bytes?': 'number.integer',
      'max_write_ops?': 'number.integer',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwUserUidSubuserHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  json: {
    '~standard': type({
      access: 'string',
      'access_key?': 'string',
      'daemon_name?': 'string',
      'generate_secret?': 'string',
      'key_type?': 'string',
      'secret_key?': 'string',
      subuser: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwUserUidSubuserSubuserHandler = defineHandler({
  param: { '~standard': type({ uid: 'string', subuser: 'string' })['~standard'] },
  query: { '~standard': type({ 'purge_keys?': 'string', 'daemon_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwZoneHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwZoneHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwZoneCreateSystemUserHandler = defineHandler({
  json: { '~standard': type({ userName: 'string', zoneName: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwZoneGetAllZonesInfoHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwZoneGetPoolNamesHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwZoneGetUserListHandler = defineHandler({
  query: { '~standard': type({ 'zoneName?': 'string', 'realmName?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwZoneStorageClassHandler = defineHandler({
  json: {
    '~standard': type({
      'compression?': 'string',
      data_pool: 'string',
      placement_target: 'string',
      storage_class: 'string',
      zone_name: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwZoneStorageClassHandler = defineHandler({
  json: {
    '~standard': type({
      'compression?': 'string',
      data_pool: 'string',
      placement_target: 'string',
      storage_class: 'string',
      zone_name: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwZoneZoneNameHandler = defineHandler({
  param: { '~standard': type({ zone_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwZoneZoneNameHandler = defineHandler({
  param: { '~standard': type({ zone_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwZoneZoneNameHandler = defineHandler({
  param: { '~standard': type({ zone_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      delete_pools: 'string',
      'pools?': 'string',
      'zonegroup_name?': 'string',
      'realm_name?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwZonegroupHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwZonegroupHandler = defineHandler({
  json: {
    '~standard': type({
      'default?': 'string',
      'master?': 'string',
      realm_name: 'string',
      'zonegroup_endpoints?': 'string',
      zonegroup_name: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwZonegroupGetAllZonegroupsInfoHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdHandler = defineHandler({
  param: { '~standard': type({ placement_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwZonegroupStorageClassHandler = defineHandler({
  json: {
    '~standard': type({ 'placement_targets?': 'string', zone_group: 'string' })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiRgwZonegroupStorageClassHandler = defineHandler({
  json: {
    '~standard': type({ 'placement_targets?': 'string', zone_group: 'string' })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwZonegroupStorageClassPlacementIdStorageClassHandler = defineHandler({
  param: { '~standard': type({ placement_id: 'string', storage_class: 'string' })['~standard'] },
  query: { '~standard': type({ 'zone_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRgwZonegroupZonegroupNameHandler = defineHandler({
  param: { '~standard': type({ zonegroup_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRgwZonegroupZonegroupNameHandler = defineHandler({
  param: { '~standard': type({ zonegroup_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'add_zones?': 'string',
      'default?': 'string',
      'master?': 'string',
      new_zonegroup_name: 'string',
      'placement_targets?': 'string',
      realm_name: 'string',
      'remove_zones?': 'string',
      'zonegroup_endpoints?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRgwZonegroupZonegroupNameHandler = defineHandler({
  param: { '~standard': type({ zonegroup_name: 'string' })['~standard'] },
  query: {
    '~standard': type({ delete_pools: 'string', 'pools?': 'string', 'realm_name?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRoleHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'description?': type('string').describe('Role Descriptions'),
        'name?': type('string').describe('Role Name'),
        'scopes_permissions?': type({ cephfs: type('string[]').describe('') }).describe(''),
        'system?': type('boolean').describe(''),
      }),
    ).array()['~standard'],
  },
})

export const postApiRoleHandler = defineHandler({
  json: {
    '~standard': type({
      'description?': 'string',
      'name?': 'string',
      'scopes_permissions?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiRoleNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiRoleNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'description?': 'string', 'scopes_permissions?': 'string' })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiRoleNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiRoleNameCloneHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': type({ new_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiServiceHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiServiceHandler = defineHandler({
  json: { '~standard': type({ service_name: 'string', service_spec: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiServiceCertificateHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': 'string',
      'scope?': 'string',
      'service_type?': 'string',
      'include_cephadm_signed?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'cert_name?': type('string').describe('Certificate name'),
        'common_name?': type('string').describe('Certificate common name (CN)'),
        'days_to_expiration?': type('number.integer').describe('Days remaining until expiration'),
        'expiry_date?': type('string').describe('Certificate expiration date'),
        'issuer?': type('string').describe('Certificate issuer distinguished name'),
        'scope?': type('string').describe('Certificate scope (SERVICE, HOST, or GLOBAL)'),
        'signed_by?': type('string').describe('Certificate issuer (user or cephadm)'),
        'status?': type('string').describe(
          'Certificate status (valid, expiring, expired, invalid)',
        ),
        'target?': type('string').describe('Certificate target (service name or hostname)'),
      }),
    ).array()['~standard'],
  },
})

export const getApiServiceCertificateRootCaHandler = defineHandler({
  response: {
    '~standard': type({
      certificate: type('string').describe('Root CA certificate in PEM format'),
    })['~standard'],
  },
})

export const getApiServiceCertificateServiceNameHandler = defineHandler({
  param: { '~standard': type({ service_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiServiceKnownTypesHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiServiceServiceNameHandler = defineHandler({
  param: { '~standard': type({ service_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiServiceServiceNameHandler = defineHandler({
  param: { '~standard': type({ service_name: 'string' })['~standard'] },
  json: { '~standard': type({ service_spec: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiServiceServiceNameHandler = defineHandler({
  param: { '~standard': type({ service_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiServiceServiceNameDaemonsHandler = defineHandler({
  param: { '~standard': type({ service_name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiSettingsHandler = defineHandler({
  query: { '~standard': type({ 'names?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'default?': type('boolean').describe('Default Settings'),
        'name?': type('string').describe('Settings Name'),
        'type?': type('string').describe('Type of Settings'),
        'value?': type('boolean').describe('Settings Value'),
      }),
    ).array()['~standard'],
  },
})

export const putApiSettingsHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiSettingsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiSettingsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': type({ value: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiSettingsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiSmbClusterHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'auth_mode?': type('string').describe("Either 'active-directory' or 'user'"),
        'cluster_id?': type('string').describe('Unique identifier for the cluster'),
        'custom_dns?': type('string[]').describe('List of custom DNS server addresses'),
        'domain_settings?': type({
          join_sources: type(
            type({
              ref: type('string').describe('Reference identifier for the join auth resource'),
              source_type: type('string').describe('resource'),
            }),
          )
            .array()
            .describe('List of join auth sources for domain settings'),
          realm: type('string').describe("Domain realm, e.g., 'DOMAIN1.SINK.TEST'"),
        }).describe('Domain-specific settings for active-directory auth mode'),
        'intent?': type('string').describe(
          "Desired state of the resource, e.g., 'present' or 'removed'",
        ),
        'placement?': type({
          count: type('number.integer').describe('Number of instances to place'),
        }).describe('Placement configuration for the resource'),
        'public_addrs?': type(
          type({
            address: type('string').describe(
              "This address will be assigned to one of the host's network devices",
            ),
            destination: type('string').describe(
              'Defines where the system will assign the managed IPs.',
            ),
          }),
        )
          .array()
          .describe('Public Address'),
        'resource_type?': type('string').describe('ceph.smb.cluster'),
        'user_group_settings?': type(
          type({
            ref: type('string').describe('Reference identifier for the user group resource'),
            source_type: type('string').describe('resource'),
          }),
        )
          .array()
          .describe('User group settings for user auth mode'),
      }),
    ).array()['~standard'],
  },
})

export const postApiSmbClusterHandler = defineHandler({
  json: {
    '~standard': type({ cluster_resource: type('string').describe('cluster_resource') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type({
        results: type(
          type({
            resource: type({
              auth_mode: type('string').describe("Either 'active-directory' or 'user'"),
              cluster_id: type('string').describe('Unique identifier for the cluster'),
              custom_dns: type('string[]').describe('List of custom DNS server addresses'),
              domain_settings: type({
                join_sources: type(
                  type({
                    ref: type('string').describe('Reference identifier for the join auth resource'),
                    source_type: type('string').describe('resource'),
                  }),
                )
                  .array()
                  .describe('List of join auth sources for domain settings'),
                realm: type('string').describe("Domain realm, e.g., 'DOMAIN1.SINK.TEST'"),
              }).describe('Domain-specific settings for active-directory auth mode'),
              intent: type('string').describe(
                "Desired state of the resource, e.g., 'present' or 'removed'",
              ),
              placement: type({
                count: type('number.integer').describe('Number of instances to place'),
              }).describe('Placement configuration for the resource'),
              public_addrs: type(
                type({
                  address: type('string').describe(
                    "This address will be assigned to one of the host's network devices",
                  ),
                  destination: type('string').describe(
                    'Defines where the system will assign the managed IPs.',
                  ),
                }),
              )
                .array()
                .describe('Public Address'),
              resource_type: type('string').describe('ceph.smb.cluster'),
              user_group_settings: type(
                type({
                  ref: type('string').describe('Reference identifier for the user group resource'),
                  source_type: type('string').describe('resource'),
                }),
              )
                .array()
                .describe('User group settings for user auth mode'),
            }).describe('Resource'),
            state: type('string').describe(
              "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
            ),
            success: type('boolean').describe('Indicates if the operation was successful'),
          }),
        )
          .array()
          .describe('List of operation results'),
        success: type('boolean').describe('Indicates if the overall operation was successful'),
      }),
    ).or(type({}))['~standard'],
  },
})

export const getApiSmbClusterClusterIdHandler = defineHandler({
  param: { '~standard': type({ cluster_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      auth_mode: type('string').describe("Either 'active-directory' or 'user'"),
      cluster_id: type('string').describe('Unique identifier for the cluster'),
      custom_dns: type('string[]').describe('List of custom DNS server addresses'),
      domain_settings: type({
        join_sources: type(
          type({
            ref: type('string').describe('Reference identifier for the join auth resource'),
            source_type: type('string').describe('resource'),
          }),
        )
          .array()
          .describe('List of join auth sources for domain settings'),
        realm: type('string').describe("Domain realm, e.g., 'DOMAIN1.SINK.TEST'"),
      }).describe('Domain-specific settings for active-directory auth mode'),
      intent: type('string').describe(
        "Desired state of the resource, e.g., 'present' or 'removed'",
      ),
      placement: type({
        count: type('number.integer').describe('Number of instances to place'),
      }).describe('Placement configuration for the resource'),
      public_addrs: type(
        type({
          address: type('string').describe(
            "This address will be assigned to one of the host's network devices",
          ),
          destination: type('string').describe(
            'Defines where the system will assign the managed IPs.',
          ),
        }),
      )
        .array()
        .describe('Public Address'),
      resource_type: type('string').describe('ceph.smb.cluster'),
      user_group_settings: type(
        type({
          ref: type('string').describe('Reference identifier for the user group resource'),
          source_type: type('string').describe('resource'),
        }),
      )
        .array()
        .describe('User group settings for user auth mode'),
    })['~standard'],
  },
})

export const deleteApiSmbClusterClusterIdHandler = defineHandler({
  param: { '~standard': type({ cluster_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiSmbJoinauthHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'auth?': type({
          password: type('string').describe('Password for authentication'),
          username: type('string').describe('Username for authentication'),
        }).describe('Authentication credentials'),
        'auth_id?': type('string').describe('Unique identifier for the join auth resource'),
        'intent?': type('string').describe(
          "Desired state of the resource, e.g., 'present' or 'removed'",
        ),
        'linked_to_cluster?': type('string').describe(
          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
        ),
        'resource_type?': type('string').describe('ceph.smb.join.auth'),
      }),
    ).array()['~standard'],
  },
})

export const postApiSmbJoinauthHandler = defineHandler({
  json: { '~standard': type({ join_auth: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        results: type(
          type({
            resource: type({
              auth: type({
                password: type('string').describe('Password for authentication'),
                username: type('string').describe('Username for authentication'),
              }).describe('Authentication credentials'),
              auth_id: type('string').describe('Unique identifier for the join auth resource'),
              intent: type('string').describe(
                "Desired state of the resource, e.g., 'present' or 'removed'",
              ),
              linked_to_cluster: type('string').describe(
                'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
              ),
              resource_type: type('string').describe('ceph.smb.join.auth'),
            }).describe('Resource'),
            state: type('string').describe(
              "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
            ),
            success: type('boolean').describe('Indicates if the operation was successful'),
          }),
        )
          .array()
          .describe('List of operation results'),
        success: type('boolean').describe('Indicates if the overall operation was successful'),
      }),
    ).or(type({}))['~standard'],
  },
})

export const getApiSmbJoinauthAuthIdHandler = defineHandler({
  param: { '~standard': type({ auth_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      auth: type({
        password: type('string').describe('Password for authentication'),
        username: type('string').describe('Username for authentication'),
      }).describe('Authentication credentials'),
      auth_id: type('string').describe('Unique identifier for the join auth resource'),
      intent: type('string').describe(
        "Desired state of the resource, e.g., 'present' or 'removed'",
      ),
      linked_to_cluster: type('string').describe(
        'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
      ),
      resource_type: type('string').describe('ceph.smb.join.auth'),
    })['~standard'],
  },
})

export const deleteApiSmbJoinauthAuthIdHandler = defineHandler({
  param: { '~standard': type({ auth_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiSmbShareHandler = defineHandler({
  query: { '~standard': type({ 'cluster_id?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      browseable: type('boolean').describe('Indicates if the share is browseable'),
      cephfs: type({
        path: type('string').describe('Path within the CephFS file system'),
        provider: type('string').describe("Provider of the CephFS share, e.g., 'samba-vfs'"),
        subvolume: type('string').describe('Subvolume within the CephFS file system'),
        subvolumegroup: type('string').describe('Subvolume Group in CephFS file system'),
        volume: type('string').describe('Name of the CephFS file system'),
      }).describe('Configuration for the CephFS share'),
      cluster_id: type('string').describe('Unique identifier for the cluster'),
      intent: type('string').describe(
        "Desired state of the resource, e.g., 'present' or 'removed'",
      ),
      name: type('string').describe('Name of the share'),
      read_bw_limit: type('number.integer').describe('QoS: max read bandwidth B/s (0=disabled)'),
      read_delay_max: type('number.integer').describe('QoS: max read delay in seconds (0-300)'),
      read_iops_limit: type('number.integer').describe('QoS: max read IOPS (0=disabled)'),
      readonly: type('boolean').describe('Indicates if the share is read-only'),
      resource_type: type('string').describe('ceph.smb.share'),
      share_id: type('string').describe('Unique identifier for the share'),
      write_bw_limit: type('number.integer').describe('QoS: max write bandwidth B/s (0=disabled)'),
      write_delay_max: type('number.integer').describe('QoS: max write delay in seconds (0-300)'),
      write_iops_limit: type('number.integer').describe('QoS: max write IOPS (0=disabled)'),
    })['~standard'],
  },
})

export const postApiSmbShareHandler = defineHandler({
  json: {
    '~standard': type({ share_resource: type('string').describe('share_resource') })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        results: type(
          type({
            resource: type({
              browseable: type('boolean').describe('Indicates if the share is browseable'),
              cephfs: type({
                path: type('string').describe('Path within the CephFS file system'),
                provider: type('string').describe(
                  "Provider of the CephFS share, e.g., 'samba-vfs'",
                ),
                subvolume: type('string').describe('Subvolume within the CephFS file system'),
                subvolumegroup: type('string').describe('Subvolume Group in CephFS file system'),
                volume: type('string').describe('Name of the CephFS file system'),
              }).describe('Configuration for the CephFS share'),
              cluster_id: type('string').describe('Unique identifier for the cluster'),
              intent: type('string').describe(
                "Desired state of the resource, e.g., 'present' or 'removed'",
              ),
              name: type('string').describe('Name of the share'),
              read_bw_limit: type('number.integer').describe(
                'QoS: max read bandwidth B/s (0=disabled)',
              ),
              read_delay_max: type('number.integer').describe(
                'QoS: max read delay in seconds (0-300)',
              ),
              read_iops_limit: type('number.integer').describe('QoS: max read IOPS (0=disabled)'),
              readonly: type('boolean').describe('Indicates if the share is read-only'),
              resource_type: type('string').describe('ceph.smb.share'),
              share_id: type('string').describe('Unique identifier for the share'),
              write_bw_limit: type('number.integer').describe(
                'QoS: max write bandwidth B/s (0=disabled)',
              ),
              write_delay_max: type('number.integer').describe(
                'QoS: max write delay in seconds (0-300)',
              ),
              write_iops_limit: type('number.integer').describe('QoS: max write IOPS (0=disabled)'),
            }).describe('Resource'),
            state: type('string').describe(
              "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
            ),
            success: type('boolean').describe('Indicates if the operation was successful'),
          }),
        )
          .array()
          .describe('List of operation results'),
        success: type('boolean').describe('Indicates if the overall operation was successful'),
      }),
    ).or(type({}))['~standard'],
  },
})

export const putApiSmbShareQosHandler = defineHandler({
  json: {
    '~standard': type({
      cluster_id: type('string').describe('Unique identifier for the cluster'),
      'read_bw_limit?': type('number.integer').describe('Max read bandwidth B/s (0=disabled)'),
      'read_delay_max?': type('number.integer').describe('Max read delay in seconds (0-300)'),
      'read_iops_limit?': type('number.integer').describe('Max read IOPS (0=disabled, 0-1000000)'),
      share_id: type('string').describe('Unique identifier for the share'),
      'write_bw_limit?': type('number.integer').describe('Max write bandwidth B/s (0=disabled)'),
      'write_delay_max?': type('number.integer').describe('Max write delay in seconds (0-300)'),
      'write_iops_limit?': type('number.integer').describe(
        'Max write IOPS (0=disabled, 0-1000000)',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiSmbShareClusterIdShareIdHandler = defineHandler({
  param: { '~standard': type({ cluster_id: 'string', share_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      browseable: type('boolean').describe('Indicates if the share is browseable'),
      cephfs: type({
        path: type('string').describe('Path within the CephFS file system'),
        provider: type('string').describe("Provider of the CephFS share, e.g., 'samba-vfs'"),
        subvolume: type('string').describe('Subvolume within the CephFS file system'),
        subvolumegroup: type('string').describe('Subvolume Group in CephFS file system'),
        volume: type('string').describe('Name of the CephFS file system'),
      }).describe('Configuration for the CephFS share'),
      cluster_id: type('string').describe('Unique identifier for the cluster'),
      intent: type('string').describe(
        "Desired state of the resource, e.g., 'present' or 'removed'",
      ),
      name: type('string').describe('Name of the share'),
      read_bw_limit: type('number.integer').describe('QoS: max read bandwidth B/s (0=disabled)'),
      read_delay_max: type('number.integer').describe('QoS: max read delay in seconds (0-300)'),
      read_iops_limit: type('number.integer').describe('QoS: max read IOPS (0=disabled)'),
      readonly: type('boolean').describe('Indicates if the share is read-only'),
      resource_type: type('string').describe('ceph.smb.share'),
      share_id: type('string').describe('Unique identifier for the share'),
      write_bw_limit: type('number.integer').describe('QoS: max write bandwidth B/s (0=disabled)'),
      write_delay_max: type('number.integer').describe('QoS: max write delay in seconds (0-300)'),
      write_iops_limit: type('number.integer').describe('QoS: max write IOPS (0=disabled)'),
    })['~standard'],
  },
})

export const deleteApiSmbShareClusterIdShareIdHandler = defineHandler({
  param: { '~standard': type({ cluster_id: 'string', share_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiSmbUsersgroupsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'intent?': type('string').describe(
          "Desired state of the resource, e.g., 'present' or 'removed'",
        ),
        'linked_to_cluster?': type('string').describe(
          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
        ),
        'resource_type?': type('string').describe('ceph.smb.usersgroups'),
        'users_groups_id?': type('string').describe(
          'A short string identifying the usersgroups resource',
        ),
        'values?': type({
          groups: type(type({ name: type('string').describe('The name of the group') }))
            .array()
            .describe('List of group objects, each containing a name'),
          users: type(
            type({
              name: type('string').describe('The user name'),
              password: type('string').describe('The password for the user'),
            }),
          )
            .array()
            .describe('List of user objects, each containing a name and password'),
        }).describe('Required object containing users and groups information'),
      }),
    ).array()['~standard'],
  },
})

export const postApiSmbUsersgroupsHandler = defineHandler({
  json: { '~standard': type({ usersgroups: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        results: type(
          type({
            resource: type({
              results: type(
                type({
                  resource: type({
                    auth: type({
                      password: type('string').describe('Password for authentication'),
                      username: type('string').describe('Username for authentication'),
                    }).describe('Authentication credentials'),
                    auth_id: type('string').describe(
                      'Unique identifier for the join auth resource',
                    ),
                    intent: type('string').describe(
                      "Desired state of the resource, e.g., 'present' or 'removed'",
                    ),
                    linked_to_cluster: type('string').describe(
                      'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                    ),
                    resource_type: type('string').describe('ceph.smb.join.auth'),
                  }).describe('Resource'),
                  state: type('string').describe(
                    "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                  ),
                  success: type('boolean').describe('Indicates if the operation was successful'),
                }),
              )
                .array()
                .describe('List of operation results'),
              success: type('boolean').describe(
                'Indicates if the overall operation was successful',
              ),
            }).describe('Resource'),
            state: type('string').describe(
              "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
            ),
            success: type('boolean').describe('Indicates if the operation was successful'),
          }),
        )
          .array()
          .describe('List of operation results'),
        success: type('boolean').describe('Indicates if the overall operation was successful'),
      }),
    ).or(type({}))['~standard'],
  },
})

export const getApiSmbUsersgroupsUsersGroupsIdHandler = defineHandler({
  param: { '~standard': type({ users_groups_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      intent: type('string').describe(
        "Desired state of the resource, e.g., 'present' or 'removed'",
      ),
      linked_to_cluster: type('string').describe(
        'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
      ),
      resource_type: type('string').describe('ceph.smb.usersgroups'),
      users_groups_id: type('string').describe(
        'A short string identifying the usersgroups resource',
      ),
      values: type({
        groups: type(type({ name: type('string').describe('The name of the group') }))
          .array()
          .describe('List of group objects, each containing a name'),
        users: type(
          type({
            name: type('string').describe('The user name'),
            password: type('string').describe('The password for the user'),
          }),
        )
          .array()
          .describe('List of user objects, each containing a name and password'),
      }).describe('Required object containing users and groups information'),
    })['~standard'],
  },
})

export const deleteApiSmbUsersgroupsUsersGroupsIdHandler = defineHandler({
  param: { '~standard': type({ users_groups_id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiSummaryHandler = defineHandler({
  response: {
    '~standard': type({
      executing_tasks: type('string[]').describe(''),
      finished_tasks: type(
        type({
          begin_time: type('string').describe(''),
          duration: type('number.integer').describe(''),
          end_time: type('string').describe(''),
          exception: type('string').describe(''),
          metadata: type({ pool: type('number.integer').describe('') }).describe(''),
          name: type('string').describe(''),
          progress: type('number.integer').describe(''),
          ret_value: type('string').describe(''),
          success: type('boolean').describe(''),
        }),
      )
        .array()
        .describe(''),
      have_mon_connection: type('string').describe(''),
      health_status: type('string').describe(''),
      mgr_host: type('string').describe(''),
      mgr_id: type('string').describe(''),
      rbd_mirroring: type({
        errors: type('number.integer').describe(''),
        warnings: type('number.integer').describe(''),
      }).describe(''),
      version: type('string').describe(''),
    })['~standard'],
  },
})

export const getApiTaskHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      executing_tasks: type('string').describe('ongoing executing tasks'),
      finished_tasks: type(
        type({
          begin_time: type('string').describe('Task begin time'),
          duration: type('number.integer').describe(''),
          end_time: type('string').describe('Task end time'),
          exception: type('boolean').describe(''),
          metadata: type({ pool: type('number.integer').describe('') }).describe(''),
          name: type('string').describe('finished tasks name'),
          progress: type('number.integer').describe('Progress of tasks'),
          ret_value: type('boolean').describe(''),
          success: type('boolean').describe(''),
        }),
      )
        .array()
        .describe(''),
    })['~standard'],
  },
})

export const putApiTelemetryHandler = defineHandler({
  json: { '~standard': type({ 'enable?': 'boolean', 'license_name?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiTelemetryReportHandler = defineHandler({
  response: {
    '~standard': type({
      device_report: type('string').describe(''),
      report: type({
        balancer: type({
          active: type('boolean').describe(''),
          mode: type('string').describe(''),
        }).describe(''),
        channels: type('string[]').describe(''),
        channels_available: type('string[]').describe(''),
        config: type({
          active_changed: type('string[]').describe(''),
          cluster_changed: type('string[]').describe(''),
        }).describe(''),
        crashes: type('number.integer[]').describe(''),
        created: type('string').describe(''),
        crush: type({
          bucket_algs: type({ straw2: type('number.integer').describe('') }).describe(''),
          bucket_sizes: type({
            '1': type('number.integer').describe(''),
            '3': type('number.integer').describe(''),
          }).describe(''),
          bucket_types: type({
            '1': type('number.integer').describe(''),
            '11': type('number.integer').describe(''),
          }).describe(''),
          compat_weight_set: type('boolean').describe(''),
          device_classes: type('number.integer[]').describe(''),
          num_buckets: type('number.integer').describe(''),
          num_devices: type('number.integer').describe(''),
          num_rules: type('number.integer').describe(''),
          num_types: type('number.integer').describe(''),
          num_weight_sets: type('number.integer').describe(''),
          tunables: type({
            allowed_bucket_algs: type('number.integer').describe(''),
            choose_local_fallback_tries: type('number.integer').describe(''),
            choose_local_tries: type('number.integer').describe(''),
            choose_total_tries: type('number.integer').describe(''),
            chooseleaf_descend_once: type('number.integer').describe(''),
            chooseleaf_stable: type('number.integer').describe(''),
            chooseleaf_vary_r: type('number.integer').describe(''),
            has_v2_rules: type('number.integer').describe(''),
            has_v3_rules: type('number.integer').describe(''),
            has_v4_buckets: type('number.integer').describe(''),
            has_v5_rules: type('number.integer').describe(''),
            legacy_tunables: type('number.integer').describe(''),
            minimum_required_version: type('string').describe(''),
            optimal_tunables: type('number.integer').describe(''),
            profile: type('string').describe(''),
            require_feature_tunables: type('number.integer').describe(''),
            require_feature_tunables2: type('number.integer').describe(''),
            require_feature_tunables3: type('number.integer').describe(''),
            require_feature_tunables5: type('number.integer').describe(''),
            straw_calc_version: type('number.integer').describe(''),
          }).describe(''),
        }).describe(''),
        fs: type({
          count: type('number.integer').describe(''),
          feature_flags: type({
            enable_multiple: type('boolean').describe(''),
            ever_enabled_multiple: type('boolean').describe(''),
          }).describe(''),
          filesystems: type('number.integer[]').describe(''),
          num_standby_mds: type('number.integer').describe(''),
          total_num_mds: type('number.integer').describe(''),
        }).describe(''),
        hosts: type({
          num: type('number.integer').describe(''),
          num_with_mds: type('number.integer').describe(''),
          num_with_mgr: type('number.integer').describe(''),
          num_with_mon: type('number.integer').describe(''),
          num_with_osd: type('number.integer').describe(''),
        }).describe(''),
        leaderboard: type('boolean').describe(''),
        license: type('string').describe(''),
        metadata: type({
          mon: type({
            arch: type({ x86_64: type('number.integer').describe('') }).describe(''),
            ceph_version: type({
              'ceph version 16.0.0-3151-gf202994fcf': type('number.integer').describe(''),
            }).describe(''),
            cpu: type({
              'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': type('number.integer').describe(''),
            }).describe(''),
            distro: type({ centos: type('number.integer').describe('') }).describe(''),
            distro_description: type({
              'CentOS Linux 8 (Core)': type('number.integer').describe(''),
            }).describe(''),
            kernel_description: type({
              '#1 SMP Wed Jul 1 19:53:01 UTC 2020': type('number.integer').describe(''),
            }).describe(''),
            kernel_version: type({
              '5.7.7-200.fc32.x86_64': type('number.integer').describe(''),
            }).describe(''),
            os: type({ Linux: type('number.integer').describe('') }).describe(''),
          }).describe(''),
          osd: type({
            arch: type({ x86_64: type('number.integer').describe('') }).describe(''),
            ceph_version: type({
              'ceph version 16.0.0-3151-gf202994fcf': type('number.integer').describe(''),
            }).describe(''),
            cpu: type({
              'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': type('number.integer').describe(''),
            }).describe(''),
            distro: type({ centos: type('number.integer').describe('') }).describe(''),
            distro_description: type({
              'CentOS Linux 8 (Core)': type('number.integer').describe(''),
            }).describe(''),
            kernel_description: type({
              '#1 SMP Wed Jul 1 19:53:01 UTC 2020': type('number.integer').describe(''),
            }).describe(''),
            kernel_version: type({
              '5.7.7-200.fc32.x86_64': type('number.integer').describe(''),
            }).describe(''),
            os: type({ Linux: type('number.integer').describe('') }).describe(''),
            osd_objectstore: type({ bluestore: type('number.integer').describe('') }).describe(''),
            rotational: type({ '1': type('number.integer').describe('') }).describe(''),
          }).describe(''),
        }).describe(''),
        mon: type({
          count: type('number.integer').describe(''),
          features: type({
            optional: type('number.integer[]').describe(''),
            persistent: type('string[]').describe(''),
          }).describe(''),
          ipv4_addr_mons: type('number.integer').describe(''),
          ipv6_addr_mons: type('number.integer').describe(''),
          min_mon_release: type('number.integer').describe(''),
          v1_addr_mons: type('number.integer').describe(''),
          v2_addr_mons: type('number.integer').describe(''),
        }).describe(''),
        osd: type({
          cluster_network: type('boolean').describe(''),
          count: type('number.integer').describe(''),
          require_min_compat_client: type('string').describe(''),
          require_osd_release: type('string').describe(''),
        }).describe(''),
        pools: type(
          type({
            cache_mode: type('string').describe(''),
            erasure_code_profile: type('string').describe(''),
            min_size: type('number.integer').describe(''),
            pg_autoscale_mode: type('string').describe(''),
            pg_num: type('number.integer').describe(''),
            pgp_num: type('number.integer').describe(''),
            pool: type('number.integer').describe(''),
            size: type('number.integer').describe(''),
            target_max_bytes: type('number.integer').describe(''),
            target_max_objects: type('number.integer').describe(''),
            type: type('string').describe(''),
          }),
        )
          .array()
          .describe(''),
        rbd: type({
          mirroring_by_pool: type('boolean[]').describe(''),
          num_images_by_pool: type('number.integer[]').describe(''),
          num_pools: type('number.integer').describe(''),
        }).describe(''),
        report_id: type('string').describe(''),
        report_timestamp: type('string').describe(''),
        report_version: type('number.integer').describe(''),
        rgw: type({
          count: type('number.integer').describe(''),
          frontends: type('string[]').describe(''),
          zonegroups: type('number.integer').describe(''),
          zones: type('number.integer').describe(''),
        }).describe(''),
        services: type({ rgw: type('number.integer').describe('') }).describe(''),
        usage: type({
          pg_num: type('number.integer').describe(''),
          pools: type('number.integer').describe(''),
          total_avail_bytes: type('number.integer').describe(''),
          total_bytes: type('number.integer').describe(''),
          total_used_bytes: type('number.integer').describe(''),
        }).describe(''),
      }).describe(''),
    })['~standard'],
  },
})

export const getApiUserHandler = defineHandler({
  response: {
    '~standard': type({
      email: type('string').describe('User email address'),
      enabled: type('boolean').describe('Is the user enabled?'),
      lastUpdate: type('number.integer').describe('Details last updated'),
      name: type('string').describe('User Name'),
      pwdExpirationDate: type('string').describe('Password Expiration date'),
      pwdUpdateRequired: type('boolean').describe('Is Password Update Required?'),
      roles: type('string[]').describe('User Roles'),
      username: type('string').describe('Username of the user'),
    })['~standard'],
  },
})

export const postApiUserHandler = defineHandler({
  json: {
    '~standard': type({
      'email?': 'string',
      'enabled?': 'boolean',
      'name?': 'string',
      'password?': 'string',
      'pwdExpirationDate?': 'string',
      'pwdUpdateRequired?': 'boolean',
      'roles?': 'string',
      'username?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiUserValidatePasswordHandler = defineHandler({
  json: {
    '~standard': type({ 'old_password?': 'string', password: 'string', 'username?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiUserUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putApiUserUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'email?': 'string',
      'enabled?': 'string',
      'name?': 'string',
      'password?': 'string',
      'pwdExpirationDate?': 'string',
      'pwdUpdateRequired?': 'boolean',
      'roles?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const deleteApiUserUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiUserUsernameChangePasswordHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  json: { '~standard': type({ new_password: 'string', old_password: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})
