import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  postApiAuthBody: t.Object({
    password: t.String({ description: 'Password' }),
    ttl: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Token Time to Live (in hours)' }),
    ),
    username: t.String({ description: 'Username' }),
  }),
  postApiAuthResponse201: t.Object({
    permissions: t.Object(
      { cephfs: t.Array(t.String(), { description: '' }) },
      { description: 'List of permissions acquired' },
    ),
    pwdExpirationDate: t.String({ description: 'Password expiration date' }),
    pwdUpdateRequired: t.Boolean({ description: 'Is password update required?' }),
    sso: t.Boolean({ description: 'Uses single sign on?' }),
    token: t.String({ description: 'Authentication Token' }),
    username: t.String({ description: 'Username' }),
  }),
  postApiAuthResponse202: t.Object({}),
  postApiAuthCheckQuery: t.Object({ token: t.String() }),
  postApiAuthCheckBody: t.Object({ token: t.String({ description: 'Authentication Token' }) }),
  postApiAuthCheckResponse201: t.Object({
    permissions: t.Object(
      { cephfs: t.Array(t.String(), { description: '' }) },
      { description: 'List of permissions acquired' },
    ),
    pwdUpdateRequired: t.Boolean({ description: 'Is password update required?' }),
    sso: t.Boolean({ description: 'Uses single sign on?' }),
    username: t.String({ description: 'Username' }),
  }),
  postApiAuthCheckResponse202: t.Object({}),
  postApiAuthLogoutResponse201: t.Object({}),
  postApiAuthLogoutResponse202: t.Object({}),
  getApiBlockImageQuery: t.Object({
    pool_name: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getApiBlockImageResponse200: t.Array(
    t.Object({
      pool_name: t.Optional(t.String({ description: 'pool name' })),
      value: t.Optional(t.Array(t.String(), { description: '' })),
    }),
  ),
  postApiBlockImageBody: t.Object({
    configuration: t.Optional(t.String()),
    data_pool: t.Optional(t.String()),
    features: t.Optional(t.String()),
    metadata: t.Optional(t.String()),
    mirror_mode: t.Optional(t.String()),
    name: t.String(),
    namespace: t.Optional(t.String()),
    obj_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pool_name: t.String(),
    schedule_interval: t.Optional(t.String({ default: '' })),
    size: t.Integer({ maximum: 9007199254740991 }),
    stripe_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    stripe_unit: t.Optional(t.String()),
  }),
  postApiBlockImageResponse201: t.Object({}),
  postApiBlockImageResponse202: t.Object({}),
  getApiBlockImageClone_format_versionResponse200: t.Object({}),
  getApiBlockImageDefault_featuresResponse200: t.Object({}),
  getApiBlockImageTrashQuery: t.Object({ pool_name: t.Optional(t.String()) }),
  getApiBlockImageTrashResponse200: t.Array(
    t.Object({
      pool_name: t.Optional(t.String({ description: 'pool name' })),
      status: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      value: t.Optional(t.Array(t.String(), { description: '' })),
    }),
  ),
  postApiBlockImageTrashPurgeQuery: t.Object({ pool_name: t.Optional(t.String()) }),
  postApiBlockImageTrashPurgeBody: t.Object({ pool_name: t.Optional(t.String()) }),
  postApiBlockImageTrashPurgeResponse201: t.Object({}),
  postApiBlockImageTrashPurgeResponse202: t.Object({}),
  deleteApiBlockImageTrashByImage_id_specParams: t.Object({ image_id_spec: t.String() }),
  deleteApiBlockImageTrashByImage_id_specQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  deleteApiBlockImageTrashByImage_id_specResponse202: t.Object({}),
  deleteApiBlockImageTrashByImage_id_specResponse204: t.Object({}),
  postApiBlockImageTrashByImage_id_specRestoreParams: t.Object({ image_id_spec: t.String() }),
  postApiBlockImageTrashByImage_id_specRestoreBody: t.Object({ new_image_name: t.String() }),
  postApiBlockImageTrashByImage_id_specRestoreResponse201: t.Object({}),
  postApiBlockImageTrashByImage_id_specRestoreResponse202: t.Object({}),
  getApiBlockImageByImage_specParams: t.Object({ image_spec: t.String() }),
  getApiBlockImageByImage_specQuery: t.Object({ omit_usage: t.Optional(t.Boolean()) }),
  getApiBlockImageByImage_specResponse200: t.Array(
    t.Object({
      pool_name: t.Optional(t.String({ description: 'pool name' })),
      value: t.Optional(t.Array(t.String(), { description: '' })),
    }),
  ),
  putApiBlockImageByImage_specParams: t.Object({ image_spec: t.String() }),
  putApiBlockImageByImage_specBody: t.Object({
    configuration: t.Optional(t.String()),
    enable_mirror: t.Optional(t.String()),
    features: t.Optional(t.String()),
    force: t.Optional(t.Boolean({ default: false })),
    image_mirror_mode: t.Optional(t.String()),
    metadata: t.Optional(t.String()),
    mirror_mode: t.Optional(t.String()),
    name: t.Optional(t.String()),
    primary: t.Optional(t.String()),
    remove_scheduling: t.Optional(t.Boolean({ default: false })),
    resync: t.Optional(t.Boolean({ default: false })),
    schedule_interval: t.Optional(t.String({ default: '' })),
    schedule_level: t.Optional(t.String()),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  putApiBlockImageByImage_specResponse200: t.Object({}),
  putApiBlockImageByImage_specResponse202: t.Object({}),
  deleteApiBlockImageByImage_specParams: t.Object({ image_spec: t.String() }),
  deleteApiBlockImageByImage_specResponse202: t.Object({}),
  deleteApiBlockImageByImage_specResponse204: t.Object({}),
  postApiBlockImageByImage_specCopyParams: t.Object({ image_spec: t.String() }),
  postApiBlockImageByImage_specCopyBody: t.Object({
    configuration: t.Optional(t.String()),
    data_pool: t.Optional(t.String()),
    dest_image_name: t.String(),
    dest_namespace: t.String(),
    dest_pool_name: t.String(),
    features: t.Optional(t.String()),
    metadata: t.Optional(t.String()),
    obj_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    snapshot_name: t.Optional(t.String()),
    stripe_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    stripe_unit: t.Optional(t.String()),
  }),
  postApiBlockImageByImage_specCopyResponse201: t.Object({}),
  postApiBlockImageByImage_specCopyResponse202: t.Object({}),
  postApiBlockImageByImage_specFlattenParams: t.Object({ image_spec: t.String() }),
  postApiBlockImageByImage_specFlattenResponse201: t.Object({}),
  postApiBlockImageByImage_specFlattenResponse202: t.Object({}),
  postApiBlockImageByImage_specMove_trashParams: t.Object({ image_spec: t.String() }),
  postApiBlockImageByImage_specMove_trashBody: t.Object({
    delay: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  postApiBlockImageByImage_specMove_trashResponse201: t.Object({}),
  postApiBlockImageByImage_specMove_trashResponse202: t.Object({}),
  postApiBlockImageByImage_specSnapParams: t.Object({ image_spec: t.String() }),
  postApiBlockImageByImage_specSnapBody: t.Object({
    mirrorImageSnapshot: t.String(),
    snapshot_name: t.String(),
  }),
  postApiBlockImageByImage_specSnapResponse201: t.Object({}),
  postApiBlockImageByImage_specSnapResponse202: t.Object({}),
  putApiBlockImageByImage_specSnapBySnapshot_nameParams: t.Object({
    image_spec: t.String(),
    snapshot_name: t.String(),
  }),
  putApiBlockImageByImage_specSnapBySnapshot_nameBody: t.Object({
    is_protected: t.Optional(t.Boolean()),
    new_snap_name: t.Optional(t.String()),
  }),
  putApiBlockImageByImage_specSnapBySnapshot_nameResponse200: t.Object({}),
  putApiBlockImageByImage_specSnapBySnapshot_nameResponse202: t.Object({}),
  deleteApiBlockImageByImage_specSnapBySnapshot_nameParams: t.Object({
    image_spec: t.String(),
    snapshot_name: t.String(),
  }),
  deleteApiBlockImageByImage_specSnapBySnapshot_nameResponse202: t.Object({}),
  deleteApiBlockImageByImage_specSnapBySnapshot_nameResponse204: t.Object({}),
  postApiBlockImageByImage_specSnapBySnapshot_nameCloneParams: t.Object({
    image_spec: t.String(),
    snapshot_name: t.String(),
  }),
  postApiBlockImageByImage_specSnapBySnapshot_nameCloneBody: t.Object({
    child_image_name: t.String(),
    child_namespace: t.Optional(t.String()),
    child_pool_name: t.String(),
    clone_by_snap_id: t.Optional(t.Boolean({ default: false })),
    configuration: t.Optional(t.String()),
    data_pool: t.Optional(t.String()),
    features: t.Optional(t.String()),
    metadata: t.Optional(t.String()),
    obj_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    stripe_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    stripe_unit: t.Optional(t.String()),
  }),
  postApiBlockImageByImage_specSnapBySnapshot_nameCloneResponse201: t.Object({}),
  postApiBlockImageByImage_specSnapBySnapshot_nameCloneResponse202: t.Object({}),
  postApiBlockImageByImage_specSnapBySnapshot_nameRollbackParams: t.Object({
    image_spec: t.String(),
    snapshot_name: t.String(),
  }),
  postApiBlockImageByImage_specSnapBySnapshot_nameRollbackResponse201: t.Object({}),
  postApiBlockImageByImage_specSnapBySnapshot_nameRollbackResponse202: t.Object({}),
  getApiBlockMirroringPoolByPool_nameParams: t.Object({ pool_name: t.String() }),
  getApiBlockMirroringPoolByPool_nameResponse200: t.Object({
    mirror_mode: t.String({ description: 'Mirror Mode' }),
  }),
  putApiBlockMirroringPoolByPool_nameParams: t.Object({ pool_name: t.String() }),
  putApiBlockMirroringPoolByPool_nameBody: t.Object({ mirror_mode: t.Optional(t.String()) }),
  putApiBlockMirroringPoolByPool_nameResponse200: t.Object({}),
  putApiBlockMirroringPoolByPool_nameResponse202: t.Object({}),
  postApiBlockMirroringPoolByPool_nameBootstrapPeerParams: t.Object({ pool_name: t.String() }),
  postApiBlockMirroringPoolByPool_nameBootstrapPeerBody: t.Object({
    direction: t.String(),
    token: t.String(),
  }),
  postApiBlockMirroringPoolByPool_nameBootstrapPeerResponse201: t.Object({}),
  postApiBlockMirroringPoolByPool_nameBootstrapPeerResponse202: t.Object({}),
  postApiBlockMirroringPoolByPool_nameBootstrapTokenParams: t.Object({ pool_name: t.String() }),
  postApiBlockMirroringPoolByPool_nameBootstrapTokenResponse201: t.Object({}),
  postApiBlockMirroringPoolByPool_nameBootstrapTokenResponse202: t.Object({}),
  getApiBlockMirroringPoolByPool_namePeerParams: t.Object({ pool_name: t.String() }),
  getApiBlockMirroringPoolByPool_namePeerResponse200: t.Object({}),
  postApiBlockMirroringPoolByPool_namePeerParams: t.Object({ pool_name: t.String() }),
  postApiBlockMirroringPoolByPool_namePeerBody: t.Object({
    client_id: t.String(),
    cluster_name: t.String(),
    key: t.Optional(t.String()),
    mon_host: t.Optional(t.String()),
  }),
  postApiBlockMirroringPoolByPool_namePeerResponse201: t.Object({}),
  postApiBlockMirroringPoolByPool_namePeerResponse202: t.Object({}),
  getApiBlockMirroringPoolByPool_namePeerByPeer_uuidParams: t.Object({
    pool_name: t.String(),
    peer_uuid: t.String(),
  }),
  getApiBlockMirroringPoolByPool_namePeerByPeer_uuidResponse200: t.Object({}),
  putApiBlockMirroringPoolByPool_namePeerByPeer_uuidParams: t.Object({
    pool_name: t.String(),
    peer_uuid: t.String(),
  }),
  putApiBlockMirroringPoolByPool_namePeerByPeer_uuidBody: t.Object({
    client_id: t.Optional(t.String()),
    cluster_name: t.Optional(t.String()),
    key: t.Optional(t.String()),
    mon_host: t.Optional(t.String()),
  }),
  putApiBlockMirroringPoolByPool_namePeerByPeer_uuidResponse200: t.Object({}),
  putApiBlockMirroringPoolByPool_namePeerByPeer_uuidResponse202: t.Object({}),
  deleteApiBlockMirroringPoolByPool_namePeerByPeer_uuidParams: t.Object({
    pool_name: t.String(),
    peer_uuid: t.String(),
  }),
  deleteApiBlockMirroringPoolByPool_namePeerByPeer_uuidResponse202: t.Object({}),
  deleteApiBlockMirroringPoolByPool_namePeerByPeer_uuidResponse204: t.Object({}),
  getApiBlockMirroringSite_nameResponse200: t.Object({
    site_name: t.String({ description: 'Site Name' }),
  }),
  putApiBlockMirroringSite_nameBody: t.Object({ site_name: t.String() }),
  putApiBlockMirroringSite_nameResponse200: t.Object({}),
  putApiBlockMirroringSite_nameResponse202: t.Object({}),
  getApiBlockMirroringSummaryResponse200: t.Object({
    content_data: t.Object(
      {
        daemons: t.Array(t.String(), { description: '' }),
        image_error: t.Array(t.String(), { description: '' }),
        image_ready: t.Array(t.String(), { description: '' }),
        image_syncing: t.Array(t.String(), { description: '' }),
        pools: t.Array(
          t.Object({
            health: t.String({ description: 'pool health' }),
            health_color: t.String({ description: '' }),
            mirror_mode: t.String({ description: 'status' }),
            name: t.String({ description: 'Pool name' }),
            peer_uuids: t.Array(t.String(), { description: '' }),
          }),
          { description: 'Pools' },
        ),
      },
      { description: '' },
    ),
    site_name: t.String({ description: 'site name' }),
    status: t.Integer({ maximum: 9007199254740991, description: '' }),
  }),
  getApiBlockMirroringByPool_nameByImage_nameSummaryParams: t.Object({
    pool_name: t.String(),
    image_name: t.String(),
  }),
  getApiBlockMirroringByPool_nameByImage_nameSummaryResponse200: t.Object({}),
  getApiBlockPoolByPool_nameGroupParams: t.Object({ pool_name: t.String() }),
  getApiBlockPoolByPool_nameGroupQuery: t.Object({ namespace: t.Optional(t.String()) }),
  getApiBlockPoolByPool_nameGroupResponse200: t.Array(
    t.Object({
      group: t.Optional(t.String({ description: 'group name' })),
      num_images: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
    }),
  ),
  postApiBlockPoolByPool_nameGroupParams: t.Object({ pool_name: t.String() }),
  postApiBlockPoolByPool_nameGroupBody: t.Object({
    name: t.String({ description: 'Name for the new group' }),
    namespace: t.Optional(
      t.String({
        description:
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      }),
    ),
  }),
  postApiBlockPoolByPool_nameGroupResponse201: t.Object({}),
  postApiBlockPoolByPool_nameGroupResponse202: t.Object({}),
  getApiBlockPoolByPool_nameGroupByGroup_nameParams: t.Object({
    pool_name: t.String(),
    group_name: t.String(),
  }),
  getApiBlockPoolByPool_nameGroupByGroup_nameQuery: t.Object({ namespace: t.Optional(t.String()) }),
  getApiBlockPoolByPool_nameGroupByGroup_nameResponse200: t.Object({
    images: t.Array(t.Object({}), {
      description: 'List of images in the group with their pool, namespace, and name',
    }),
  }),
  putApiBlockPoolByPool_nameGroupByGroup_nameParams: t.Object({
    pool_name: t.String(),
    group_name: t.String(),
  }),
  putApiBlockPoolByPool_nameGroupByGroup_nameBody: t.Object({
    namespace: t.Optional(
      t.String({
        description:
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      }),
    ),
    new_name: t.String({ description: 'New name for the group' }),
  }),
  putApiBlockPoolByPool_nameGroupByGroup_nameResponse200: t.Object({}),
  putApiBlockPoolByPool_nameGroupByGroup_nameResponse202: t.Object({}),
  deleteApiBlockPoolByPool_nameGroupByGroup_nameParams: t.Object({
    pool_name: t.String(),
    group_name: t.String(),
  }),
  deleteApiBlockPoolByPool_nameGroupByGroup_nameQuery: t.Object({
    namespace: t.Optional(t.String()),
  }),
  deleteApiBlockPoolByPool_nameGroupByGroup_nameResponse202: t.Object({}),
  deleteApiBlockPoolByPool_nameGroupByGroup_nameResponse204: t.Object({}),
  postApiBlockPoolByPool_nameGroupByGroup_nameImageParams: t.Object({
    pool_name: t.String(),
    group_name: t.String(),
  }),
  postApiBlockPoolByPool_nameGroupByGroup_nameImageBody: t.Object({
    image_name: t.String({ description: 'Name of the image to add to the group' }),
    namespace: t.Optional(
      t.String({
        description:
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      }),
    ),
  }),
  postApiBlockPoolByPool_nameGroupByGroup_nameImageResponse201: t.Object({}),
  postApiBlockPoolByPool_nameGroupByGroup_nameImageResponse202: t.Object({}),
  deleteApiBlockPoolByPool_nameGroupByGroup_nameImageParams: t.Object({
    pool_name: t.String(),
    group_name: t.String(),
  }),
  deleteApiBlockPoolByPool_nameGroupByGroup_nameImageQuery: t.Object({
    image_name: t.String(),
    namespace: t.Optional(t.String()),
  }),
  deleteApiBlockPoolByPool_nameGroupByGroup_nameImageResponse202: t.Object({}),
  deleteApiBlockPoolByPool_nameGroupByGroup_nameImageResponse204: t.Object({}),
  getApiBlockPoolByPool_nameGroupByGroup_nameSnapParams: t.Object({
    pool_name: t.String(),
    group_name: t.String(),
  }),
  getApiBlockPoolByPool_nameGroupByGroup_nameSnapQuery: t.Object({
    namespace: t.Optional(t.String()),
  }),
  getApiBlockPoolByPool_nameGroupByGroup_nameSnapResponse200: t.Array(
    t.Object({
      id: t.Optional(t.String({ description: 'snapshot id' })),
      name: t.Optional(t.String({ description: 'snapshot name' })),
      namespace_type: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'namespace type' }),
      ),
      state: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'snapshot state' })),
    }),
  ),
  postApiBlockPoolByPool_nameGroupByGroup_nameSnapParams: t.Object({
    pool_name: t.String(),
    group_name: t.String(),
  }),
  postApiBlockPoolByPool_nameGroupByGroup_nameSnapBody: t.Object({
    flags: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Snapshot creation flags (optional)',
        default: 0,
      }),
    ),
    namespace: t.Optional(
      t.String({
        description:
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      }),
    ),
    snapshot_name: t.String({ description: 'Name for the new snapshot' }),
  }),
  postApiBlockPoolByPool_nameGroupByGroup_nameSnapResponse201: t.Object({}),
  postApiBlockPoolByPool_nameGroupByGroup_nameSnapResponse202: t.Object({}),
  getApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameParams: t.Object({
    pool_name: t.String(),
    group_name: t.String(),
    snapshot_name: t.String(),
  }),
  getApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameQuery: t.Object({
    namespace: t.Optional(t.String()),
  }),
  getApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameResponse200: t.Object({
    id: t.String({ description: 'snapshot id' }),
    image_snap_name: t.String({ description: 'image snapshot name' }),
    image_snaps: t.Array(t.Object({}), { description: 'image snapshots' }),
    name: t.String({ description: 'snapshot name' }),
    namespace_type: t.Integer({ maximum: 9007199254740991, description: 'namespace type' }),
    state: t.Integer({ maximum: 9007199254740991, description: 'snapshot state' }),
  }),
  putApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameParams: t.Object({
    pool_name: t.String(),
    group_name: t.String(),
    snapshot_name: t.String(),
  }),
  putApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameBody: t.Object({
    namespace: t.Optional(
      t.String({
        description:
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      }),
    ),
    new_snap_name: t.Optional(t.String({ description: 'New name for the snapshot' })),
  }),
  putApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameResponse200: t.Object({}),
  putApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameResponse202: t.Object({}),
  deleteApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameParams: t.Object({
    pool_name: t.String(),
    group_name: t.String(),
    snapshot_name: t.String(),
  }),
  deleteApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameQuery: t.Object({
    namespace: t.Optional(t.String()),
  }),
  deleteApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameResponse202: t.Object({}),
  deleteApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameResponse204: t.Object({}),
  postApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameRollbackParams: t.Object({
    pool_name: t.String(),
    group_name: t.String(),
    snapshot_name: t.String(),
  }),
  postApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameRollbackBody: t.Object({
    namespace: t.Optional(
      t.String({
        description:
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      }),
    ),
  }),
  postApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameRollbackResponse201: t.Object({}),
  postApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameRollbackResponse202: t.Object({}),
  getApiBlockPoolByPool_nameNamespaceParams: t.Object({ pool_name: t.String() }),
  getApiBlockPoolByPool_nameNamespaceResponse200: t.Object({}),
  postApiBlockPoolByPool_nameNamespaceParams: t.Object({ pool_name: t.String() }),
  postApiBlockPoolByPool_nameNamespaceBody: t.Object({ namespace: t.String() }),
  postApiBlockPoolByPool_nameNamespaceResponse201: t.Object({}),
  postApiBlockPoolByPool_nameNamespaceResponse202: t.Object({}),
  deleteApiBlockPoolByPool_nameNamespaceByNamespaceParams: t.Object({
    pool_name: t.String(),
    namespace: t.String(),
  }),
  deleteApiBlockPoolByPool_nameNamespaceByNamespaceResponse202: t.Object({}),
  deleteApiBlockPoolByPool_nameNamespaceByNamespaceResponse204: t.Object({}),
  getApiCephfsResponse200: t.Object({}),
  postApiCephfsBody: t.Object({
    data_pool: t.Optional(t.String()),
    metadata_pool: t.Optional(t.String()),
    name: t.String(),
    service_spec: t.String(),
  }),
  postApiCephfsResponse201: t.Object({}),
  postApiCephfsResponse202: t.Object({}),
  putApiCephfsAuthBody: t.Object({
    caps: t.String({ description: 'Path and given capabilities' }),
    client_id: t.String({ description: 'Cephx user ID' }),
    fs_name: t.String({ description: 'File system name' }),
    root_squash: t.String({ description: 'File System Identifier' }),
  }),
  putApiCephfsAuthResponse200: t.Object({}),
  putApiCephfsAuthResponse202: t.Object({}),
  postApiCephfsMirrorBody: t.Object({
    fs_name: t.String({ description: 'File system name' }),
    token: t.String({ description: 'Bootstrap token' }),
  }),
  postApiCephfsMirrorResponse201: t.Object({}),
  postApiCephfsMirrorResponse202: t.Object({}),
  getApiCephfsMirrorDaemonStatusResponse200: t.Array(
    t.Object({
      daemon_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Daemon ID' })),
      filesystems: t.Optional(
        t.Array(
          t.Object({
            directory_count: t.Integer({
              maximum: 9007199254740991,
              description: 'Directory count',
            }),
            filesystem_id: t.Integer({ maximum: 9007199254740991, description: 'Filesystem ID' }),
            name: t.String({ description: 'Filesystem name' }),
            peers: t.Array(
              t.Object({
                remote: t.Object(
                  {
                    client_name: t.String({ description: 'Ceph client name' }),
                    cluster_name: t.String({ description: 'Remote site name' }),
                    fs_name: t.String({ description: 'Remote filesystem name' }),
                  },
                  { description: 'Remote peer information' },
                ),
                stats: t.Object(
                  {
                    failure_count: t.Integer({
                      maximum: 9007199254740991,
                      description: 'Number of sync failures',
                    }),
                    recovery_count: t.Integer({
                      maximum: 9007199254740991,
                      description: 'Number of peer recoveries',
                    }),
                  },
                  { description: 'Peer statistics' },
                ),
                uuid: t.String({ description: 'Peer UUID' }),
              }),
              { description: 'List of peer objects' },
            ),
          }),
          { description: 'List of filesystems on daemon' },
        ),
      ),
    }),
  ),
  postApiCephfsMirrorDirectoryBody: t.Object({
    fs_name: t.String({ description: 'File system name' }),
    path: t.String({ description: 'Directory path to mirror' }),
  }),
  postApiCephfsMirrorDirectoryResponse201: t.Object({}),
  postApiCephfsMirrorDirectoryResponse202: t.Object({}),
  deleteApiCephfsMirrorDirectoryQuery: t.Object({ fs_name: t.String(), path: t.String() }),
  deleteApiCephfsMirrorDirectoryResponse202: t.Object({}),
  deleteApiCephfsMirrorDirectoryResponse204: t.Object({}),
  getApiCephfsMirrorDirectoryByFs_nameParams: t.Object({ fs_name: t.String() }),
  getApiCephfsMirrorDirectoryByFs_nameResponse200: t.Object({}),
  postApiCephfsMirrorDisableBody: t.Object({
    fs_name: t.String({ description: 'File system name' }),
  }),
  postApiCephfsMirrorDisableResponse201: t.Object({}),
  postApiCephfsMirrorDisableResponse202: t.Object({}),
  postApiCephfsMirrorEnableBody: t.Object({
    fs_name: t.String({ description: 'File system name' }),
  }),
  postApiCephfsMirrorEnableResponse201: t.Object({}),
  postApiCephfsMirrorEnableResponse202: t.Object({}),
  postApiCephfsMirrorTokenBody: t.Object({
    client_name: t.String({ description: "Client entity's name" }),
    fs_name: t.String({ description: 'File system name' }),
    site_name: t.String({ description: 'Site name' }),
  }),
  postApiCephfsMirrorTokenResponse201: t.Object({}),
  postApiCephfsMirrorTokenResponse202: t.Object({}),
  getApiCephfsMirrorByFs_nameParams: t.Object({ fs_name: t.String() }),
  getApiCephfsMirrorByFs_nameResponse200: t.Array(
    t.Object({
      uuid: t.Optional(
        t.Object(
          {
            client_name: t.String({ description: 'Ceph client name' }),
            fs_name: t.String({ description: 'File system name' }),
            site_name: t.String({ description: 'Remote site name' }),
          },
          { description: 'Peer ID' },
        ),
      ),
    }),
  ),
  getApiCephfsMirrorByFs_nameCheckpointParams: t.Object({ fs_name: t.String() }),
  getApiCephfsMirrorByFs_nameCheckpointQuery: t.Object({ path: t.String() }),
  getApiCephfsMirrorByFs_nameCheckpointResponse200: t.Object({
    checkpoints: t.Array(
      t.Object({
        created_at: t.String({ description: 'Checkpoint creation time' }),
        error_msg: t.String({ description: 'Checkpoint error message' }),
        snap_id: t.Integer({ maximum: 9007199254740991, description: 'Snapshot ID' }),
        snap_name: t.String({ description: 'Snapshot name' }),
        status: t.String({ description: 'Checkpoint status' }),
        updated_at: t.String({ description: 'Checkpoint last update time' }),
      }),
      { description: 'Checkpoints for the directory' },
    ),
    dir_root: t.String({ description: 'Mirrored directory path' }),
  }),
  postApiCephfsMirrorByFs_nameCheckpointParams: t.Object({ fs_name: t.String() }),
  postApiCephfsMirrorByFs_nameCheckpointBody: t.Object({
    path: t.String({ description: 'Mirrored directory path' }),
    snap_name: t.String({ description: 'Snapshot name' }),
  }),
  postApiCephfsMirrorByFs_nameCheckpointResponse201: t.Object({}),
  postApiCephfsMirrorByFs_nameCheckpointResponse202: t.Object({}),
  deleteApiCephfsMirrorByFs_nameCheckpointParams: t.Object({ fs_name: t.String() }),
  deleteApiCephfsMirrorByFs_nameCheckpointQuery: t.Object({
    path: t.String(),
    snap_name: t.String(),
  }),
  deleteApiCephfsMirrorByFs_nameCheckpointResponse202: t.Object({}),
  deleteApiCephfsMirrorByFs_nameCheckpointResponse204: t.Object({}),
  postApiCephfsMirrorByFs_nameCheckpointNowParams: t.Object({ fs_name: t.String() }),
  postApiCephfsMirrorByFs_nameCheckpointNowBody: t.Object({
    path: t.String({ description: 'Mirrored directory path' }),
  }),
  postApiCephfsMirrorByFs_nameCheckpointNowResponse201: t.Object({}),
  postApiCephfsMirrorByFs_nameCheckpointNowResponse202: t.Object({}),
  getApiCephfsMirrorByFs_nameStatusParams: t.Object({ fs_name: t.String() }),
  getApiCephfsMirrorByFs_nameStatusQuery: t.Object({
    path: t.Optional(t.String()),
    peer_id: t.Optional(t.String()),
  }),
  getApiCephfsMirrorByFs_nameStatusResponse200: t.Object({
    metrics: t.Object(
      {
        '/dir_path': t.Object(
          {
            peer: t.Object(
              {
                peer_uuid: t.Object(
                  {
                    current_syncing_snap: t.Object(
                      {
                        avg_read_throughput_bytes: t.String({
                          description: 'Average read throughput',
                        }),
                        avg_write_throughput_bytes: t.String({
                          description: 'Average write throughput',
                        }),
                        bytes: t.Object(
                          {
                            sync_bytes: t.String({ description: 'Bytes synced so far' }),
                            sync_percent: t.String({ description: 'Sync completion percentage' }),
                            total_bytes: t.String({ description: 'Total bytes to sync' }),
                          },
                          { description: 'Byte sync progress' },
                        ),
                        crawl: t.Object(
                          {
                            duration: t.String({ description: 'Phase duration' }),
                            state: t.String({
                              description: 'Phase state, e.g. completed, in-progress, or waiting',
                            }),
                          },
                          { description: 'Directory crawl progress' },
                        ),
                        datasync_queue_wait: t.Object(
                          {
                            duration: t.String({ description: 'Phase duration' }),
                            state: t.String({
                              description: 'Phase state, e.g. completed, in-progress, or waiting',
                            }),
                          },
                          { description: 'Data sync queue wait progress' },
                        ),
                        eta: t.String({
                          description: 'Estimated time remaining for the current sync',
                        }),
                        files: t.Object(
                          {
                            sync_files: t.String({ description: 'Files synced so far' }),
                            sync_percent: t.String({ description: 'Sync completion percentage' }),
                            total_files: t.String({ description: 'Total files to sync' }),
                          },
                          { description: 'File sync progress' },
                        ),
                        id: t.Integer({ maximum: 9007199254740991, description: 'Snapshot ID' }),
                        name: t.String({ description: 'Snapshot name' }),
                        'sync-mode': t.String({ description: 'Snapshot sync mode: full or delta' }),
                      },
                      { description: 'Snapshot currently being synchronized' },
                    ),
                    failure_reason: t.String({
                      description: 'Last sync failure reason when state is failed',
                    }),
                    last_synced_snap: t.Object(
                      {
                        crawl_duration: t.String({ description: 'Time taken to scan directory' }),
                        datasync_queue_wait_duration: t.String({
                          description: 'Time in data sync queue',
                        }),
                        id: t.Integer({ maximum: 9007199254740991, description: 'Snapshot ID' }),
                        name: t.String({ description: 'Snapshot name' }),
                        sync_bytes: t.String({ description: 'Bytes synced for the snapshot' }),
                        sync_duration: t.String({ description: 'Snapshot sync duration' }),
                        sync_files: t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of files synced for the snapshot',
                        }),
                        sync_time_stamp: t.String({
                          description: 'Wall-clock time when the snapshot sync finished',
                        }),
                      },
                      { description: 'Last successfully synchronized snapshot' },
                    ),
                    metrics_updated_at: t.Number({
                      description: 'Wall-clock time when metrics were last updated',
                    }),
                    snaps_deleted: t.Integer({
                      maximum: 9007199254740991,
                      description: 'Total number of snapshots deleted on the peer',
                    }),
                    snaps_renamed: t.Integer({
                      maximum: 9007199254740991,
                      description: 'Total number of snapshots renamed on the peer',
                    }),
                    snaps_synced: t.Integer({
                      maximum: 9007199254740991,
                      description: 'Total number of snapshots synchronized',
                    }),
                    state: t.String({
                      description: 'Mirror sync state: idle, syncing, stale, or failed',
                    }),
                  },
                  { description: 'Sync statistics keyed by peer UUID' },
                ),
              },
              { description: 'Peer sync statistics for the mirrored directory' },
            ),
          },
          { description: 'Mirror directory metrics keyed by absolute path' },
        ),
      },
      { description: 'Snapshot mirror sync metrics grouped by mirrored directory path' },
    ),
  }),
  deleteApiCephfsMirrorByFs_nameByPeer_uuidParams: t.Object({
    fs_name: t.String(),
    peer_uuid: t.String(),
  }),
  deleteApiCephfsMirrorByFs_nameByPeer_uuidResponse202: t.Object({}),
  deleteApiCephfsMirrorByFs_nameByPeer_uuidResponse204: t.Object({}),
  deleteApiCephfsRemoveByNameParams: t.Object({ name: t.String() }),
  deleteApiCephfsRemoveByNameResponse202: t.Object({}),
  deleteApiCephfsRemoveByNameResponse204: t.Object({}),
  putApiCephfsRenameBody: t.Object({
    name: t.String({ description: 'Existing FS Name' }),
    new_name: t.String({ description: 'New FS Name' }),
  }),
  putApiCephfsRenameResponse200: t.Object({}),
  putApiCephfsRenameResponse202: t.Object({}),
  postApiCephfsSnapshotScheduleBody: t.Object({
    fs: t.String(),
    group: t.Optional(t.String()),
    path: t.String(),
    retention_policy: t.Optional(t.String()),
    snap_schedule: t.String(),
    start: t.String(),
    subvol: t.Optional(t.String()),
  }),
  postApiCephfsSnapshotScheduleResponse201: t.Object({}),
  postApiCephfsSnapshotScheduleResponse202: t.Object({}),
  getApiCephfsSnapshotScheduleByFsParams: t.Object({ fs: t.String() }),
  getApiCephfsSnapshotScheduleByFsQuery: t.Object({
    path: t.Optional(t.String()),
    recursive: t.Optional(t.Boolean()),
  }),
  getApiCephfsSnapshotScheduleByFsResponse200: t.Object({}),
  putApiCephfsSnapshotScheduleByFsByPathParams: t.Object({ fs: t.String(), path: t.String() }),
  putApiCephfsSnapshotScheduleByFsByPathBody: t.Object({
    group: t.Optional(t.String()),
    retention_to_add: t.Optional(t.String()),
    retention_to_remove: t.Optional(t.String()),
    subvol: t.Optional(t.String()),
  }),
  putApiCephfsSnapshotScheduleByFsByPathResponse200: t.Object({}),
  putApiCephfsSnapshotScheduleByFsByPathResponse202: t.Object({}),
  postApiCephfsSnapshotScheduleByFsByPathActivateParams: t.Object({
    fs: t.String(),
    path: t.String(),
  }),
  postApiCephfsSnapshotScheduleByFsByPathActivateBody: t.Object({
    group: t.Optional(t.String()),
    schedule: t.String(),
    start: t.String(),
    subvol: t.Optional(t.String()),
  }),
  postApiCephfsSnapshotScheduleByFsByPathActivateResponse201: t.Object({}),
  postApiCephfsSnapshotScheduleByFsByPathActivateResponse202: t.Object({}),
  postApiCephfsSnapshotScheduleByFsByPathDeactivateParams: t.Object({
    fs: t.String(),
    path: t.String(),
  }),
  postApiCephfsSnapshotScheduleByFsByPathDeactivateBody: t.Object({
    group: t.Optional(t.String()),
    schedule: t.String(),
    start: t.String(),
    subvol: t.Optional(t.String()),
  }),
  postApiCephfsSnapshotScheduleByFsByPathDeactivateResponse201: t.Object({}),
  postApiCephfsSnapshotScheduleByFsByPathDeactivateResponse202: t.Object({}),
  deleteApiCephfsSnapshotScheduleByFsByPathDelete_snapshotParams: t.Object({
    fs: t.String(),
    path: t.String(),
  }),
  deleteApiCephfsSnapshotScheduleByFsByPathDelete_snapshotQuery: t.Object({
    schedule: t.String(),
    start: t.String(),
    retention_policy: t.Optional(t.String()),
    subvol: t.Optional(t.String()),
    group: t.Optional(t.String()),
  }),
  deleteApiCephfsSnapshotScheduleByFsByPathDelete_snapshotResponse202: t.Object({}),
  deleteApiCephfsSnapshotScheduleByFsByPathDelete_snapshotResponse204: t.Object({}),
  postApiCephfsSubvolumeBody: t.Object({ subvol_name: t.String(), vol_name: t.String() }),
  postApiCephfsSubvolumeResponse201: t.Object({}),
  postApiCephfsSubvolumeResponse202: t.Object({}),
  postApiCephfsSubvolumeGroupBody: t.Object({ group_name: t.String(), vol_name: t.String() }),
  postApiCephfsSubvolumeGroupResponse201: t.Object({}),
  postApiCephfsSubvolumeGroupResponse202: t.Object({}),
  getApiCephfsSubvolumeGroupByVol_nameParams: t.Object({ vol_name: t.String() }),
  getApiCephfsSubvolumeGroupByVol_nameQuery: t.Object({ info: t.Optional(t.Boolean()) }),
  getApiCephfsSubvolumeGroupByVol_nameResponse200: t.Object({}),
  putApiCephfsSubvolumeGroupByVol_nameParams: t.Object({ vol_name: t.String() }),
  putApiCephfsSubvolumeGroupByVol_nameBody: t.Object({
    group_name: t.String(),
    size: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiCephfsSubvolumeGroupByVol_nameResponse200: t.Object({}),
  putApiCephfsSubvolumeGroupByVol_nameResponse202: t.Object({}),
  deleteApiCephfsSubvolumeGroupByVol_nameParams: t.Object({ vol_name: t.String() }),
  deleteApiCephfsSubvolumeGroupByVol_nameQuery: t.Object({ group_name: t.String() }),
  deleteApiCephfsSubvolumeGroupByVol_nameResponse202: t.Object({}),
  deleteApiCephfsSubvolumeGroupByVol_nameResponse204: t.Object({}),
  getApiCephfsSubvolumeGroupByVol_nameInfoParams: t.Object({ vol_name: t.String() }),
  getApiCephfsSubvolumeGroupByVol_nameInfoQuery: t.Object({ group_name: t.String() }),
  getApiCephfsSubvolumeGroupByVol_nameInfoResponse200: t.Object({}),
  postApiCephfsSubvolumeSnapshotBody: t.Object({
    group_name: t.Optional(t.String({ default: '' })),
    snap_name: t.String(),
    subvol_name: t.String(),
    vol_name: t.String(),
  }),
  postApiCephfsSubvolumeSnapshotResponse201: t.Object({}),
  postApiCephfsSubvolumeSnapshotResponse202: t.Object({}),
  postApiCephfsSubvolumeSnapshotCloneBody: t.Object({
    clone_name: t.String(),
    group_name: t.Optional(t.String({ default: '' })),
    snap_name: t.String(),
    subvol_name: t.String(),
    target_group_name: t.Optional(t.String({ default: '' })),
    vol_name: t.String(),
  }),
  postApiCephfsSubvolumeSnapshotCloneResponse201: t.Object({}),
  postApiCephfsSubvolumeSnapshotCloneResponse202: t.Object({}),
  getApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameParams: t.Object({
    vol_name: t.String(),
    subvol_name: t.String(),
  }),
  getApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameQuery: t.Object({
    group_name: t.Optional(t.String()),
    info: t.Optional(t.Boolean()),
  }),
  getApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameResponse200: t.Object({}),
  deleteApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameParams: t.Object({
    vol_name: t.String(),
    subvol_name: t.String(),
  }),
  deleteApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameQuery: t.Object({
    snap_name: t.String(),
    group_name: t.Optional(t.String()),
    force: t.Optional(t.Boolean()),
  }),
  deleteApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameResponse202: t.Object({}),
  deleteApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameResponse204: t.Object({}),
  getApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameInfoParams: t.Object({
    vol_name: t.String(),
    subvol_name: t.String(),
  }),
  getApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameInfoQuery: t.Object({
    snap_name: t.String(),
    group_name: t.Optional(t.String()),
  }),
  getApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameInfoResponse200: t.Object({}),
  getApiCephfsSubvolumeByVol_nameParams: t.Object({ vol_name: t.String() }),
  getApiCephfsSubvolumeByVol_nameQuery: t.Object({
    group_name: t.Optional(t.String()),
    info: t.Optional(t.Boolean()),
  }),
  getApiCephfsSubvolumeByVol_nameResponse200: t.Object({}),
  putApiCephfsSubvolumeByVol_nameParams: t.Object({ vol_name: t.String() }),
  putApiCephfsSubvolumeByVol_nameBody: t.Object({
    group_name: t.Optional(t.String({ default: '' })),
    size: t.Integer({ maximum: 9007199254740991 }),
    subvol_name: t.String(),
  }),
  putApiCephfsSubvolumeByVol_nameResponse200: t.Object({}),
  putApiCephfsSubvolumeByVol_nameResponse202: t.Object({}),
  deleteApiCephfsSubvolumeByVol_nameParams: t.Object({ vol_name: t.String() }),
  deleteApiCephfsSubvolumeByVol_nameQuery: t.Object({
    subvol_name: t.String(),
    group_name: t.Optional(t.String()),
    retain_snapshots: t.Optional(t.Boolean()),
  }),
  deleteApiCephfsSubvolumeByVol_nameResponse202: t.Object({}),
  deleteApiCephfsSubvolumeByVol_nameResponse204: t.Object({}),
  getApiCephfsSubvolumeByVol_nameExistsParams: t.Object({ vol_name: t.String() }),
  getApiCephfsSubvolumeByVol_nameExistsQuery: t.Object({ group_name: t.Optional(t.String()) }),
  getApiCephfsSubvolumeByVol_nameExistsResponse200: t.Object({}),
  getApiCephfsSubvolumeByVol_nameInfoParams: t.Object({ vol_name: t.String() }),
  getApiCephfsSubvolumeByVol_nameInfoQuery: t.Object({
    subvol_name: t.String(),
    group_name: t.Optional(t.String()),
  }),
  getApiCephfsSubvolumeByVol_nameInfoResponse200: t.Object({}),
  getApiCephfsSubvolumeByVol_nameSnapshotVisibilityParams: t.Object({ vol_name: t.String() }),
  getApiCephfsSubvolumeByVol_nameSnapshotVisibilityQuery: t.Object({
    subvol_name: t.String(),
    group_name: t.Optional(t.String()),
  }),
  getApiCephfsSubvolumeByVol_nameSnapshotVisibilityResponse200: t.Object({}),
  putApiCephfsSubvolumeByVol_nameSnapshotVisibilityParams: t.Object({ vol_name: t.String() }),
  putApiCephfsSubvolumeByVol_nameSnapshotVisibilityBody: t.Object({
    group_name: t.Optional(t.String({ default: '' })),
    subvol_name: t.String(),
    value: t.String(),
  }),
  putApiCephfsSubvolumeByVol_nameSnapshotVisibilityResponse200: t.Object({}),
  putApiCephfsSubvolumeByVol_nameSnapshotVisibilityResponse202: t.Object({}),
  getApiCephfsByFs_idParams: t.Object({ fs_id: t.String() }),
  getApiCephfsByFs_idResponse200: t.Object({}),
  deleteApiCephfsByFs_idClientByClient_idParams: t.Object({
    fs_id: t.String(),
    client_id: t.String(),
  }),
  deleteApiCephfsByFs_idClientByClient_idResponse202: t.Object({}),
  deleteApiCephfsByFs_idClientByClient_idResponse204: t.Object({}),
  getApiCephfsByFs_idClientsParams: t.Object({ fs_id: t.String() }),
  getApiCephfsByFs_idClientsResponse200: t.Object({}),
  getApiCephfsByFs_idGet_root_directoryParams: t.Object({ fs_id: t.String() }),
  getApiCephfsByFs_idGet_root_directoryResponse200: t.Object({}),
  getApiCephfsByFs_idLs_dirParams: t.Object({ fs_id: t.String() }),
  getApiCephfsByFs_idLs_dirQuery: t.Object({
    path: t.Optional(t.String()),
    depth: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiCephfsByFs_idLs_dirResponse200: t.Object({}),
  getApiCephfsByFs_idMds_countersParams: t.Object({ fs_id: t.String() }),
  getApiCephfsByFs_idMds_countersQuery: t.Object({
    counters: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiCephfsByFs_idMds_countersResponse200: t.Object({}),
  getApiCephfsByFs_idQuotaParams: t.Object({ fs_id: t.String() }),
  getApiCephfsByFs_idQuotaQuery: t.Object({ path: t.String() }),
  getApiCephfsByFs_idQuotaResponse200: t.Object({
    max_bytes: t.Integer({ maximum: 9007199254740991, description: '' }),
    max_files: t.Integer({ maximum: 9007199254740991, description: '' }),
  }),
  putApiCephfsByFs_idQuotaParams: t.Object({ fs_id: t.String() }),
  putApiCephfsByFs_idQuotaBody: t.Object({
    max_bytes: t.Optional(t.String()),
    max_files: t.Optional(t.String()),
    path: t.String(),
  }),
  putApiCephfsByFs_idQuotaResponse200: t.Object({}),
  putApiCephfsByFs_idQuotaResponse202: t.Object({}),
  putApiCephfsByFs_idRenamePathParams: t.Object({ fs_id: t.String() }),
  putApiCephfsByFs_idRenamePathBody: t.Object({ dst_path: t.String(), src_path: t.String() }),
  putApiCephfsByFs_idRenamePathResponse200: t.Object({}),
  putApiCephfsByFs_idRenamePathResponse202: t.Object({}),
  postApiCephfsByFs_idSnapshotParams: t.Object({ fs_id: t.String() }),
  postApiCephfsByFs_idSnapshotBody: t.Object({ name: t.Optional(t.String()), path: t.String() }),
  postApiCephfsByFs_idSnapshotResponse201: t.Object({}),
  postApiCephfsByFs_idSnapshotResponse202: t.Object({}),
  deleteApiCephfsByFs_idSnapshotParams: t.Object({ fs_id: t.String() }),
  deleteApiCephfsByFs_idSnapshotQuery: t.Object({ path: t.String(), name: t.String() }),
  deleteApiCephfsByFs_idSnapshotResponse202: t.Object({}),
  deleteApiCephfsByFs_idSnapshotResponse204: t.Object({}),
  getApiCephfsByFs_idStatfsParams: t.Object({ fs_id: t.String() }),
  getApiCephfsByFs_idStatfsQuery: t.Object({ path: t.String() }),
  getApiCephfsByFs_idStatfsResponse200: t.Object({
    bytes: t.Integer({ maximum: 9007199254740991, description: '' }),
    files: t.Integer({ maximum: 9007199254740991, description: '' }),
    subdirs: t.Integer({ maximum: 9007199254740991, description: '' }),
  }),
  postApiCephfsByFs_idTreeParams: t.Object({ fs_id: t.String() }),
  postApiCephfsByFs_idTreeBody: t.Object({ path: t.String() }),
  postApiCephfsByFs_idTreeResponse201: t.Object({}),
  postApiCephfsByFs_idTreeResponse202: t.Object({}),
  deleteApiCephfsByFs_idTreeParams: t.Object({ fs_id: t.String() }),
  deleteApiCephfsByFs_idTreeQuery: t.Object({ path: t.String() }),
  deleteApiCephfsByFs_idTreeResponse202: t.Object({}),
  deleteApiCephfsByFs_idTreeResponse204: t.Object({}),
  deleteApiCephfsByFs_idUnlinkParams: t.Object({ fs_id: t.String() }),
  deleteApiCephfsByFs_idUnlinkQuery: t.Object({ path: t.String() }),
  deleteApiCephfsByFs_idUnlinkResponse202: t.Object({}),
  deleteApiCephfsByFs_idUnlinkResponse204: t.Object({}),
  postApiCephfsByFs_idWrite_to_fileParams: t.Object({ fs_id: t.String() }),
  postApiCephfsByFs_idWrite_to_fileBody: t.Object({ buf: t.String(), path: t.String() }),
  postApiCephfsByFs_idWrite_to_fileResponse201: t.Object({}),
  postApiCephfsByFs_idWrite_to_fileResponse202: t.Object({}),
  getApiClusterResponse200: t.Object({}),
  putApiClusterBody: t.Object({ status: t.String({ description: 'Cluster Status' }) }),
  putApiClusterResponse200: t.Object({}),
  putApiClusterResponse202: t.Object({}),
  getApiClusterUpgradeQuery: t.Object({
    tags: t.Optional(t.Boolean()),
    image: t.Optional(t.String()),
    show_all_versions: t.Optional(t.Boolean()),
  }),
  getApiClusterUpgradeResponse200: t.Object({}),
  putApiClusterUpgradePauseResponse200: t.Object({}),
  putApiClusterUpgradePauseResponse202: t.Object({}),
  putApiClusterUpgradeResumeResponse200: t.Object({}),
  putApiClusterUpgradeResumeResponse202: t.Object({}),
  postApiClusterUpgradeStartBody: t.Object({
    daemon_types: t.Optional(t.String()),
    host_placement: t.Optional(t.String()),
    image: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    services: t.Optional(t.String()),
    version: t.Optional(t.String()),
  }),
  postApiClusterUpgradeStartResponse201: t.Object({}),
  postApiClusterUpgradeStartResponse202: t.Object({}),
  getApiClusterUpgradeStatusResponse200: t.Object({}),
  putApiClusterUpgradeStopResponse200: t.Object({}),
  putApiClusterUpgradeStopResponse202: t.Object({}),
  getApiClusterUserResponse200: t.Object({}),
  putApiClusterUserBody: t.Object({
    capabilities: t.Optional(
      t.Array(
        t.Object({
          cap: t.String({ description: 'Capability to edit; eg. allow *' }),
          entity: t.String({ description: 'Entity to edit' }),
        }),
        { description: 'List of updated capabilities to user_entity' },
      ),
    ),
    user_entity: t.Optional(t.String({ description: 'Entity to edit', default: '' })),
  }),
  putApiClusterUserResponse200: t.Object({}),
  putApiClusterUserResponse202: t.Object({}),
  postApiClusterUserBody: t.Object({
    capabilities: t.Optional(
      t.Array(
        t.Object({
          cap: t.String({ description: 'Capability to add; eg. allow *' }),
          entity: t.String({ description: 'Entity to add' }),
        }),
        { description: 'List of capabilities to add to user_entity' },
      ),
    ),
    import_data: t.Optional(t.String({ default: '' })),
    user_entity: t.Optional(t.String({ description: 'Entity to add', default: '' })),
  }),
  postApiClusterUserResponse201: t.Object({}),
  postApiClusterUserResponse202: t.Object({}),
  postApiClusterUserExportBody: t.Object({
    entities: t.Array(t.String(), { description: 'List of entities to export' }),
  }),
  postApiClusterUserExportResponse201: t.Object({}),
  postApiClusterUserExportResponse202: t.Object({}),
  deleteApiClusterUserByUser_entitiesParams: t.Object({ user_entities: t.String() }),
  deleteApiClusterUserByUser_entitiesResponse202: t.Object({}),
  deleteApiClusterUserByUser_entitiesResponse204: t.Object({}),
  getApiCluster_confResponse200: t.Object({}),
  putApiCluster_confBody: t.Object({ options: t.String() }),
  putApiCluster_confResponse200: t.Object({}),
  putApiCluster_confResponse202: t.Object({}),
  postApiCluster_confBody: t.Object({
    force_update: t.Optional(t.Boolean({ description: 'Force update the config option' })),
    name: t.String({ description: 'Config option name' }),
    value: t.Array(
      t.Object({
        section: t.String({ description: 'Section/Client where config needs to be updated' }),
        value: t.String({ description: 'Value of the config option' }),
      }),
      { description: 'Section and Value of the config option' },
    ),
  }),
  postApiCluster_confResponse201: t.Object({}),
  postApiCluster_confResponse202: t.Object({}),
  getApiCluster_confFilterQuery: t.Object({ names: t.Optional(t.String()) }),
  getApiCluster_confFilterResponse200: t.Array(
    t.Object({
      can_update_at_runtime: t.Optional(
        t.Boolean({ description: 'Check if can update at runtime' }),
      ),
      daemon_default: t.Optional(t.String({ description: 'Daemon specific default value' })),
      default: t.Optional(t.String({ description: 'Default value for the config option' })),
      desc: t.Optional(t.String({ description: 'Description of the configuration' })),
      enum_values: t.Optional(t.Array(t.String(), { description: 'List of enums allowed' })),
      flags: t.Optional(t.Array(t.String(), { description: 'List of flags associated' })),
      level: t.Optional(t.String({ description: 'Config option level' })),
      long_desc: t.Optional(t.String({ description: 'Elaborated description' })),
      max: t.Optional(t.String({ description: 'Maximum value' })),
      min: t.Optional(t.String({ description: 'Minimum value' })),
      name: t.Optional(t.String({ description: 'Name of the config option' })),
      see_also: t.Optional(t.Array(t.String(), { description: 'Related config options' })),
      services: t.Optional(
        t.Array(t.String(), { description: 'Services associated with the config option' }),
      ),
      tags: t.Optional(t.Array(t.String(), { description: 'Tags associated with the cluster' })),
      type: t.Optional(t.String({ description: 'Config option type' })),
    }),
  ),
  getApiCluster_confByNameParams: t.Object({ name: t.String() }),
  getApiCluster_confByNameResponse200: t.Object({}),
  deleteApiCluster_confByNameParams: t.Object({ name: t.String() }),
  deleteApiCluster_confByNameQuery: t.Object({ section: t.String() }),
  deleteApiCluster_confByNameResponse202: t.Object({}),
  deleteApiCluster_confByNameResponse204: t.Object({}),
  getApiCrush_ruleResponse200: t.Object({
    max_size: t.Integer({ maximum: 9007199254740991, description: 'Maximum size of Rule' }),
    min_size: t.Integer({ maximum: 9007199254740991, description: 'Minimum size of Rule' }),
    rule_id: t.Integer({ maximum: 9007199254740991, description: 'Rule ID' }),
    rule_name: t.String({ description: 'Rule Name' }),
    ruleset: t.Integer({ maximum: 9007199254740991, description: 'RuleSet related to the rule' }),
    steps: t.Array(t.Object({}), { description: 'Steps included in the rule' }),
    type: t.Integer({ maximum: 9007199254740991, description: 'Type of Rule' }),
  }),
  postApiCrush_ruleBody: t.Object({
    device_class: t.Optional(t.String()),
    failure_domain: t.String(),
    name: t.String(),
    pool_type: t.Optional(t.String({ default: 'replication' })),
    profile: t.Optional(t.String()),
    root: t.Optional(t.String()),
  }),
  postApiCrush_ruleResponse201: t.Object({}),
  postApiCrush_ruleResponse202: t.Object({}),
  getApiCrush_ruleByNameParams: t.Object({ name: t.String() }),
  getApiCrush_ruleByNameResponse200: t.Object({}),
  deleteApiCrush_ruleByNameParams: t.Object({ name: t.String() }),
  deleteApiCrush_ruleByNameResponse202: t.Object({}),
  deleteApiCrush_ruleByNameResponse204: t.Object({}),
  getApiDaemonQuery: t.Object({ daemon_types: t.Optional(t.String()) }),
  getApiDaemonResponse200: t.Object({}),
  putApiDaemonByDaemon_nameParams: t.Object({ daemon_name: t.String() }),
  putApiDaemonByDaemon_nameBody: t.Object({
    action: t.Optional(t.String({ default: '' })),
    container_image: t.Optional(t.String()),
    force: t.Optional(
      t.Boolean({
        description:
          'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
        default: false,
      }),
    ),
  }),
  putApiDaemonByDaemon_nameResponse200: t.Object({}),
  putApiDaemonByDaemon_nameResponse202: t.Object({}),
  getApiErasure_code_profileResponse200: t.Array(
    t.Object({
      'crush-failure-domain': t.Optional(t.String({ description: '' })),
      k: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Number of data chunks' })),
      m: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Number of coding chunks' }),
      ),
      name: t.Optional(t.String({ description: 'Name of the profile' })),
      plugin: t.Optional(t.String({ description: 'Plugin Info' })),
      technique: t.Optional(t.String({ description: '' })),
    }),
  ),
  postApiErasure_code_profileBody: t.Object({ name: t.String() }),
  postApiErasure_code_profileResponse201: t.Object({}),
  postApiErasure_code_profileResponse202: t.Object({}),
  getApiErasure_code_profileByNameParams: t.Object({ name: t.String() }),
  getApiErasure_code_profileByNameResponse200: t.Object({}),
  deleteApiErasure_code_profileByNameParams: t.Object({ name: t.String() }),
  deleteApiErasure_code_profileByNameResponse202: t.Object({}),
  deleteApiErasure_code_profileByNameResponse204: t.Object({}),
  getApiFeature_togglesResponse200: t.Object({
    cephfs: t.Boolean({ description: '' }),
    iscsi: t.Boolean({ description: '' }),
    mirroring: t.Boolean({ description: '' }),
    nfs: t.Boolean({ description: '' }),
    rbd: t.Boolean({ description: '' }),
    rgw: t.Boolean({ description: '' }),
  }),
  getApiFeedbackResponse200: t.Object({}),
  postApiFeedbackBody: t.Object({
    api_key: t.Optional(t.String()),
    description: t.String(),
    project: t.String(),
    subject: t.String(),
    tracker: t.String(),
  }),
  postApiFeedbackResponse201: t.Object({}),
  postApiFeedbackResponse202: t.Object({}),
  getApiFeedbackApi_keyResponse200: t.Object({}),
  postApiFeedbackApi_keyBody: t.Object({ api_key: t.String() }),
  postApiFeedbackApi_keyResponse201: t.Object({}),
  postApiFeedbackApi_keyResponse202: t.Object({}),
  deleteApiFeedbackApi_keyResponse202: t.Object({}),
  deleteApiFeedbackApi_keyResponse204: t.Object({}),
  postApiGrafanaDashboardsResponse201: t.Object({}),
  postApiGrafanaDashboardsResponse202: t.Object({}),
  getApiGrafanaUrlResponse200: t.Object({
    instance: t.String({ description: 'grafana instance' }),
  }),
  getApiGrafanaValidationByParamsParams: t.Object({ params: t.String() }),
  getApiGrafanaValidationByParamsResponse200: t.Object({}),
  getApiHardwareCompressionResponse200: t.Object({}),
  getApiHardwareHostsQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    search: t.Optional(t.String()),
  }),
  getApiHardwareHostsResponse200: t.Array(
    t.Object({
      compression: t.Optional(
        t.Object(
          {
            compression_ratio: t.Number({ description: 'Logical / physical bytes used' }),
            efficiency_percent: t.Number({ description: 'Space saved, in percent' }),
            fcm_drive_count: t.Integer({
              maximum: 9007199254740991,
              description: 'Number of FCM drives',
            }),
            log_util_percent: t.Number({ description: 'Logical space used, in percent' }),
            phy_util_percent: t.Number({ description: 'Physical space used, in percent' }),
            savings_bytes: t.Integer({
              maximum: 9007199254740991,
              description: 'Logical minus physical bytes used',
            }),
          },
          {
            description:
              'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
          },
        ),
      ),
      firmware: t.Optional(
        t.Array(t.Object({}), { description: 'Installed firmware: name -> version' }),
      ),
      health: t.Optional(
        t.String({ description: 'Worst health of the categories that have components' }),
      ),
      hostname: t.Optional(t.String({ description: 'Host name' })),
      sn: t.Optional(t.String({ description: 'Serial number' })),
      status: t.Optional(
        t.Object(
          {
            fans: t.Object(
              {
                components: t.Array(
                  t.Object({
                    chassis_id: t.String({ description: 'Chassis id' }),
                    health: t.String({ description: 'OK, Unknown, Warning or Critical' }),
                    id: t.String({ description: 'Component id' }),
                    state: t.String({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                  { description: 'Components; each also carries the fields its category reports' },
                ),
                critical: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health Critical',
                }),
                health: t.String({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
                ok: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health OK',
                }),
                total: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of components',
                }),
                unknown: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components whose health is not reported',
                }),
                warning: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health Warning',
                }),
              },
              { description: 'fans components' },
            ),
            memory: t.Object(
              {
                components: t.Array(
                  t.Object({
                    chassis_id: t.String({ description: 'Chassis id' }),
                    health: t.String({ description: 'OK, Unknown, Warning or Critical' }),
                    id: t.String({ description: 'Component id' }),
                    state: t.String({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                  { description: 'Components; each also carries the fields its category reports' },
                ),
                critical: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health Critical',
                }),
                health: t.String({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
                ok: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health OK',
                }),
                total: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of components',
                }),
                unknown: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components whose health is not reported',
                }),
                warning: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health Warning',
                }),
              },
              { description: 'memory components' },
            ),
            network: t.Object(
              {
                components: t.Array(
                  t.Object({
                    chassis_id: t.String({ description: 'Chassis id' }),
                    health: t.String({ description: 'OK, Unknown, Warning or Critical' }),
                    id: t.String({ description: 'Component id' }),
                    state: t.String({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                  { description: 'Components; each also carries the fields its category reports' },
                ),
                critical: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health Critical',
                }),
                health: t.String({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
                ok: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health OK',
                }),
                total: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of components',
                }),
                unknown: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components whose health is not reported',
                }),
                warning: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health Warning',
                }),
              },
              { description: 'network components' },
            ),
            power: t.Object(
              {
                components: t.Array(
                  t.Object({
                    chassis_id: t.String({ description: 'Chassis id' }),
                    health: t.String({ description: 'OK, Unknown, Warning or Critical' }),
                    id: t.String({ description: 'Component id' }),
                    state: t.String({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                  { description: 'Components; each also carries the fields its category reports' },
                ),
                critical: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health Critical',
                }),
                health: t.String({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
                ok: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health OK',
                }),
                total: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of components',
                }),
                unknown: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components whose health is not reported',
                }),
                warning: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health Warning',
                }),
              },
              { description: 'power components' },
            ),
            processors: t.Object(
              {
                components: t.Array(
                  t.Object({
                    chassis_id: t.String({ description: 'Chassis id' }),
                    health: t.String({ description: 'OK, Unknown, Warning or Critical' }),
                    id: t.String({ description: 'Component id' }),
                    state: t.String({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                  { description: 'Components; each also carries the fields its category reports' },
                ),
                critical: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health Critical',
                }),
                health: t.String({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
                ok: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health OK',
                }),
                total: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of components',
                }),
                unknown: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components whose health is not reported',
                }),
                warning: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health Warning',
                }),
              },
              { description: 'processors components' },
            ),
            storage: t.Object(
              {
                components: t.Array(
                  t.Object({
                    chassis_id: t.String({ description: 'Chassis id' }),
                    health: t.String({ description: 'OK, Unknown, Warning or Critical' }),
                    id: t.String({ description: 'Component id' }),
                    state: t.String({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                  { description: 'Components; each also carries the fields its category reports' },
                ),
                critical: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health Critical',
                }),
                health: t.String({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
                ok: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health OK',
                }),
                total: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of components',
                }),
                unknown: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components whose health is not reported',
                }),
                warning: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health Warning',
                }),
              },
              { description: 'storage components' },
            ),
            temperatures: t.Object(
              {
                components: t.Array(
                  t.Object({
                    chassis_id: t.String({ description: 'Chassis id' }),
                    health: t.String({ description: 'OK, Unknown, Warning or Critical' }),
                    id: t.String({ description: 'Component id' }),
                    state: t.String({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                  { description: 'Components; each also carries the fields its category reports' },
                ),
                critical: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health Critical',
                }),
                health: t.String({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
                ok: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health OK',
                }),
                total: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of components',
                }),
                unknown: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components whose health is not reported',
                }),
                warning: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Components with health Warning',
                }),
              },
              { description: 'temperatures components' },
            ),
          },
          { description: 'Hardware per category' },
        ),
      ),
    }),
  ),
  getApiHardwareHostsByHostnameParams: t.Object({ hostname: t.String() }),
  getApiHardwareHostsByHostnameResponse200: t.Object({
    compression: t.Object(
      {
        compression_ratio: t.Number({ description: 'Logical / physical bytes used' }),
        efficiency_percent: t.Number({ description: 'Space saved, in percent' }),
        fcm_drive_count: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of FCM drives',
        }),
        log_util_percent: t.Number({ description: 'Logical space used, in percent' }),
        phy_util_percent: t.Number({ description: 'Physical space used, in percent' }),
        savings_bytes: t.Integer({
          maximum: 9007199254740991,
          description: 'Logical minus physical bytes used',
        }),
      },
      {
        description:
          'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
      },
    ),
    firmware: t.Array(t.Object({}), { description: 'Installed firmware: name -> version' }),
    health: t.String({ description: 'Worst health of the categories that have components' }),
    hostname: t.String({ description: 'Host name' }),
    sn: t.String({ description: 'Serial number' }),
    status: t.Object(
      {
        fans: t.Object(
          {
            components: t.Array(
              t.Object({
                chassis_id: t.String({ description: 'Chassis id' }),
                health: t.String({ description: 'OK, Unknown, Warning or Critical' }),
                id: t.String({ description: 'Component id' }),
                state: t.String({ description: 'Redfish state, e.g. Enabled' }),
              }),
              { description: 'Components; each also carries the fields its category reports' },
            ),
            critical: t.Integer({
              maximum: 9007199254740991,
              description: 'Components with health Critical',
            }),
            health: t.String({
              description: 'Worst health of the components: OK, Unknown, Warning or Critical',
            }),
            ok: t.Integer({ maximum: 9007199254740991, description: 'Components with health OK' }),
            total: t.Integer({ maximum: 9007199254740991, description: 'Number of components' }),
            unknown: t.Integer({
              maximum: 9007199254740991,
              description: 'Components whose health is not reported',
            }),
            warning: t.Integer({
              maximum: 9007199254740991,
              description: 'Components with health Warning',
            }),
          },
          { description: 'fans components' },
        ),
        memory: t.Object(
          {
            components: t.Array(
              t.Object({
                chassis_id: t.String({ description: 'Chassis id' }),
                health: t.String({ description: 'OK, Unknown, Warning or Critical' }),
                id: t.String({ description: 'Component id' }),
                state: t.String({ description: 'Redfish state, e.g. Enabled' }),
              }),
              { description: 'Components; each also carries the fields its category reports' },
            ),
            critical: t.Integer({
              maximum: 9007199254740991,
              description: 'Components with health Critical',
            }),
            health: t.String({
              description: 'Worst health of the components: OK, Unknown, Warning or Critical',
            }),
            ok: t.Integer({ maximum: 9007199254740991, description: 'Components with health OK' }),
            total: t.Integer({ maximum: 9007199254740991, description: 'Number of components' }),
            unknown: t.Integer({
              maximum: 9007199254740991,
              description: 'Components whose health is not reported',
            }),
            warning: t.Integer({
              maximum: 9007199254740991,
              description: 'Components with health Warning',
            }),
          },
          { description: 'memory components' },
        ),
        network: t.Object(
          {
            components: t.Array(
              t.Object({
                chassis_id: t.String({ description: 'Chassis id' }),
                health: t.String({ description: 'OK, Unknown, Warning or Critical' }),
                id: t.String({ description: 'Component id' }),
                state: t.String({ description: 'Redfish state, e.g. Enabled' }),
              }),
              { description: 'Components; each also carries the fields its category reports' },
            ),
            critical: t.Integer({
              maximum: 9007199254740991,
              description: 'Components with health Critical',
            }),
            health: t.String({
              description: 'Worst health of the components: OK, Unknown, Warning or Critical',
            }),
            ok: t.Integer({ maximum: 9007199254740991, description: 'Components with health OK' }),
            total: t.Integer({ maximum: 9007199254740991, description: 'Number of components' }),
            unknown: t.Integer({
              maximum: 9007199254740991,
              description: 'Components whose health is not reported',
            }),
            warning: t.Integer({
              maximum: 9007199254740991,
              description: 'Components with health Warning',
            }),
          },
          { description: 'network components' },
        ),
        power: t.Object(
          {
            components: t.Array(
              t.Object({
                chassis_id: t.String({ description: 'Chassis id' }),
                health: t.String({ description: 'OK, Unknown, Warning or Critical' }),
                id: t.String({ description: 'Component id' }),
                state: t.String({ description: 'Redfish state, e.g. Enabled' }),
              }),
              { description: 'Components; each also carries the fields its category reports' },
            ),
            critical: t.Integer({
              maximum: 9007199254740991,
              description: 'Components with health Critical',
            }),
            health: t.String({
              description: 'Worst health of the components: OK, Unknown, Warning or Critical',
            }),
            ok: t.Integer({ maximum: 9007199254740991, description: 'Components with health OK' }),
            total: t.Integer({ maximum: 9007199254740991, description: 'Number of components' }),
            unknown: t.Integer({
              maximum: 9007199254740991,
              description: 'Components whose health is not reported',
            }),
            warning: t.Integer({
              maximum: 9007199254740991,
              description: 'Components with health Warning',
            }),
          },
          { description: 'power components' },
        ),
        processors: t.Object(
          {
            components: t.Array(
              t.Object({
                chassis_id: t.String({ description: 'Chassis id' }),
                health: t.String({ description: 'OK, Unknown, Warning or Critical' }),
                id: t.String({ description: 'Component id' }),
                state: t.String({ description: 'Redfish state, e.g. Enabled' }),
              }),
              { description: 'Components; each also carries the fields its category reports' },
            ),
            critical: t.Integer({
              maximum: 9007199254740991,
              description: 'Components with health Critical',
            }),
            health: t.String({
              description: 'Worst health of the components: OK, Unknown, Warning or Critical',
            }),
            ok: t.Integer({ maximum: 9007199254740991, description: 'Components with health OK' }),
            total: t.Integer({ maximum: 9007199254740991, description: 'Number of components' }),
            unknown: t.Integer({
              maximum: 9007199254740991,
              description: 'Components whose health is not reported',
            }),
            warning: t.Integer({
              maximum: 9007199254740991,
              description: 'Components with health Warning',
            }),
          },
          { description: 'processors components' },
        ),
        storage: t.Object(
          {
            components: t.Array(
              t.Object({
                chassis_id: t.String({ description: 'Chassis id' }),
                health: t.String({ description: 'OK, Unknown, Warning or Critical' }),
                id: t.String({ description: 'Component id' }),
                state: t.String({ description: 'Redfish state, e.g. Enabled' }),
              }),
              { description: 'Components; each also carries the fields its category reports' },
            ),
            critical: t.Integer({
              maximum: 9007199254740991,
              description: 'Components with health Critical',
            }),
            health: t.String({
              description: 'Worst health of the components: OK, Unknown, Warning or Critical',
            }),
            ok: t.Integer({ maximum: 9007199254740991, description: 'Components with health OK' }),
            total: t.Integer({ maximum: 9007199254740991, description: 'Number of components' }),
            unknown: t.Integer({
              maximum: 9007199254740991,
              description: 'Components whose health is not reported',
            }),
            warning: t.Integer({
              maximum: 9007199254740991,
              description: 'Components with health Warning',
            }),
          },
          { description: 'storage components' },
        ),
        temperatures: t.Object(
          {
            components: t.Array(
              t.Object({
                chassis_id: t.String({ description: 'Chassis id' }),
                health: t.String({ description: 'OK, Unknown, Warning or Critical' }),
                id: t.String({ description: 'Component id' }),
                state: t.String({ description: 'Redfish state, e.g. Enabled' }),
              }),
              { description: 'Components; each also carries the fields its category reports' },
            ),
            critical: t.Integer({
              maximum: 9007199254740991,
              description: 'Components with health Critical',
            }),
            health: t.String({
              description: 'Worst health of the components: OK, Unknown, Warning or Critical',
            }),
            ok: t.Integer({ maximum: 9007199254740991, description: 'Components with health OK' }),
            total: t.Integer({ maximum: 9007199254740991, description: 'Number of components' }),
            unknown: t.Integer({
              maximum: 9007199254740991,
              description: 'Components whose health is not reported',
            }),
            warning: t.Integer({
              maximum: 9007199254740991,
              description: 'Components with health Warning',
            }),
          },
          { description: 'temperatures components' },
        ),
      },
      { description: 'Hardware per category' },
    ),
  }),
  getApiHardwareSummaryQuery: t.Object({
    categories: t.Optional(t.String()),
    hostname: t.Optional(t.String()),
  }),
  getApiHardwareSummaryResponse200: t.Object({}),
  getApiHealthFullResponse200: t.Object({}),
  getApiHealthGet_cluster_capacityResponse200: t.Object({}),
  getApiHealthGet_cluster_fsidResponse200: t.Object({}),
  getApiHealthGet_telemetry_statusResponse200: t.Object({}),
  getApiHealthMinimalResponse200: t.Object({
    client_perf: t.Object(
      {
        read_bytes_sec: t.Integer({ maximum: 9007199254740991, description: '' }),
        read_op_per_sec: t.Integer({ maximum: 9007199254740991, description: '' }),
        recovering_bytes_per_sec: t.Integer({ maximum: 9007199254740991, description: '' }),
        write_bytes_sec: t.Integer({ maximum: 9007199254740991, description: '' }),
        write_op_per_sec: t.Integer({ maximum: 9007199254740991, description: '' }),
      },
      { description: '' },
    ),
    df: t.Object(
      {
        stats: t.Object(
          {
            total_avail_bytes: t.Integer({ maximum: 9007199254740991, description: '' }),
            total_bytes: t.Integer({ maximum: 9007199254740991, description: '' }),
            total_used_raw_bytes: t.Integer({ maximum: 9007199254740991, description: '' }),
          },
          { description: '' },
        ),
      },
      { description: '' },
    ),
    fs_map: t.Object(
      {
        filesystems: t.Array(
          t.Object({
            mdsmap: t.Object(
              {
                balancer: t.String({ description: '' }),
                btime: t.String({ description: '' }),
                compat: t.Object(
                  {
                    compat: t.String({ description: '' }),
                    incompat: t.String({ description: '' }),
                    ro_compat: t.String({ description: '' }),
                  },
                  { description: '' },
                ),
                created: t.String({ description: '' }),
                damaged: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }),
                data_pools: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }),
                enabled: t.Boolean({ description: '' }),
                epoch: t.Integer({ maximum: 9007199254740991, description: '' }),
                ever_allowed_features: t.Integer({ maximum: 9007199254740991, description: '' }),
                explicitly_allowed_features: t.Integer({
                  maximum: 9007199254740991,
                  description: '',
                }),
                failed: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }),
                flags: t.Integer({ maximum: 9007199254740991, description: '' }),
                fs_name: t.String({ description: '' }),
                in: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }),
                info: t.String({ description: '' }),
                last_failure: t.Integer({ maximum: 9007199254740991, description: '' }),
                last_failure_osd_epoch: t.Integer({ maximum: 9007199254740991, description: '' }),
                max_file_size: t.Integer({ maximum: 9007199254740991, description: '' }),
                max_mds: t.Integer({ maximum: 9007199254740991, description: '' }),
                metadata_pool: t.Integer({ maximum: 9007199254740991, description: '' }),
                modified: t.String({ description: '' }),
                required_client_features: t.String({ description: '' }),
                root: t.Integer({ maximum: 9007199254740991, description: '' }),
                session_autoclose: t.Integer({ maximum: 9007199254740991, description: '' }),
                session_timeout: t.Integer({ maximum: 9007199254740991, description: '' }),
                standby_count_wanted: t.Integer({ maximum: 9007199254740991, description: '' }),
                stopped: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }),
                tableserver: t.Integer({ maximum: 9007199254740991, description: '' }),
                up: t.String({ description: '' }),
              },
              { description: '' },
            ),
            standbys: t.String({ description: '' }),
          }),
          { description: '' },
        ),
      },
      { description: '' },
    ),
    health: t.Object(
      {
        checks: t.String({ description: '' }),
        mutes: t.String({ description: '' }),
        status: t.String({ description: '' }),
      },
      { description: '' },
    ),
    hosts: t.Integer({ maximum: 9007199254740991, description: '' }),
    iscsi_daemons: t.Object(
      {
        down: t.Integer({ maximum: 9007199254740991, description: '' }),
        up: t.Integer({ maximum: 9007199254740991, description: '' }),
      },
      { description: '' },
    ),
    mgr_map: t.Object(
      { active_name: t.String({ description: '' }), standbys: t.String({ description: '' }) },
      { description: '' },
    ),
    mon_status: t.Object(
      {
        monmap: t.Object({ mons: t.String({ description: '' }) }, { description: '' }),
        quorum: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }),
      },
      { description: '' },
    ),
    osd_map: t.Object(
      {
        osds: t.Array(
          t.Object({
            in: t.Integer({ maximum: 9007199254740991, description: '' }),
            up: t.Integer({ maximum: 9007199254740991, description: '' }),
          }),
          { description: '' },
        ),
      },
      { description: '' },
    ),
    pg_info: t.Object(
      {
        object_stats: t.Object(
          {
            num_object_copies: t.Integer({ maximum: 9007199254740991, description: '' }),
            num_objects: t.Integer({ maximum: 9007199254740991, description: '' }),
            num_objects_degraded: t.Integer({ maximum: 9007199254740991, description: '' }),
            num_objects_misplaced: t.Integer({ maximum: 9007199254740991, description: '' }),
            num_objects_unfound: t.Integer({ maximum: 9007199254740991, description: '' }),
          },
          { description: '' },
        ),
        pgs_per_osd: t.Integer({ maximum: 9007199254740991, description: '' }),
        statuses: t.String({ description: '' }),
      },
      { description: '' },
    ),
    pools: t.String({ description: '' }),
    rgw: t.Integer({ maximum: 9007199254740991, description: '' }),
    scrub_status: t.String({ description: '' }),
  }),
  getApiHealthSnapshotResponse200: t.Object({
    fsid: t.String({ description: 'Cluster filesystem ID' }),
    fsmap: t.Object(
      {
        num_active: t.Integer({ maximum: 9007199254740991, description: 'Number of active mds' }),
        num_standbys: t.Integer({ maximum: 9007199254740991, description: 'Standby MDS count' }),
      },
      { description: 'Filesystem map details' },
    ),
    health: t.Object(
      {
        checks: t.Object(
          {
            '<check_name>': t.Object(
              {
                muted: t.Boolean({ description: 'Whether the check is muted' }),
                severity: t.String({ description: 'Health severity level' }),
                summary: t.Object(
                  {
                    count: t.Integer({
                      maximum: 9007199254740991,
                      description: 'Occurrence count',
                    }),
                    message: t.String({ description: 'Human-readable summary' }),
                  },
                  { description: 'Summary details' },
                ),
              },
              { description: 'Individual health check object' },
            ),
          },
          { description: 'Health checks keyed by name' },
        ),
        mutes: t.Array(t.String(), { description: 'List of muted check names' }),
        status: t.String({ description: 'Overall health status' }),
      },
      { description: 'Cluster health overview' },
    ),
    mgrmap: t.Object(
      {
        num_active: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of active managers',
        }),
        num_standbys: t.Integer({
          maximum: 9007199254740991,
          description: 'Standby manager count',
        }),
      },
      { description: 'Manager map details' },
    ),
    monmap: t.Object(
      {
        num_mons: t.Integer({ maximum: 9007199254740991, description: 'Number of monitors' }),
        quorum: t.Array(t.Integer({ maximum: 9007199254740991 }), {
          description: 'List of monitors in quorum',
        }),
      },
      { description: 'Monitor map details' },
    ),
    num_hosts: t.Integer({ maximum: 9007199254740991, description: 'Count of hosts' }),
    num_hosts_available: t.Integer({
      maximum: 9007199254740991,
      description: 'Count of available hosts',
    }),
    num_iscsi_gateways: t.Object(
      {
        down: t.Integer({
          maximum: 9007199254740991,
          description: 'Count of iSCSI gateways not running',
        }),
        up: t.Integer({
          maximum: 9007199254740991,
          description: 'Count of iSCSI gateways running',
        }),
      },
      { description: 'Iscsi gateways status' },
    ),
    num_rgw_gateways: t.Integer({
      maximum: 9007199254740991,
      description: 'Count of RGW gateway daemons running',
    }),
    osdmap: t.Object(
      {
        in: t.Integer({ maximum: 9007199254740991, description: 'Number of OSDs in' }),
        num_osds: t.Integer({ maximum: 9007199254740991, description: 'Total OSD count' }),
        up: t.Integer({ maximum: 9007199254740991, description: 'Number of OSDs up' }),
      },
      { description: 'OSD map details' },
    ),
    pgmap: t.Object(
      {
        bytes_total: t.Integer({
          maximum: 9007199254740991,
          description: 'Total capacity in bytes',
        }),
        bytes_used: t.Integer({ maximum: 9007199254740991, description: 'Used capacity in bytes' }),
        num_pgs: t.Integer({ maximum: 9007199254740991, description: 'Total PG count' }),
        num_pools: t.Integer({ maximum: 9007199254740991, description: 'Number of pools' }),
        pgs_by_state: t.Array(
          t.Object({
            count: t.Integer({
              maximum: 9007199254740991,
              description: 'Count of PGs in this state',
            }),
            state_name: t.String({ description: 'Placement group state' }),
          }),
          { description: 'List of PG counts by state' },
        ),
        recovering_bytes_per_sec: t.Integer({
          maximum: 9007199254740991,
          description: 'Total recovery in bytes',
        }),
      },
      { description: 'Placement group map details' },
    ),
  }),
  getApiHostQuery: t.Object({
    sources: t.Optional(t.String()),
    facts: t.Optional(t.Boolean()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    include_service_instances: t.Optional(t.Boolean()),
  }),
  getApiHostResponse200: t.Object({
    addr: t.String({ description: 'Host address' }),
    ceph_version: t.String({ description: 'Ceph version' }),
    hostname: t.String({ description: 'Hostname' }),
    labels: t.Array(t.String(), { description: 'Labels related to the host' }),
    service_instances: t.Array(
      t.Object({
        count: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of instances of the service',
        }),
        type: t.String({ description: 'type of service' }),
      }),
      { description: 'Service instances related to the host' },
    ),
    service_type: t.String({ description: '' }),
    services: t.Array(
      t.Object({
        id: t.String({ description: 'Service Id' }),
        type: t.String({ description: 'type of service' }),
      }),
      { description: 'Services related to the host' },
    ),
    sources: t.Object(
      { ceph: t.Boolean({ description: '' }), orchestrator: t.Boolean({ description: '' }) },
      { description: 'Host Sources' },
    ),
    status: t.String({ description: '' }),
  }),
  postApiHostBody: t.Object({
    addr: t.Optional(t.String({ description: 'Network Address' })),
    hostname: t.String({ description: 'Hostname' }),
    labels: t.Optional(t.Array(t.String(), { description: 'Host Labels' })),
    status: t.Optional(t.String({ description: 'Host Status' })),
  }),
  postApiHostResponse201: t.Object({}),
  postApiHostResponse202: t.Object({}),
  getApiHostByHostnameParams: t.Object({ hostname: t.String() }),
  getApiHostByHostnameResponse200: t.Object({}),
  putApiHostByHostnameParams: t.Object({ hostname: t.String() }),
  putApiHostByHostnameBody: t.Object({
    drain: t.Optional(t.Boolean({ description: 'Drain Host', default: false })),
    force: t.Optional(t.Boolean({ description: 'Force Enter Maintenance', default: false })),
    labels: t.Optional(t.Array(t.String(), { description: 'Host Labels' })),
    maintenance: t.Optional(t.Boolean({ description: 'Enter/Exit Maintenance', default: false })),
    update_labels: t.Optional(t.Boolean({ description: 'Update Labels', default: false })),
  }),
  putApiHostByHostnameResponse200: t.Object({}),
  putApiHostByHostnameResponse202: t.Object({}),
  deleteApiHostByHostnameParams: t.Object({ hostname: t.String() }),
  deleteApiHostByHostnameResponse202: t.Object({}),
  deleteApiHostByHostnameResponse204: t.Object({}),
  getApiHostByHostnameDaemonsParams: t.Object({ hostname: t.String() }),
  getApiHostByHostnameDaemonsResponse200: t.Object({}),
  getApiHostByHostnameDevicesParams: t.Object({ hostname: t.String() }),
  getApiHostByHostnameDevicesResponse200: t.Object({}),
  postApiHostByHostnameIdentify_deviceParams: t.Object({ hostname: t.String() }),
  postApiHostByHostnameIdentify_deviceBody: t.Object({ device: t.String(), duration: t.String() }),
  postApiHostByHostnameIdentify_deviceResponse201: t.Object({}),
  postApiHostByHostnameIdentify_deviceResponse202: t.Object({}),
  getApiHostByHostnameInventoryParams: t.Object({ hostname: t.String() }),
  getApiHostByHostnameInventoryQuery: t.Object({ refresh: t.Optional(t.String()) }),
  getApiHostByHostnameInventoryResponse200: t.Object({
    addr: t.String({ description: 'Host address' }),
    devices: t.Array(
      t.Object({
        available: t.Boolean({ description: 'If the device can be provisioned to an OSD' }),
        device_id: t.String({ description: "Device's udev ID" }),
        human_readable_type: t.String({ description: 'Device type. ssd or hdd' }),
        lsm_data: t.Object(
          {
            errors: t.Array(t.String(), { description: '' }),
            health: t.String({ description: '' }),
            ledSupport: t.Object(
              {
                FAILstatus: t.String({ description: '' }),
                FAILsupport: t.String({ description: '' }),
                IDENTstatus: t.String({ description: '' }),
                IDENTsupport: t.String({ description: '' }),
              },
              { description: '' },
            ),
            linkSpeed: t.String({ description: '' }),
            mediaType: t.String({ description: '' }),
            rpm: t.String({ description: '' }),
            serialNum: t.String({ description: '' }),
            transport: t.String({ description: '' }),
          },
          { description: '' },
        ),
        lvs: t.Array(
          t.Object({
            block_uuid: t.String({ description: '' }),
            cluster_fsid: t.String({ description: '' }),
            cluster_name: t.String({ description: '' }),
            name: t.String({ description: '' }),
            osd_fsid: t.String({ description: '' }),
            osd_id: t.String({ description: '' }),
            osdspec_affinity: t.String({ description: '' }),
            type: t.String({ description: '' }),
          }),
          { description: '' },
        ),
        osd_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
          description: 'Device OSD IDs',
        }),
        path: t.String({ description: 'Device path' }),
        rejected_reasons: t.Array(t.String(), { description: '' }),
        sys_api: t.Object(
          {
            human_readable_size: t.String({ description: '' }),
            locked: t.Integer({ maximum: 9007199254740991, description: '' }),
            model: t.String({ description: '' }),
            nr_requests: t.String({ description: '' }),
            partitions: t.Object(
              {
                partition_name: t.Object(
                  {
                    holders: t.Array(t.String(), { description: '' }),
                    human_readable_size: t.String({ description: '' }),
                    sectors: t.String({ description: '' }),
                    sectorsize: t.Integer({ maximum: 9007199254740991, description: '' }),
                    size: t.Integer({ maximum: 9007199254740991, description: '' }),
                    start: t.String({ description: '' }),
                  },
                  { description: '' },
                ),
              },
              { description: '' },
            ),
            path: t.String({ description: '' }),
            removable: t.String({ description: '' }),
            rev: t.String({ description: '' }),
            ro: t.String({ description: '' }),
            rotational: t.String({ description: '' }),
            sas_address: t.String({ description: '' }),
            sas_device_handle: t.String({ description: '' }),
            scheduler_mode: t.String({ description: '' }),
            sectors: t.Integer({ maximum: 9007199254740991, description: '' }),
            sectorsize: t.String({ description: '' }),
            size: t.Integer({ maximum: 9007199254740991, description: '' }),
            support_discard: t.String({ description: '' }),
            vendor: t.String({ description: '' }),
          },
          { description: '' },
        ),
      }),
      { description: 'Host devices' },
    ),
    labels: t.Array(t.String(), { description: 'Host labels' }),
    name: t.String({ description: 'Hostname' }),
  }),
  getApiHostByHostnameSmartParams: t.Object({ hostname: t.String() }),
  getApiHostByHostnameSmartResponse200: t.Object({}),
  getApiIscsiDiscoveryauthResponse200: t.Array(
    t.Object({
      mutual_password: t.Optional(t.String({ description: '' })),
      mutual_user: t.Optional(t.String({ description: '' })),
      password: t.Optional(t.String({ description: 'password' })),
      user: t.Optional(t.String({ description: 'username' })),
    }),
  ),
  putApiIscsiDiscoveryauthQuery: t.Object({
    user: t.String(),
    password: t.String(),
    mutual_user: t.String(),
    mutual_password: t.String(),
  }),
  putApiIscsiDiscoveryauthBody: t.Object({
    mutual_password: t.String({ description: 'Mutual Password' }),
    mutual_user: t.String({ description: 'Mutual UserName' }),
    password: t.String({ description: 'Password' }),
    user: t.String({ description: 'Username' }),
  }),
  putApiIscsiDiscoveryauthResponse200: t.Object({}),
  putApiIscsiDiscoveryauthResponse202: t.Object({}),
  getApiIscsiTargetResponse200: t.Object({}),
  postApiIscsiTargetBody: t.Object({
    acl_enabled: t.Optional(t.String()),
    auth: t.Optional(t.String()),
    clients: t.Optional(t.String()),
    disks: t.Optional(t.String()),
    groups: t.Optional(t.String()),
    portals: t.Optional(t.String()),
    target_controls: t.Optional(t.String()),
    target_iqn: t.Optional(t.String()),
  }),
  postApiIscsiTargetResponse201: t.Object({}),
  postApiIscsiTargetResponse202: t.Object({}),
  getApiIscsiTargetByTarget_iqnParams: t.Object({ target_iqn: t.String() }),
  getApiIscsiTargetByTarget_iqnResponse200: t.Object({}),
  putApiIscsiTargetByTarget_iqnParams: t.Object({ target_iqn: t.String() }),
  putApiIscsiTargetByTarget_iqnBody: t.Object({
    acl_enabled: t.Optional(t.String()),
    auth: t.Optional(t.String()),
    clients: t.Optional(t.String()),
    disks: t.Optional(t.String()),
    groups: t.Optional(t.String()),
    new_target_iqn: t.Optional(t.String()),
    portals: t.Optional(t.String()),
    target_controls: t.Optional(t.String()),
  }),
  putApiIscsiTargetByTarget_iqnResponse200: t.Object({}),
  putApiIscsiTargetByTarget_iqnResponse202: t.Object({}),
  deleteApiIscsiTargetByTarget_iqnParams: t.Object({ target_iqn: t.String() }),
  deleteApiIscsiTargetByTarget_iqnResponse202: t.Object({}),
  deleteApiIscsiTargetByTarget_iqnResponse204: t.Object({}),
  getApiLogsAllResponse200: t.Object({
    audit_log: t.Array(
      t.Object({
        addrs: t.Object(
          {
            addrvec: t.Array(
              t.Object({
                addr: t.String({ description: 'IP Address' }),
                nonce: t.Integer({ maximum: 9007199254740991, description: '' }),
                type: t.String({ description: '' }),
              }),
              { description: '' },
            ),
          },
          { description: '' },
        ),
        channel: t.String({ description: '' }),
        message: t.String({ description: '' }),
        name: t.String({ description: '' }),
        priority: t.String({ description: '' }),
        rank: t.String({ description: '' }),
        seq: t.Integer({ maximum: 9007199254740991, description: '' }),
        stamp: t.String({ description: '' }),
      }),
      { description: 'Audit log' },
    ),
    clog: t.Array(t.String(), { description: '' }),
  }),
  getApiLokiLabelByNameValuesParams: t.Object({ name: t.String() }),
  getApiLokiLabelByNameValuesResponse200: t.Object({}),
  getApiLokiLabelsResponse200: t.Object({}),
  getApiLokiQueryResponse200: t.Object({}),
  getApiLokiQuery_rangeResponse200: t.Object({}),
  getApiMgrModuleResponse200: t.Array(
    t.Object({
      always_on: t.Optional(t.Boolean({ description: 'Is it an always on module?' })),
      enabled: t.Optional(t.Boolean({ description: 'Is Module Enabled' })),
      name: t.Optional(t.String({ description: 'Module Name' })),
      options: t.Optional(
        t.Object(
          {
            Option_name: t.Object(
              {
                default_value: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Default value for the option',
                }),
                desc: t.String({ description: 'Description of the option' }),
                enum_allowed: t.Array(t.String(), { description: '' }),
                flags: t.Integer({
                  maximum: 9007199254740991,
                  description: 'List of flags associated',
                }),
                level: t.String({ description: 'Option level' }),
                long_desc: t.String({ description: 'Elaborated description' }),
                max: t.String({ description: 'Maximum value' }),
                min: t.String({ description: 'Minimum value' }),
                name: t.String({ description: 'Name of the option' }),
                see_also: t.Array(t.String(), { description: 'Related options' }),
                tags: t.Array(t.String(), { description: 'Tags associated with the option' }),
                type: t.String({ description: 'Type of the option' }),
              },
              { description: 'Options' },
            ),
          },
          { description: 'Module Options' },
        ),
      ),
    }),
  ),
  getApiMgrModuleByModule_nameParams: t.Object({ module_name: t.String() }),
  getApiMgrModuleByModule_nameResponse200: t.Object({}),
  putApiMgrModuleByModule_nameParams: t.Object({ module_name: t.String() }),
  putApiMgrModuleByModule_nameBody: t.Object({ config: t.String() }),
  putApiMgrModuleByModule_nameResponse200: t.Object({}),
  putApiMgrModuleByModule_nameResponse202: t.Object({}),
  postApiMgrModuleByModule_nameDisableParams: t.Object({ module_name: t.String() }),
  postApiMgrModuleByModule_nameDisableResponse201: t.Object({}),
  postApiMgrModuleByModule_nameDisableResponse202: t.Object({}),
  postApiMgrModuleByModule_nameEnableParams: t.Object({ module_name: t.String() }),
  postApiMgrModuleByModule_nameEnableBody: t.Object({
    force: t.Optional(
      t.Boolean({
        description: 'Force enablement when not all mgr daemons support the module',
        default: false,
      }),
    ),
  }),
  postApiMgrModuleByModule_nameEnableResponse201: t.Object({}),
  postApiMgrModuleByModule_nameEnableResponse202: t.Object({}),
  getApiMgrModuleByModule_nameOptionsParams: t.Object({ module_name: t.String() }),
  getApiMgrModuleByModule_nameOptionsResponse200: t.Object({}),
  getApiMonitorResponse200: t.Object({
    in_quorum: t.Array(
      t.Object({
        addr: t.String({ description: '' }),
        name: t.String({ description: '' }),
        priority: t.Integer({ maximum: 9007199254740991, description: '' }),
        public_addr: t.String({ description: '' }),
        public_addrs: t.Object(
          {
            addrvec: t.Array(
              t.Object({
                addr: t.String({ description: '' }),
                nonce: t.Integer({ maximum: 9007199254740991, description: '' }),
                type: t.String({ description: '' }),
              }),
              { description: '' },
            ),
          },
          { description: '' },
        ),
        rank: t.Integer({ maximum: 9007199254740991, description: '' }),
        stats: t.Object(
          { num_sessions: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }) },
          { description: '' },
        ),
        weight: t.Integer({ maximum: 9007199254740991, description: '' }),
      }),
      { description: '' },
    ),
    mon_status: t.Object(
      {
        election_epoch: t.Integer({ maximum: 9007199254740991, description: '' }),
        extra_probe_peers: t.Array(t.String(), { description: '' }),
        feature_map: t.Object(
          {
            client: t.Array(
              t.Object({
                features: t.String({ description: '' }),
                num: t.Integer({ maximum: 9007199254740991, description: '' }),
                release: t.String({ description: '' }),
              }),
              { description: '' },
            ),
            mds: t.Array(
              t.Object({
                features: t.String({ description: '' }),
                num: t.Integer({ maximum: 9007199254740991, description: '' }),
                release: t.String({ description: '' }),
              }),
              { description: '' },
            ),
            mgr: t.Array(
              t.Object({
                features: t.String({ description: '' }),
                num: t.Integer({ maximum: 9007199254740991, description: '' }),
                release: t.String({ description: '' }),
              }),
              { description: '' },
            ),
            mon: t.Array(
              t.Object({
                features: t.String({ description: '' }),
                num: t.Integer({ maximum: 9007199254740991, description: '' }),
                release: t.String({ description: '' }),
              }),
              { description: '' },
            ),
          },
          { description: '' },
        ),
        features: t.Object(
          {
            quorum_con: t.String({ description: '' }),
            quorum_mon: t.Array(t.String(), { description: '' }),
            required_con: t.String({ description: '' }),
            required_mon: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }),
          },
          { description: '' },
        ),
        monmap: t.Object(
          {
            created: t.String({ description: '' }),
            epoch: t.Integer({ maximum: 9007199254740991, description: '' }),
            features: t.Object(
              {
                optional: t.Array(t.String(), { description: '' }),
                persistent: t.Array(t.String(), { description: '' }),
              },
              { description: '' },
            ),
            fsid: t.String({ description: '' }),
            min_mon_release: t.Integer({ maximum: 9007199254740991, description: '' }),
            min_mon_release_name: t.String({ description: '' }),
            modified: t.String({ description: '' }),
            mons: t.Array(
              t.Object({
                addr: t.String({ description: '' }),
                name: t.String({ description: '' }),
                priority: t.Integer({ maximum: 9007199254740991, description: '' }),
                public_addr: t.String({ description: '' }),
                public_addrs: t.Object(
                  {
                    addrvec: t.Array(
                      t.Object({
                        addr: t.String({ description: '' }),
                        nonce: t.Integer({ maximum: 9007199254740991, description: '' }),
                        type: t.String({ description: '' }),
                      }),
                      { description: '' },
                    ),
                  },
                  { description: '' },
                ),
                rank: t.Integer({ maximum: 9007199254740991, description: '' }),
                stats: t.Object(
                  {
                    num_sessions: t.Array(t.Integer({ maximum: 9007199254740991 }), {
                      description: '',
                    }),
                  },
                  { description: '' },
                ),
                weight: t.Integer({ maximum: 9007199254740991, description: '' }),
              }),
              { description: '' },
            ),
          },
          { description: '' },
        ),
        name: t.String({ description: '' }),
        outside_quorum: t.Array(t.String(), { description: '' }),
        quorum: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }),
        quorum_age: t.Integer({ maximum: 9007199254740991, description: '' }),
        rank: t.Integer({ maximum: 9007199254740991, description: '' }),
        state: t.String({ description: '' }),
        sync_provider: t.Array(t.String(), { description: '' }),
      },
      { description: '' },
    ),
    out_quorum: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }),
  }),
  postApiMotdBody: t.Object({ expires: t.String(), message: t.String(), severity: t.String() }),
  postApiMotdResponse201: t.Object({}),
  postApiMotdResponse202: t.Object({}),
  deleteApiMotdClearResponse202: t.Object({}),
  deleteApiMotdClearResponse204: t.Object({}),
  postApiMultiClusterAuthBody: t.Object({
    cluster_alias: t.String(),
    hub_url: t.Optional(t.String()),
    password: t.Optional(t.String()),
    ssl_certificate: t.Optional(t.String()),
    ssl_verify: t.Optional(t.Boolean({ default: false })),
    ttl: t.Optional(t.String()),
    url: t.String(),
    username: t.String(),
  }),
  postApiMultiClusterAuthResponse201: t.Object({}),
  postApiMultiClusterAuthResponse202: t.Object({}),
  getApiMultiClusterCheck_token_statusResponse200: t.Object({}),
  deleteApiMultiClusterDelete_clusterByCluster_nameByCluster_userParams: t.Object({
    cluster_name: t.String(),
    cluster_user: t.String(),
  }),
  deleteApiMultiClusterDelete_clusterByCluster_nameByCluster_userResponse202: t.Object({}),
  deleteApiMultiClusterDelete_clusterByCluster_nameByCluster_userResponse204: t.Object({}),
  putApiMultiClusterEdit_clusterBody: t.Object({
    cluster_alias: t.String(),
    name: t.String(),
    ssl_certificate: t.Optional(t.String()),
    url: t.String(),
    username: t.String(),
    verify: t.Optional(t.Boolean({ default: false })),
  }),
  putApiMultiClusterEdit_clusterResponse200: t.Object({}),
  putApiMultiClusterEdit_clusterResponse202: t.Object({}),
  getApiMultiClusterGet_configResponse200: t.Object({}),
  getApiMultiClusterGet_prometheus_api_urlResponse200: t.Object({}),
  putApiMultiClusterReconnect_clusterBody: t.Object({
    cluster_token: t.Optional(t.String()),
    password: t.Optional(t.String()),
    ssl_certificate: t.Optional(t.String()),
    ssl_verify: t.Optional(t.Boolean({ default: false })),
    ttl: t.Optional(t.String()),
    url: t.String(),
    username: t.Optional(t.String()),
  }),
  putApiMultiClusterReconnect_clusterResponse200: t.Object({}),
  putApiMultiClusterReconnect_clusterResponse202: t.Object({}),
  getApiMultiClusterSecurity_configResponse200: t.Object({}),
  putApiMultiClusterSet_configBody: t.Object({ config: t.String() }),
  putApiMultiClusterSet_configResponse200: t.Object({}),
  putApiMultiClusterSet_configResponse202: t.Object({}),
  getApiNfsGaneshaClusterQuery: t.Object({ info: t.Optional(t.Boolean()) }),
  getApiNfsGaneshaClusterResponse200: t.Array(
    t.Object({
      backend: t.Optional(
        t.Array(
          t.Object({
            hostname: t.String({ description: 'Backend hostname' }),
            ip: t.String({ description: 'Backend IP address' }),
            port: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Backend port' })),
            status: t.Optional(t.String({ description: 'Backend daemon status' })),
          }),
          { description: 'List of NFS backend daemons' },
        ),
      ),
      deployment_type: t.Optional(
        t.String({ description: 'Deployment type (standalone, active-active, or active-passive)' }),
      ),
      enable_nfsv3: t.Optional(
        t.Boolean({ description: 'Whether NFSv3 is enabled for the cluster' }),
      ),
      enable_rdma: t.Optional(
        t.Boolean({ description: 'Whether RDMA transport is enabled for the cluster' }),
      ),
      error: t.Optional(
        t.String({ description: 'Error encountered while fetching the cluster info' }),
      ),
      ingress_mode: t.Optional(t.String({ description: 'Ingress mode' })),
      monitor_port: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Monitor port' }),
      ),
      name: t.Optional(t.String({ description: 'Cluster identifier' })),
      placement: t.Optional(
        t.Object(
          {
            count: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of daemons' }),
            ),
            hosts: t.Optional(t.Array(t.String(), { description: 'List of hosts' })),
            label: t.Optional(t.String({ description: 'Host label' })),
          },
          { description: 'Orchestrator placement specification' },
        ),
      ),
      port: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Ingress port' })),
      virtual_ip: t.Optional(t.String({ description: 'Virtual IP address' })),
    }),
  ),
  postApiNfsGaneshaClusterBody: t.Object({
    bind_addrs: t.Optional(
      t.Array(t.Object({}), { description: 'Host to IP bind address mappings' }),
    ),
    cluster_id: t.String({ description: 'Cluster identifier' }),
    enable_nfsv3: t.Optional(t.Boolean({ description: 'Enable NFSv3 protocol' })),
    enable_rdma: t.Optional(t.Boolean({ description: 'Enable NFS over RDMA' })),
    ingress: t.Optional(t.Boolean({ description: 'Enable ingress' })),
    ingress_mode: t.Optional(
      t.String({
        description: 'Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)',
      }),
    ),
    ingress_placement: t.Optional(t.String({ description: 'Ingress placement spec' })),
    monitoring_addrs: t.Optional(
      t.Array(t.Object({}), { description: 'Host to IP monitoring address mappings' }),
    ),
    monitoring_port: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Monitoring port' }),
    ),
    networks: t.Optional(t.Array(t.String(), { description: 'Public networks' })),
    placement: t.Optional(
      t.String({
        description:
          'Placement spec as string (e.g. "2 host1 host2") or object with hosts/label/count properties',
      }),
    ),
    port: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Port to use' })),
    rdma_port: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'RDMA port' })),
    virtual_ip: t.Optional(t.String({ description: 'Virtual IP for ingress' })),
  }),
  postApiNfsGaneshaClusterResponse201: t.Object({}),
  postApiNfsGaneshaClusterResponse202: t.Object({}),
  getApiNfsGaneshaClusterByCluster_idParams: t.Object({ cluster_id: t.String() }),
  getApiNfsGaneshaClusterByCluster_idResponse200: t.Object({
    backend: t.Array(
      t.Object({
        hostname: t.String({ description: 'Backend hostname' }),
        ip: t.String({ description: 'Backend IP address' }),
        port: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Backend port' })),
        status: t.Optional(t.String({ description: 'Backend daemon status' })),
      }),
      { description: 'List of NFS backend daemons' },
    ),
    deployment_type: t.Optional(
      t.String({ description: 'Deployment type (standalone, active-active, or active-passive)' }),
    ),
    enable_nfsv3: t.Optional(
      t.Boolean({ description: 'Whether NFSv3 is enabled for the cluster' }),
    ),
    enable_rdma: t.Optional(
      t.Boolean({ description: 'Whether RDMA transport is enabled for the cluster' }),
    ),
    error: t.Optional(
      t.String({ description: 'Error encountered while fetching the cluster info' }),
    ),
    ingress_mode: t.Optional(t.String({ description: 'Ingress mode' })),
    monitor_port: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Monitor port' })),
    name: t.String({ description: 'Cluster identifier' }),
    placement: t.Object(
      {
        count: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Number of daemons' }),
        ),
        hosts: t.Optional(t.Array(t.String(), { description: 'List of hosts' })),
        label: t.Optional(t.String({ description: 'Host label' })),
      },
      { description: 'Orchestrator placement specification' },
    ),
    port: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Ingress port' })),
    virtual_ip: t.Optional(t.String({ description: 'Virtual IP address' })),
  }),
  deleteApiNfsGaneshaClusterByCluster_idParams: t.Object({ cluster_id: t.String() }),
  deleteApiNfsGaneshaClusterByCluster_idResponse202: t.Object({}),
  deleteApiNfsGaneshaClusterByCluster_idResponse204: t.Object({}),
  getApiNfsGaneshaExportQuery: t.Object({ cluster_id: t.Optional(t.String()) }),
  getApiNfsGaneshaExportResponse200: t.Array(
    t.Object({
      access_type: t.Optional(t.String({ description: 'Export access type' })),
      clients: t.Optional(
        t.Array(
          t.Object({
            access_type: t.String({ description: 'Client access type' }),
            addresses: t.Array(t.String(), { description: 'list of IP addresses' }),
            squash: t.String({ description: 'Client squash policy' }),
          }),
          { description: 'List of client configurations' },
        ),
      ),
      cluster_id: t.Optional(t.String({ description: 'Cluster identifier' })),
      export_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Export ID' })),
      fsal: t.Optional(
        t.Object(
          {
            fs_name: t.Optional(t.String({ description: 'CephFS filesystem name' })),
            name: t.String({ description: 'name of FSAL' }),
            sec_label_xattr: t.Optional(
              t.String({ description: 'Name of xattr for security label' }),
            ),
            user_id: t.Optional(t.String({ description: 'User id' })),
          },
          { description: 'FSAL configuration' },
        ),
      ),
      path: t.Optional(t.String({ description: 'Export path' })),
      protocols: t.Optional(
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          description: 'List of protocol types',
        }),
      ),
      pseudo: t.Optional(t.String({ description: 'Pseudo FS path' })),
      security_label: t.Optional(t.String({ description: 'Security label' })),
      squash: t.Optional(t.String({ description: 'Export squash policy' })),
      transports: t.Optional(t.Array(t.String(), { description: 'List of transport types' })),
    }),
  ),
  postApiNfsGaneshaExportBody: t.Object({
    access_type: t.String({ description: 'Export access type' }),
    clients: t.Array(
      t.Object({
        access_type: t.String({ description: 'Client access type' }),
        addresses: t.Array(t.String(), { description: 'list of IP addresses' }),
        squash: t.String({ description: 'Client squash policy' }),
      }),
      { description: 'List of client configurations' },
    ),
    cluster_id: t.String({ description: 'Cluster identifier' }),
    fsal: t.Object(
      {
        fs_name: t.Optional(t.String({ description: 'CephFS filesystem name' })),
        name: t.String({ description: 'name of FSAL' }),
        sec_label_xattr: t.Optional(t.String({ description: 'Name of xattr for security label' })),
      },
      { description: 'FSAL configuration' },
    ),
    path: t.String({ description: 'Export path' }),
    protocols: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'List of protocol types',
    }),
    pseudo: t.String({ description: 'Pseudo FS path' }),
    security_label: t.String({ description: 'Security label' }),
    squash: t.String({ description: 'Export squash policy' }),
    transports: t.Array(t.String(), { description: 'List of transport types' }),
  }),
  postApiNfsGaneshaExportResponse201: t.Object({
    access_type: t.String({ description: 'Export access type' }),
    clients: t.Array(
      t.Object({
        access_type: t.String({ description: 'Client access type' }),
        addresses: t.Array(t.String(), { description: 'list of IP addresses' }),
        squash: t.String({ description: 'Client squash policy' }),
      }),
      { description: 'List of client configurations' },
    ),
    cluster_id: t.String({ description: 'Cluster identifier' }),
    export_id: t.Integer({ maximum: 9007199254740991, description: 'Export ID' }),
    fsal: t.Object(
      {
        fs_name: t.Optional(t.String({ description: 'CephFS filesystem name' })),
        name: t.String({ description: 'name of FSAL' }),
        sec_label_xattr: t.Optional(t.String({ description: 'Name of xattr for security label' })),
        user_id: t.Optional(t.String({ description: 'User id' })),
      },
      { description: 'FSAL configuration' },
    ),
    path: t.String({ description: 'Export path' }),
    protocols: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'List of protocol types',
    }),
    pseudo: t.String({ description: 'Pseudo FS path' }),
    security_label: t.String({ description: 'Security label' }),
    squash: t.String({ description: 'Export squash policy' }),
    transports: t.Array(t.String(), { description: 'List of transport types' }),
  }),
  postApiNfsGaneshaExportResponse202: t.Object({}),
  getApiNfsGaneshaExportByCluster_idByExport_idParams: t.Object({
    cluster_id: t.String(),
    export_id: t.String(),
  }),
  getApiNfsGaneshaExportByCluster_idByExport_idResponse200: t.Object({
    access_type: t.String({ description: 'Export access type' }),
    clients: t.Array(
      t.Object({
        access_type: t.String({ description: 'Client access type' }),
        addresses: t.Array(t.String(), { description: 'list of IP addresses' }),
        squash: t.String({ description: 'Client squash policy' }),
      }),
      { description: 'List of client configurations' },
    ),
    cluster_id: t.String({ description: 'Cluster identifier' }),
    export_id: t.Integer({ maximum: 9007199254740991, description: 'Export ID' }),
    fsal: t.Object(
      {
        fs_name: t.Optional(t.String({ description: 'CephFS filesystem name' })),
        name: t.String({ description: 'name of FSAL' }),
        sec_label_xattr: t.Optional(t.String({ description: 'Name of xattr for security label' })),
        user_id: t.Optional(t.String({ description: 'User id' })),
      },
      { description: 'FSAL configuration' },
    ),
    path: t.String({ description: 'Export path' }),
    protocols: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'List of protocol types',
    }),
    pseudo: t.String({ description: 'Pseudo FS path' }),
    security_label: t.String({ description: 'Security label' }),
    squash: t.String({ description: 'Export squash policy' }),
    transports: t.Array(t.String(), { description: 'List of transport types' }),
  }),
  putApiNfsGaneshaExportByCluster_idByExport_idParams: t.Object({
    cluster_id: t.String(),
    export_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiNfsGaneshaExportByCluster_idByExport_idBody: t.Object({
    access_type: t.String({ description: 'Export access type' }),
    clients: t.Array(
      t.Object({
        access_type: t.String({ description: 'Client access type' }),
        addresses: t.Array(t.String(), { description: 'list of IP addresses' }),
        squash: t.String({ description: 'Client squash policy' }),
      }),
      { description: 'List of client configurations' },
    ),
    fsal: t.Object(
      {
        fs_name: t.Optional(t.String({ description: 'CephFS filesystem name' })),
        name: t.String({ description: 'name of FSAL' }),
        sec_label_xattr: t.Optional(t.String({ description: 'Name of xattr for security label' })),
      },
      { description: 'FSAL configuration' },
    ),
    path: t.String({ description: 'Export path' }),
    protocols: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'List of protocol types',
    }),
    pseudo: t.String({ description: 'Pseudo FS path' }),
    security_label: t.String({ description: 'Security label' }),
    squash: t.String({ description: 'Export squash policy' }),
    transports: t.Array(t.String(), { description: 'List of transport types' }),
  }),
  putApiNfsGaneshaExportByCluster_idByExport_idResponse200: t.Object({
    access_type: t.String({ description: 'Export access type' }),
    clients: t.Array(
      t.Object({
        access_type: t.String({ description: 'Client access type' }),
        addresses: t.Array(t.String(), { description: 'list of IP addresses' }),
        squash: t.String({ description: 'Client squash policy' }),
      }),
      { description: 'List of client configurations' },
    ),
    cluster_id: t.String({ description: 'Cluster identifier' }),
    export_id: t.Integer({ maximum: 9007199254740991, description: 'Export ID' }),
    fsal: t.Object(
      {
        fs_name: t.Optional(t.String({ description: 'CephFS filesystem name' })),
        name: t.String({ description: 'name of FSAL' }),
        sec_label_xattr: t.Optional(t.String({ description: 'Name of xattr for security label' })),
        user_id: t.Optional(t.String({ description: 'User id' })),
      },
      { description: 'FSAL configuration' },
    ),
    path: t.String({ description: 'Export path' }),
    protocols: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'List of protocol types',
    }),
    pseudo: t.String({ description: 'Pseudo FS path' }),
    security_label: t.String({ description: 'Security label' }),
    squash: t.String({ description: 'Export squash policy' }),
    transports: t.Array(t.String(), { description: 'List of transport types' }),
  }),
  putApiNfsGaneshaExportByCluster_idByExport_idResponse202: t.Object({}),
  deleteApiNfsGaneshaExportByCluster_idByExport_idParams: t.Object({
    cluster_id: t.String(),
    export_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiNfsGaneshaExportByCluster_idByExport_idResponse202: t.Object({}),
  deleteApiNfsGaneshaExportByCluster_idByExport_idResponse204: t.Object({}),
  getApiNvmeofGatewayQuery: t.Object({
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofGatewayResponse200: t.Object({}),
  getApiNvmeofGatewayGroupResponse200: t.Object({}),
  putApiNvmeofGatewayIo_statsBody: t.Object({
    enabled: t.Boolean({ description: 'Enable IO statistics collection' }),
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofGatewayIo_statsResponse200: t.Object({}),
  putApiNvmeofGatewayIo_statsResponse202: t.Object({}),
  getApiNvmeofGatewayListener_infoByNqnParams: t.Object({ nqn: t.String() }),
  getApiNvmeofGatewayListener_infoByNqnQuery: t.Object({
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofGatewayListener_infoByNqnResponse200: t.Object({}),
  getApiNvmeofGatewayLog_levelQuery: t.Object({
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofGatewayLog_levelResponse200: t.Object({}),
  putApiNvmeofGatewayLog_levelBody: t.Object({
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    log_level: t.String({ description: 'Log level' }),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofGatewayLog_levelResponse200: t.Object({}),
  putApiNvmeofGatewayLog_levelResponse202: t.Object({}),
  putApiNvmeofGatewayRefresh_networkBody: t.Object({
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    nqn: t.Optional(t.String({ description: 'NVMeoF subsystem NQN', default: '' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofGatewayRefresh_networkResponse200: t.Object({}),
  putApiNvmeofGatewayRefresh_networkResponse202: t.Object({}),
  getApiNvmeofGatewayStatsQuery: t.Object({
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofGatewayStatsResponse200: t.Object({}),
  getApiNvmeofGatewayThread_statsQuery: t.Object({
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofGatewayThread_statsResponse200: t.Object({}),
  getApiNvmeofGatewayVersionQuery: t.Object({
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofGatewayVersionResponse200: t.Object({}),
  getApiNvmeofSpdkLog_levelQuery: t.Object({
    all_log_flags: t.Optional(t.Boolean()),
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofSpdkLog_levelResponse200: t.Object({}),
  putApiNvmeofSpdkLog_levelBody: t.Object({
    extra_log_flags: t.Optional(t.Array(t.String(), { description: 'Extra log flags' })),
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    log_level: t.Optional(t.String({ description: 'SPDK log level' })),
    print_level: t.Optional(t.String({ description: 'SPDK print level' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSpdkLog_levelResponse200: t.Object({}),
  putApiNvmeofSpdkLog_levelResponse202: t.Object({}),
  putApiNvmeofSpdkLog_levelDisableBody: t.Object({
    extra_log_flags: t.Optional(t.Array(t.String(), { description: 'Extra log flags' })),
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSpdkLog_levelDisableResponse200: t.Object({}),
  putApiNvmeofSpdkLog_levelDisableResponse202: t.Object({}),
  getApiNvmeofSubsystemQuery: t.Object({
    nqn: t.Optional(t.String()),
    serial_number: t.Optional(t.String()),
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofSubsystemResponse200: t.Object({}),
  postApiNvmeofSubsystemBody: t.Object({
    dhchap_key: t.Optional(t.String({ description: 'Subsystem DH-HMAC-CHAP key' })),
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    max_namespaces: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum number of namespaces' }),
    ),
    model_name: t.Optional(t.String({ description: 'Subsystem model name' })),
    network_mask: t.Optional(
      t.Array(t.String(), { description: 'Network mask to automatically create listeners' }),
    ),
    no_group_append: t.Optional(
      t.Boolean({ description: 'Do not append gateway group name to the NQN', default: false }),
    ),
    nqn: t.String({ description: 'NVMeoF subsystem NQN' }),
    port: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Port to use for the created listeners',
      }),
    ),
    secure_listeners: t.Optional(
      t.Boolean({
        description: 'Make all the auto-listeners for this subsystem secure',
        default: false,
      }),
    ),
    serial_number: t.Optional(t.String({ description: 'Subsystem serial number' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
    use_group_config_network_masks: t.Optional(
      t.Boolean({
        description:
          "Automatically create listeners for this subsystem using the gateway group config's listener network masks",
        default: false,
      }),
    ),
  }),
  postApiNvmeofSubsystemResponse201: t.Object({}),
  postApiNvmeofSubsystemResponse202: t.Object({}),
  getApiNvmeofSubsystemByNqnParams: t.Object({ nqn: t.String() }),
  getApiNvmeofSubsystemByNqnQuery: t.Object({
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofSubsystemByNqnResponse200: t.Object({}),
  deleteApiNvmeofSubsystemByNqnParams: t.Object({ nqn: t.String() }),
  deleteApiNvmeofSubsystemByNqnQuery: t.Object({
    force: t.Optional(t.Boolean()),
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  deleteApiNvmeofSubsystemByNqnResponse202: t.Object({}),
  deleteApiNvmeofSubsystemByNqnResponse204: t.Object({}),
  putApiNvmeofSubsystemByNqnChange_keyParams: t.Object({ nqn: t.String() }),
  putApiNvmeofSubsystemByNqnChange_keyBody: t.Object({
    dhchap_key: t.String({ description: 'Subsystem DH-HMAC-CHAP key' }),
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnChange_keyResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnChange_keyResponse202: t.Object({}),
  getApiNvmeofSubsystemByNqnConnectionParams: t.Object({ nqn: t.Optional(t.String()) }),
  getApiNvmeofSubsystemByNqnConnectionQuery: t.Object({
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofSubsystemByNqnConnectionResponse200: t.Object({}),
  getApiNvmeofSubsystemByNqnHostParams: t.Object({ nqn: t.String() }),
  getApiNvmeofSubsystemByNqnHostQuery: t.Object({
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofSubsystemByNqnHostResponse200: t.Object({}),
  postApiNvmeofSubsystemByNqnHostParams: t.Object({ nqn: t.String() }),
  postApiNvmeofSubsystemByNqnHostBody: t.Object({
    dhchap_controller_key: t.Optional(t.String()),
    dhchap_key: t.Optional(t.String()),
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    host_nqn: t.String({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
    psk: t.Optional(t.String()),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  postApiNvmeofSubsystemByNqnHostResponse201: t.Object({}),
  postApiNvmeofSubsystemByNqnHostResponse202: t.Object({}),
  deleteApiNvmeofSubsystemByNqnHostByHost_nqnParams: t.Object({
    nqn: t.String(),
    host_nqn: t.String(),
  }),
  deleteApiNvmeofSubsystemByNqnHostByHost_nqnQuery: t.Object({
    force: t.Optional(t.Boolean()),
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
    keep_connections: t.Optional(t.Boolean()),
  }),
  deleteApiNvmeofSubsystemByNqnHostByHost_nqnResponse202: t.Object({}),
  deleteApiNvmeofSubsystemByNqnHostByHost_nqnResponse204: t.Object({}),
  putApiNvmeofSubsystemByNqnHostByHost_nqnChange_controller_keyParams: t.Object({
    nqn: t.String(),
    host_nqn: t.String(),
  }),
  putApiNvmeofSubsystemByNqnHostByHost_nqnChange_controller_keyBody: t.Object({
    dhchap_controller_key: t.String({ description: 'Host DH-HMAC-CHAP controller key' }),
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnHostByHost_nqnChange_controller_keyResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnHostByHost_nqnChange_controller_keyResponse202: t.Object({}),
  putApiNvmeofSubsystemByNqnHostByHost_nqnChange_keyParams: t.Object({
    nqn: t.String(),
    host_nqn: t.String(),
  }),
  putApiNvmeofSubsystemByNqnHostByHost_nqnChange_keyBody: t.Object({
    dhchap_key: t.String({ description: 'Host DH-HMAC-CHAP key' }),
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnHostByHost_nqnChange_keyResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnHostByHost_nqnChange_keyResponse202: t.Object({}),
  putApiNvmeofSubsystemByNqnHostByHost_nqnDel_controller_keyParams: t.Object({
    nqn: t.String(),
    host_nqn: t.String(),
  }),
  putApiNvmeofSubsystemByNqnHostByHost_nqnDel_controller_keyBody: t.Object({
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnHostByHost_nqnDel_controller_keyResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnHostByHost_nqnDel_controller_keyResponse202: t.Object({}),
  putApiNvmeofSubsystemByNqnHostByHost_nqnDel_keyParams: t.Object({
    nqn: t.String(),
    host_nqn: t.String(),
  }),
  putApiNvmeofSubsystemByNqnHostByHost_nqnDel_keyBody: t.Object({
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnHostByHost_nqnDel_keyResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnHostByHost_nqnDel_keyResponse202: t.Object({}),
  getApiNvmeofSubsystemByNqnListenerParams: t.Object({ nqn: t.String() }),
  getApiNvmeofSubsystemByNqnListenerQuery: t.Object({
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofSubsystemByNqnListenerResponse200: t.Object({}),
  postApiNvmeofSubsystemByNqnListenerParams: t.Object({ nqn: t.String() }),
  postApiNvmeofSubsystemByNqnListenerBody: t.Object({
    adrfam: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'NVMeoF address family (0 - IPv4, 1 - IPv6)',
        default: 0,
      }),
    ),
    force: t.Optional(
      t.Boolean({
        description: 'Allow contradiction in security with existing listeners',
        default: false,
      }),
    ),
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    host_name: t.String({ description: 'NVMeoF hostname' }),
    secure: t.Optional(t.Boolean({ description: 'Use a secure channel', default: false })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.String({ description: 'NVMeoF transport address' }),
    trsvcid: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'NVMeoF transport service port' }),
    ),
    verify_host_name: t.Optional(
      t.Boolean({
        description: "Fail if the host name doesn't match the gateway's host name",
        default: false,
      }),
    ),
  }),
  postApiNvmeofSubsystemByNqnListenerResponse201: t.Object({}),
  postApiNvmeofSubsystemByNqnListenerResponse202: t.Object({}),
  deleteApiNvmeofSubsystemByNqnListenerByHost_nameByTraddrByTrsvcidParams: t.Object({
    nqn: t.String(),
    host_name: t.String(),
    traddr: t.String(),
    trsvcid: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiNvmeofSubsystemByNqnListenerByHost_nameByTraddrByTrsvcidQuery: t.Object({
    adrfam: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force: t.Optional(t.Boolean()),
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
  }),
  deleteApiNvmeofSubsystemByNqnListenerByHost_nameByTraddrByTrsvcidResponse202: t.Object({}),
  deleteApiNvmeofSubsystemByNqnListenerByHost_nameByTraddrByTrsvcidResponse204: t.Object({}),
  getApiNvmeofSubsystemByNqnNamespaceParams: t.Object({ nqn: t.Optional(t.String()) }),
  getApiNvmeofSubsystemByNqnNamespaceQuery: t.Object({
    nsid: t.Optional(t.String()),
    uuid: t.Optional(t.String()),
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofSubsystemByNqnNamespaceResponse200: t.Object({}),
  postApiNvmeofSubsystemByNqnNamespaceParams: t.Object({ nqn: t.String() }),
  postApiNvmeofSubsystemByNqnNamespaceBody: t.Object({
    block_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'NVMeoF namespace block size',
        default: 512,
      }),
    ),
    create_image: t.Optional(t.Boolean({ description: 'Create RBD image', default: false })),
    disable_auto_resize: t.Optional(
      t.String({ description: 'Disable auto resize', default: false }),
    ),
    encryption_algorithm: t.Optional(t.String({ description: 'Algorithm to use for encryption' })),
    encryption_format: t.Optional(
      t.Array(t.String(), {
        description: 'Encryption format(s) to use, LUKS1 or LUKS2, separated by commas',
      }),
    ),
    force: t.Optional(
      t.Boolean({
        description: 'Force create namespace even it image is used by other namespace',
        default: false,
      }),
    ),
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    key_id: t.Optional(
      t.Array(t.String(), {
        description: 'Key ID(s) to use for encryption pass phrases, separated by commas',
      }),
    ),
    load_balancing_group: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Load balancing group' }),
    ),
    location: t.Optional(t.String({ description: 'Gateway location for namespace' })),
    no_auto_visible: t.Optional(
      t.Boolean({
        description: 'Namespace will be visible only for the allowed hosts',
        default: false,
      }),
    ),
    nsid: t.Optional(t.String({ description: 'Namespace ID' })),
    rados_namespace: t.Optional(t.String({ description: 'RADOS namespace name' })),
    rbd_data_pool: t.Optional(t.String({ description: 'RBD data pool name' })),
    rbd_image_name: t.String({ description: 'RBD image name' }),
    rbd_image_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'RBD image size' }),
    ),
    rbd_pool: t.Optional(t.String({ description: 'RBD pool name', default: 'rbd' })),
    read_only: t.Optional(t.String({ description: 'Read only namespace', default: false })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Deprecated. Use `rbd_image_size` instead',
      }),
    ),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
    trash_image: t.Optional(
      t.Boolean({ description: 'Trash the RBD image when namespace is removed', default: false }),
    ),
    uuid: t.Optional(t.String({ description: 'UUID' })),
  }),
  postApiNvmeofSubsystemByNqnNamespaceResponse201: t.Object({}),
  postApiNvmeofSubsystemByNqnNamespaceResponse202: t.Object({}),
  getApiNvmeofSubsystemByNqnNamespaceList_hostsParams: t.Object({ nqn: t.Optional(t.String()) }),
  getApiNvmeofSubsystemByNqnNamespaceList_hostsQuery: t.Object({
    nsid: t.Optional(t.String()),
    uuid: t.Optional(t.String()),
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofSubsystemByNqnNamespaceList_hostsResponse200: t.Object({}),
  getApiNvmeofSubsystemByNqnNamespaceList_locationsParams: t.Object({
    nqn: t.Optional(t.String()),
  }),
  getApiNvmeofSubsystemByNqnNamespaceList_locationsQuery: t.Object({
    nsid: t.Optional(t.String()),
    uuid: t.Optional(t.String()),
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofSubsystemByNqnNamespaceList_locationsResponse200: t.Object({}),
  getApiNvmeofSubsystemByNqnNamespaceByNsidParams: t.Object({ nqn: t.String(), nsid: t.String() }),
  getApiNvmeofSubsystemByNqnNamespaceByNsidQuery: t.Object({
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofSubsystemByNqnNamespaceByNsidResponse200: t.Object({}),
  deleteApiNvmeofSubsystemByNqnNamespaceByNsidParams: t.Object({
    nqn: t.String(),
    nsid: t.String(),
  }),
  deleteApiNvmeofSubsystemByNqnNamespaceByNsidQuery: t.Object({
    force: t.Optional(t.Boolean()),
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  deleteApiNvmeofSubsystemByNqnNamespaceByNsidResponse202: t.Object({}),
  deleteApiNvmeofSubsystemByNqnNamespaceByNsidResponse204: t.Object({}),
  patchApiNvmeofSubsystemByNqnNamespaceByNsidParams: t.Object({
    nqn: t.String(),
    nsid: t.String(),
  }),
  patchApiNvmeofSubsystemByNqnNamespaceByNsidBody: t.Object({
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    load_balancing_group: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Load balancing group' }),
    ),
    location: t.Optional(t.String({ description: 'Namespace location' })),
    r_mbytes_per_second: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Read MB/s' }),
    ),
    rbd_image_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'RBD image size' }),
    ),
    rw_ios_per_second: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Read/Write IOPS' }),
    ),
    rw_mbytes_per_second: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Read/Write MB/s' }),
    ),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
    trash_image: t.Optional(t.Boolean({ description: 'Trash RBD image after removing namespace' })),
    w_mbytes_per_second: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Write MB/s' }),
    ),
  }),
  patchApiNvmeofSubsystemByNqnNamespaceByNsidResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidAdd_hostParams: t.Object({
    nqn: t.String(),
    nsid: t.String(),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidAdd_hostBody: t.Object({
    force: t.Optional(
      t.Boolean({
        description:
          'Allow adding the host to the namespace even if the host has no access to the subsystem',
      }),
    ),
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    host_nqn: t.String({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidAdd_hostResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidAdd_hostResponse202: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidChange_load_balancing_groupParams: t.Object({
    nqn: t.String(),
    nsid: t.String(),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidChange_load_balancing_groupBody: t.Object({
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    load_balancing_group: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Load balancing group' }),
    ),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidChange_load_balancing_groupResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidChange_load_balancing_groupResponse202: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidChange_locationParams: t.Object({
    nqn: t.String(),
    nsid: t.String(),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidChange_locationBody: t.Object({
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    location: t.String({ description: 'Gateway location for namespace' }),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidChange_locationResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidChange_locationResponse202: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidChange_visibilityParams: t.Object({
    nqn: t.String(),
    nsid: t.String(),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidChange_visibilityBody: t.Object({
    auto_visible: t.Boolean({ description: 'True if visible to all hosts' }),
    force: t.Optional(t.Boolean({ description: 'True if visible to all hosts', default: false })),
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidChange_visibilityResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidChange_visibilityResponse202: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidDel_hostParams: t.Object({
    nqn: t.String(),
    nsid: t.String(),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidDel_hostBody: t.Object({
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    host_nqn: t.String({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidDel_hostResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidDel_hostResponse202: t.Object({}),
  getApiNvmeofSubsystemByNqnNamespaceByNsidIo_statsParams: t.Object({
    nqn: t.String(),
    nsid: t.String(),
  }),
  getApiNvmeofSubsystemByNqnNamespaceByNsidIo_statsQuery: t.Object({
    gw_group: t.Optional(t.String()),
    server_address: t.Optional(t.String()),
    traddr: t.Optional(t.String()),
  }),
  getApiNvmeofSubsystemByNqnNamespaceByNsidIo_statsResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidRefresh_sizeParams: t.Object({
    nqn: t.String(),
    nsid: t.String(),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidRefresh_sizeBody: t.Object({
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidRefresh_sizeResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidRefresh_sizeResponse202: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidResizeParams: t.Object({
    nqn: t.String(),
    nsid: t.String(),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidResizeBody: t.Object({
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    rbd_image_size: t.Integer({ maximum: 9007199254740991, description: 'RBD image size' }),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidResizeResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidResizeResponse202: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidSet_auto_resizeParams: t.Object({
    nqn: t.String(),
    nsid: t.String(),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidSet_auto_resizeBody: t.Object({
    auto_resize_enabled: t.Boolean({
      description: 'Enable or disable auto resize of namespace when RBD image is resized',
    }),
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidSet_auto_resizeResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidSet_auto_resizeResponse202: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidSet_qosParams: t.Object({
    nqn: t.String(),
    nsid: t.String(),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidSet_qosBody: t.Object({
    force: t.Optional(
      t.Boolean({ description: 'Set QOS limits even if they were changed by RBD', default: false }),
    ),
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    r_mbytes_per_second: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Read MB/s' }),
    ),
    rw_ios_per_second: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Read/Write IOPS' }),
    ),
    rw_mbytes_per_second: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Read/Write MB/s' }),
    ),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
    w_mbytes_per_second: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Write MB/s' }),
    ),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidSet_qosResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidSet_qosResponse202: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidSet_rbd_trash_imageParams: t.Object({
    nqn: t.String(),
    nsid: t.String(),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidSet_rbd_trash_imageBody: t.Object({
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    rbd_trash_image_on_delete: t.Boolean({ description: 'True if active' }),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidSet_rbd_trash_imageResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidSet_rbd_trash_imageResponse202: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidUnpinParams: t.Object({
    nqn: t.String(),
    nsid: t.String(),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidUnpinBody: t.Object({
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
  }),
  putApiNvmeofSubsystemByNqnNamespaceByNsidUnpinResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnNamespaceByNsidUnpinResponse202: t.Object({}),
  putApiNvmeofSubsystemByNqnUse_group_config_network_masksParams: t.Object({ nqn: t.String() }),
  putApiNvmeofSubsystemByNqnUse_group_config_network_masksBody: t.Object({
    gw_group: t.Optional(t.String({ description: 'NVMeoF gateway group' })),
    server_address: t.Optional(t.String({ description: 'NVMeoF gateway address' })),
    traddr: t.Optional(t.String({ description: 'NVMeoF gateway address (deprecated)' })),
    use_group_config_network_masks: t.Boolean({
      description: 'Enable or disable the group config network mask',
    }),
  }),
  putApiNvmeofSubsystemByNqnUse_group_config_network_masksResponse200: t.Object({}),
  putApiNvmeofSubsystemByNqnUse_group_config_network_masksResponse202: t.Object({}),
  getApiOsdQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getApiOsdResponse200: t.Object({}),
  postApiOsdBody: t.Object({ data: t.String(), method: t.String(), tracking_id: t.String() }),
  postApiOsdResponse201: t.Object({}),
  postApiOsdResponse202: t.Object({}),
  getApiOsdFlagsResponse200: t.Object({ list_of_flags: t.Array(t.String(), { description: '' }) }),
  putApiOsdFlagsBody: t.Object({
    flags: t.Array(t.String(), {
      description:
        'List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.',
    }),
  }),
  putApiOsdFlagsResponse200: t.Object({ list_of_flags: t.Array(t.String(), { description: '' }) }),
  putApiOsdFlagsResponse202: t.Object({}),
  getApiOsdFlagsIndividualResponse200: t.Object({
    flags: t.Array(t.String(), { description: 'List of active flags' }),
    osd: t.Integer({ maximum: 9007199254740991, description: 'OSD ID' }),
  }),
  putApiOsdFlagsIndividualBody: t.Object({
    flags: t.Object(
      {
        nodown: t.Optional(t.Boolean({ description: 'Sets/unsets `nodown`' })),
        noin: t.Optional(t.Boolean({ description: 'Sets/unsets `noin`' })),
        noout: t.Optional(t.Boolean({ description: 'Sets/unsets `noout`' })),
        noup: t.Optional(t.Boolean({ description: 'Sets/unsets `noup`' })),
      },
      {
        description:
          'Directory of flags to set or unset. The flags `noin`, `noout`, `noup` and `nodown` are going to be considered only.',
      },
    ),
    ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'List of OSD ids the flags should be applied to.',
    }),
  }),
  putApiOsdFlagsIndividualResponse200: t.Object({
    added: t.Array(t.String(), { description: 'List of added flags' }),
    ids: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'List of updated OSDs' }),
    removed: t.Array(t.String(), { description: 'List of removed flags' }),
  }),
  putApiOsdFlagsIndividualResponse202: t.Object({}),
  getApiOsdSafe_to_deleteQuery: t.Object({ svc_ids: t.String() }),
  getApiOsdSafe_to_deleteResponse200: t.Object({}),
  getApiOsdSafe_to_destroyQuery: t.Object({ ids: t.String() }),
  getApiOsdSafe_to_destroyResponse200: t.Object({
    active: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }),
    is_safe_to_destroy: t.Boolean({ description: 'Is OSD safe to destroy?' }),
    missing_stats: t.Array(t.String(), { description: '' }),
    safe_to_destroy: t.Array(t.String(), { description: 'Is OSD safe to destroy?' }),
    stored_pgs: t.Array(t.String(), { description: 'Stored Pool groups in Osd' }),
  }),
  getApiOsdSettingsResponse200: t.Object({}),
  getApiOsdBySvc_idParams: t.Object({ svc_id: t.String() }),
  getApiOsdBySvc_idResponse200: t.Object({}),
  putApiOsdBySvc_idParams: t.Object({ svc_id: t.String() }),
  putApiOsdBySvc_idBody: t.Object({ device_class: t.String() }),
  putApiOsdBySvc_idResponse200: t.Object({}),
  putApiOsdBySvc_idResponse202: t.Object({}),
  deleteApiOsdBySvc_idParams: t.Object({ svc_id: t.String() }),
  deleteApiOsdBySvc_idQuery: t.Object({
    preserve_id: t.Optional(t.String()),
    force: t.Optional(t.String()),
  }),
  deleteApiOsdBySvc_idResponse202: t.Object({}),
  deleteApiOsdBySvc_idResponse204: t.Object({}),
  postApiOsdBySvc_idDestroyParams: t.Object({ svc_id: t.String() }),
  postApiOsdBySvc_idDestroyResponse201: t.Object({}),
  postApiOsdBySvc_idDestroyResponse202: t.Object({}),
  getApiOsdBySvc_idDevicesParams: t.Object({ svc_id: t.String() }),
  getApiOsdBySvc_idDevicesResponse200: t.Object({}),
  getApiOsdBySvc_idHistogramParams: t.Object({ svc_id: t.String() }),
  getApiOsdBySvc_idHistogramResponse200: t.Object({}),
  putApiOsdBySvc_idMarkParams: t.Object({ svc_id: t.String() }),
  putApiOsdBySvc_idMarkBody: t.Object({ action: t.String() }),
  putApiOsdBySvc_idMarkResponse200: t.Object({}),
  putApiOsdBySvc_idMarkResponse202: t.Object({}),
  postApiOsdBySvc_idPurgeParams: t.Object({ svc_id: t.String() }),
  postApiOsdBySvc_idPurgeResponse201: t.Object({}),
  postApiOsdBySvc_idPurgeResponse202: t.Object({}),
  postApiOsdBySvc_idReweightParams: t.Object({ svc_id: t.String() }),
  postApiOsdBySvc_idReweightBody: t.Object({ weight: t.String() }),
  postApiOsdBySvc_idReweightResponse201: t.Object({}),
  postApiOsdBySvc_idReweightResponse202: t.Object({}),
  postApiOsdBySvc_idScrubParams: t.Object({ svc_id: t.String() }),
  postApiOsdBySvc_idScrubQuery: t.Object({ deep: t.Optional(t.Boolean()) }),
  postApiOsdBySvc_idScrubBody: t.Object({ deep: t.Optional(t.Boolean({ default: false })) }),
  postApiOsdBySvc_idScrubResponse201: t.Object({}),
  postApiOsdBySvc_idScrubResponse202: t.Object({}),
  getApiOsdBySvc_idSmartParams: t.Object({ svc_id: t.String() }),
  getApiOsdBySvc_idSmartResponse200: t.Object({}),
  getApiPerf_countersResponse200: t.Object({
    'mon.a': t.Object(
      {
        '.cache_bytes': t.Object(
          {
            description: t.String({ description: '' }),
            nick: t.String({ description: '' }),
            priority: t.Integer({ maximum: 9007199254740991, description: '' }),
            type: t.Integer({ maximum: 9007199254740991, description: '' }),
            units: t.Integer({ maximum: 9007199254740991, description: '' }),
            value: t.Integer({ maximum: 9007199254740991, description: '' }),
          },
          { description: '' },
        ),
      },
      { description: 'Service ID' },
    ),
  }),
  getApiPerf_countersMdsByService_idParams: t.Object({ service_id: t.String() }),
  getApiPerf_countersMdsByService_idResponse200: t.Object({}),
  getApiPerf_countersMgrByService_idParams: t.Object({ service_id: t.String() }),
  getApiPerf_countersMgrByService_idResponse200: t.Object({}),
  getApiPerf_countersMonByService_idParams: t.Object({ service_id: t.String() }),
  getApiPerf_countersMonByService_idResponse200: t.Object({}),
  getApiPerf_countersOsdByService_idParams: t.Object({ service_id: t.String() }),
  getApiPerf_countersOsdByService_idResponse200: t.Object({}),
  getApiPerf_countersRbdMirrorByService_idParams: t.Object({ service_id: t.String() }),
  getApiPerf_countersRbdMirrorByService_idResponse200: t.Object({}),
  getApiPerf_countersRgwByService_idParams: t.Object({ service_id: t.String() }),
  getApiPerf_countersRgwByService_idResponse200: t.Object({}),
  getApiPerf_countersTcmuRunnerByService_idParams: t.Object({ service_id: t.String() }),
  getApiPerf_countersTcmuRunnerByService_idResponse200: t.Object({}),
  getApiPoolQuery: t.Object({ attrs: t.Optional(t.String()), stats: t.Optional(t.Boolean()) }),
  getApiPoolResponse200: t.Array(
    t.Object({
      application_metadata: t.Optional(t.Array(t.String(), { description: '' })),
      auid: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      cache_min_evict_age: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      cache_min_flush_age: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      cache_mode: t.Optional(t.String({ description: '' })),
      cache_target_dirty_high_ratio_micro: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: '' }),
      ),
      cache_target_dirty_ratio_micro: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: '' }),
      ),
      cache_target_full_ratio_micro: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: '' }),
      ),
      create_time: t.Optional(t.String({ description: '' })),
      crush_rule: t.Optional(t.String({ description: '' })),
      erasure_code_profile: t.Optional(t.String({ description: '' })),
      expected_num_objects: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      fast_read: t.Optional(t.Boolean({ description: '' })),
      flags: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      flags_names: t.Optional(t.String({ description: 'flags name' })),
      grade_table: t.Optional(t.Array(t.String(), { description: '' })),
      hit_set_count: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      hit_set_grade_decay_rate: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: '' }),
      ),
      hit_set_params: t.Optional(
        t.Object({ type: t.String({ description: '' }) }, { description: '' }),
      ),
      hit_set_period: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      hit_set_search_last_n: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      last_change: t.Optional(t.String({ description: '' })),
      last_force_op_resend: t.Optional(t.String({ description: '' })),
      last_force_op_resend_preluminous: t.Optional(t.String({ description: '' })),
      last_force_op_resend_prenautilus: t.Optional(t.String({ description: '' })),
      last_pg_merge_meta: t.Optional(
        t.Object(
          {
            last_epoch_clean: t.Integer({ maximum: 9007199254740991, description: '' }),
            last_epoch_started: t.Integer({ maximum: 9007199254740991, description: '' }),
            ready_epoch: t.Integer({ maximum: 9007199254740991, description: '' }),
            source_pgid: t.String({ description: '' }),
            source_version: t.String({ description: '' }),
            target_version: t.String({ description: '' }),
          },
          { description: '' },
        ),
      ),
      min_read_recency_for_promote: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: '' }),
      ),
      min_size: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      min_write_recency_for_promote: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: '' }),
      ),
      object_hash: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      options: t.Optional(
        t.Object(
          {
            pg_num_max: t.Integer({ maximum: 9007199254740991, description: '' }),
            pg_num_min: t.Integer({ maximum: 9007199254740991, description: '' }),
          },
          { description: '' },
        ),
      ),
      pg_autoscale_mode: t.Optional(t.String({ description: '' })),
      pg_num: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      pg_num_pending: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      pg_num_target: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      pg_placement_num: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      pg_placement_num_target: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: '' }),
      ),
      pool: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'pool id' })),
      pool_name: t.Optional(t.String({ description: 'pool name' })),
      pool_snaps: t.Optional(t.Array(t.String(), { description: '' })),
      quota_max_bytes: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      quota_max_objects: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      read_tier: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      removed_snaps: t.Optional(t.Array(t.String(), { description: '' })),
      size: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'pool size' })),
      snap_epoch: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      snap_mode: t.Optional(t.String({ description: '' })),
      snap_seq: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      stripe_width: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      target_max_bytes: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      target_max_objects: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      tier_of: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
      tiers: t.Optional(t.Array(t.String(), { description: '' })),
      type: t.Optional(t.String({ description: 'type of pool' })),
      use_gmt_hitset: t.Optional(t.Boolean({ description: '' })),
      write_tier: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
    }),
  ),
  postApiPoolBody: t.Object({ pool: t.Optional(t.String({ default: 'rbd-mirror' })) }),
  postApiPoolResponse201: t.Object({}),
  postApiPoolResponse202: t.Object({}),
  getApiPoolByPool_nameParams: t.Object({ pool_name: t.String() }),
  getApiPoolByPool_nameQuery: t.Object({
    attrs: t.Optional(t.String()),
    stats: t.Optional(t.Boolean()),
  }),
  getApiPoolByPool_nameResponse200: t.Object({}),
  putApiPoolByPool_nameParams: t.Object({ pool_name: t.String() }),
  putApiPoolByPool_nameBody: t.Object({
    application_metadata: t.Optional(t.String()),
    configuration: t.Optional(t.String()),
    flags: t.Optional(t.String()),
    rbd_mirroring: t.Optional(t.String()),
  }),
  putApiPoolByPool_nameResponse200: t.Object({}),
  putApiPoolByPool_nameResponse202: t.Object({}),
  deleteApiPoolByPool_nameParams: t.Object({ pool_name: t.String() }),
  deleteApiPoolByPool_nameResponse202: t.Object({}),
  deleteApiPoolByPool_nameResponse204: t.Object({}),
  getApiPoolByPool_nameConfigurationParams: t.Object({ pool_name: t.String() }),
  getApiPoolByPool_nameConfigurationResponse200: t.Object({}),
  postApiPoolByPool_nameMigrateParams: t.Object({ pool_name: t.String() }),
  postApiPoolByPool_nameMigrateBody: t.Object({
    autoscale_mode: t.Optional(t.String()),
    bulk: t.Optional(t.String()),
    crimson: t.Optional(t.String()),
    enable_ec_optimizations: t.Optional(t.String()),
    erasure_code_profile: t.Optional(t.String()),
    expected_num_objects: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_pg_limit: t.Optional(t.String()),
    pg_num: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pg_num_max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pg_num_min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pgp_num: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pool_type: t.Optional(t.String()),
    rule: t.Optional(t.String()),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    target_size_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    target_size_ratio: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    yes_i_really_mean_it: t.Optional(t.String()),
  }),
  postApiPoolByPool_nameMigrateResponse201: t.Object({}),
  postApiPoolByPool_nameMigrateResponse202: t.Object({}),
  getApiPrometheusQuery: t.Object({ cluster_filter: t.Optional(t.Boolean()) }),
  getApiPrometheusResponse200: t.Object({}),
  getApiPrometheusAlertgroupQuery: t.Object({ cluster_filter: t.Optional(t.Boolean()) }),
  getApiPrometheusAlertgroupResponse200: t.Object({}),
  getApiPrometheusDataResponse200: t.Object({}),
  getApiPrometheusNotificationsResponse200: t.Object({}),
  getApiPrometheusPrometheus_query_dataResponse200: t.Object({}),
  putApiPrometheusRemove_remote_writeBody: t.Object({ url: t.String() }),
  putApiPrometheusRemove_remote_writeResponse200: t.Object({}),
  putApiPrometheusRemove_remote_writeResponse202: t.Object({}),
  getApiPrometheusRulesResponse200: t.Object({}),
  putApiPrometheusSet_remote_writeBody: t.Object({
    remote_write_allowed_metrics: t.String(),
    remote_write_url: t.String(),
  }),
  putApiPrometheusSet_remote_writeResponse200: t.Object({}),
  putApiPrometheusSet_remote_writeResponse202: t.Object({}),
  postApiPrometheusSilenceResponse201: t.Object({}),
  postApiPrometheusSilenceResponse202: t.Object({}),
  deleteApiPrometheusSilenceByS_idParams: t.Object({ s_id: t.String() }),
  deleteApiPrometheusSilenceByS_idResponse202: t.Object({}),
  deleteApiPrometheusSilenceByS_idResponse204: t.Object({}),
  getApiPrometheusSilencesResponse200: t.Object({}),
  getApiRgwAccountsQuery: t.Object({
    daemon_name: t.Optional(t.String()),
    detailed: t.Optional(t.Boolean()),
  }),
  getApiRgwAccountsResponse200: t.Object({}),
  postApiRgwAccountsBody: t.Object({
    account_name: t.String({ description: 'Account name' }),
    daemon_name: t.Optional(t.String({ description: 'Name of the daemon' })),
    email: t.Optional(t.String({ description: 'Email' })),
    max_access_keys: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Max access keys' }),
    ),
    max_buckets: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Max buckets' })),
    max_group: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Max groups' })),
    max_roles: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Max roles' })),
    max_users: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Max users' })),
    tenant: t.Optional(t.String({ description: 'Tenant' })),
  }),
  postApiRgwAccountsResponse201: t.Object({}),
  postApiRgwAccountsResponse202: t.Object({}),
  getApiRgwAccountsExistsQuery: t.Object({
    account_name: t.String(),
    daemon_name: t.Optional(t.String()),
  }),
  getApiRgwAccountsExistsResponse200: t.Object({}),
  getApiRgwAccountsByAccount_idParams: t.Object({ account_id: t.String() }),
  getApiRgwAccountsByAccount_idQuery: t.Object({ daemon_name: t.Optional(t.String()) }),
  getApiRgwAccountsByAccount_idResponse200: t.Object({}),
  putApiRgwAccountsByAccount_idParams: t.Object({ account_id: t.String() }),
  putApiRgwAccountsByAccount_idBody: t.Object({
    account_name: t.String({ description: 'Account name' }),
    daemon_name: t.Optional(t.String({ description: 'Name of the daemon' })),
    email: t.Optional(t.String({ description: 'Email' })),
    max_access_keys: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Max access keys' }),
    ),
    max_buckets: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Max buckets' })),
    max_group: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Max groups' })),
    max_roles: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Max roles' })),
    max_users: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Max users' })),
    tenant: t.Optional(t.String({ description: 'Tenant' })),
  }),
  putApiRgwAccountsByAccount_idResponse200: t.Object({}),
  putApiRgwAccountsByAccount_idResponse202: t.Object({}),
  deleteApiRgwAccountsByAccount_idParams: t.Object({ account_id: t.String() }),
  deleteApiRgwAccountsByAccount_idQuery: t.Object({ daemon_name: t.Optional(t.String()) }),
  deleteApiRgwAccountsByAccount_idResponse202: t.Object({}),
  deleteApiRgwAccountsByAccount_idResponse204: t.Object({}),
  putApiRgwAccountsByAccount_idQuotaParams: t.Object({ account_id: t.String() }),
  putApiRgwAccountsByAccount_idQuotaBody: t.Object({
    enabled: t.String(),
    max_objects: t.String({ description: 'Max objects' }),
    max_size: t.String({ description: 'Max size' }),
    quota_type: t.String({ description: 'Quota type' }),
  }),
  putApiRgwAccountsByAccount_idQuotaResponse200: t.Object({}),
  putApiRgwAccountsByAccount_idQuotaResponse202: t.Object({}),
  putApiRgwAccountsByAccount_idQuotaStatusParams: t.Object({ account_id: t.String() }),
  putApiRgwAccountsByAccount_idQuotaStatusBody: t.Object({
    quota_status: t.String({ description: 'Quota status' }),
    quota_type: t.String({ description: 'Quota type' }),
  }),
  putApiRgwAccountsByAccount_idQuotaStatusResponse200: t.Object({}),
  putApiRgwAccountsByAccount_idQuotaStatusResponse202: t.Object({}),
  getApiRgwAccountsByAccount_idRolesParams: t.Object({
    account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiRgwAccountsByAccount_idRolesResponse200: t.Object({}),
  putApiRgwAccountsByAccount_idRolesParams: t.Object({
    account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  putApiRgwAccountsByAccount_idRolesBody: t.Object({
    max_session_duration: t.String(),
    role_name: t.String(),
  }),
  putApiRgwAccountsByAccount_idRolesResponse200: t.Object({}),
  putApiRgwAccountsByAccount_idRolesResponse202: t.Object({}),
  postApiRgwAccountsByAccount_idRolesParams: t.Object({
    account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postApiRgwAccountsByAccount_idRolesBody: t.Object({
    role_assume_policy_doc: t.Optional(t.String({ default: '' })),
    role_name: t.Optional(t.String({ default: '' })),
    role_path: t.Optional(t.String({ default: '' })),
  }),
  postApiRgwAccountsByAccount_idRolesResponse201: t.Object({}),
  postApiRgwAccountsByAccount_idRolesResponse202: t.Object({}),
  getApiRgwAccountsByAccount_idRolesByRole_nameParams: t.Object({
    role_name: t.String(),
    account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiRgwAccountsByAccount_idRolesByRole_nameResponse200: t.Object({}),
  deleteApiRgwAccountsByAccount_idRolesByRole_nameParams: t.Object({
    role_name: t.String(),
    account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteApiRgwAccountsByAccount_idRolesByRole_nameResponse202: t.Object({}),
  deleteApiRgwAccountsByAccount_idRolesByRole_nameResponse204: t.Object({}),
  getApiRgwAccountsByAccount_idRolesByRole_namePolicyParams: t.Object({
    role_name: t.String(),
    account_id: t.String(),
  }),
  getApiRgwAccountsByAccount_idRolesByRole_namePolicyResponse200: t.Object({}),
  postApiRgwAccountsByAccount_idRolesByRole_namePolicyParams: t.Object({
    role_name: t.String(),
    account_id: t.String(),
  }),
  postApiRgwAccountsByAccount_idRolesByRole_namePolicyBody: t.Object({
    policy_doc: t.String({ description: 'Policy document JSON' }),
    policy_name: t.String({ description: 'Policy name' }),
  }),
  postApiRgwAccountsByAccount_idRolesByRole_namePolicyResponse201: t.Object({}),
  postApiRgwAccountsByAccount_idRolesByRole_namePolicyResponse202: t.Object({}),
  getApiRgwAccountsByAccount_idRolesByRole_namePolicyByPolicy_nameParams: t.Object({
    role_name: t.String(),
    policy_name: t.String(),
    account_id: t.String(),
  }),
  getApiRgwAccountsByAccount_idRolesByRole_namePolicyByPolicy_nameResponse200: t.Object({}),
  deleteApiRgwAccountsByAccount_idRolesByRole_namePolicyByPolicy_nameParams: t.Object({
    role_name: t.String(),
    policy_name: t.String(),
    account_id: t.String(),
  }),
  deleteApiRgwAccountsByAccount_idRolesByRole_namePolicyByPolicy_nameResponse202: t.Object({}),
  deleteApiRgwAccountsByAccount_idRolesByRole_namePolicyByPolicy_nameResponse204: t.Object({}),
  getApiRgwBucketQuery: t.Object({
    stats: t.Optional(t.Boolean()),
    daemon_name: t.Optional(t.String()),
    uid: t.Optional(t.String()),
  }),
  getApiRgwBucketResponse200: t.Object({}),
  postApiRgwBucketBody: t.Object({
    bucket: t.String(),
    bucket_policy: t.Optional(t.String()),
    canned_acl: t.Optional(t.String()),
    daemon_name: t.Optional(t.String()),
    encryption_state: t.Optional(t.String({ default: 'false' })),
    encryption_type: t.Optional(t.String()),
    key_id: t.Optional(t.String()),
    lock_enabled: t.Optional(t.String({ default: 'false' })),
    lock_mode: t.Optional(t.String()),
    lock_retention_period_days: t.Optional(t.String()),
    lock_retention_period_years: t.Optional(t.String()),
    placement_target: t.Optional(t.String()),
    replication: t.Optional(t.String({ default: 'false' })),
    tags: t.Optional(t.String()),
    uid: t.String(),
    zonegroup: t.Optional(t.String()),
  }),
  postApiRgwBucketResponse201: t.Object({}),
  postApiRgwBucketResponse202: t.Object({}),
  deleteApiRgwBucketDeleteEncryptionQuery: t.Object({
    bucket_name: t.String(),
    daemon_name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
  }),
  deleteApiRgwBucketDeleteEncryptionResponse202: t.Object({}),
  deleteApiRgwBucketDeleteEncryptionResponse204: t.Object({}),
  getApiRgwBucketGetEncryptionQuery: t.Object({
    bucket_name: t.String(),
    daemon_name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
  }),
  getApiRgwBucketGetEncryptionResponse200: t.Object({}),
  getApiRgwBucketGetEncryptionConfigQuery: t.Object({
    daemon_name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
  }),
  getApiRgwBucketGetEncryptionConfigResponse200: t.Object({}),
  getApiRgwBucketLifecycleQuery: t.Object({
    bucket_name: t.Optional(t.String()),
    daemon_name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
    tenant: t.Optional(t.String()),
  }),
  getApiRgwBucketLifecycleResponse200: t.Object({}),
  putApiRgwBucketLifecycleBody: t.Object({
    bucket_name: t.Optional(t.String({ default: '' })),
    daemon_name: t.Optional(t.String()),
    lifecycle: t.Optional(t.String({ default: '' })),
    owner: t.Optional(t.String()),
    tenant: t.Optional(t.String()),
  }),
  putApiRgwBucketLifecycleResponse200: t.Object({}),
  putApiRgwBucketLifecycleResponse202: t.Object({}),
  getApiRgwBucketNotificationQuery: t.Object({
    bucket_name: t.String(),
    daemon_name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
  }),
  getApiRgwBucketNotificationResponse200: t.Object({}),
  putApiRgwBucketNotificationBody: t.Object({
    bucket_name: t.String(),
    daemon_name: t.Optional(t.String()),
    notification: t.Optional(t.String({ default: '' })),
    owner: t.Optional(t.String()),
  }),
  putApiRgwBucketNotificationResponse200: t.Object({}),
  putApiRgwBucketNotificationResponse202: t.Object({}),
  deleteApiRgwBucketNotificationQuery: t.Object({
    bucket_name: t.String(),
    notification_id: t.String(),
    daemon_name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
  }),
  deleteApiRgwBucketNotificationResponse202: t.Object({}),
  deleteApiRgwBucketNotificationResponse204: t.Object({}),
  getApiRgwBucketRatelimitQuery: t.Object({ daemon_name: t.Optional(t.String()) }),
  getApiRgwBucketRatelimitResponse200: t.Object({}),
  putApiRgwBucketSetEncryptionConfigBody: t.Object({
    config: t.Optional(t.String()),
    daemon_name: t.Optional(t.String()),
    encryption_type: t.Optional(t.String()),
    kms_provider: t.Optional(t.String()),
  }),
  putApiRgwBucketSetEncryptionConfigResponse200: t.Object({}),
  putApiRgwBucketSetEncryptionConfigResponse202: t.Object({}),
  getApiRgwBucketByBucketParams: t.Object({ bucket: t.String() }),
  getApiRgwBucketByBucketQuery: t.Object({ daemon_name: t.Optional(t.String()) }),
  getApiRgwBucketByBucketResponse200: t.Object({}),
  putApiRgwBucketByBucketParams: t.Object({ bucket: t.String() }),
  putApiRgwBucketByBucketBody: t.Object({
    bucket_id: t.String(),
    bucket_policy: t.Optional(t.String()),
    canned_acl: t.Optional(t.String()),
    daemon_name: t.Optional(t.String()),
    encryption_state: t.Optional(t.String({ default: 'false' })),
    encryption_type: t.Optional(t.String()),
    key_id: t.Optional(t.String()),
    lifecycle: t.Optional(t.String()),
    lock_mode: t.Optional(t.String()),
    lock_retention_period_days: t.Optional(t.String()),
    lock_retention_period_years: t.Optional(t.String()),
    mfa_delete: t.Optional(t.String()),
    mfa_token_pin: t.Optional(t.String()),
    mfa_token_serial: t.Optional(t.String()),
    replication: t.Optional(t.String()),
    tags: t.Optional(t.String()),
    uid: t.Optional(t.String()),
    versioning_state: t.Optional(t.String()),
  }),
  putApiRgwBucketByBucketResponse200: t.Object({}),
  putApiRgwBucketByBucketResponse202: t.Object({}),
  deleteApiRgwBucketByBucketParams: t.Object({ bucket: t.String() }),
  deleteApiRgwBucketByBucketQuery: t.Object({ daemon_name: t.Optional(t.String()) }),
  deleteApiRgwBucketByBucketResponse202: t.Object({}),
  deleteApiRgwBucketByBucketResponse204: t.Object({}),
  getApiRgwBucketByBucketRatelimitParams: t.Object({ bucket: t.String() }),
  getApiRgwBucketByBucketRatelimitQuery: t.Object({ daemon_name: t.Optional(t.String()) }),
  getApiRgwBucketByBucketRatelimitResponse200: t.Object({}),
  putApiRgwBucketByBucketRatelimitParams: t.Object({ bucket: t.String() }),
  putApiRgwBucketByBucketRatelimitBody: t.Object({
    daemon_name: t.Optional(t.String()),
    enabled: t.String(),
    max_read_bytes: t.String(),
    max_read_ops: t.String(),
    max_write_bytes: t.String(),
    max_write_ops: t.String(),
  }),
  putApiRgwBucketByBucketRatelimitResponse200: t.Object({}),
  putApiRgwBucketByBucketRatelimitResponse202: t.Object({}),
  getApiRgwDaemonResponse200: t.Array(
    t.Object({
      http_port: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'HTTP Port' })),
      id: t.Optional(t.String({ description: 'Daemon ID' })),
      port: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Port' })),
      server_hostname: t.Optional(t.String({ description: '' })),
      version: t.Optional(t.String({ description: 'Ceph Version' })),
      zone_name: t.Optional(t.String({ description: 'Zone' })),
      zonegroup_name: t.Optional(t.String({ description: 'Zone Group' })),
    }),
  ),
  putApiRgwDaemonSet_multisite_configBody: t.Object({
    daemon_name: t.Optional(t.String()),
    realm_name: t.Optional(t.String()),
    zone_name: t.Optional(t.String()),
    zonegroup_name: t.Optional(t.String()),
  }),
  putApiRgwDaemonSet_multisite_configResponse200: t.Object({}),
  putApiRgwDaemonSet_multisite_configResponse202: t.Object({}),
  getApiRgwDaemonBySvc_idParams: t.Object({ svc_id: t.String() }),
  getApiRgwDaemonBySvc_idResponse200: t.Object({}),
  putApiRgwMultisiteSyncFlowBody: t.Object({
    bucket_name: t.Optional(t.String({ default: '' })),
    daemon_name: t.Optional(t.String({ default: '' })),
    destination_zone: t.Optional(t.String()),
    flow_id: t.String(),
    flow_type: t.String(),
    group_id: t.String(),
    source_zone: t.Optional(t.String()),
    zones: t.Optional(t.String()),
  }),
  putApiRgwMultisiteSyncFlowResponse200: t.Object({}),
  putApiRgwMultisiteSyncFlowResponse202: t.Object({}),
  deleteApiRgwMultisiteSyncFlowByFlow_idByFlow_typeByGroup_idParams: t.Object({
    flow_id: t.String(),
    flow_type: t.String(),
    group_id: t.String(),
  }),
  deleteApiRgwMultisiteSyncFlowByFlow_idByFlow_typeByGroup_idQuery: t.Object({
    source_zone: t.Optional(t.String()),
    destination_zone: t.Optional(t.String()),
    zones: t.Optional(t.String()),
    bucket_name: t.Optional(t.String()),
    daemon_name: t.Optional(t.String()),
  }),
  deleteApiRgwMultisiteSyncFlowByFlow_idByFlow_typeByGroup_idResponse202: t.Object({}),
  deleteApiRgwMultisiteSyncFlowByFlow_idByFlow_typeByGroup_idResponse204: t.Object({}),
  putApiRgwMultisiteSyncPipeBody: t.Object({
    bucket_name: t.Optional(t.String({ default: '' })),
    daemon_name: t.Optional(t.String({ default: '' })),
    destination_bucket: t.Optional(t.String({ default: '' })),
    destination_zones: t.String(),
    group_id: t.String(),
    mode: t.Optional(t.String({ default: '' })),
    pipe_id: t.String(),
    source_bucket: t.Optional(t.String({ default: '' })),
    source_zones: t.String(),
    user: t.Optional(t.String({ default: '' })),
  }),
  putApiRgwMultisiteSyncPipeResponse200: t.Object({}),
  putApiRgwMultisiteSyncPipeResponse202: t.Object({}),
  deleteApiRgwMultisiteSyncPipeByGroup_idByPipe_idParams: t.Object({
    group_id: t.String(),
    pipe_id: t.String(),
  }),
  deleteApiRgwMultisiteSyncPipeByGroup_idByPipe_idQuery: t.Object({
    source_zones: t.Optional(t.String()),
    destination_zones: t.Optional(t.String()),
    bucket_name: t.Optional(t.String()),
    daemon_name: t.Optional(t.String()),
  }),
  deleteApiRgwMultisiteSyncPipeByGroup_idByPipe_idResponse202: t.Object({}),
  deleteApiRgwMultisiteSyncPipeByGroup_idByPipe_idResponse204: t.Object({}),
  getApiRgwMultisiteSyncPolicyQuery: t.Object({
    bucket_name: t.Optional(t.String()),
    zonegroup_name: t.Optional(t.String()),
    all_policy: t.Optional(t.String()),
    daemon_name: t.Optional(t.String()),
  }),
  getApiRgwMultisiteSyncPolicyResponse200: t.Object({}),
  putApiRgwMultisiteSyncPolicyGroupBody: t.Object({
    bucket_name: t.Optional(t.String({ default: '' })),
    daemon_name: t.Optional(t.String({ default: '' })),
    group_id: t.String(),
    status: t.String(),
  }),
  putApiRgwMultisiteSyncPolicyGroupResponse200: t.Object({}),
  putApiRgwMultisiteSyncPolicyGroupResponse202: t.Object({}),
  postApiRgwMultisiteSyncPolicyGroupBody: t.Object({
    bucket_name: t.Optional(t.String({ default: '' })),
    daemon_name: t.Optional(t.String({ default: '' })),
    group_id: t.String(),
    status: t.String(),
  }),
  postApiRgwMultisiteSyncPolicyGroupResponse201: t.Object({}),
  postApiRgwMultisiteSyncPolicyGroupResponse202: t.Object({}),
  getApiRgwMultisiteSyncPolicyGroupByGroup_idParams: t.Object({ group_id: t.String() }),
  getApiRgwMultisiteSyncPolicyGroupByGroup_idQuery: t.Object({
    bucket_name: t.Optional(t.String()),
    daemon_name: t.Optional(t.String()),
  }),
  getApiRgwMultisiteSyncPolicyGroupByGroup_idResponse200: t.Object({}),
  deleteApiRgwMultisiteSyncPolicyGroupByGroup_idParams: t.Object({ group_id: t.String() }),
  deleteApiRgwMultisiteSyncPolicyGroupByGroup_idQuery: t.Object({
    bucket_name: t.Optional(t.String()),
    daemon_name: t.Optional(t.String()),
  }),
  deleteApiRgwMultisiteSyncPolicyGroupByGroup_idResponse202: t.Object({}),
  deleteApiRgwMultisiteSyncPolicyGroupByGroup_idResponse204: t.Object({}),
  getApiRgwMultisiteSync_statusQuery: t.Object({ daemon_name: t.Optional(t.String()) }),
  getApiRgwMultisiteSync_statusResponse200: t.Object({}),
  getApiRgwRealmQuery: t.Object({ replicable: t.Optional(t.String()) }),
  getApiRgwRealmResponse200: t.Object({}),
  postApiRgwRealmBody: t.Object({ default: t.String(), realm_name: t.String() }),
  postApiRgwRealmResponse201: t.Object({}),
  postApiRgwRealmResponse202: t.Object({}),
  getApiRgwRealmGet_all_realms_infoResponse200: t.Object({}),
  getApiRgwRealmGet_realm_tokensResponse200: t.Object({}),
  postApiRgwRealmImport_realm_tokenBody: t.Object({
    placement_spec: t.Optional(t.String()),
    port: t.String(),
    realm_token: t.String(),
    tier_type: t.Optional(t.String()),
    zone_name: t.String(),
  }),
  postApiRgwRealmImport_realm_tokenResponse201: t.Object({}),
  postApiRgwRealmImport_realm_tokenResponse202: t.Object({}),
  getApiRgwRealmByRealm_nameParams: t.Object({ realm_name: t.String() }),
  getApiRgwRealmByRealm_nameResponse200: t.Object({}),
  putApiRgwRealmByRealm_nameParams: t.Object({ realm_name: t.String() }),
  putApiRgwRealmByRealm_nameBody: t.Object({
    default: t.Optional(t.String({ default: '' })),
    new_realm_name: t.String(),
  }),
  putApiRgwRealmByRealm_nameResponse200: t.Object({}),
  putApiRgwRealmByRealm_nameResponse202: t.Object({}),
  deleteApiRgwRealmByRealm_nameParams: t.Object({ realm_name: t.String() }),
  deleteApiRgwRealmByRealm_nameResponse202: t.Object({}),
  deleteApiRgwRealmByRealm_nameResponse204: t.Object({}),
  getApiRgwSiteQuery: t.Object({
    query: t.Optional(t.String()),
    daemon_name: t.Optional(t.String()),
  }),
  getApiRgwSiteResponse200: t.Object({}),
  getApiRgwTopicResponse200: t.Object({}),
  postApiRgwTopicBody: t.Object({
    ack_level: t.Optional(t.String({ description: 'Amqp ack level' })),
    amqp_exchange: t.Optional(t.String({ description: 'Amqp exchange' })),
    ca_location: t.Optional(t.String({ description: 'Ca location' })),
    cloud_events: t.Optional(t.String({ description: 'Cloud events', default: false })),
    daemon_name: t.Optional(t.String({ description: 'Name of the daemon' })),
    kafka_brokers: t.Optional(t.String({ description: 'Kafka brokers' })),
    max_retries: t.Optional(t.String({ description: 'Max retries' })),
    mechanism: t.Optional(t.String({ description: 'Mechanism' })),
    name: t.String({ description: 'Name of the topic' }),
    opaque_data: t.Optional(t.String({ description: 'OpaqueData' })),
    owner: t.Optional(t.String({ description: 'Name of the owner' })),
    persistent: t.Optional(t.Boolean({ description: 'Persistent', default: false })),
    policy: t.Optional(t.String({ description: 'Policy' })),
    push_endpoint: t.Optional(t.String({ description: 'Push Endpoint' })),
    retry_sleep_duration: t.Optional(t.String({ description: 'Retry sleep duration' })),
    time_to_live: t.Optional(t.String({ description: 'Time to live' })),
    use_ssl: t.Optional(t.Boolean({ description: 'Use ssl', default: false })),
    verify_ssl: t.Optional(t.Boolean({ description: 'Verify ssl', default: false })),
  }),
  postApiRgwTopicResponse201: t.Object({}),
  postApiRgwTopicResponse202: t.Object({}),
  getApiRgwTopicByKeyParams: t.Object({ key: t.String() }),
  getApiRgwTopicByKeyResponse200: t.Object({}),
  deleteApiRgwTopicByKeyParams: t.Object({ key: t.String() }),
  deleteApiRgwTopicByKeyResponse202: t.Object({}),
  deleteApiRgwTopicByKeyResponse204: t.Object({}),
  getApiRgwUserQuery: t.Object({
    daemon_name: t.Optional(t.String()),
    detailed: t.Optional(t.Boolean()),
  }),
  getApiRgwUserResponse200: t.Object({
    list_of_users: t.Array(t.String(), { description: 'list of rgw users' }),
  }),
  postApiRgwUserBody: t.Object({
    access_key: t.Optional(t.String()),
    account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    account_policies: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    account_root_user: t.Optional(t.Integer({ maximum: 9007199254740991, default: false })),
    daemon_name: t.Optional(t.String()),
    display_name: t.String(),
    email: t.Optional(t.String()),
    generate_key: t.Optional(t.String()),
    max_buckets: t.Optional(t.String()),
    secret_key: t.Optional(t.String()),
    suspended: t.Optional(t.String()),
    system: t.Optional(t.String()),
    uid: t.String(),
  }),
  postApiRgwUserResponse201: t.Object({}),
  postApiRgwUserResponse202: t.Object({}),
  getApiRgwUserGet_emailsQuery: t.Object({ daemon_name: t.Optional(t.String()) }),
  getApiRgwUserGet_emailsResponse200: t.Object({}),
  getApiRgwUserRatelimitQuery: t.Object({ daemon_name: t.Optional(t.String()) }),
  getApiRgwUserRatelimitResponse200: t.Object({}),
  getApiRgwUserByUidParams: t.Object({ uid: t.String() }),
  getApiRgwUserByUidQuery: t.Object({
    daemon_name: t.Optional(t.String()),
    stats: t.Optional(t.Boolean()),
  }),
  getApiRgwUserByUidResponse200: t.Object({}),
  putApiRgwUserByUidParams: t.Object({ uid: t.String() }),
  putApiRgwUserByUidBody: t.Object({
    account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    account_policies: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    account_root_user: t.Optional(t.Integer({ maximum: 9007199254740991, default: false })),
    daemon_name: t.Optional(t.String()),
    display_name: t.Optional(t.String()),
    email: t.Optional(t.String()),
    max_buckets: t.Optional(t.String()),
    suspended: t.Optional(t.String()),
    system: t.Optional(t.String()),
  }),
  putApiRgwUserByUidResponse200: t.Object({}),
  putApiRgwUserByUidResponse202: t.Object({}),
  deleteApiRgwUserByUidParams: t.Object({ uid: t.String() }),
  deleteApiRgwUserByUidQuery: t.Object({ daemon_name: t.Optional(t.String()) }),
  deleteApiRgwUserByUidResponse202: t.Object({}),
  deleteApiRgwUserByUidResponse204: t.Object({}),
  postApiRgwUserByUidCapabilityParams: t.Object({ uid: t.String() }),
  postApiRgwUserByUidCapabilityBody: t.Object({
    daemon_name: t.Optional(t.String()),
    perm: t.String(),
    type: t.String(),
  }),
  postApiRgwUserByUidCapabilityResponse201: t.Object({}),
  postApiRgwUserByUidCapabilityResponse202: t.Object({}),
  deleteApiRgwUserByUidCapabilityParams: t.Object({ uid: t.String() }),
  deleteApiRgwUserByUidCapabilityQuery: t.Object({
    type: t.String(),
    perm: t.String(),
    daemon_name: t.Optional(t.String()),
  }),
  deleteApiRgwUserByUidCapabilityResponse202: t.Object({}),
  deleteApiRgwUserByUidCapabilityResponse204: t.Object({}),
  postApiRgwUserByUidKeyParams: t.Object({ uid: t.String() }),
  postApiRgwUserByUidKeyBody: t.Object({
    access_key: t.Optional(t.String()),
    daemon_name: t.Optional(t.String()),
    generate_key: t.Optional(t.String({ default: 'true' })),
    key_type: t.Optional(t.String({ default: 's3' })),
    secret_key: t.Optional(t.String()),
    subuser: t.Optional(t.String()),
  }),
  postApiRgwUserByUidKeyResponse201: t.Object({}),
  postApiRgwUserByUidKeyResponse202: t.Object({}),
  deleteApiRgwUserByUidKeyParams: t.Object({ uid: t.String() }),
  deleteApiRgwUserByUidKeyQuery: t.Object({
    key_type: t.Optional(t.String()),
    subuser: t.Optional(t.String()),
    access_key: t.Optional(t.String()),
    daemon_name: t.Optional(t.String()),
  }),
  deleteApiRgwUserByUidKeyResponse202: t.Object({}),
  deleteApiRgwUserByUidKeyResponse204: t.Object({}),
  getApiRgwUserByUidQuotaParams: t.Object({ uid: t.String() }),
  getApiRgwUserByUidQuotaQuery: t.Object({ daemon_name: t.Optional(t.String()) }),
  getApiRgwUserByUidQuotaResponse200: t.Object({}),
  putApiRgwUserByUidQuotaParams: t.Object({ uid: t.String() }),
  putApiRgwUserByUidQuotaBody: t.Object({
    daemon_name: t.Optional(t.String()),
    enabled: t.String(),
    max_objects: t.String(),
    max_size_kb: t.Integer({ maximum: 9007199254740991 }),
    quota_type: t.String(),
  }),
  putApiRgwUserByUidQuotaResponse200: t.Object({}),
  putApiRgwUserByUidQuotaResponse202: t.Object({}),
  getApiRgwUserByUidRatelimitParams: t.Object({ uid: t.String() }),
  getApiRgwUserByUidRatelimitQuery: t.Object({ daemon_name: t.Optional(t.String()) }),
  getApiRgwUserByUidRatelimitResponse200: t.Object({}),
  putApiRgwUserByUidRatelimitParams: t.Object({ uid: t.String() }),
  putApiRgwUserByUidRatelimitBody: t.Object({
    daemon_name: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean({ default: false })),
    max_read_bytes: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    max_read_ops: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    max_write_bytes: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    max_write_ops: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  putApiRgwUserByUidRatelimitResponse200: t.Object({}),
  putApiRgwUserByUidRatelimitResponse202: t.Object({}),
  postApiRgwUserByUidSubuserParams: t.Object({ uid: t.String() }),
  postApiRgwUserByUidSubuserBody: t.Object({
    access: t.String(),
    access_key: t.Optional(t.String()),
    daemon_name: t.Optional(t.String()),
    generate_secret: t.Optional(t.String({ default: 'true' })),
    key_type: t.Optional(t.String({ default: 's3' })),
    secret_key: t.Optional(t.String()),
    subuser: t.String(),
  }),
  postApiRgwUserByUidSubuserResponse201: t.Object({}),
  postApiRgwUserByUidSubuserResponse202: t.Object({}),
  deleteApiRgwUserByUidSubuserBySubuserParams: t.Object({ uid: t.String(), subuser: t.String() }),
  deleteApiRgwUserByUidSubuserBySubuserQuery: t.Object({
    purge_keys: t.Optional(t.String()),
    daemon_name: t.Optional(t.String()),
  }),
  deleteApiRgwUserByUidSubuserBySubuserResponse202: t.Object({}),
  deleteApiRgwUserByUidSubuserBySubuserResponse204: t.Object({}),
  getApiRgwZoneResponse200: t.Object({}),
  postApiRgwZoneBody: t.Object({
    access_key: t.Optional(t.String()),
    default: t.Optional(t.Boolean({ default: false })),
    master: t.Optional(t.Boolean({ default: false })),
    secret_key: t.Optional(t.String()),
    sync_from: t.Optional(t.String({ default: '' })),
    sync_from_all: t.Optional(t.String({ default: '' })),
    tier_type: t.Optional(t.String({ default: '' })),
    zone_endpoints: t.Optional(t.String()),
    zone_name: t.String(),
    zonegroup_name: t.Optional(t.String()),
  }),
  postApiRgwZoneResponse201: t.Object({}),
  postApiRgwZoneResponse202: t.Object({}),
  putApiRgwZoneCreate_system_userBody: t.Object({ userName: t.String(), zoneName: t.String() }),
  putApiRgwZoneCreate_system_userResponse200: t.Object({}),
  putApiRgwZoneCreate_system_userResponse202: t.Object({}),
  getApiRgwZoneGet_all_zones_infoResponse200: t.Object({}),
  getApiRgwZoneGet_pool_namesResponse200: t.Object({}),
  getApiRgwZoneGet_user_listQuery: t.Object({
    zoneName: t.Optional(t.String()),
    realmName: t.Optional(t.String()),
  }),
  getApiRgwZoneGet_user_listResponse200: t.Object({}),
  putApiRgwZoneStorageClassBody: t.Object({
    compression: t.Optional(t.String({ default: '' })),
    data_pool: t.String(),
    placement_target: t.String(),
    storage_class: t.String(),
    zone_name: t.String(),
  }),
  putApiRgwZoneStorageClassResponse200: t.Object({}),
  putApiRgwZoneStorageClassResponse202: t.Object({}),
  postApiRgwZoneStorageClassBody: t.Object({
    compression: t.Optional(t.String({ default: '' })),
    data_pool: t.String(),
    placement_target: t.String(),
    storage_class: t.String(),
    zone_name: t.String(),
  }),
  postApiRgwZoneStorageClassResponse201: t.Object({}),
  postApiRgwZoneStorageClassResponse202: t.Object({}),
  getApiRgwZoneByZone_nameParams: t.Object({ zone_name: t.String() }),
  getApiRgwZoneByZone_nameResponse200: t.Object({}),
  putApiRgwZoneByZone_nameParams: t.Object({ zone_name: t.String() }),
  putApiRgwZoneByZone_nameBody: t.Object({
    access_key: t.Optional(t.String({ default: '' })),
    compression: t.Optional(t.String({ default: '' })),
    data_extra_pool: t.Optional(t.String({ default: '' })),
    data_pool: t.Optional(t.String({ default: '' })),
    data_pool_class: t.Optional(t.String({ default: '' })),
    default: t.Optional(t.String({ default: '' })),
    index_pool: t.Optional(t.String({ default: '' })),
    master: t.Optional(t.String({ default: '' })),
    new_zone_name: t.String(),
    placement_target: t.Optional(t.String({ default: '' })),
    secret_key: t.Optional(t.String({ default: '' })),
    storage_class: t.Optional(t.String({ default: '' })),
    sync_from: t.Optional(t.String({ default: '' })),
    sync_from_all: t.Optional(t.String({ default: '' })),
    sync_from_rm: t.Optional(t.String({ default: '' })),
    tier_type: t.Optional(t.String({ default: '' })),
    zone_endpoints: t.Optional(t.String({ default: '' })),
    zonegroup_name: t.String(),
  }),
  putApiRgwZoneByZone_nameResponse200: t.Object({}),
  putApiRgwZoneByZone_nameResponse202: t.Object({}),
  deleteApiRgwZoneByZone_nameParams: t.Object({ zone_name: t.String() }),
  deleteApiRgwZoneByZone_nameQuery: t.Object({
    delete_pools: t.String(),
    pools: t.Optional(t.String()),
    zonegroup_name: t.Optional(t.String()),
    realm_name: t.Optional(t.String()),
  }),
  deleteApiRgwZoneByZone_nameResponse202: t.Object({}),
  deleteApiRgwZoneByZone_nameResponse204: t.Object({}),
  getApiRgwZonegroupResponse200: t.Object({}),
  postApiRgwZonegroupBody: t.Object({
    default: t.Optional(t.String()),
    master: t.Optional(t.String()),
    realm_name: t.String(),
    zonegroup_endpoints: t.Optional(t.String()),
    zonegroup_name: t.String(),
  }),
  postApiRgwZonegroupResponse201: t.Object({}),
  postApiRgwZonegroupResponse202: t.Object({}),
  getApiRgwZonegroupGet_all_zonegroups_infoResponse200: t.Object({}),
  getApiRgwZonegroupGet_placement_target_by_placement_idByPlacement_idParams: t.Object({
    placement_id: t.String(),
  }),
  getApiRgwZonegroupGet_placement_target_by_placement_idByPlacement_idResponse200: t.Object({}),
  putApiRgwZonegroupStorageClassBody: t.Object({
    placement_targets: t.Optional(t.String({ default: [] })),
    zone_group: t.String(),
  }),
  putApiRgwZonegroupStorageClassResponse200: t.Object({}),
  putApiRgwZonegroupStorageClassResponse202: t.Object({}),
  postApiRgwZonegroupStorageClassBody: t.Object({
    placement_targets: t.Optional(t.String({ default: [] })),
    zone_group: t.String(),
  }),
  postApiRgwZonegroupStorageClassResponse201: t.Object({}),
  postApiRgwZonegroupStorageClassResponse202: t.Object({}),
  deleteApiRgwZonegroupStorageClassByPlacement_idByStorage_classParams: t.Object({
    placement_id: t.String(),
    storage_class: t.String(),
  }),
  deleteApiRgwZonegroupStorageClassByPlacement_idByStorage_classQuery: t.Object({
    zone_name: t.Optional(t.String()),
  }),
  deleteApiRgwZonegroupStorageClassByPlacement_idByStorage_classResponse202: t.Object({}),
  deleteApiRgwZonegroupStorageClassByPlacement_idByStorage_classResponse204: t.Object({}),
  getApiRgwZonegroupByZonegroup_nameParams: t.Object({ zonegroup_name: t.String() }),
  getApiRgwZonegroupByZonegroup_nameResponse200: t.Object({}),
  putApiRgwZonegroupByZonegroup_nameParams: t.Object({ zonegroup_name: t.String() }),
  putApiRgwZonegroupByZonegroup_nameBody: t.Object({
    add_zones: t.Optional(t.String({ default: [] })),
    default: t.Optional(t.String({ default: '' })),
    master: t.Optional(t.String({ default: '' })),
    new_zonegroup_name: t.String(),
    placement_targets: t.Optional(t.String({ default: [] })),
    realm_name: t.String(),
    remove_zones: t.Optional(t.String({ default: [] })),
    zonegroup_endpoints: t.Optional(t.String({ default: '' })),
  }),
  putApiRgwZonegroupByZonegroup_nameResponse200: t.Object({}),
  putApiRgwZonegroupByZonegroup_nameResponse202: t.Object({}),
  deleteApiRgwZonegroupByZonegroup_nameParams: t.Object({ zonegroup_name: t.String() }),
  deleteApiRgwZonegroupByZonegroup_nameQuery: t.Object({
    delete_pools: t.String(),
    pools: t.Optional(t.String()),
    realm_name: t.Optional(t.String()),
  }),
  deleteApiRgwZonegroupByZonegroup_nameResponse202: t.Object({}),
  deleteApiRgwZonegroupByZonegroup_nameResponse204: t.Object({}),
  getApiRoleResponse200: t.Array(
    t.Object({
      description: t.Optional(t.String({ description: 'Role Descriptions' })),
      name: t.Optional(t.String({ description: 'Role Name' })),
      scopes_permissions: t.Optional(
        t.Object({ cephfs: t.Array(t.String(), { description: '' }) }, { description: '' }),
      ),
      system: t.Optional(t.Boolean({ description: '' })),
    }),
  ),
  postApiRoleBody: t.Object({
    description: t.Optional(t.String()),
    name: t.Optional(t.String()),
    scopes_permissions: t.Optional(t.String()),
  }),
  postApiRoleResponse201: t.Object({}),
  postApiRoleResponse202: t.Object({}),
  getApiRoleByNameParams: t.Object({ name: t.String() }),
  getApiRoleByNameResponse200: t.Object({}),
  putApiRoleByNameParams: t.Object({ name: t.String() }),
  putApiRoleByNameBody: t.Object({
    description: t.Optional(t.String()),
    scopes_permissions: t.Optional(t.String()),
  }),
  putApiRoleByNameResponse200: t.Object({}),
  putApiRoleByNameResponse202: t.Object({}),
  deleteApiRoleByNameParams: t.Object({ name: t.String() }),
  deleteApiRoleByNameResponse202: t.Object({}),
  deleteApiRoleByNameResponse204: t.Object({}),
  postApiRoleByNameCloneParams: t.Object({ name: t.String() }),
  postApiRoleByNameCloneBody: t.Object({ new_name: t.String() }),
  postApiRoleByNameCloneResponse201: t.Object({}),
  postApiRoleByNameCloneResponse202: t.Object({}),
  getApiServiceQuery: t.Object({
    service_name: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getApiServiceResponse200: t.Object({}),
  postApiServiceBody: t.Object({ service_name: t.String(), service_spec: t.String() }),
  postApiServiceResponse201: t.Object({}),
  postApiServiceResponse202: t.Object({}),
  getApiServiceCertificateQuery: t.Object({
    status: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    service_type: t.Optional(t.String()),
    include_cephadm_signed: t.Optional(t.Boolean()),
  }),
  getApiServiceCertificateResponse200: t.Array(
    t.Object({
      cert_name: t.Optional(t.String({ description: 'Certificate name' })),
      common_name: t.Optional(t.String({ description: 'Certificate common name (CN)' })),
      days_to_expiration: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Days remaining until expiration' }),
      ),
      expiry_date: t.Optional(t.String({ description: 'Certificate expiration date' })),
      issuer: t.Optional(t.String({ description: 'Certificate issuer distinguished name' })),
      scope: t.Optional(t.String({ description: 'Certificate scope (SERVICE, HOST, or GLOBAL)' })),
      signed_by: t.Optional(t.String({ description: 'Certificate issuer (user or cephadm)' })),
      status: t.Optional(
        t.String({ description: 'Certificate status (valid, expiring, expired, invalid)' }),
      ),
      target: t.Optional(
        t.String({ description: 'Certificate target (service name or hostname)' }),
      ),
    }),
  ),
  getApiServiceCertificateRootCaResponse200: t.Object({
    certificate: t.String({ description: 'Root CA certificate in PEM format' }),
  }),
  getApiServiceCertificateByService_nameParams: t.Object({ service_name: t.String() }),
  getApiServiceCertificateByService_nameResponse200: t.Object({}),
  getApiServiceKnown_typesResponse200: t.Object({}),
  getApiServiceByService_nameParams: t.Object({ service_name: t.String() }),
  getApiServiceByService_nameResponse200: t.Object({}),
  putApiServiceByService_nameParams: t.Object({ service_name: t.String() }),
  putApiServiceByService_nameBody: t.Object({ service_spec: t.String() }),
  putApiServiceByService_nameResponse200: t.Object({}),
  putApiServiceByService_nameResponse202: t.Object({}),
  deleteApiServiceByService_nameParams: t.Object({ service_name: t.String() }),
  deleteApiServiceByService_nameResponse202: t.Object({}),
  deleteApiServiceByService_nameResponse204: t.Object({}),
  getApiServiceByService_nameDaemonsParams: t.Object({ service_name: t.String() }),
  getApiServiceByService_nameDaemonsResponse200: t.Object({}),
  getApiSettingsQuery: t.Object({ names: t.Optional(t.String()) }),
  getApiSettingsResponse200: t.Array(
    t.Object({
      default: t.Optional(t.Boolean({ description: 'Default Settings' })),
      name: t.Optional(t.String({ description: 'Settings Name' })),
      type: t.Optional(t.String({ description: 'Type of Settings' })),
      value: t.Optional(t.Boolean({ description: 'Settings Value' })),
    }),
  ),
  putApiSettingsResponse200: t.Object({}),
  putApiSettingsResponse202: t.Object({}),
  getApiSettingsByNameParams: t.Object({ name: t.String() }),
  getApiSettingsByNameResponse200: t.Object({}),
  putApiSettingsByNameParams: t.Object({ name: t.String() }),
  putApiSettingsByNameBody: t.Object({ value: t.String() }),
  putApiSettingsByNameResponse200: t.Object({}),
  putApiSettingsByNameResponse202: t.Object({}),
  deleteApiSettingsByNameParams: t.Object({ name: t.String() }),
  deleteApiSettingsByNameResponse202: t.Object({}),
  deleteApiSettingsByNameResponse204: t.Object({}),
  getApiSmbClusterResponse200: t.Array(
    t.Object({
      auth_mode: t.Optional(t.String({ description: "Either 'active-directory' or 'user'" })),
      cluster_id: t.Optional(t.String({ description: 'Unique identifier for the cluster' })),
      custom_dns: t.Optional(
        t.Array(t.String(), { description: 'List of custom DNS server addresses' }),
      ),
      domain_settings: t.Optional(
        t.Object(
          {
            join_sources: t.Array(
              t.Object({
                ref: t.String({ description: 'Reference identifier for the join auth resource' }),
                source_type: t.String({ description: 'resource' }),
              }),
              { description: 'List of join auth sources for domain settings' },
            ),
            realm: t.String({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
          },
          { description: 'Domain-specific settings for active-directory auth mode' },
        ),
      ),
      intent: t.Optional(
        t.String({ description: "Desired state of the resource, e.g., 'present' or 'removed'" }),
      ),
      placement: t.Optional(
        t.Object(
          {
            count: t.Integer({
              maximum: 9007199254740991,
              description: 'Number of instances to place',
            }),
          },
          { description: 'Placement configuration for the resource' },
        ),
      ),
      public_addrs: t.Optional(
        t.Array(
          t.Object({
            address: t.String({
              description: "This address will be assigned to one of the host's network devices",
            }),
            destination: t.String({
              description: 'Defines where the system will assign the managed IPs.',
            }),
          }),
          { description: 'Public Address' },
        ),
      ),
      resource_type: t.Optional(t.String({ description: 'ceph.smb.cluster' })),
      user_group_settings: t.Optional(
        t.Array(
          t.Object({
            ref: t.String({ description: 'Reference identifier for the user group resource' }),
            source_type: t.String({ description: 'resource' }),
          }),
          { description: 'User group settings for user auth mode' },
        ),
      ),
    }),
  ),
  postApiSmbClusterBody: t.Object({
    cluster_resource: t.String({ description: 'cluster_resource' }),
  }),
  postApiSmbClusterResponse201: t.Object({
    results: t.Array(
      t.Object({
        resource: t.Object(
          {
            auth_mode: t.String({ description: "Either 'active-directory' or 'user'" }),
            cluster_id: t.String({ description: 'Unique identifier for the cluster' }),
            custom_dns: t.Array(t.String(), { description: 'List of custom DNS server addresses' }),
            domain_settings: t.Object(
              {
                join_sources: t.Array(
                  t.Object({
                    ref: t.String({
                      description: 'Reference identifier for the join auth resource',
                    }),
                    source_type: t.String({ description: 'resource' }),
                  }),
                  { description: 'List of join auth sources for domain settings' },
                ),
                realm: t.String({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
              },
              { description: 'Domain-specific settings for active-directory auth mode' },
            ),
            intent: t.String({
              description: "Desired state of the resource, e.g., 'present' or 'removed'",
            }),
            placement: t.Object(
              {
                count: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of instances to place',
                }),
              },
              { description: 'Placement configuration for the resource' },
            ),
            public_addrs: t.Array(
              t.Object({
                address: t.String({
                  description: "This address will be assigned to one of the host's network devices",
                }),
                destination: t.String({
                  description: 'Defines where the system will assign the managed IPs.',
                }),
              }),
              { description: 'Public Address' },
            ),
            resource_type: t.String({ description: 'ceph.smb.cluster' }),
            user_group_settings: t.Array(
              t.Object({
                ref: t.String({ description: 'Reference identifier for the user group resource' }),
                source_type: t.String({ description: 'resource' }),
              }),
              { description: 'User group settings for user auth mode' },
            ),
          },
          { description: 'Resource' },
        ),
        state: t.String({
          description:
            "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
        }),
        success: t.Boolean({ description: 'Indicates if the operation was successful' }),
      }),
      { description: 'List of operation results' },
    ),
    success: t.Boolean({ description: 'Indicates if the overall operation was successful' }),
  }),
  postApiSmbClusterResponse202: t.Object({}),
  getApiSmbClusterByCluster_idParams: t.Object({ cluster_id: t.String() }),
  getApiSmbClusterByCluster_idResponse200: t.Object({
    auth_mode: t.String({ description: "Either 'active-directory' or 'user'" }),
    cluster_id: t.String({ description: 'Unique identifier for the cluster' }),
    custom_dns: t.Array(t.String(), { description: 'List of custom DNS server addresses' }),
    domain_settings: t.Object(
      {
        join_sources: t.Array(
          t.Object({
            ref: t.String({ description: 'Reference identifier for the join auth resource' }),
            source_type: t.String({ description: 'resource' }),
          }),
          { description: 'List of join auth sources for domain settings' },
        ),
        realm: t.String({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
      },
      { description: 'Domain-specific settings for active-directory auth mode' },
    ),
    intent: t.String({
      description: "Desired state of the resource, e.g., 'present' or 'removed'",
    }),
    placement: t.Object(
      {
        count: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of instances to place',
        }),
      },
      { description: 'Placement configuration for the resource' },
    ),
    public_addrs: t.Array(
      t.Object({
        address: t.String({
          description: "This address will be assigned to one of the host's network devices",
        }),
        destination: t.String({
          description: 'Defines where the system will assign the managed IPs.',
        }),
      }),
      { description: 'Public Address' },
    ),
    resource_type: t.String({ description: 'ceph.smb.cluster' }),
    user_group_settings: t.Array(
      t.Object({
        ref: t.String({ description: 'Reference identifier for the user group resource' }),
        source_type: t.String({ description: 'resource' }),
      }),
      { description: 'User group settings for user auth mode' },
    ),
  }),
  deleteApiSmbClusterByCluster_idParams: t.Object({ cluster_id: t.String() }),
  deleteApiSmbClusterByCluster_idResponse202: t.Object({}),
  deleteApiSmbClusterByCluster_idResponse204: t.Object({}),
  getApiSmbJoinauthResponse200: t.Array(
    t.Object({
      auth: t.Optional(
        t.Object(
          {
            password: t.String({ description: 'Password for authentication' }),
            username: t.String({ description: 'Username for authentication' }),
          },
          { description: 'Authentication credentials' },
        ),
      ),
      auth_id: t.Optional(
        t.String({ description: 'Unique identifier for the join auth resource' }),
      ),
      intent: t.Optional(
        t.String({ description: "Desired state of the resource, e.g., 'present' or 'removed'" }),
      ),
      linked_to_cluster: t.Optional(
        t.String({
          description:
            'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
        }),
      ),
      resource_type: t.Optional(t.String({ description: 'ceph.smb.join.auth' })),
    }),
  ),
  postApiSmbJoinauthBody: t.Object({ join_auth: t.String() }),
  postApiSmbJoinauthResponse201: t.Object({
    results: t.Array(
      t.Object({
        resource: t.Object(
          {
            auth: t.Object(
              {
                password: t.String({ description: 'Password for authentication' }),
                username: t.String({ description: 'Username for authentication' }),
              },
              { description: 'Authentication credentials' },
            ),
            auth_id: t.String({ description: 'Unique identifier for the join auth resource' }),
            intent: t.String({
              description: "Desired state of the resource, e.g., 'present' or 'removed'",
            }),
            linked_to_cluster: t.String({
              description:
                'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
            }),
            resource_type: t.String({ description: 'ceph.smb.join.auth' }),
          },
          { description: 'Resource' },
        ),
        state: t.String({
          description:
            "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
        }),
        success: t.Boolean({ description: 'Indicates if the operation was successful' }),
      }),
      { description: 'List of operation results' },
    ),
    success: t.Boolean({ description: 'Indicates if the overall operation was successful' }),
  }),
  postApiSmbJoinauthResponse202: t.Object({}),
  getApiSmbJoinauthByAuth_idParams: t.Object({ auth_id: t.String() }),
  getApiSmbJoinauthByAuth_idResponse200: t.Object({
    auth: t.Object(
      {
        password: t.String({ description: 'Password for authentication' }),
        username: t.String({ description: 'Username for authentication' }),
      },
      { description: 'Authentication credentials' },
    ),
    auth_id: t.String({ description: 'Unique identifier for the join auth resource' }),
    intent: t.String({
      description: "Desired state of the resource, e.g., 'present' or 'removed'",
    }),
    linked_to_cluster: t.String({
      description:
        'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
    }),
    resource_type: t.String({ description: 'ceph.smb.join.auth' }),
  }),
  deleteApiSmbJoinauthByAuth_idParams: t.Object({ auth_id: t.String() }),
  deleteApiSmbJoinauthByAuth_idResponse202: t.Object({}),
  deleteApiSmbJoinauthByAuth_idResponse204: t.Object({}),
  getApiSmbShareQuery: t.Object({ cluster_id: t.Optional(t.String()) }),
  getApiSmbShareResponse200: t.Object({
    browseable: t.Boolean({ description: 'Indicates if the share is browseable' }),
    cephfs: t.Object(
      {
        path: t.String({ description: 'Path within the CephFS file system' }),
        provider: t.String({ description: "Provider of the CephFS share, e.g., 'samba-vfs'" }),
        subvolume: t.String({ description: 'Subvolume within the CephFS file system' }),
        subvolumegroup: t.String({ description: 'Subvolume Group in CephFS file system' }),
        volume: t.String({ description: 'Name of the CephFS file system' }),
      },
      { description: 'Configuration for the CephFS share' },
    ),
    cluster_id: t.String({ description: 'Unique identifier for the cluster' }),
    intent: t.String({
      description: "Desired state of the resource, e.g., 'present' or 'removed'",
    }),
    name: t.String({ description: 'Name of the share' }),
    read_bw_limit: t.Integer({
      maximum: 9007199254740991,
      description: 'QoS: max read bandwidth B/s (0=disabled)',
    }),
    read_delay_max: t.Integer({
      maximum: 9007199254740991,
      description: 'QoS: max read delay in seconds (0-300)',
    }),
    read_iops_limit: t.Integer({
      maximum: 9007199254740991,
      description: 'QoS: max read IOPS (0=disabled)',
    }),
    readonly: t.Boolean({ description: 'Indicates if the share is read-only' }),
    resource_type: t.String({ description: 'ceph.smb.share' }),
    share_id: t.String({ description: 'Unique identifier for the share' }),
    write_bw_limit: t.Integer({
      maximum: 9007199254740991,
      description: 'QoS: max write bandwidth B/s (0=disabled)',
    }),
    write_delay_max: t.Integer({
      maximum: 9007199254740991,
      description: 'QoS: max write delay in seconds (0-300)',
    }),
    write_iops_limit: t.Integer({
      maximum: 9007199254740991,
      description: 'QoS: max write IOPS (0=disabled)',
    }),
  }),
  postApiSmbShareBody: t.Object({ share_resource: t.String({ description: 'share_resource' }) }),
  postApiSmbShareResponse201: t.Object({
    results: t.Array(
      t.Object({
        resource: t.Object(
          {
            browseable: t.Boolean({ description: 'Indicates if the share is browseable' }),
            cephfs: t.Object(
              {
                path: t.String({ description: 'Path within the CephFS file system' }),
                provider: t.String({
                  description: "Provider of the CephFS share, e.g., 'samba-vfs'",
                }),
                subvolume: t.String({ description: 'Subvolume within the CephFS file system' }),
                subvolumegroup: t.String({ description: 'Subvolume Group in CephFS file system' }),
                volume: t.String({ description: 'Name of the CephFS file system' }),
              },
              { description: 'Configuration for the CephFS share' },
            ),
            cluster_id: t.String({ description: 'Unique identifier for the cluster' }),
            intent: t.String({
              description: "Desired state of the resource, e.g., 'present' or 'removed'",
            }),
            name: t.String({ description: 'Name of the share' }),
            read_bw_limit: t.Integer({
              maximum: 9007199254740991,
              description: 'QoS: max read bandwidth B/s (0=disabled)',
            }),
            read_delay_max: t.Integer({
              maximum: 9007199254740991,
              description: 'QoS: max read delay in seconds (0-300)',
            }),
            read_iops_limit: t.Integer({
              maximum: 9007199254740991,
              description: 'QoS: max read IOPS (0=disabled)',
            }),
            readonly: t.Boolean({ description: 'Indicates if the share is read-only' }),
            resource_type: t.String({ description: 'ceph.smb.share' }),
            share_id: t.String({ description: 'Unique identifier for the share' }),
            write_bw_limit: t.Integer({
              maximum: 9007199254740991,
              description: 'QoS: max write bandwidth B/s (0=disabled)',
            }),
            write_delay_max: t.Integer({
              maximum: 9007199254740991,
              description: 'QoS: max write delay in seconds (0-300)',
            }),
            write_iops_limit: t.Integer({
              maximum: 9007199254740991,
              description: 'QoS: max write IOPS (0=disabled)',
            }),
          },
          { description: 'Resource' },
        ),
        state: t.String({
          description:
            "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
        }),
        success: t.Boolean({ description: 'Indicates if the operation was successful' }),
      }),
      { description: 'List of operation results' },
    ),
    success: t.Boolean({ description: 'Indicates if the overall operation was successful' }),
  }),
  postApiSmbShareResponse202: t.Object({}),
  putApiSmbShareQosBody: t.Object({
    cluster_id: t.String({ description: 'Unique identifier for the cluster' }),
    read_bw_limit: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Max read bandwidth B/s (0=disabled)' }),
    ),
    read_delay_max: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Max read delay in seconds (0-300)' }),
    ),
    read_iops_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Max read IOPS (0=disabled, 0-1000000)',
      }),
    ),
    share_id: t.String({ description: 'Unique identifier for the share' }),
    write_bw_limit: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Max write bandwidth B/s (0=disabled)' }),
    ),
    write_delay_max: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Max write delay in seconds (0-300)' }),
    ),
    write_iops_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Max write IOPS (0=disabled, 0-1000000)',
      }),
    ),
  }),
  putApiSmbShareQosResponse200: t.Object({}),
  putApiSmbShareQosResponse202: t.Object({}),
  getApiSmbShareByCluster_idByShare_idParams: t.Object({
    cluster_id: t.String(),
    share_id: t.String(),
  }),
  getApiSmbShareByCluster_idByShare_idResponse200: t.Object({
    browseable: t.Boolean({ description: 'Indicates if the share is browseable' }),
    cephfs: t.Object(
      {
        path: t.String({ description: 'Path within the CephFS file system' }),
        provider: t.String({ description: "Provider of the CephFS share, e.g., 'samba-vfs'" }),
        subvolume: t.String({ description: 'Subvolume within the CephFS file system' }),
        subvolumegroup: t.String({ description: 'Subvolume Group in CephFS file system' }),
        volume: t.String({ description: 'Name of the CephFS file system' }),
      },
      { description: 'Configuration for the CephFS share' },
    ),
    cluster_id: t.String({ description: 'Unique identifier for the cluster' }),
    intent: t.String({
      description: "Desired state of the resource, e.g., 'present' or 'removed'",
    }),
    name: t.String({ description: 'Name of the share' }),
    read_bw_limit: t.Integer({
      maximum: 9007199254740991,
      description: 'QoS: max read bandwidth B/s (0=disabled)',
    }),
    read_delay_max: t.Integer({
      maximum: 9007199254740991,
      description: 'QoS: max read delay in seconds (0-300)',
    }),
    read_iops_limit: t.Integer({
      maximum: 9007199254740991,
      description: 'QoS: max read IOPS (0=disabled)',
    }),
    readonly: t.Boolean({ description: 'Indicates if the share is read-only' }),
    resource_type: t.String({ description: 'ceph.smb.share' }),
    share_id: t.String({ description: 'Unique identifier for the share' }),
    write_bw_limit: t.Integer({
      maximum: 9007199254740991,
      description: 'QoS: max write bandwidth B/s (0=disabled)',
    }),
    write_delay_max: t.Integer({
      maximum: 9007199254740991,
      description: 'QoS: max write delay in seconds (0-300)',
    }),
    write_iops_limit: t.Integer({
      maximum: 9007199254740991,
      description: 'QoS: max write IOPS (0=disabled)',
    }),
  }),
  deleteApiSmbShareByCluster_idByShare_idParams: t.Object({
    cluster_id: t.String(),
    share_id: t.String(),
  }),
  deleteApiSmbShareByCluster_idByShare_idResponse202: t.Object({}),
  deleteApiSmbShareByCluster_idByShare_idResponse204: t.Object({}),
  getApiSmbUsersgroupsResponse200: t.Array(
    t.Object({
      intent: t.Optional(
        t.String({ description: "Desired state of the resource, e.g., 'present' or 'removed'" }),
      ),
      linked_to_cluster: t.Optional(
        t.String({
          description:
            'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
        }),
      ),
      resource_type: t.Optional(t.String({ description: 'ceph.smb.usersgroups' })),
      users_groups_id: t.Optional(
        t.String({ description: 'A short string identifying the usersgroups resource' }),
      ),
      values: t.Optional(
        t.Object(
          {
            groups: t.Array(
              t.Object({ name: t.String({ description: 'The name of the group' }) }),
              { description: 'List of group objects, each containing a name' },
            ),
            users: t.Array(
              t.Object({
                name: t.String({ description: 'The user name' }),
                password: t.String({ description: 'The password for the user' }),
              }),
              { description: 'List of user objects, each containing a name and password' },
            ),
          },
          { description: 'Required object containing users and groups information' },
        ),
      ),
    }),
  ),
  postApiSmbUsersgroupsBody: t.Object({ usersgroups: t.String() }),
  postApiSmbUsersgroupsResponse201: t.Object({
    results: t.Array(
      t.Object({
        resource: t.Object(
          {
            results: t.Array(
              t.Object({
                resource: t.Object(
                  {
                    auth: t.Object(
                      {
                        password: t.String({ description: 'Password for authentication' }),
                        username: t.String({ description: 'Username for authentication' }),
                      },
                      { description: 'Authentication credentials' },
                    ),
                    auth_id: t.String({
                      description: 'Unique identifier for the join auth resource',
                    }),
                    intent: t.String({
                      description: "Desired state of the resource, e.g., 'present' or 'removed'",
                    }),
                    linked_to_cluster: t.String({
                      description:
                        'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                    }),
                    resource_type: t.String({ description: 'ceph.smb.join.auth' }),
                  },
                  { description: 'Resource' },
                ),
                state: t.String({
                  description:
                    "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                }),
                success: t.Boolean({ description: 'Indicates if the operation was successful' }),
              }),
              { description: 'List of operation results' },
            ),
            success: t.Boolean({
              description: 'Indicates if the overall operation was successful',
            }),
          },
          { description: 'Resource' },
        ),
        state: t.String({
          description:
            "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
        }),
        success: t.Boolean({ description: 'Indicates if the operation was successful' }),
      }),
      { description: 'List of operation results' },
    ),
    success: t.Boolean({ description: 'Indicates if the overall operation was successful' }),
  }),
  postApiSmbUsersgroupsResponse202: t.Object({}),
  getApiSmbUsersgroupsByUsers_groups_idParams: t.Object({ users_groups_id: t.String() }),
  getApiSmbUsersgroupsByUsers_groups_idResponse200: t.Object({
    intent: t.String({
      description: "Desired state of the resource, e.g., 'present' or 'removed'",
    }),
    linked_to_cluster: t.String({
      description:
        'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
    }),
    resource_type: t.String({ description: 'ceph.smb.usersgroups' }),
    users_groups_id: t.String({
      description: 'A short string identifying the usersgroups resource',
    }),
    values: t.Object(
      {
        groups: t.Array(t.Object({ name: t.String({ description: 'The name of the group' }) }), {
          description: 'List of group objects, each containing a name',
        }),
        users: t.Array(
          t.Object({
            name: t.String({ description: 'The user name' }),
            password: t.String({ description: 'The password for the user' }),
          }),
          { description: 'List of user objects, each containing a name and password' },
        ),
      },
      { description: 'Required object containing users and groups information' },
    ),
  }),
  deleteApiSmbUsersgroupsByUsers_groups_idParams: t.Object({ users_groups_id: t.String() }),
  deleteApiSmbUsersgroupsByUsers_groups_idResponse202: t.Object({}),
  deleteApiSmbUsersgroupsByUsers_groups_idResponse204: t.Object({}),
  getApiSummaryResponse200: t.Object({
    executing_tasks: t.Array(t.String(), { description: '' }),
    finished_tasks: t.Array(
      t.Object({
        begin_time: t.String({ description: '' }),
        duration: t.Integer({ maximum: 9007199254740991, description: '' }),
        end_time: t.String({ description: '' }),
        exception: t.String({ description: '' }),
        metadata: t.Object(
          { pool: t.Integer({ maximum: 9007199254740991, description: '' }) },
          { description: '' },
        ),
        name: t.String({ description: '' }),
        progress: t.Integer({ maximum: 9007199254740991, description: '' }),
        ret_value: t.String({ description: '' }),
        success: t.Boolean({ description: '' }),
      }),
      { description: '' },
    ),
    have_mon_connection: t.String({ description: '' }),
    health_status: t.String({ description: '' }),
    mgr_host: t.String({ description: '' }),
    mgr_id: t.String({ description: '' }),
    rbd_mirroring: t.Object(
      {
        errors: t.Integer({ maximum: 9007199254740991, description: '' }),
        warnings: t.Integer({ maximum: 9007199254740991, description: '' }),
      },
      { description: '' },
    ),
    version: t.String({ description: '' }),
  }),
  getApiTaskQuery: t.Object({ name: t.Optional(t.String()) }),
  getApiTaskResponse200: t.Object({
    executing_tasks: t.String({ description: 'ongoing executing tasks' }),
    finished_tasks: t.Array(
      t.Object({
        begin_time: t.String({ description: 'Task begin time' }),
        duration: t.Integer({ maximum: 9007199254740991, description: '' }),
        end_time: t.String({ description: 'Task end time' }),
        exception: t.Boolean({ description: '' }),
        metadata: t.Object(
          { pool: t.Integer({ maximum: 9007199254740991, description: '' }) },
          { description: '' },
        ),
        name: t.String({ description: 'finished tasks name' }),
        progress: t.Integer({ maximum: 9007199254740991, description: 'Progress of tasks' }),
        ret_value: t.Boolean({ description: '' }),
        success: t.Boolean({ description: '' }),
      }),
      { description: '' },
    ),
  }),
  putApiTelemetryBody: t.Object({
    enable: t.Optional(t.Boolean({ default: true })),
    license_name: t.Optional(t.String()),
  }),
  putApiTelemetryResponse200: t.Object({}),
  putApiTelemetryResponse202: t.Object({}),
  getApiTelemetryReportResponse200: t.Object({
    device_report: t.String({ description: '' }),
    report: t.Object(
      {
        balancer: t.Object(
          { active: t.Boolean({ description: '' }), mode: t.String({ description: '' }) },
          { description: '' },
        ),
        channels: t.Array(t.String(), { description: '' }),
        channels_available: t.Array(t.String(), { description: '' }),
        config: t.Object(
          {
            active_changed: t.Array(t.String(), { description: '' }),
            cluster_changed: t.Array(t.String(), { description: '' }),
          },
          { description: '' },
        ),
        crashes: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }),
        created: t.String({ description: '' }),
        crush: t.Object(
          {
            bucket_algs: t.Object(
              { straw2: t.Integer({ maximum: 9007199254740991, description: '' }) },
              { description: '' },
            ),
            bucket_sizes: t.Object(
              {
                '1': t.Integer({ maximum: 9007199254740991, description: '' }),
                '3': t.Integer({ maximum: 9007199254740991, description: '' }),
              },
              { description: '' },
            ),
            bucket_types: t.Object(
              {
                '1': t.Integer({ maximum: 9007199254740991, description: '' }),
                '11': t.Integer({ maximum: 9007199254740991, description: '' }),
              },
              { description: '' },
            ),
            compat_weight_set: t.Boolean({ description: '' }),
            device_classes: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }),
            num_buckets: t.Integer({ maximum: 9007199254740991, description: '' }),
            num_devices: t.Integer({ maximum: 9007199254740991, description: '' }),
            num_rules: t.Integer({ maximum: 9007199254740991, description: '' }),
            num_types: t.Integer({ maximum: 9007199254740991, description: '' }),
            num_weight_sets: t.Integer({ maximum: 9007199254740991, description: '' }),
            tunables: t.Object(
              {
                allowed_bucket_algs: t.Integer({ maximum: 9007199254740991, description: '' }),
                choose_local_fallback_tries: t.Integer({
                  maximum: 9007199254740991,
                  description: '',
                }),
                choose_local_tries: t.Integer({ maximum: 9007199254740991, description: '' }),
                choose_total_tries: t.Integer({ maximum: 9007199254740991, description: '' }),
                chooseleaf_descend_once: t.Integer({ maximum: 9007199254740991, description: '' }),
                chooseleaf_stable: t.Integer({ maximum: 9007199254740991, description: '' }),
                chooseleaf_vary_r: t.Integer({ maximum: 9007199254740991, description: '' }),
                has_v2_rules: t.Integer({ maximum: 9007199254740991, description: '' }),
                has_v3_rules: t.Integer({ maximum: 9007199254740991, description: '' }),
                has_v4_buckets: t.Integer({ maximum: 9007199254740991, description: '' }),
                has_v5_rules: t.Integer({ maximum: 9007199254740991, description: '' }),
                legacy_tunables: t.Integer({ maximum: 9007199254740991, description: '' }),
                minimum_required_version: t.String({ description: '' }),
                optimal_tunables: t.Integer({ maximum: 9007199254740991, description: '' }),
                profile: t.String({ description: '' }),
                require_feature_tunables: t.Integer({ maximum: 9007199254740991, description: '' }),
                require_feature_tunables2: t.Integer({
                  maximum: 9007199254740991,
                  description: '',
                }),
                require_feature_tunables3: t.Integer({
                  maximum: 9007199254740991,
                  description: '',
                }),
                require_feature_tunables5: t.Integer({
                  maximum: 9007199254740991,
                  description: '',
                }),
                straw_calc_version: t.Integer({ maximum: 9007199254740991, description: '' }),
              },
              { description: '' },
            ),
          },
          { description: '' },
        ),
        fs: t.Object(
          {
            count: t.Integer({ maximum: 9007199254740991, description: '' }),
            feature_flags: t.Object(
              {
                enable_multiple: t.Boolean({ description: '' }),
                ever_enabled_multiple: t.Boolean({ description: '' }),
              },
              { description: '' },
            ),
            filesystems: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }),
            num_standby_mds: t.Integer({ maximum: 9007199254740991, description: '' }),
            total_num_mds: t.Integer({ maximum: 9007199254740991, description: '' }),
          },
          { description: '' },
        ),
        hosts: t.Object(
          {
            num: t.Integer({ maximum: 9007199254740991, description: '' }),
            num_with_mds: t.Integer({ maximum: 9007199254740991, description: '' }),
            num_with_mgr: t.Integer({ maximum: 9007199254740991, description: '' }),
            num_with_mon: t.Integer({ maximum: 9007199254740991, description: '' }),
            num_with_osd: t.Integer({ maximum: 9007199254740991, description: '' }),
          },
          { description: '' },
        ),
        leaderboard: t.Boolean({ description: '' }),
        license: t.String({ description: '' }),
        metadata: t.Object(
          {
            mon: t.Object(
              {
                arch: t.Object(
                  { x86_64: t.Integer({ maximum: 9007199254740991, description: '' }) },
                  { description: '' },
                ),
                ceph_version: t.Object(
                  {
                    'ceph version 16.0.0-3151-gf202994fcf': t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                  },
                  { description: '' },
                ),
                cpu: t.Object(
                  {
                    'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                  },
                  { description: '' },
                ),
                distro: t.Object(
                  { centos: t.Integer({ maximum: 9007199254740991, description: '' }) },
                  { description: '' },
                ),
                distro_description: t.Object(
                  {
                    'CentOS Linux 8 (Core)': t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                  },
                  { description: '' },
                ),
                kernel_description: t.Object(
                  {
                    '#1 SMP Wed Jul 1 19:53:01 UTC 2020': t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                  },
                  { description: '' },
                ),
                kernel_version: t.Object(
                  {
                    '5.7.7-200.fc32.x86_64': t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                  },
                  { description: '' },
                ),
                os: t.Object(
                  { Linux: t.Integer({ maximum: 9007199254740991, description: '' }) },
                  { description: '' },
                ),
              },
              { description: '' },
            ),
            osd: t.Object(
              {
                arch: t.Object(
                  { x86_64: t.Integer({ maximum: 9007199254740991, description: '' }) },
                  { description: '' },
                ),
                ceph_version: t.Object(
                  {
                    'ceph version 16.0.0-3151-gf202994fcf': t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                  },
                  { description: '' },
                ),
                cpu: t.Object(
                  {
                    'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                  },
                  { description: '' },
                ),
                distro: t.Object(
                  { centos: t.Integer({ maximum: 9007199254740991, description: '' }) },
                  { description: '' },
                ),
                distro_description: t.Object(
                  {
                    'CentOS Linux 8 (Core)': t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                  },
                  { description: '' },
                ),
                kernel_description: t.Object(
                  {
                    '#1 SMP Wed Jul 1 19:53:01 UTC 2020': t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                  },
                  { description: '' },
                ),
                kernel_version: t.Object(
                  {
                    '5.7.7-200.fc32.x86_64': t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                  },
                  { description: '' },
                ),
                os: t.Object(
                  { Linux: t.Integer({ maximum: 9007199254740991, description: '' }) },
                  { description: '' },
                ),
                osd_objectstore: t.Object(
                  { bluestore: t.Integer({ maximum: 9007199254740991, description: '' }) },
                  { description: '' },
                ),
                rotational: t.Object(
                  { '1': t.Integer({ maximum: 9007199254740991, description: '' }) },
                  { description: '' },
                ),
              },
              { description: '' },
            ),
          },
          { description: '' },
        ),
        mon: t.Object(
          {
            count: t.Integer({ maximum: 9007199254740991, description: '' }),
            features: t.Object(
              {
                optional: t.Array(t.Integer({ maximum: 9007199254740991 }), { description: '' }),
                persistent: t.Array(t.String(), { description: '' }),
              },
              { description: '' },
            ),
            ipv4_addr_mons: t.Integer({ maximum: 9007199254740991, description: '' }),
            ipv6_addr_mons: t.Integer({ maximum: 9007199254740991, description: '' }),
            min_mon_release: t.Integer({ maximum: 9007199254740991, description: '' }),
            v1_addr_mons: t.Integer({ maximum: 9007199254740991, description: '' }),
            v2_addr_mons: t.Integer({ maximum: 9007199254740991, description: '' }),
          },
          { description: '' },
        ),
        osd: t.Object(
          {
            cluster_network: t.Boolean({ description: '' }),
            count: t.Integer({ maximum: 9007199254740991, description: '' }),
            require_min_compat_client: t.String({ description: '' }),
            require_osd_release: t.String({ description: '' }),
          },
          { description: '' },
        ),
        pools: t.Array(
          t.Object({
            cache_mode: t.String({ description: '' }),
            erasure_code_profile: t.String({ description: '' }),
            min_size: t.Integer({ maximum: 9007199254740991, description: '' }),
            pg_autoscale_mode: t.String({ description: '' }),
            pg_num: t.Integer({ maximum: 9007199254740991, description: '' }),
            pgp_num: t.Integer({ maximum: 9007199254740991, description: '' }),
            pool: t.Integer({ maximum: 9007199254740991, description: '' }),
            size: t.Integer({ maximum: 9007199254740991, description: '' }),
            target_max_bytes: t.Integer({ maximum: 9007199254740991, description: '' }),
            target_max_objects: t.Integer({ maximum: 9007199254740991, description: '' }),
            type: t.String({ description: '' }),
          }),
          { description: '' },
        ),
        rbd: t.Object(
          {
            mirroring_by_pool: t.Array(t.Boolean(), { description: '' }),
            num_images_by_pool: t.Array(t.Integer({ maximum: 9007199254740991 }), {
              description: '',
            }),
            num_pools: t.Integer({ maximum: 9007199254740991, description: '' }),
          },
          { description: '' },
        ),
        report_id: t.String({ description: '' }),
        report_timestamp: t.String({ description: '' }),
        report_version: t.Integer({ maximum: 9007199254740991, description: '' }),
        rgw: t.Object(
          {
            count: t.Integer({ maximum: 9007199254740991, description: '' }),
            frontends: t.Array(t.String(), { description: '' }),
            zonegroups: t.Integer({ maximum: 9007199254740991, description: '' }),
            zones: t.Integer({ maximum: 9007199254740991, description: '' }),
          },
          { description: '' },
        ),
        services: t.Object(
          { rgw: t.Integer({ maximum: 9007199254740991, description: '' }) },
          { description: '' },
        ),
        usage: t.Object(
          {
            pg_num: t.Integer({ maximum: 9007199254740991, description: '' }),
            pools: t.Integer({ maximum: 9007199254740991, description: '' }),
            total_avail_bytes: t.Integer({ maximum: 9007199254740991, description: '' }),
            total_bytes: t.Integer({ maximum: 9007199254740991, description: '' }),
            total_used_bytes: t.Integer({ maximum: 9007199254740991, description: '' }),
          },
          { description: '' },
        ),
      },
      { description: '' },
    ),
  }),
  getApiUserResponse200: t.Object({
    email: t.String({ description: 'User email address' }),
    enabled: t.Boolean({ description: 'Is the user enabled?' }),
    lastUpdate: t.Integer({ maximum: 9007199254740991, description: 'Details last updated' }),
    name: t.String({ description: 'User Name' }),
    pwdExpirationDate: t.String({ description: 'Password Expiration date' }),
    pwdUpdateRequired: t.Boolean({ description: 'Is Password Update Required?' }),
    roles: t.Array(t.String(), { description: 'User Roles' }),
    username: t.String({ description: 'Username of the user' }),
  }),
  postApiUserBody: t.Object({
    email: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean({ default: true })),
    name: t.Optional(t.String()),
    password: t.Optional(t.String()),
    pwdExpirationDate: t.Optional(t.String()),
    pwdUpdateRequired: t.Optional(t.Boolean({ default: true })),
    roles: t.Optional(t.String()),
    username: t.Optional(t.String()),
  }),
  postApiUserResponse201: t.Object({}),
  postApiUserResponse202: t.Object({}),
  postApiUserValidate_passwordBody: t.Object({
    old_password: t.Optional(t.String()),
    password: t.String(),
    username: t.Optional(t.String()),
  }),
  postApiUserValidate_passwordResponse201: t.Object({}),
  postApiUserValidate_passwordResponse202: t.Object({}),
  getApiUserByUsernameParams: t.Object({ username: t.String() }),
  getApiUserByUsernameResponse200: t.Object({}),
  putApiUserByUsernameParams: t.Object({ username: t.String() }),
  putApiUserByUsernameBody: t.Object({
    email: t.Optional(t.String()),
    enabled: t.Optional(t.String()),
    name: t.Optional(t.String()),
    password: t.Optional(t.String()),
    pwdExpirationDate: t.Optional(t.String()),
    pwdUpdateRequired: t.Optional(t.Boolean({ default: false })),
    roles: t.Optional(t.String()),
  }),
  putApiUserByUsernameResponse200: t.Object({}),
  putApiUserByUsernameResponse202: t.Object({}),
  deleteApiUserByUsernameParams: t.Object({ username: t.String() }),
  deleteApiUserByUsernameResponse202: t.Object({}),
  deleteApiUserByUsernameResponse204: t.Object({}),
  postApiUserByUsernameChange_passwordParams: t.Object({ username: t.String() }),
  postApiUserByUsernameChange_passwordBody: t.Object({
    new_password: t.String(),
    old_password: t.String(),
  }),
  postApiUserByUsernameChange_passwordResponse201: t.Object({}),
  postApiUserByUsernameChange_passwordResponse202: t.Object({}),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
