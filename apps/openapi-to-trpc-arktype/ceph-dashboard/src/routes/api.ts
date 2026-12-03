import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiAuth: t.procedure
    .input(
      type({
        password: type('string').describe('Password'),
        'ttl?': type('number.integer').describe('Token Time to Live (in hours)'),
        username: type('string').describe('Username'),
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthCheck: t.procedure
    .input(type({ token: 'string' }))
    .output(
      type({
        permissions: type({ cephfs: type('string[]').describe('') }).describe(
          'List of permissions acquired',
        ),
        pwdUpdateRequired: type('boolean').describe('Is password update required?'),
        sso: type('boolean').describe('Uses single sign on?'),
        username: type('string').describe('Username'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthLogout: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBlockImage: t.procedure
    .input(
      type({
        'pool_name?': 'string',
        'namespace?': 'string',
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'search?': 'string',
        'sort?': 'string',
      }),
    )
    .output(
      type(
        type({
          'pool_name?': type('string').describe('pool name'),
          'value?': type('string[]').describe(''),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImage: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockImageCloneFormatVersion: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBlockImageDefaultFeatures: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBlockImageTrash: t.procedure
    .input(type({ 'pool_name?': 'string' }))
    .output(
      type(
        type({
          'pool_name?': type('string').describe('pool name'),
          'status?': type('number.integer').describe(''),
          'value?': type('string[]').describe(''),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageTrashPurge: t.procedure
    .input(type({ 'pool_name?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockImageTrashImageIdSpec: t.procedure
    .input(type({ image_id_spec: 'string', 'force?': 'boolean' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageTrashImageIdSpecRestore: t.procedure
    .input(type({ image_id_spec: 'string', new_image_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockImageImageSpec: t.procedure
    .input(type({ image_spec: 'string', 'omit_usage?': 'boolean' }))
    .output(
      type(
        type({
          'pool_name?': type('string').describe('pool name'),
          'value?': type('string[]').describe(''),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockImageImageSpec: t.procedure
    .input(
      type({
        image_spec: 'string',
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockImageImageSpec: t.procedure
    .input(type({ image_spec: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecCopy: t.procedure
    .input(
      type({
        image_spec: 'string',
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecFlatten: t.procedure
    .input(type({ image_spec: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecMoveTrash: t.procedure
    .input(type({ image_spec: 'string', 'delay?': 'number.integer' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecSnap: t.procedure
    .input(type({ image_spec: 'string', mirrorImageSnapshot: 'string', snapshot_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockImageImageSpecSnapSnapshotName: t.procedure
    .input(
      type({
        image_spec: 'string',
        snapshot_name: 'string',
        'is_protected?': 'boolean',
        'new_snap_name?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockImageImageSpecSnapSnapshotName: t.procedure
    .input(type({ image_spec: 'string', snapshot_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecSnapSnapshotNameClone: t.procedure
    .input(
      type({
        image_spec: 'string',
        snapshot_name: 'string',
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockImageImageSpecSnapSnapshotNameRollback: t.procedure
    .input(type({ image_spec: 'string', snapshot_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolPoolName: t.procedure
    .input(type({ pool_name: 'string' }))
    .output(type({ mirror_mode: type('string').describe('Mirror Mode') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockMirroringPoolPoolName: t.procedure
    .input(type({ pool_name: 'string', 'mirror_mode?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockMirroringPoolPoolNameBootstrapPeer: t.procedure
    .input(type({ pool_name: 'string', direction: 'string', token: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockMirroringPoolPoolNameBootstrapToken: t.procedure
    .input(type({ pool_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolPoolNamePeer: t.procedure
    .input(type({ pool_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockMirroringPoolPoolNamePeer: t.procedure
    .input(
      type({
        pool_name: 'string',
        client_id: 'string',
        cluster_name: 'string',
        'key?': 'string',
        'mon_host?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolPoolNamePeerPeerUuid: t.procedure
    .input(type({ pool_name: 'string', peer_uuid: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockMirroringPoolPoolNamePeerPeerUuid: t.procedure
    .input(
      type({
        pool_name: 'string',
        peer_uuid: 'string',
        'client_id?': 'string',
        'cluster_name?': 'string',
        'key?': 'string',
        'mon_host?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockMirroringPoolPoolNamePeerPeerUuid: t.procedure
    .input(type({ pool_name: 'string', peer_uuid: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringSiteName: t.procedure
    .output(type({ site_name: type('string').describe('Site Name') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockMirroringSiteName: t.procedure
    .input(type({ site_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringSummary: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockMirroringPoolNameImageNameSummary: t.procedure
    .input(type({ pool_name: 'string', image_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroup: t.procedure
    .input(type({ pool_name: 'string', 'namespace?': 'string' }))
    .output(
      type(
        type({
          'group?': type('string').describe('group name'),
          'num_images?': type('number.integer').describe(''),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroup: t.procedure
    .input(
      type({
        pool_name: 'string',
        name: type('string').describe('Name for the new group'),
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroupGroupName: t.procedure
    .input(type({ pool_name: 'string', group_name: 'string', 'namespace?': 'string' }))
    .output(
      type({
        images: type(type({}))
          .array()
          .describe('List of images in the group with their pool, namespace, and name'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockPoolPoolNameGroupGroupName: t.procedure
    .input(
      type({
        pool_name: 'string',
        group_name: 'string',
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
        new_name: type('string').describe('New name for the group'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameGroupGroupName: t.procedure
    .input(type({ pool_name: 'string', group_name: 'string', 'namespace?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroupGroupNameImage: t.procedure
    .input(
      type({
        pool_name: 'string',
        group_name: 'string',
        image_name: type('string').describe('Name of the image to add to the group'),
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameGroupGroupNameImage: t.procedure
    .input(
      type({
        pool_name: 'string',
        group_name: 'string',
        image_name: 'string',
        'namespace?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroupGroupNameSnap: t.procedure
    .input(type({ pool_name: 'string', group_name: 'string', 'namespace?': 'string' }))
    .output(
      type(
        type({
          'id?': type('string').describe('snapshot id'),
          'name?': type('string').describe('snapshot name'),
          'namespace_type?': type('number.integer').describe('namespace type'),
          'state?': type('number.integer').describe('snapshot state'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroupGroupNameSnap: t.procedure
    .input(
      type({
        pool_name: 'string',
        group_name: 'string',
        'flags?': type('number.integer').describe('Snapshot creation flags (optional)'),
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
        snapshot_name: type('string').describe('Name for the new snapshot'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName: t.procedure
    .input(
      type({
        pool_name: 'string',
        group_name: 'string',
        snapshot_name: 'string',
        'namespace?': 'string',
      }),
    )
    .output(
      type({
        id: type('string').describe('snapshot id'),
        image_snap_name: type('string').describe('image snapshot name'),
        image_snaps: type(type({})).array().describe('image snapshots'),
        name: type('string').describe('snapshot name'),
        namespace_type: type('number.integer').describe('namespace type'),
        state: type('number.integer').describe('snapshot state'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName: t.procedure
    .input(
      type({
        pool_name: 'string',
        group_name: 'string',
        snapshot_name: 'string',
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
        'new_snap_name?': type('string').describe('New name for the snapshot'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName: t.procedure
    .input(
      type({
        pool_name: 'string',
        group_name: 'string',
        snapshot_name: 'string',
        'namespace?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollback: t.procedure
    .input(
      type({
        pool_name: 'string',
        group_name: 'string',
        snapshot_name: 'string',
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlockPoolPoolNameNamespace: t.procedure
    .input(type({ pool_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlockPoolPoolNameNamespace: t.procedure
    .input(type({ pool_name: 'string', namespace: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBlockPoolPoolNameNamespaceNamespace: t.procedure
    .input(type({ pool_name: 'string', namespace: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfs: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCephfs: t.procedure
    .input(
      type({
        'data_pool?': 'string',
        'metadata_pool?': 'string',
        name: 'string',
        service_spec: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsAuth: t.procedure
    .input(
      type({
        caps: type('string').describe('Path and given capabilities'),
        client_id: type('string').describe('Cephx user ID'),
        fs_name: type('string').describe('File system name'),
        root_squash: type('string').describe('File System Identifier'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirror: t.procedure
    .input(
      type({
        fs_name: type('string').describe('File system name'),
        token: type('string').describe('Bootstrap token'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorDaemonStatus: t.procedure
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorDirectory: t.procedure
    .input(
      type({
        fs_name: type('string').describe('File system name'),
        path: type('string').describe('Directory path to mirror'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsMirrorDirectory: t.procedure
    .input(type({ fs_name: 'string', path: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorDirectoryFsName: t.procedure
    .input(type({ fs_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorDisable: t.procedure
    .input(type({ fs_name: type('string').describe('File system name') }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorEnable: t.procedure
    .input(type({ fs_name: type('string').describe('File system name') }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorToken: t.procedure
    .input(
      type({
        client_name: type('string').describe("Client entity's name"),
        fs_name: type('string').describe('File system name'),
        site_name: type('string').describe('Site name'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorFsName: t.procedure
    .input(type({ fs_name: 'string' }))
    .output(
      type(
        type({
          'uuid?': type({
            client_name: type('string').describe('Ceph client name'),
            fs_name: type('string').describe('File system name'),
            site_name: type('string').describe('Remote site name'),
          }).describe('Peer ID'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorFsNameCheckpoint: t.procedure
    .input(type({ fs_name: 'string', path: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorFsNameCheckpoint: t.procedure
    .input(
      type({
        fs_name: 'string',
        path: type('string').describe('Mirrored directory path'),
        snap_name: type('string').describe('Snapshot name'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsMirrorFsNameCheckpoint: t.procedure
    .input(type({ fs_name: 'string', path: 'string', snap_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsMirrorFsNameCheckpointNow: t.procedure
    .input(type({ fs_name: 'string', path: type('string').describe('Mirrored directory path') }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsMirrorFsNameStatus: t.procedure
    .input(type({ fs_name: 'string', 'path?': 'string', 'peer_id?': 'string' }))
    .output(
      type({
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
                state: type('string').describe(
                  'Mirror sync state: idle, syncing, stale, or failed',
                ),
              }).describe('Sync statistics keyed by peer UUID'),
            }).describe('Peer sync statistics for the mirrored directory'),
          }).describe('Mirror directory metrics keyed by absolute path'),
        }).describe('Snapshot mirror sync metrics grouped by mirrored directory path'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsMirrorFsNamePeerUuid: t.procedure
    .input(type({ fs_name: 'string', peer_uuid: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsRemoveName: t.procedure
    .input(type({ name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsRename: t.procedure
    .input(
      type({
        name: type('string').describe('Existing FS Name'),
        new_name: type('string').describe('New FS Name'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSnapshotSchedule: t.procedure
    .input(
      type({
        fs: 'string',
        'group?': 'string',
        path: 'string',
        'retention_policy?': 'string',
        snap_schedule: 'string',
        start: 'string',
        'subvol?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSnapshotScheduleFs: t.procedure
    .input(type({ fs: 'string', 'path?': 'string', 'recursive?': 'boolean' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSnapshotScheduleFsPath: t.procedure
    .input(
      type({
        fs: 'string',
        path: 'string',
        'group?': 'string',
        'retention_to_add?': 'string',
        'retention_to_remove?': 'string',
        'subvol?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSnapshotScheduleFsPathActivate: t.procedure
    .input(
      type({
        fs: 'string',
        path: 'string',
        'group?': 'string',
        schedule: 'string',
        start: 'string',
        'subvol?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSnapshotScheduleFsPathDeactivate: t.procedure
    .input(
      type({
        fs: 'string',
        path: 'string',
        'group?': 'string',
        schedule: 'string',
        start: 'string',
        'subvol?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshot: t.procedure
    .input(
      type({
        fs: 'string',
        path: 'string',
        schedule: 'string',
        start: 'string',
        'retention_policy?': 'string',
        'subvol?': 'string',
        'group?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolume: t.procedure
    .input(type({ subvol_name: 'string', vol_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolumeGroup: t.procedure
    .input(type({ group_name: 'string', vol_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeGroupVolName: t.procedure
    .input(type({ vol_name: 'string', 'info?': 'boolean' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSubvolumeGroupVolName: t.procedure
    .input(type({ vol_name: 'string', group_name: 'string', size: 'number.integer' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSubvolumeGroupVolName: t.procedure
    .input(type({ vol_name: 'string', group_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeGroupVolNameInfo: t.procedure
    .input(type({ vol_name: 'string', group_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolumeSnapshot: t.procedure
    .input(
      type({
        'group_name?': 'string',
        snap_name: 'string',
        subvol_name: 'string',
        vol_name: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsSubvolumeSnapshotClone: t.procedure
    .input(
      type({
        clone_name: 'string',
        'group_name?': 'string',
        snap_name: 'string',
        subvol_name: 'string',
        'target_group_name?': 'string',
        vol_name: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeSnapshotVolNameSubvolName: t.procedure
    .input(
      type({
        vol_name: 'string',
        subvol_name: 'string',
        'group_name?': 'string',
        'info?': 'boolean',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSubvolumeSnapshotVolNameSubvolName: t.procedure
    .input(
      type({
        vol_name: 'string',
        subvol_name: 'string',
        snap_name: 'string',
        'group_name?': 'string',
        'force?': 'boolean',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo: t.procedure
    .input(
      type({
        vol_name: 'string',
        subvol_name: 'string',
        snap_name: 'string',
        'group_name?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolName: t.procedure
    .input(type({ vol_name: 'string', 'group_name?': 'string', 'info?': 'boolean' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSubvolumeVolName: t.procedure
    .input(
      type({
        vol_name: 'string',
        'group_name?': 'string',
        size: 'number.integer',
        subvol_name: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsSubvolumeVolName: t.procedure
    .input(
      type({
        vol_name: 'string',
        subvol_name: 'string',
        'group_name?': 'string',
        'retain_snapshots?': 'boolean',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolNameExists: t.procedure
    .input(type({ vol_name: 'string', 'group_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolNameInfo: t.procedure
    .input(type({ vol_name: 'string', subvol_name: 'string', 'group_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsSubvolumeVolNameSnapshotVisibility: t.procedure
    .input(type({ vol_name: 'string', subvol_name: 'string', 'group_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsSubvolumeVolNameSnapshotVisibility: t.procedure
    .input(
      type({ vol_name: 'string', 'group_name?': 'string', subvol_name: 'string', value: 'string' }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsId: t.procedure
    .input(type({ fs_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdClientClientId: t.procedure
    .input(type({ fs_id: 'string', client_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdClients: t.procedure
    .input(type({ fs_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdGetRootDirectory: t.procedure
    .input(type({ fs_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdLsDir: t.procedure
    .input(type({ fs_id: 'string', 'path?': 'string', 'depth?': 'number.integer' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdMdsCounters: t.procedure
    .input(type({ fs_id: 'string', 'counters?': 'number.integer' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdQuota: t.procedure
    .input(type({ fs_id: 'string', path: 'string' }))
    .output(
      type({
        max_bytes: type('number.integer').describe(''),
        max_files: type('number.integer').describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsFsIdQuota: t.procedure
    .input(
      type({ fs_id: 'string', 'max_bytes?': 'string', 'max_files?': 'string', path: 'string' }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCephfsFsIdRenamePath: t.procedure
    .input(type({ fs_id: 'string', dst_path: 'string', src_path: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsFsIdSnapshot: t.procedure
    .input(type({ fs_id: 'string', 'name?': 'string', path: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdSnapshot: t.procedure
    .input(type({ fs_id: 'string', path: 'string', name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCephfsFsIdStatfs: t.procedure
    .input(type({ fs_id: 'string', path: 'string' }))
    .output(
      type({
        bytes: type('number.integer').describe(''),
        files: type('number.integer').describe(''),
        subdirs: type('number.integer').describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsFsIdTree: t.procedure
    .input(type({ fs_id: 'string', path: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdTree: t.procedure
    .input(type({ fs_id: 'string', path: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCephfsFsIdUnlink: t.procedure
    .input(type({ fs_id: 'string', path: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCephfsFsIdWriteToFile: t.procedure
    .input(type({ fs_id: 'string', buf: 'string', path: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCluster: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiCluster: t.procedure
    .input(type({ status: type('string').describe('Cluster Status') }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterUpgrade: t.procedure
    .input(type({ 'tags?': 'boolean', 'image?': 'string', 'show_all_versions?': 'boolean' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiClusterUpgradePause: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiClusterUpgradeResume: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClusterUpgradeStart: t.procedure
    .input(
      type({
        'daemon_types?': 'string',
        'host_placement?': 'string',
        'image?': 'string',
        'limit?': 'string',
        'services?': 'string',
        'version?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterUpgradeStatus: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiClusterUpgradeStop: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiClusterUser: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiClusterUser: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClusterUser: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClusterUserExport: t.procedure
    .input(type({ entities: type('string[]').describe('List of entities to export') }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiClusterUserUserEntities: t.procedure
    .input(type({ user_entities: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterConf: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiClusterConf: t.procedure
    .input(type({ options: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClusterConf: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterConfFilter: t.procedure
    .input(type({ 'names?': 'string' }))
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClusterConfName: t.procedure
    .input(type({ name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiClusterConfName: t.procedure
    .input(type({ name: 'string', section: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCrushRule: t.procedure
    .output(
      type({
        max_size: type('number.integer').describe('Maximum size of Rule'),
        min_size: type('number.integer').describe('Minimum size of Rule'),
        rule_id: type('number.integer').describe('Rule ID'),
        rule_name: type('string').describe('Rule Name'),
        ruleset: type('number.integer').describe('RuleSet related to the rule'),
        steps: type(type({})).array().describe('Steps included in the rule'),
        type: type('number.integer').describe('Type of Rule'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCrushRule: t.procedure
    .input(
      type({
        'device_class?': 'string',
        failure_domain: 'string',
        name: 'string',
        'pool_type?': 'string',
        'profile?': 'string',
        'root?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCrushRuleName: t.procedure
    .input(type({ name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCrushRuleName: t.procedure
    .input(type({ name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDaemon: t.procedure
    .input(type({ 'daemon_types?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDaemonDaemonName: t.procedure
    .input(
      type({
        daemon_name: 'string',
        'action?': 'string',
        'container_image?': 'string',
        'force?': type('boolean').describe(
          'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiErasureCodeProfile: t.procedure
    .output(
      type(
        type({
          'crush-failure-domain?': type('string').describe(''),
          'k?': type('number.integer').describe('Number of data chunks'),
          'm?': type('number.integer').describe('Number of coding chunks'),
          'name?': type('string').describe('Name of the profile'),
          'plugin?': type('string').describe('Plugin Info'),
          'technique?': type('string').describe(''),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiErasureCodeProfile: t.procedure
    .input(type({ name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiErasureCodeProfileName: t.procedure
    .input(type({ name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiErasureCodeProfileName: t.procedure
    .input(type({ name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeatureToggles: t.procedure
    .output(
      type({
        cephfs: type('boolean').describe(''),
        iscsi: type('boolean').describe(''),
        mirroring: type('boolean').describe(''),
        nfs: type('boolean').describe(''),
        rbd: type('boolean').describe(''),
        rgw: type('boolean').describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeedback: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFeedback: t.procedure
    .input(
      type({
        'api_key?': 'string',
        description: 'string',
        project: 'string',
        subject: 'string',
        tracker: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeedbackApiKey: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFeedbackApiKey: t.procedure
    .input(type({ api_key: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFeedbackApiKey: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiGrafanaDashboards: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiGrafanaUrl: t.procedure
    .output(type({ instance: type('string').describe('grafana instance') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGrafanaValidationParams: t.procedure
    .input(type({ params: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHardwareCompression: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHardwareHosts: t.procedure
    .input(
      type({
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'sort?': 'string',
        'search?': 'string',
      }),
    )
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHardwareHostsHostname: t.procedure
    .input(type({ hostname: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHardwareSummary: t.procedure
    .input(type({ 'categories?': 'string', 'hostname?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealthFull: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthGetClusterCapacity: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthGetClusterFsid: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthGetTelemetryStatus: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthMinimal: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealthSnapshot: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHost: t.procedure
    .input(
      type({
        'sources?': 'string',
        'facts?': 'boolean',
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'search?': 'string',
        'sort?': 'string',
        'include_service_instances?': 'boolean',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHost: t.procedure
    .input(
      type({
        'addr?': type('string').describe('Network Address'),
        hostname: type('string').describe('Hostname'),
        'labels?': type('string[]').describe('Host Labels'),
        'status?': type('string').describe('Host Status'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostname: t.procedure
    .input(type({ hostname: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiHostHostname: t.procedure
    .input(
      type({
        hostname: 'string',
        'drain?': type('boolean').describe('Drain Host'),
        'force?': type('boolean').describe('Force Enter Maintenance'),
        'labels?': type('string[]').describe('Host Labels'),
        'maintenance?': type('boolean').describe('Enter/Exit Maintenance'),
        'update_labels?': type('boolean').describe('Update Labels'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiHostHostname: t.procedure
    .input(type({ hostname: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameDaemons: t.procedure
    .input(type({ hostname: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameDevices: t.procedure
    .input(type({ hostname: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHostHostnameIdentifyDevice: t.procedure
    .input(type({ hostname: 'string', device: 'string', duration: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameInventory: t.procedure
    .input(type({ hostname: 'string', 'refresh?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHostHostnameSmart: t.procedure
    .input(type({ hostname: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIscsiDiscoveryauth: t.procedure
    .output(
      type(
        type({
          'mutual_password?': type('string').describe(''),
          'mutual_user?': type('string').describe(''),
          'password?': type('string').describe('password'),
          'user?': type('string').describe('username'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIscsiDiscoveryauth: t.procedure
    .input(
      type({
        user: 'string',
        password: 'string',
        mutual_user: 'string',
        mutual_password: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIscsiTarget: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiIscsiTarget: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIscsiTargetTargetIqn: t.procedure
    .input(type({ target_iqn: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIscsiTargetTargetIqn: t.procedure
    .input(
      type({
        target_iqn: 'string',
        'acl_enabled?': 'string',
        'auth?': 'string',
        'clients?': 'string',
        'disks?': 'string',
        'groups?': 'string',
        'new_target_iqn?': 'string',
        'portals?': 'string',
        'target_controls?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIscsiTargetTargetIqn: t.procedure
    .input(type({ target_iqn: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogsAll: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLokiLabelNameValues: t.procedure
    .input(type({ name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLokiLabels: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLokiQuery: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLokiQueryRange: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMgrModule: t.procedure
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMgrModuleModuleName: t.procedure
    .input(type({ module_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMgrModuleModuleName: t.procedure
    .input(type({ module_name: 'string', config: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMgrModuleModuleNameDisable: t.procedure
    .input(type({ module_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMgrModuleModuleNameEnable: t.procedure
    .input(
      type({
        module_name: 'string',
        'force?': type('boolean').describe(
          'Force enablement when not all mgr daemons support the module',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMgrModuleModuleNameOptions: t.procedure
    .input(type({ module_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitor: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMotd: t.procedure
    .input(type({ expires: 'string', message: 'string', severity: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMotdClear: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiMultiClusterAuth: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMultiClusterCheckTokenStatus: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiMultiClusterDeleteClusterClusterNameClusterUser: t.procedure
    .input(type({ cluster_name: 'string', cluster_user: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMultiClusterEditCluster: t.procedure
    .input(
      type({
        cluster_alias: 'string',
        name: 'string',
        'ssl_certificate?': 'string',
        url: 'string',
        username: 'string',
        'verify?': 'boolean',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMultiClusterGetConfig: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMultiClusterGetPrometheusApiUrl: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiMultiClusterReconnectCluster: t.procedure
    .input(
      type({
        'cluster_token?': 'string',
        'password?': 'string',
        'ssl_certificate?': 'string',
        'ssl_verify?': 'boolean',
        'ttl?': 'string',
        url: 'string',
        'username?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMultiClusterSecurityConfig: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiMultiClusterSetConfig: t.procedure
    .input(type({ config: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaCluster: t.procedure
    .input(type({ 'info?': 'boolean' }))
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNfsGaneshaCluster: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaClusterClusterId: t.procedure
    .input(type({ cluster_id: 'string' }))
    .output(
      type({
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
        'enable_rdma?': type('boolean').describe(
          'Whether RDMA transport is enabled for the cluster',
        ),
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNfsGaneshaClusterClusterId: t.procedure
    .input(type({ cluster_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaExport: t.procedure
    .input(type({ 'cluster_id?': 'string' }))
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNfsGaneshaExport: t.procedure
    .input(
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNfsGaneshaExportClusterIdExportId: t.procedure
    .input(type({ cluster_id: 'string', export_id: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNfsGaneshaExportClusterIdExportId: t.procedure
    .input(
      type({
        cluster_id: 'string',
        export_id: 'number.integer',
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNfsGaneshaExportClusterIdExportId: t.procedure
    .input(type({ cluster_id: 'string', export_id: 'number.integer' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGateway: t.procedure
    .input(type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayGroup: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiNvmeofGatewayIoStats: t.procedure
    .input(
      type({
        enabled: type('boolean').describe('Enable IO statistics collection'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayListenerInfoNqn: t.procedure
    .input(
      type({
        nqn: 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayLogLevel: t.procedure
    .input(type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofGatewayLogLevel: t.procedure
    .input(
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        log_level: type('string').describe('Log level'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofGatewayRefreshNetwork: t.procedure
    .input(
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'nqn?': type('string').describe('NVMeoF subsystem NQN'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayStats: t.procedure
    .input(type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayThreadStats: t.procedure
    .input(type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofGatewayVersion: t.procedure
    .input(type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSpdkLogLevel: t.procedure
    .input(
      type({
        'all_log_flags?': 'boolean',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSpdkLogLevel: t.procedure
    .input(
      type({
        'extra_log_flags?': type('string[]').describe('Extra log flags'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'log_level?': type('string').describe('SPDK log level'),
        'print_level?': type('string').describe('SPDK print level'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSpdkLogLevelDisable: t.procedure
    .input(
      type({
        'extra_log_flags?': type('string[]').describe('Extra log flags'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystem: t.procedure
    .input(
      type({
        'nqn?': 'string',
        'serial_number?': 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystem: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqn: t.procedure
    .input(
      type({
        nqn: 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqn: t.procedure
    .input(
      type({
        nqn: 'string',
        'force?': 'boolean',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnChangeKey: t.procedure
    .input(
      type({
        nqn: 'string',
        dhchap_key: type('string').describe('Subsystem DH-HMAC-CHAP key'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnConnection: t.procedure
    .input(
      type({
        nqn: 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnHost: t.procedure
    .input(
      type({
        nqn: 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystemNqnHost: t.procedure
    .input(
      type({
        nqn: 'string',
        'dhchap_controller_key?': 'string',
        'dhchap_key?': 'string',
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
        'psk?': 'string',
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqnHostHostNqn: t.procedure
    .input(
      type({
        nqn: 'string',
        host_nqn: 'string',
        'force?': 'boolean',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
        'keep_connections?': 'boolean',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKey: t.procedure
    .input(
      type({
        nqn: 'string',
        host_nqn: 'string',
        dhchap_controller_key: type('string').describe('Host DH-HMAC-CHAP controller key'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnChangeKey: t.procedure
    .input(
      type({
        nqn: 'string',
        host_nqn: 'string',
        dhchap_key: type('string').describe('Host DH-HMAC-CHAP key'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnDelControllerKey: t.procedure
    .input(
      type({
        nqn: 'string',
        host_nqn: 'string',
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnHostHostNqnDelKey: t.procedure
    .input(
      type({
        nqn: 'string',
        host_nqn: 'string',
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnListener: t.procedure
    .input(
      type({
        nqn: 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystemNqnListener: t.procedure
    .input(
      type({
        nqn: 'string',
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcid: t.procedure
    .input(
      type({
        nqn: 'string',
        host_name: 'string',
        traddr: 'string',
        trsvcid: 'number.integer',
        'adrfam?': 'number.integer',
        'force?': 'boolean',
        'gw_group?': 'string',
        'server_address?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespace: t.procedure
    .input(
      type({
        nqn: 'string',
        'nsid?': 'string',
        'uuid?': 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNvmeofSubsystemNqnNamespace: t.procedure
    .input(
      type({
        nqn: 'string',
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceListHosts: t.procedure
    .input(
      type({
        nqn: 'string',
        'nsid?': 'string',
        'uuid?': 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceListLocations: t.procedure
    .input(
      type({
        nqn: 'string',
        'nsid?': 'string',
        'uuid?': 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceNsid: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNvmeofSubsystemNqnNamespaceNsid: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
        'force?': 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiNvmeofSubsystemNqnNamespaceNsid: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidAddHost: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
        'force?': type('boolean').describe(
          'Allow adding the host to the namespace even if the host has no access to the subsystem',
        ),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroup: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'load_balancing_group?': type('number.integer').describe('Load balancing group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidChangeLocation: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        location: type('string').describe('Gateway location for namespace'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibility: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
        auto_visible: type('boolean').describe('True if visible to all hosts'),
        'force?': type('boolean').describe('True if visible to all hosts'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidDelHost: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNvmeofSubsystemNqnNamespaceNsidIoStats: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidRefreshSize: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidResize: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        rbd_image_size: type('number.integer').describe('RBD image size'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResize: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
        auto_resize_enabled: type('boolean').describe(
          'Enable or disable auto resize of namespace when RBD image is resized',
        ),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidSetQos: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
        'force?': type('boolean').describe('Set QOS limits even if they were changed by RBD'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'r_mbytes_per_second?': type('number.integer').describe('Read MB/s'),
        'rw_ios_per_second?': type('number.integer').describe('Read/Write IOPS'),
        'rw_mbytes_per_second?': type('number.integer').describe('Read/Write MB/s'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
        'w_mbytes_per_second?': type('number.integer').describe('Write MB/s'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImage: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        rbd_trash_image_on_delete: type('boolean').describe('True if active'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnNamespaceNsidUnpin: t.procedure
    .input(
      type({
        nqn: 'string',
        nsid: 'string',
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasks: t.procedure
    .input(
      type({
        nqn: 'string',
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
        use_group_config_network_masks: type('boolean').describe(
          'Enable or disable the group config network mask',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsd: t.procedure
    .input(
      type({
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'search?': 'string',
        'sort?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsd: t.procedure
    .input(type({ data: 'string', method: 'string', tracking_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdFlags: t.procedure
    .output(type({ list_of_flags: type('string[]').describe('') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdFlags: t.procedure
    .input(
      type({
        flags: type('string[]').describe(
          'List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.',
        ),
      }),
    )
    .output(type({ list_of_flags: type('string[]').describe('') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdFlagsIndividual: t.procedure
    .output(
      type({
        flags: type('string[]').describe('List of active flags'),
        osd: type('number.integer').describe('OSD ID'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdFlagsIndividual: t.procedure
    .input(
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
    )
    .output(
      type({
        added: type('string[]').describe('List of added flags'),
        ids: type('number.integer[]').describe('List of updated OSDs'),
        removed: type('string[]').describe('List of removed flags'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSafeToDelete: t.procedure
    .input(type({ svc_ids: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSafeToDestroy: t.procedure
    .input(type({ ids: 'string' }))
    .output(
      type({
        active: type('number.integer[]').describe(''),
        is_safe_to_destroy: type('boolean').describe('Is OSD safe to destroy?'),
        missing_stats: type('string[]').describe(''),
        safe_to_destroy: type('string[]').describe('Is OSD safe to destroy?'),
        stored_pgs: type('string[]').describe('Stored Pool groups in Osd'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSettings: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOsdSvcId: t.procedure
    .input(type({ svc_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdSvcId: t.procedure
    .input(type({ svc_id: 'string', device_class: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOsdSvcId: t.procedure
    .input(type({ svc_id: 'string', 'preserve_id?': 'string', 'force?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdDestroy: t.procedure
    .input(type({ svc_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSvcIdDevices: t.procedure
    .input(type({ svc_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSvcIdHistogram: t.procedure
    .input(type({ svc_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOsdSvcIdMark: t.procedure
    .input(type({ svc_id: 'string', action: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdPurge: t.procedure
    .input(type({ svc_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdReweight: t.procedure
    .input(type({ svc_id: 'string', weight: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOsdSvcIdScrub: t.procedure
    .input(type({ svc_id: 'string', 'deep?': 'boolean' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOsdSvcIdSmart: t.procedure
    .input(type({ svc_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCounters: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersMdsServiceId: t.procedure
    .input(type({ service_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersMgrServiceId: t.procedure
    .input(type({ service_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersMonServiceId: t.procedure
    .input(type({ service_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersOsdServiceId: t.procedure
    .input(type({ service_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersRbdMirrorServiceId: t.procedure
    .input(type({ service_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersRgwServiceId: t.procedure
    .input(type({ service_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfCountersTcmuRunnerServiceId: t.procedure
    .input(type({ service_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPool: t.procedure
    .input(type({ 'attrs?': 'string', 'stats?': 'boolean' }))
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPool: t.procedure
    .input(type({ 'pool?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPoolPoolName: t.procedure
    .input(type({ pool_name: 'string', 'attrs?': 'string', 'stats?': 'boolean' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPoolPoolName: t.procedure
    .input(
      type({
        pool_name: 'string',
        'application_metadata?': 'string',
        'configuration?': 'string',
        'flags?': 'string',
        'rbd_mirroring?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPoolPoolName: t.procedure
    .input(type({ pool_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPoolPoolNameConfiguration: t.procedure
    .input(type({ pool_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPoolPoolNameMigrate: t.procedure
    .input(
      type({
        pool_name: 'string',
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheus: t.procedure
    .input(type({ 'cluster_filter?': 'boolean' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusAlertgroup: t.procedure
    .input(type({ 'cluster_filter?': 'boolean' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusData: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPrometheusNotifications: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPrometheusPrometheusQueryData: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiPrometheusRemoveRemoteWrite: t.procedure
    .input(type({ url: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusRules: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiPrometheusSetRemoteWrite: t.procedure
    .input(type({ remote_write_allowed_metrics: 'string', remote_write_url: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPrometheusSilence: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiPrometheusSilenceSId: t.procedure
    .input(type({ s_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrometheusSilences: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwAccounts: t.procedure
    .input(type({ 'daemon_name?': 'string', 'detailed?': 'boolean' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwAccounts: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsExists: t.procedure
    .input(type({ account_name: 'string', 'daemon_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountId: t.procedure
    .input(type({ account_id: 'string', 'daemon_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountId: t.procedure
    .input(
      type({
        account_id: 'string',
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwAccountsAccountId: t.procedure
    .input(type({ account_id: 'string', 'daemon_name?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountIdQuota: t.procedure
    .input(
      type({
        account_id: 'string',
        enabled: 'string',
        max_objects: type('string').describe('Max objects'),
        max_size: type('string').describe('Max size'),
        quota_type: type('string').describe('Quota type'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountIdQuotaStatus: t.procedure
    .input(
      type({
        account_id: 'string',
        quota_status: type('string').describe('Quota status'),
        quota_type: type('string').describe('Quota type'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRoles: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwAccountsAccountIdRoles: t.procedure
    .input(
      type({ account_id: 'number.integer', max_session_duration: 'string', role_name: 'string' }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwAccountsAccountIdRoles: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'role_assume_policy_doc?': 'string',
        'role_name?': 'string',
        'role_path?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRolesRoleName: t.procedure
    .input(type({ role_name: 'string', account_id: 'number.integer' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwAccountsAccountIdRolesRoleName: t.procedure
    .input(type({ role_name: 'string', account_id: 'number.integer' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRolesRoleNamePolicy: t.procedure
    .input(type({ role_name: 'string', account_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwAccountsAccountIdRolesRoleNamePolicy: t.procedure
    .input(
      type({
        role_name: 'string',
        account_id: 'string',
        policy_doc: type('string').describe('Policy document JSON'),
        policy_name: type('string').describe('Policy name'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName: t.procedure
    .input(type({ role_name: 'string', policy_name: 'string', account_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName: t.procedure
    .input(type({ role_name: 'string', policy_name: 'string', account_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucket: t.procedure
    .input(type({ 'stats?': 'boolean', 'daemon_name?': 'string', 'uid?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwBucket: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwBucketDeleteEncryption: t.procedure
    .input(type({ bucket_name: 'string', 'daemon_name?': 'string', 'owner?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketGetEncryption: t.procedure
    .input(type({ bucket_name: 'string', 'daemon_name?': 'string', 'owner?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketGetEncryptionConfig: t.procedure
    .input(type({ 'daemon_name?': 'string', 'owner?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketLifecycle: t.procedure
    .input(
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        'owner?': 'string',
        'tenant?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketLifecycle: t.procedure
    .input(
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        'lifecycle?': 'string',
        'owner?': 'string',
        'tenant?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketNotification: t.procedure
    .input(type({ bucket_name: 'string', 'daemon_name?': 'string', 'owner?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketNotification: t.procedure
    .input(
      type({
        bucket_name: 'string',
        'daemon_name?': 'string',
        'notification?': 'string',
        'owner?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwBucketNotification: t.procedure
    .input(
      type({
        bucket_name: 'string',
        notification_id: 'string',
        'daemon_name?': 'string',
        'owner?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketRatelimit: t.procedure
    .input(type({ 'daemon_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketSetEncryptionConfig: t.procedure
    .input(
      type({
        'config?': 'string',
        'daemon_name?': 'string',
        'encryption_type?': 'string',
        'kms_provider?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketBucket: t.procedure
    .input(type({ bucket: 'string', 'daemon_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketBucket: t.procedure
    .input(
      type({
        bucket: 'string',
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwBucketBucket: t.procedure
    .input(type({ bucket: 'string', 'daemon_name?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwBucketUidRatelimit: t.procedure
    .input(type({ uid: 'string', 'daemon_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwBucketUidRatelimit: t.procedure
    .input(
      type({
        uid: 'string',
        'daemon_name?': 'string',
        enabled: 'string',
        max_read_bytes: 'string',
        max_read_ops: 'string',
        max_write_bytes: 'string',
        max_write_ops: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwDaemon: t.procedure
    .output(
      type(
        type({
          'http_port?': type('number.integer').describe('HTTP Port'),
          'id?': type('string').describe('Daemon ID'),
          'port?': type('number.integer').describe('Port'),
          'server_hostname?': type('string').describe(''),
          'version?': type('string').describe('Ceph Version'),
          'zone_name?': type('string').describe('Zone'),
          'zonegroup_name?': type('string').describe('Zone Group'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwDaemonSetMultisiteConfig: t.procedure
    .input(
      type({
        'daemon_name?': 'string',
        'realm_name?': 'string',
        'zone_name?': 'string',
        'zonegroup_name?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwDaemonSvcId: t.procedure
    .input(type({ svc_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwMultisiteSyncFlow: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupId: t.procedure
    .input(
      type({
        flow_id: 'string',
        flow_type: 'string',
        group_id: 'string',
        'source_zone?': 'string',
        'destination_zone?': 'string',
        'zones?': 'string',
        'bucket_name?': 'string',
        'daemon_name?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwMultisiteSyncPipe: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwMultisiteSyncPipeGroupIdPipeId: t.procedure
    .input(
      type({
        group_id: 'string',
        pipe_id: 'string',
        'source_zones?': 'string',
        'destination_zones?': 'string',
        'bucket_name?': 'string',
        'daemon_name?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwMultisiteSyncPolicy: t.procedure
    .input(
      type({
        'bucket_name?': 'string',
        'zonegroup_name?': 'string',
        'all_policy?': 'string',
        'daemon_name?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwMultisiteSyncPolicyGroup: t.procedure
    .input(
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        group_id: 'string',
        status: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwMultisiteSyncPolicyGroup: t.procedure
    .input(
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        group_id: 'string',
        status: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwMultisiteSyncPolicyGroupGroupId: t.procedure
    .input(type({ group_id: 'string', 'bucket_name?': 'string', 'daemon_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwMultisiteSyncPolicyGroupGroupId: t.procedure
    .input(type({ group_id: 'string', 'bucket_name?': 'string', 'daemon_name?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwMultisiteSyncStatus: t.procedure
    .input(type({ 'daemon_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwRealm: t.procedure
    .input(type({ 'replicable?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwRealm: t.procedure
    .input(type({ default: 'string', realm_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwRealmGetAllRealmsInfo: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwRealmGetRealmTokens: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwRealmImportRealmToken: t.procedure
    .input(
      type({
        'placement_spec?': 'string',
        port: 'string',
        realm_token: 'string',
        'tier_type?': 'string',
        zone_name: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwRealmRealmName: t.procedure
    .input(type({ realm_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwRealmRealmName: t.procedure
    .input(type({ realm_name: 'string', 'default?': 'string', new_realm_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwRealmRealmName: t.procedure
    .input(type({ realm_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwSite: t.procedure
    .input(type({ 'query?': 'string', 'daemon_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwTopic: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwTopic: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwTopicKey: t.procedure
    .input(type({ key: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwTopicKey: t.procedure
    .input(type({ key: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUser: t.procedure
    .input(type({ 'daemon_name?': 'string', 'detailed?': 'boolean' }))
    .output(type({ list_of_users: type('string[]').describe('list of rgw users') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUser: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserGetEmails: t.procedure
    .input(type({ 'daemon_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserRatelimit: t.procedure
    .input(type({ 'daemon_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserUid: t.procedure
    .input(type({ uid: 'string', 'daemon_name?': 'string', 'stats?': 'boolean' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwUserUid: t.procedure
    .input(
      type({
        uid: 'string',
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUid: t.procedure
    .input(type({ uid: 'string', 'daemon_name?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUserUidCapability: t.procedure
    .input(type({ uid: 'string', 'daemon_name?': 'string', perm: 'string', type: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUidCapability: t.procedure
    .input(type({ uid: 'string', type: 'string', perm: 'string', 'daemon_name?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUserUidKey: t.procedure
    .input(
      type({
        uid: 'string',
        'access_key?': 'string',
        'daemon_name?': 'string',
        'generate_key?': 'string',
        'key_type?': 'string',
        'secret_key?': 'string',
        'subuser?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUidKey: t.procedure
    .input(
      type({
        uid: 'string',
        'key_type?': 'string',
        'subuser?': 'string',
        'access_key?': 'string',
        'daemon_name?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserUidQuota: t.procedure
    .input(type({ uid: 'string', 'daemon_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwUserUidQuota: t.procedure
    .input(
      type({
        uid: 'string',
        'daemon_name?': 'string',
        enabled: 'string',
        max_objects: 'string',
        max_size_kb: 'number.integer',
        quota_type: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwUserUidRatelimit: t.procedure
    .input(type({ uid: 'string', 'daemon_name?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwUserUidRatelimit: t.procedure
    .input(
      type({
        uid: 'string',
        'daemon_name?': 'string',
        'enabled?': 'boolean',
        'max_read_bytes?': 'number.integer',
        'max_read_ops?': 'number.integer',
        'max_write_bytes?': 'number.integer',
        'max_write_ops?': 'number.integer',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwUserUidSubuser: t.procedure
    .input(
      type({
        uid: 'string',
        access: 'string',
        'access_key?': 'string',
        'daemon_name?': 'string',
        'generate_secret?': 'string',
        'key_type?': 'string',
        'secret_key?': 'string',
        subuser: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwUserUidSubuserSubuser: t.procedure
    .input(
      type({ uid: 'string', subuser: 'string', 'purge_keys?': 'string', 'daemon_name?': 'string' }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZone: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwZone: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZoneCreateSystemUser: t.procedure
    .input(type({ userName: 'string', zoneName: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZoneGetAllZonesInfo: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwZoneGetPoolNames: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwZoneGetUserList: t.procedure
    .input(type({ 'zoneName?': 'string', 'realmName?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZoneStorageClass: t.procedure
    .input(
      type({
        'compression?': 'string',
        data_pool: 'string',
        placement_target: 'string',
        storage_class: 'string',
        zone_name: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwZoneStorageClass: t.procedure
    .input(
      type({
        'compression?': 'string',
        data_pool: 'string',
        placement_target: 'string',
        storage_class: 'string',
        zone_name: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZoneZoneName: t.procedure
    .input(type({ zone_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZoneZoneName: t.procedure
    .input(
      type({
        zone_name: 'string',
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwZoneZoneName: t.procedure
    .input(
      type({
        zone_name: 'string',
        delete_pools: 'string',
        'pools?': 'string',
        'zonegroup_name?': 'string',
        'realm_name?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZonegroup: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRgwZonegroup: t.procedure
    .input(
      type({
        'default?': 'string',
        'master?': 'string',
        realm_name: 'string',
        'zonegroup_endpoints?': 'string',
        zonegroup_name: 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZonegroupGetAllZonegroupsInfo: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId: t.procedure
    .input(type({ placement_id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZonegroupStorageClass: t.procedure
    .input(type({ 'placement_targets?': 'string', zone_group: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRgwZonegroupStorageClass: t.procedure
    .input(type({ 'placement_targets?': 'string', zone_group: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwZonegroupStorageClassPlacementIdStorageClass: t.procedure
    .input(type({ placement_id: 'string', storage_class: 'string', 'zone_name?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRgwZonegroupZonegroupName: t.procedure
    .input(type({ zonegroup_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRgwZonegroupZonegroupName: t.procedure
    .input(
      type({
        zonegroup_name: 'string',
        'add_zones?': 'string',
        'default?': 'string',
        'master?': 'string',
        new_zonegroup_name: 'string',
        'placement_targets?': 'string',
        realm_name: 'string',
        'remove_zones?': 'string',
        'zonegroup_endpoints?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRgwZonegroupZonegroupName: t.procedure
    .input(
      type({
        zonegroup_name: 'string',
        delete_pools: 'string',
        'pools?': 'string',
        'realm_name?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRole: t.procedure
    .output(
      type(
        type({
          'description?': type('string').describe('Role Descriptions'),
          'name?': type('string').describe('Role Name'),
          'scopes_permissions?': type({ cephfs: type('string[]').describe('') }).describe(''),
          'system?': type('boolean').describe(''),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRole: t.procedure
    .input(type({ 'description?': 'string', 'name?': 'string', 'scopes_permissions?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRoleName: t.procedure
    .input(type({ name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRoleName: t.procedure
    .input(type({ name: 'string', 'description?': 'string', 'scopes_permissions?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRoleName: t.procedure
    .input(type({ name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRoleNameClone: t.procedure
    .input(type({ name: 'string', new_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiService: t.procedure
    .input(
      type({
        'service_name?': 'string',
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'search?': 'string',
        'sort?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiService: t.procedure
    .input(type({ service_name: 'string', service_spec: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceCertificate: t.procedure
    .input(
      type({
        'status?': 'string',
        'scope?': 'string',
        'service_type?': 'string',
        'include_cephadm_signed?': 'boolean',
      }),
    )
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceCertificateRootCa: t.procedure
    .output(type({ certificate: type('string').describe('Root CA certificate in PEM format') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceCertificateServiceName: t.procedure
    .input(type({ service_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceKnownTypes: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServiceServiceName: t.procedure
    .input(type({ service_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServiceServiceName: t.procedure
    .input(type({ service_name: 'string', service_spec: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServiceServiceName: t.procedure
    .input(type({ service_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServiceServiceNameDaemons: t.procedure
    .input(type({ service_name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettings: t.procedure
    .input(type({ 'names?': 'string' }))
    .output(
      type(
        type({
          'default?': type('boolean').describe('Default Settings'),
          'name?': type('string').describe('Settings Name'),
          'type?': type('string').describe('Type of Settings'),
          'value?': type('boolean').describe('Settings Value'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSettings: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsName: t.procedure
    .input(type({ name: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSettingsName: t.procedure
    .input(type({ name: 'string', value: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSettingsName: t.procedure
    .input(type({ name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbCluster: t.procedure
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbCluster: t.procedure
    .input(type({ cluster_resource: type('string').describe('cluster_resource') }))
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbClusterClusterId: t.procedure
    .input(type({ cluster_id: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbClusterClusterId: t.procedure
    .input(type({ cluster_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbJoinauth: t.procedure
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbJoinauth: t.procedure
    .input(type({ join_auth: 'string' }))
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbJoinauthAuthId: t.procedure
    .input(type({ auth_id: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbJoinauthAuthId: t.procedure
    .input(type({ auth_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbShare: t.procedure
    .input(type({ 'cluster_id?': 'string' }))
    .output(
      type({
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
        write_bw_limit: type('number.integer').describe(
          'QoS: max write bandwidth B/s (0=disabled)',
        ),
        write_delay_max: type('number.integer').describe('QoS: max write delay in seconds (0-300)'),
        write_iops_limit: type('number.integer').describe('QoS: max write IOPS (0=disabled)'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbShare: t.procedure
    .input(type({ share_resource: type('string').describe('share_resource') }))
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSmbShareQos: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbShareClusterIdShareId: t.procedure
    .input(type({ cluster_id: 'string', share_id: 'string' }))
    .output(
      type({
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
        write_bw_limit: type('number.integer').describe(
          'QoS: max write bandwidth B/s (0=disabled)',
        ),
        write_delay_max: type('number.integer').describe('QoS: max write delay in seconds (0-300)'),
        write_iops_limit: type('number.integer').describe('QoS: max write IOPS (0=disabled)'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbShareClusterIdShareId: t.procedure
    .input(type({ cluster_id: 'string', share_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbUsersgroups: t.procedure
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmbUsersgroups: t.procedure
    .input(type({ usersgroups: 'string' }))
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmbUsersgroupsUsersGroupsId: t.procedure
    .input(type({ users_groups_id: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSmbUsersgroupsUsersGroupsId: t.procedure
    .input(type({ users_groups_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSummary: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTask: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTelemetry: t.procedure
    .input(type({ 'enable?': 'boolean', 'license_name?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTelemetryReport: t.procedure
    .output(
      type({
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
              osd_objectstore: type({ bluestore: type('number.integer').describe('') }).describe(
                '',
              ),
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUser: t.procedure
    .output(
      type({
        email: type('string').describe('User email address'),
        enabled: type('boolean').describe('Is the user enabled?'),
        lastUpdate: type('number.integer').describe('Details last updated'),
        name: type('string').describe('User Name'),
        pwdExpirationDate: type('string').describe('Password Expiration date'),
        pwdUpdateRequired: type('boolean').describe('Is Password Update Required?'),
        roles: type('string[]').describe('User Roles'),
        username: type('string').describe('Username of the user'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUser: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserValidatePassword: t.procedure
    .input(type({ 'old_password?': 'string', password: 'string', 'username?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserUsername: t.procedure
    .input(
      type({
        username: 'string',
        'email?': 'string',
        'enabled?': 'string',
        'name?': 'string',
        'password?': 'string',
        'pwdExpirationDate?': 'string',
        'pwdUpdateRequired?': 'boolean',
        'roles?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserUsernameChangePassword: t.procedure
    .input(type({ username: 'string', new_password: 'string', old_password: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
