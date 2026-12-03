import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const postApiAuthHandler = defineHandler({
  json: z.object({
    password: z.string().meta({ description: 'Password' }),
    ttl: z.int().meta({ description: 'Token Time to Live (in hours)' }).exactOptional(),
    username: z.string().meta({ description: 'Username' }),
  }),
  response: z.union([
    z.object({
      permissions: z
        .object({ cephfs: z.array(z.string()).meta({ description: '' }) })
        .meta({ description: 'List of permissions acquired' }),
      pwdExpirationDate: z.string().meta({ description: 'Password expiration date' }),
      pwdUpdateRequired: z.boolean().meta({ description: 'Is password update required?' }),
      sso: z.boolean().meta({ description: 'Uses single sign on?' }),
      token: z.string().meta({ description: 'Authentication Token' }),
      username: z.string().meta({ description: 'Username' }),
    }),
    z.object({}),
  ]),
})

export const postApiAuthCheckHandler = defineHandler({
  query: z.object({ token: z.string() }),
  json: z.object({ token: z.string().meta({ description: 'Authentication Token' }) }),
  response: z.union([
    z.object({
      permissions: z
        .object({ cephfs: z.array(z.string()).meta({ description: '' }) })
        .meta({ description: 'List of permissions acquired' }),
      pwdUpdateRequired: z.boolean().meta({ description: 'Is password update required?' }),
      sso: z.boolean().meta({ description: 'Uses single sign on?' }),
      username: z.string().meta({ description: 'Username' }),
    }),
    z.object({}),
  ]),
})

export const postApiAuthLogoutHandler = defineHandler({ response: z.object({}) })

export const getApiBlockImageHandler = defineHandler({
  query: z.object({
    pool_name: z.string().exactOptional(),
    namespace: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: z.array(
    z.object({
      pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
      value: z.array(z.string()).meta({ description: '' }).exactOptional(),
    }),
  ),
})

export const postApiBlockImageHandler = defineHandler({
  json: z.object({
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
  response: z.object({}),
})

export const getApiBlockImageCloneFormatVersionHandler = defineHandler({ response: z.object({}) })

export const getApiBlockImageDefaultFeaturesHandler = defineHandler({ response: z.object({}) })

export const getApiBlockImageTrashHandler = defineHandler({
  query: z.object({ pool_name: z.string().exactOptional() }),
  response: z.array(
    z.object({
      pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
      status: z.int().meta({ description: '' }).exactOptional(),
      value: z.array(z.string()).meta({ description: '' }).exactOptional(),
    }),
  ),
})

export const postApiBlockImageTrashPurgeHandler = defineHandler({
  query: z.object({ pool_name: z.string().exactOptional() }),
  json: z.object({ pool_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const deleteApiBlockImageTrashImageIdSpecHandler = defineHandler({
  param: z.object({ image_id_spec: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
  response: z.object({}),
})

export const postApiBlockImageTrashImageIdSpecRestoreHandler = defineHandler({
  param: z.object({ image_id_spec: z.string() }),
  json: z.object({ new_image_name: z.string() }),
  response: z.object({}),
})

export const getApiBlockImageImageSpecHandler = defineHandler({
  param: z.object({ image_spec: z.string() }),
  query: z.object({ omit_usage: z.stringbool().exactOptional() }),
  response: z.array(
    z.object({
      pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
      value: z.array(z.string()).meta({ description: '' }).exactOptional(),
    }),
  ),
})

export const putApiBlockImageImageSpecHandler = defineHandler({
  param: z.object({ image_spec: z.string() }),
  json: z.object({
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
  response: z.object({}),
})

export const deleteApiBlockImageImageSpecHandler = defineHandler({
  param: z.object({ image_spec: z.string() }),
  response: z.object({}),
})

export const postApiBlockImageImageSpecCopyHandler = defineHandler({
  param: z.object({ image_spec: z.string() }),
  json: z.object({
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
  response: z.object({}),
})

export const postApiBlockImageImageSpecFlattenHandler = defineHandler({
  param: z.object({ image_spec: z.string() }),
  response: z.object({}),
})

export const postApiBlockImageImageSpecMoveTrashHandler = defineHandler({
  param: z.object({ image_spec: z.string() }),
  json: z.object({ delay: z.int().default(0).exactOptional() }),
  response: z.object({}),
})

export const postApiBlockImageImageSpecSnapHandler = defineHandler({
  param: z.object({ image_spec: z.string() }),
  json: z.object({ mirrorImageSnapshot: z.string(), snapshot_name: z.string() }),
  response: z.object({}),
})

export const putApiBlockImageImageSpecSnapSnapshotNameHandler = defineHandler({
  param: z.object({ image_spec: z.string(), snapshot_name: z.string() }),
  json: z.object({
    is_protected: z.boolean().exactOptional(),
    new_snap_name: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiBlockImageImageSpecSnapSnapshotNameHandler = defineHandler({
  param: z.object({ image_spec: z.string(), snapshot_name: z.string() }),
  response: z.object({}),
})

export const postApiBlockImageImageSpecSnapSnapshotNameCloneHandler = defineHandler({
  param: z.object({ image_spec: z.string(), snapshot_name: z.string() }),
  json: z.object({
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
  response: z.object({}),
})

export const postApiBlockImageImageSpecSnapSnapshotNameRollbackHandler = defineHandler({
  param: z.object({ image_spec: z.string(), snapshot_name: z.string() }),
  response: z.object({}),
})

export const getApiBlockMirroringPoolPoolNameHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  response: z.object({ mirror_mode: z.string().meta({ description: 'Mirror Mode' }) }),
})

export const putApiBlockMirroringPoolPoolNameHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  json: z.object({ mirror_mode: z.string().exactOptional() }),
  response: z.object({}),
})

export const postApiBlockMirroringPoolPoolNameBootstrapPeerHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  json: z.object({ direction: z.string(), token: z.string() }),
  response: z.object({}),
})

export const postApiBlockMirroringPoolPoolNameBootstrapTokenHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  response: z.object({}),
})

export const getApiBlockMirroringPoolPoolNamePeerHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  response: z.object({}),
})

export const postApiBlockMirroringPoolPoolNamePeerHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  json: z.object({
    client_id: z.string(),
    cluster_name: z.string(),
    key: z.string().exactOptional(),
    mon_host: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiBlockMirroringPoolPoolNamePeerPeerUuidHandler = defineHandler({
  param: z.object({ pool_name: z.string(), peer_uuid: z.string() }),
  response: z.object({}),
})

export const putApiBlockMirroringPoolPoolNamePeerPeerUuidHandler = defineHandler({
  param: z.object({ pool_name: z.string(), peer_uuid: z.string() }),
  json: z.object({
    client_id: z.string().exactOptional(),
    cluster_name: z.string().exactOptional(),
    key: z.string().exactOptional(),
    mon_host: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiBlockMirroringPoolPoolNamePeerPeerUuidHandler = defineHandler({
  param: z.object({ pool_name: z.string(), peer_uuid: z.string() }),
  response: z.object({}),
})

export const getApiBlockMirroringSiteNameHandler = defineHandler({
  response: z.object({ site_name: z.string().meta({ description: 'Site Name' }) }),
})

export const putApiBlockMirroringSiteNameHandler = defineHandler({
  json: z.object({ site_name: z.string() }),
  response: z.object({}),
})

export const getApiBlockMirroringSummaryHandler = defineHandler({
  response: z.object({
    content_data: z
      .object({
        daemons: z.array(z.string()).meta({ description: '' }),
        image_error: z.array(z.string()).meta({ description: '' }),
        image_ready: z.array(z.string()).meta({ description: '' }),
        image_syncing: z.array(z.string()).meta({ description: '' }),
        pools: z
          .array(
            z.object({
              health: z.string().meta({ description: 'pool health' }),
              health_color: z.string().meta({ description: '' }),
              mirror_mode: z.string().meta({ description: 'status' }),
              name: z.string().meta({ description: 'Pool name' }),
              peer_uuids: z.array(z.string()).meta({ description: '' }),
            }),
          )
          .meta({ description: 'Pools' }),
      })
      .meta({ description: '' }),
    site_name: z.string().meta({ description: 'site name' }),
    status: z.int().meta({ description: '' }),
  }),
})

export const getApiBlockMirroringPoolNameImageNameSummaryHandler = defineHandler({
  param: z.object({ pool_name: z.string(), image_name: z.string() }),
  response: z.object({}),
})

export const getApiBlockPoolPoolNameGroupHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  query: z.object({ namespace: z.string().exactOptional() }),
  response: z.array(
    z.object({
      group: z.string().meta({ description: 'group name' }).exactOptional(),
      num_images: z.int().meta({ description: '' }).exactOptional(),
    }),
  ),
})

export const postApiBlockPoolPoolNameGroupHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Name for the new group' }),
    namespace: z
      .string()
      .meta({
        description:
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getApiBlockPoolPoolNameGroupGroupNameHandler = defineHandler({
  param: z.object({ pool_name: z.string(), group_name: z.string() }),
  query: z.object({ namespace: z.string().exactOptional() }),
  response: z.object({
    images: z
      .array(z.object({}))
      .meta({ description: 'List of images in the group with their pool, namespace, and name' }),
  }),
})

export const putApiBlockPoolPoolNameGroupGroupNameHandler = defineHandler({
  param: z.object({ pool_name: z.string(), group_name: z.string() }),
  json: z.object({
    namespace: z
      .string()
      .meta({
        description:
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      })
      .exactOptional(),
    new_name: z.string().meta({ description: 'New name for the group' }),
  }),
  response: z.object({}),
})

export const deleteApiBlockPoolPoolNameGroupGroupNameHandler = defineHandler({
  param: z.object({ pool_name: z.string(), group_name: z.string() }),
  query: z.object({ namespace: z.string().exactOptional() }),
  response: z.object({}),
})

export const postApiBlockPoolPoolNameGroupGroupNameImageHandler = defineHandler({
  param: z.object({ pool_name: z.string(), group_name: z.string() }),
  json: z.object({
    image_name: z.string().meta({ description: 'Name of the image to add to the group' }),
    namespace: z
      .string()
      .meta({
        description:
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiBlockPoolPoolNameGroupGroupNameImageHandler = defineHandler({
  param: z.object({ pool_name: z.string(), group_name: z.string() }),
  query: z.object({ image_name: z.string(), namespace: z.string().exactOptional() }),
  response: z.object({}),
})

export const getApiBlockPoolPoolNameGroupGroupNameSnapHandler = defineHandler({
  param: z.object({ pool_name: z.string(), group_name: z.string() }),
  query: z.object({ namespace: z.string().exactOptional() }),
  response: z.array(
    z.object({
      id: z.string().meta({ description: 'snapshot id' }).exactOptional(),
      name: z.string().meta({ description: 'snapshot name' }).exactOptional(),
      namespace_type: z.int().meta({ description: 'namespace type' }).exactOptional(),
      state: z.int().meta({ description: 'snapshot state' }).exactOptional(),
    }),
  ),
})

export const postApiBlockPoolPoolNameGroupGroupNameSnapHandler = defineHandler({
  param: z.object({ pool_name: z.string(), group_name: z.string() }),
  json: z.object({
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
  response: z.object({}),
})

export const getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameHandler = defineHandler({
  param: z.object({ pool_name: z.string(), group_name: z.string(), snapshot_name: z.string() }),
  query: z.object({ namespace: z.string().exactOptional() }),
  response: z.object({
    id: z.string().meta({ description: 'snapshot id' }),
    image_snap_name: z.string().meta({ description: 'image snapshot name' }),
    image_snaps: z.array(z.object({})).meta({ description: 'image snapshots' }),
    name: z.string().meta({ description: 'snapshot name' }),
    namespace_type: z.int().meta({ description: 'namespace type' }),
    state: z.int().meta({ description: 'snapshot state' }),
  }),
})

export const putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameHandler = defineHandler({
  param: z.object({ pool_name: z.string(), group_name: z.string(), snapshot_name: z.string() }),
  json: z.object({
    namespace: z
      .string()
      .meta({
        description:
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      })
      .exactOptional(),
    new_snap_name: z.string().meta({ description: 'New name for the snapshot' }).exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameHandler = defineHandler({
  param: z.object({ pool_name: z.string(), group_name: z.string(), snapshot_name: z.string() }),
  query: z.object({ namespace: z.string().exactOptional() }),
  response: z.object({}),
})

export const postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackHandler = defineHandler({
  param: z.object({ pool_name: z.string(), group_name: z.string(), snapshot_name: z.string() }),
  json: z.object({
    namespace: z
      .string()
      .meta({
        description:
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
      })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getApiBlockPoolPoolNameNamespaceHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  response: z.object({}),
})

export const postApiBlockPoolPoolNameNamespaceHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  json: z.object({ namespace: z.string() }),
  response: z.object({}),
})

export const deleteApiBlockPoolPoolNameNamespaceNamespaceHandler = defineHandler({
  param: z.object({ pool_name: z.string(), namespace: z.string() }),
  response: z.object({}),
})

export const getApiCephfsHandler = defineHandler({ response: z.object({}) })

export const postApiCephfsHandler = defineHandler({
  json: z.object({
    data_pool: z.string().exactOptional(),
    metadata_pool: z.string().exactOptional(),
    name: z.string(),
    service_spec: z.string(),
  }),
  response: z.object({}),
})

export const putApiCephfsAuthHandler = defineHandler({
  json: z.object({
    caps: z.string().meta({ description: 'Path and given capabilities' }),
    client_id: z.string().meta({ description: 'Cephx user ID' }),
    fs_name: z.string().meta({ description: 'File system name' }),
    root_squash: z.string().meta({ description: 'File System Identifier' }),
  }),
  response: z.object({}),
})

export const postApiCephfsMirrorHandler = defineHandler({
  json: z.object({
    fs_name: z.string().meta({ description: 'File system name' }),
    token: z.string().meta({ description: 'Bootstrap token' }),
  }),
  response: z.object({}),
})

export const getApiCephfsMirrorDaemonStatusHandler = defineHandler({
  response: z.array(
    z.object({
      daemon_id: z.int().meta({ description: 'Daemon ID' }).exactOptional(),
      filesystems: z
        .array(
          z.object({
            directory_count: z.int().meta({ description: 'Directory count' }),
            filesystem_id: z.int().meta({ description: 'Filesystem ID' }),
            name: z.string().meta({ description: 'Filesystem name' }),
            peers: z
              .array(
                z.object({
                  remote: z
                    .object({
                      client_name: z.string().meta({ description: 'Ceph client name' }),
                      cluster_name: z.string().meta({ description: 'Remote site name' }),
                      fs_name: z.string().meta({ description: 'Remote filesystem name' }),
                    })
                    .meta({ description: 'Remote peer information' }),
                  stats: z
                    .object({
                      failure_count: z.int().meta({ description: 'Number of sync failures' }),
                      recovery_count: z.int().meta({ description: 'Number of peer recoveries' }),
                    })
                    .meta({ description: 'Peer statistics' }),
                  uuid: z.string().meta({ description: 'Peer UUID' }),
                }),
              )
              .meta({ description: 'List of peer objects' }),
          }),
        )
        .meta({ description: 'List of filesystems on daemon' })
        .exactOptional(),
    }),
  ),
})

export const postApiCephfsMirrorDirectoryHandler = defineHandler({
  json: z.object({
    fs_name: z.string().meta({ description: 'File system name' }),
    path: z.string().meta({ description: 'Directory path to mirror' }),
  }),
  response: z.object({}),
})

export const deleteApiCephfsMirrorDirectoryHandler = defineHandler({
  query: z.object({ fs_name: z.string(), path: z.string() }),
  response: z.object({}),
})

export const getApiCephfsMirrorDirectoryFsNameHandler = defineHandler({
  param: z.object({ fs_name: z.string() }),
  response: z.object({}),
})

export const postApiCephfsMirrorDisableHandler = defineHandler({
  json: z.object({ fs_name: z.string().meta({ description: 'File system name' }) }),
  response: z.object({}),
})

export const postApiCephfsMirrorEnableHandler = defineHandler({
  json: z.object({ fs_name: z.string().meta({ description: 'File system name' }) }),
  response: z.object({}),
})

export const postApiCephfsMirrorTokenHandler = defineHandler({
  json: z.object({
    client_name: z.string().meta({ description: "Client entity's name" }),
    fs_name: z.string().meta({ description: 'File system name' }),
    site_name: z.string().meta({ description: 'Site name' }),
  }),
  response: z.object({}),
})

export const getApiCephfsMirrorFsNameHandler = defineHandler({
  param: z.object({ fs_name: z.string() }),
  response: z.array(
    z.object({
      uuid: z
        .object({
          client_name: z.string().meta({ description: 'Ceph client name' }),
          fs_name: z.string().meta({ description: 'File system name' }),
          site_name: z.string().meta({ description: 'Remote site name' }),
        })
        .meta({ description: 'Peer ID' })
        .exactOptional(),
    }),
  ),
})

export const getApiCephfsMirrorFsNameCheckpointHandler = defineHandler({
  param: z.object({ fs_name: z.string() }),
  query: z.object({ path: z.string() }),
  response: z.object({
    checkpoints: z
      .array(
        z.object({
          created_at: z.string().meta({ description: 'Checkpoint creation time' }),
          error_msg: z.string().meta({ description: 'Checkpoint error message' }),
          snap_id: z.int().meta({ description: 'Snapshot ID' }),
          snap_name: z.string().meta({ description: 'Snapshot name' }),
          status: z.string().meta({ description: 'Checkpoint status' }),
          updated_at: z.string().meta({ description: 'Checkpoint last update time' }),
        }),
      )
      .meta({ description: 'Checkpoints for the directory' }),
    dir_root: z.string().meta({ description: 'Mirrored directory path' }),
  }),
})

export const postApiCephfsMirrorFsNameCheckpointHandler = defineHandler({
  param: z.object({ fs_name: z.string() }),
  json: z.object({
    path: z.string().meta({ description: 'Mirrored directory path' }),
    snap_name: z.string().meta({ description: 'Snapshot name' }),
  }),
  response: z.object({}),
})

export const deleteApiCephfsMirrorFsNameCheckpointHandler = defineHandler({
  param: z.object({ fs_name: z.string() }),
  query: z.object({ path: z.string(), snap_name: z.string() }),
  response: z.object({}),
})

export const postApiCephfsMirrorFsNameCheckpointNowHandler = defineHandler({
  param: z.object({ fs_name: z.string() }),
  json: z.object({ path: z.string().meta({ description: 'Mirrored directory path' }) }),
  response: z.object({}),
})

export const getApiCephfsMirrorFsNameStatusHandler = defineHandler({
  param: z.object({ fs_name: z.string() }),
  query: z.object({ path: z.string().exactOptional(), peer_id: z.string().exactOptional() }),
  response: z.object({
    metrics: z
      .object({
        '/dir_path': z
          .object({
            peer: z
              .object({
                peer_uuid: z
                  .object({
                    current_syncing_snap: z
                      .object({
                        avg_read_throughput_bytes: z
                          .string()
                          .meta({ description: 'Average read throughput' }),
                        avg_write_throughput_bytes: z
                          .string()
                          .meta({ description: 'Average write throughput' }),
                        bytes: z
                          .object({
                            sync_bytes: z.string().meta({ description: 'Bytes synced so far' }),
                            sync_percent: z
                              .string()
                              .meta({ description: 'Sync completion percentage' }),
                            total_bytes: z.string().meta({ description: 'Total bytes to sync' }),
                          })
                          .meta({ description: 'Byte sync progress' }),
                        crawl: z
                          .object({
                            duration: z.string().meta({ description: 'Phase duration' }),
                            state: z
                              .string()
                              .meta({
                                description: 'Phase state, e.g. completed, in-progress, or waiting',
                              }),
                          })
                          .meta({ description: 'Directory crawl progress' }),
                        datasync_queue_wait: z
                          .object({
                            duration: z.string().meta({ description: 'Phase duration' }),
                            state: z
                              .string()
                              .meta({
                                description: 'Phase state, e.g. completed, in-progress, or waiting',
                              }),
                          })
                          .meta({ description: 'Data sync queue wait progress' }),
                        eta: z
                          .string()
                          .meta({ description: 'Estimated time remaining for the current sync' }),
                        files: z
                          .object({
                            sync_files: z.string().meta({ description: 'Files synced so far' }),
                            sync_percent: z
                              .string()
                              .meta({ description: 'Sync completion percentage' }),
                            total_files: z.string().meta({ description: 'Total files to sync' }),
                          })
                          .meta({ description: 'File sync progress' }),
                        id: z.int().meta({ description: 'Snapshot ID' }),
                        name: z.string().meta({ description: 'Snapshot name' }),
                        'sync-mode': z
                          .string()
                          .meta({ description: 'Snapshot sync mode: full or delta' }),
                      })
                      .meta({ description: 'Snapshot currently being synchronized' }),
                    failure_reason: z
                      .string()
                      .meta({ description: 'Last sync failure reason when state is failed' }),
                    last_synced_snap: z
                      .object({
                        crawl_duration: z
                          .string()
                          .meta({ description: 'Time taken to scan directory' }),
                        datasync_queue_wait_duration: z
                          .string()
                          .meta({ description: 'Time in data sync queue' }),
                        id: z.int().meta({ description: 'Snapshot ID' }),
                        name: z.string().meta({ description: 'Snapshot name' }),
                        sync_bytes: z
                          .string()
                          .meta({ description: 'Bytes synced for the snapshot' }),
                        sync_duration: z.string().meta({ description: 'Snapshot sync duration' }),
                        sync_files: z
                          .int()
                          .meta({ description: 'Number of files synced for the snapshot' }),
                        sync_time_stamp: z
                          .string()
                          .meta({ description: 'Wall-clock time when the snapshot sync finished' }),
                      })
                      .meta({ description: 'Last successfully synchronized snapshot' }),
                    metrics_updated_at: z
                      .number()
                      .meta({ description: 'Wall-clock time when metrics were last updated' }),
                    snaps_deleted: z
                      .int()
                      .meta({ description: 'Total number of snapshots deleted on the peer' }),
                    snaps_renamed: z
                      .int()
                      .meta({ description: 'Total number of snapshots renamed on the peer' }),
                    snaps_synced: z
                      .int()
                      .meta({ description: 'Total number of snapshots synchronized' }),
                    state: z
                      .string()
                      .meta({ description: 'Mirror sync state: idle, syncing, stale, or failed' }),
                  })
                  .meta({ description: 'Sync statistics keyed by peer UUID' }),
              })
              .meta({ description: 'Peer sync statistics for the mirrored directory' }),
          })
          .meta({ description: 'Mirror directory metrics keyed by absolute path' }),
      })
      .meta({ description: 'Snapshot mirror sync metrics grouped by mirrored directory path' }),
  }),
})

export const deleteApiCephfsMirrorFsNamePeerUuidHandler = defineHandler({
  param: z.object({ fs_name: z.string(), peer_uuid: z.string() }),
  response: z.object({}),
})

export const deleteApiCephfsRemoveNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({}),
})

export const putApiCephfsRenameHandler = defineHandler({
  json: z.object({
    name: z.string().meta({ description: 'Existing FS Name' }),
    new_name: z.string().meta({ description: 'New FS Name' }),
  }),
  response: z.object({}),
})

export const postApiCephfsSnapshotScheduleHandler = defineHandler({
  json: z.object({
    fs: z.string(),
    group: z.string().exactOptional(),
    path: z.string(),
    retention_policy: z.string().exactOptional(),
    snap_schedule: z.string(),
    start: z.string(),
    subvol: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiCephfsSnapshotScheduleFsHandler = defineHandler({
  param: z.object({ fs: z.string() }),
  query: z.object({ path: z.string().exactOptional(), recursive: z.stringbool().exactOptional() }),
  response: z.object({}),
})

export const putApiCephfsSnapshotScheduleFsPathHandler = defineHandler({
  param: z.object({ fs: z.string(), path: z.string() }),
  json: z.object({
    group: z.string().exactOptional(),
    retention_to_add: z.string().exactOptional(),
    retention_to_remove: z.string().exactOptional(),
    subvol: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const postApiCephfsSnapshotScheduleFsPathActivateHandler = defineHandler({
  param: z.object({ fs: z.string(), path: z.string() }),
  json: z.object({
    group: z.string().exactOptional(),
    schedule: z.string(),
    start: z.string(),
    subvol: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const postApiCephfsSnapshotScheduleFsPathDeactivateHandler = defineHandler({
  param: z.object({ fs: z.string(), path: z.string() }),
  json: z.object({
    group: z.string().exactOptional(),
    schedule: z.string(),
    start: z.string(),
    subvol: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotHandler = defineHandler({
  param: z.object({ fs: z.string(), path: z.string() }),
  query: z.object({
    schedule: z.string(),
    start: z.string(),
    retention_policy: z.string().exactOptional(),
    subvol: z.string().exactOptional(),
    group: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const postApiCephfsSubvolumeHandler = defineHandler({
  json: z.object({ subvol_name: z.string(), vol_name: z.string() }),
  response: z.object({}),
})

export const postApiCephfsSubvolumeGroupHandler = defineHandler({
  json: z.object({ group_name: z.string(), vol_name: z.string() }),
  response: z.object({}),
})

export const getApiCephfsSubvolumeGroupVolNameHandler = defineHandler({
  param: z.object({ vol_name: z.string() }),
  query: z.object({ info: z.stringbool().exactOptional() }),
  response: z.object({}),
})

export const putApiCephfsSubvolumeGroupVolNameHandler = defineHandler({
  param: z.object({ vol_name: z.string() }),
  json: z.object({ group_name: z.string(), size: z.int() }),
  response: z.object({}),
})

export const deleteApiCephfsSubvolumeGroupVolNameHandler = defineHandler({
  param: z.object({ vol_name: z.string() }),
  query: z.object({ group_name: z.string() }),
  response: z.object({}),
})

export const getApiCephfsSubvolumeGroupVolNameInfoHandler = defineHandler({
  param: z.object({ vol_name: z.string() }),
  query: z.object({ group_name: z.string() }),
  response: z.object({}),
})

export const postApiCephfsSubvolumeSnapshotHandler = defineHandler({
  json: z.object({
    group_name: z.string().default('').exactOptional(),
    snap_name: z.string(),
    subvol_name: z.string(),
    vol_name: z.string(),
  }),
  response: z.object({}),
})

export const postApiCephfsSubvolumeSnapshotCloneHandler = defineHandler({
  json: z.object({
    clone_name: z.string(),
    group_name: z.string().default('').exactOptional(),
    snap_name: z.string(),
    subvol_name: z.string(),
    target_group_name: z.string().default('').exactOptional(),
    vol_name: z.string(),
  }),
  response: z.object({}),
})

export const getApiCephfsSubvolumeSnapshotVolNameSubvolNameHandler = defineHandler({
  param: z.object({ vol_name: z.string(), subvol_name: z.string() }),
  query: z.object({ group_name: z.string().exactOptional(), info: z.stringbool().exactOptional() }),
  response: z.object({}),
})

export const deleteApiCephfsSubvolumeSnapshotVolNameSubvolNameHandler = defineHandler({
  param: z.object({ vol_name: z.string(), subvol_name: z.string() }),
  query: z.object({
    snap_name: z.string(),
    group_name: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoHandler = defineHandler({
  param: z.object({ vol_name: z.string(), subvol_name: z.string() }),
  query: z.object({ snap_name: z.string(), group_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const getApiCephfsSubvolumeVolNameHandler = defineHandler({
  param: z.object({ vol_name: z.string() }),
  query: z.object({ group_name: z.string().exactOptional(), info: z.stringbool().exactOptional() }),
  response: z.object({}),
})

export const putApiCephfsSubvolumeVolNameHandler = defineHandler({
  param: z.object({ vol_name: z.string() }),
  json: z.object({
    group_name: z.string().default('').exactOptional(),
    size: z.int(),
    subvol_name: z.string(),
  }),
  response: z.object({}),
})

export const deleteApiCephfsSubvolumeVolNameHandler = defineHandler({
  param: z.object({ vol_name: z.string() }),
  query: z.object({
    subvol_name: z.string(),
    group_name: z.string().exactOptional(),
    retain_snapshots: z.stringbool().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiCephfsSubvolumeVolNameExistsHandler = defineHandler({
  param: z.object({ vol_name: z.string() }),
  query: z.object({ group_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const getApiCephfsSubvolumeVolNameInfoHandler = defineHandler({
  param: z.object({ vol_name: z.string() }),
  query: z.object({ subvol_name: z.string(), group_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const getApiCephfsSubvolumeVolNameSnapshotVisibilityHandler = defineHandler({
  param: z.object({ vol_name: z.string() }),
  query: z.object({ subvol_name: z.string(), group_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const putApiCephfsSubvolumeVolNameSnapshotVisibilityHandler = defineHandler({
  param: z.object({ vol_name: z.string() }),
  json: z.object({
    group_name: z.string().default('').exactOptional(),
    subvol_name: z.string(),
    value: z.string(),
  }),
  response: z.object({}),
})

export const getApiCephfsFsIdHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  response: z.object({}),
})

export const deleteApiCephfsFsIdClientClientIdHandler = defineHandler({
  param: z.object({ fs_id: z.string(), client_id: z.string() }),
  response: z.object({}),
})

export const getApiCephfsFsIdClientsHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  response: z.object({}),
})

export const getApiCephfsFsIdGetRootDirectoryHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  response: z.object({}),
})

export const getApiCephfsFsIdLsDirHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  query: z.object({
    path: z.string().exactOptional(),
    depth: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getApiCephfsFsIdMdsCountersHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  query: z.object({
    counters: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getApiCephfsFsIdQuotaHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  query: z.object({ path: z.string() }),
  response: z.object({
    max_bytes: z.int().meta({ description: '' }),
    max_files: z.int().meta({ description: '' }),
  }),
})

export const putApiCephfsFsIdQuotaHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  json: z.object({
    max_bytes: z.string().exactOptional(),
    max_files: z.string().exactOptional(),
    path: z.string(),
  }),
  response: z.object({}),
})

export const putApiCephfsFsIdRenamePathHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  json: z.object({ dst_path: z.string(), src_path: z.string() }),
  response: z.object({}),
})

export const postApiCephfsFsIdSnapshotHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  json: z.object({ name: z.string().exactOptional(), path: z.string() }),
  response: z.object({}),
})

export const deleteApiCephfsFsIdSnapshotHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  query: z.object({ path: z.string(), name: z.string() }),
  response: z.object({}),
})

export const getApiCephfsFsIdStatfsHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  query: z.object({ path: z.string() }),
  response: z.object({
    bytes: z.int().meta({ description: '' }),
    files: z.int().meta({ description: '' }),
    subdirs: z.int().meta({ description: '' }),
  }),
})

export const postApiCephfsFsIdTreeHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  json: z.object({ path: z.string() }),
  response: z.object({}),
})

export const deleteApiCephfsFsIdTreeHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  query: z.object({ path: z.string() }),
  response: z.object({}),
})

export const deleteApiCephfsFsIdUnlinkHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  query: z.object({ path: z.string() }),
  response: z.object({}),
})

export const postApiCephfsFsIdWriteToFileHandler = defineHandler({
  param: z.object({ fs_id: z.string() }),
  json: z.object({ buf: z.string(), path: z.string() }),
  response: z.object({}),
})

export const getApiClusterHandler = defineHandler({ response: z.object({}) })

export const putApiClusterHandler = defineHandler({
  json: z.object({ status: z.string().meta({ description: 'Cluster Status' }) }),
  response: z.object({}),
})

export const getApiClusterUpgradeHandler = defineHandler({
  query: z.object({
    tags: z.stringbool().exactOptional(),
    image: z.string().exactOptional(),
    show_all_versions: z.stringbool().exactOptional(),
  }),
  response: z.object({}),
})

export const putApiClusterUpgradePauseHandler = defineHandler({ response: z.object({}) })

export const putApiClusterUpgradeResumeHandler = defineHandler({ response: z.object({}) })

export const postApiClusterUpgradeStartHandler = defineHandler({
  json: z.object({
    daemon_types: z.string().exactOptional(),
    host_placement: z.string().exactOptional(),
    image: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    services: z.string().exactOptional(),
    version: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiClusterUpgradeStatusHandler = defineHandler({ response: z.object({}) })

export const putApiClusterUpgradeStopHandler = defineHandler({ response: z.object({}) })

export const getApiClusterUserHandler = defineHandler({ response: z.object({}) })

export const putApiClusterUserHandler = defineHandler({
  json: z.object({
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
  response: z.object({}),
})

export const postApiClusterUserHandler = defineHandler({
  json: z.object({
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
  response: z.object({}),
})

export const postApiClusterUserExportHandler = defineHandler({
  json: z.object({
    entities: z.array(z.string()).meta({ description: 'List of entities to export' }),
  }),
  response: z.object({}),
})

export const deleteApiClusterUserUserEntitiesHandler = defineHandler({
  param: z.object({ user_entities: z.string() }),
  response: z.object({}),
})

export const getApiClusterConfHandler = defineHandler({ response: z.object({}) })

export const putApiClusterConfHandler = defineHandler({
  json: z.object({ options: z.string() }),
  response: z.object({}),
})

export const postApiClusterConfHandler = defineHandler({
  json: z.object({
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
  response: z.object({}),
})

export const getApiClusterConfFilterHandler = defineHandler({
  query: z.object({ names: z.string().exactOptional() }),
  response: z.array(
    z.object({
      can_update_at_runtime: z
        .boolean()
        .meta({ description: 'Check if can update at runtime' })
        .exactOptional(),
      daemon_default: z
        .string()
        .meta({ description: 'Daemon specific default value' })
        .exactOptional(),
      default: z
        .string()
        .meta({ description: 'Default value for the config option' })
        .exactOptional(),
      desc: z.string().meta({ description: 'Description of the configuration' }).exactOptional(),
      enum_values: z
        .array(z.string())
        .meta({ description: 'List of enums allowed' })
        .exactOptional(),
      flags: z.array(z.string()).meta({ description: 'List of flags associated' }).exactOptional(),
      level: z.string().meta({ description: 'Config option level' }).exactOptional(),
      long_desc: z.string().meta({ description: 'Elaborated description' }).exactOptional(),
      max: z.string().meta({ description: 'Maximum value' }).exactOptional(),
      min: z.string().meta({ description: 'Minimum value' }).exactOptional(),
      name: z.string().meta({ description: 'Name of the config option' }).exactOptional(),
      see_also: z.array(z.string()).meta({ description: 'Related config options' }).exactOptional(),
      services: z
        .array(z.string())
        .meta({ description: 'Services associated with the config option' })
        .exactOptional(),
      tags: z
        .array(z.string())
        .meta({ description: 'Tags associated with the cluster' })
        .exactOptional(),
      type: z.string().meta({ description: 'Config option type' }).exactOptional(),
    }),
  ),
})

export const getApiClusterConfNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({}),
})

export const deleteApiClusterConfNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ section: z.string() }),
  response: z.object({}),
})

export const getApiCrushRuleHandler = defineHandler({
  response: z.object({
    max_size: z.int().meta({ description: 'Maximum size of Rule' }),
    min_size: z.int().meta({ description: 'Minimum size of Rule' }),
    rule_id: z.int().meta({ description: 'Rule ID' }),
    rule_name: z.string().meta({ description: 'Rule Name' }),
    ruleset: z.int().meta({ description: 'RuleSet related to the rule' }),
    steps: z.array(z.object({})).meta({ description: 'Steps included in the rule' }),
    type: z.int().meta({ description: 'Type of Rule' }),
  }),
})

export const postApiCrushRuleHandler = defineHandler({
  json: z.object({
    device_class: z.string().exactOptional(),
    failure_domain: z.string(),
    name: z.string(),
    pool_type: z.string().default('replication').exactOptional(),
    profile: z.string().exactOptional(),
    root: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiCrushRuleNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({}),
})

export const deleteApiCrushRuleNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({}),
})

export const getApiDaemonHandler = defineHandler({
  query: z.object({ daemon_types: z.string().exactOptional() }),
  response: z.object({}),
})

export const putApiDaemonDaemonNameHandler = defineHandler({
  param: z.object({ daemon_name: z.string() }),
  json: z.object({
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
  response: z.object({}),
})

export const getApiErasureCodeProfileHandler = defineHandler({
  response: z.array(
    z.object({
      'crush-failure-domain': z.string().meta({ description: '' }).exactOptional(),
      k: z.int().meta({ description: 'Number of data chunks' }).exactOptional(),
      m: z.int().meta({ description: 'Number of coding chunks' }).exactOptional(),
      name: z.string().meta({ description: 'Name of the profile' }).exactOptional(),
      plugin: z.string().meta({ description: 'Plugin Info' }).exactOptional(),
      technique: z.string().meta({ description: '' }).exactOptional(),
    }),
  ),
})

export const postApiErasureCodeProfileHandler = defineHandler({
  json: z.object({ name: z.string() }),
  response: z.object({}),
})

export const getApiErasureCodeProfileNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({}),
})

export const deleteApiErasureCodeProfileNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({}),
})

export const getApiFeatureTogglesHandler = defineHandler({
  response: z.object({
    cephfs: z.boolean().meta({ description: '' }),
    iscsi: z.boolean().meta({ description: '' }),
    mirroring: z.boolean().meta({ description: '' }),
    nfs: z.boolean().meta({ description: '' }),
    rbd: z.boolean().meta({ description: '' }),
    rgw: z.boolean().meta({ description: '' }),
  }),
})

export const getApiFeedbackHandler = defineHandler({ response: z.object({}) })

export const postApiFeedbackHandler = defineHandler({
  json: z.object({
    api_key: z.string().exactOptional(),
    description: z.string(),
    project: z.string(),
    subject: z.string(),
    tracker: z.string(),
  }),
  response: z.object({}),
})

export const getApiFeedbackApiKeyHandler = defineHandler({ response: z.object({}) })

export const postApiFeedbackApiKeyHandler = defineHandler({
  json: z.object({ api_key: z.string() }),
  response: z.object({}),
})

export const deleteApiFeedbackApiKeyHandler = defineHandler({ response: z.object({}) })

export const postApiGrafanaDashboardsHandler = defineHandler({ response: z.object({}) })

export const getApiGrafanaUrlHandler = defineHandler({
  response: z.object({ instance: z.string().meta({ description: 'grafana instance' }) }),
})

export const getApiGrafanaValidationParamsHandler = defineHandler({
  param: z.object({ params: z.string() }),
  response: z.object({}),
})

export const getApiHardwareCompressionHandler = defineHandler({ response: z.object({}) })

export const getApiHardwareHostsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.array(
    z.object({
      compression: z
        .object({
          compression_ratio: z.number().meta({ description: 'Logical / physical bytes used' }),
          efficiency_percent: z.number().meta({ description: 'Space saved, in percent' }),
          fcm_drive_count: z.int().meta({ description: 'Number of FCM drives' }),
          log_util_percent: z.number().meta({ description: 'Logical space used, in percent' }),
          phy_util_percent: z.number().meta({ description: 'Physical space used, in percent' }),
          savings_bytes: z.int().meta({ description: 'Logical minus physical bytes used' }),
        })
        .meta({
          description:
            'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
        })
        .exactOptional(),
      firmware: z
        .array(z.object({}))
        .meta({ description: 'Installed firmware: name -> version' })
        .exactOptional(),
      health: z
        .string()
        .meta({ description: 'Worst health of the categories that have components' })
        .exactOptional(),
      hostname: z.string().meta({ description: 'Host name' }).exactOptional(),
      sn: z.string().meta({ description: 'Serial number' }).exactOptional(),
      status: z
        .object({
          fans: z
            .object({
              components: z
                .array(
                  z.object({
                    chassis_id: z.string().meta({ description: 'Chassis id' }),
                    health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                    id: z.string().meta({ description: 'Component id' }),
                    state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                )
                .meta({
                  description: 'Components; each also carries the fields its category reports',
                }),
              critical: z.int().meta({ description: 'Components with health Critical' }),
              health: z
                .string()
                .meta({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
              ok: z.int().meta({ description: 'Components with health OK' }),
              total: z.int().meta({ description: 'Number of components' }),
              unknown: z.int().meta({ description: 'Components whose health is not reported' }),
              warning: z.int().meta({ description: 'Components with health Warning' }),
            })
            .meta({ description: 'fans components' }),
          memory: z
            .object({
              components: z
                .array(
                  z.object({
                    chassis_id: z.string().meta({ description: 'Chassis id' }),
                    health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                    id: z.string().meta({ description: 'Component id' }),
                    state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                )
                .meta({
                  description: 'Components; each also carries the fields its category reports',
                }),
              critical: z.int().meta({ description: 'Components with health Critical' }),
              health: z
                .string()
                .meta({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
              ok: z.int().meta({ description: 'Components with health OK' }),
              total: z.int().meta({ description: 'Number of components' }),
              unknown: z.int().meta({ description: 'Components whose health is not reported' }),
              warning: z.int().meta({ description: 'Components with health Warning' }),
            })
            .meta({ description: 'memory components' }),
          network: z
            .object({
              components: z
                .array(
                  z.object({
                    chassis_id: z.string().meta({ description: 'Chassis id' }),
                    health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                    id: z.string().meta({ description: 'Component id' }),
                    state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                )
                .meta({
                  description: 'Components; each also carries the fields its category reports',
                }),
              critical: z.int().meta({ description: 'Components with health Critical' }),
              health: z
                .string()
                .meta({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
              ok: z.int().meta({ description: 'Components with health OK' }),
              total: z.int().meta({ description: 'Number of components' }),
              unknown: z.int().meta({ description: 'Components whose health is not reported' }),
              warning: z.int().meta({ description: 'Components with health Warning' }),
            })
            .meta({ description: 'network components' }),
          power: z
            .object({
              components: z
                .array(
                  z.object({
                    chassis_id: z.string().meta({ description: 'Chassis id' }),
                    health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                    id: z.string().meta({ description: 'Component id' }),
                    state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                )
                .meta({
                  description: 'Components; each also carries the fields its category reports',
                }),
              critical: z.int().meta({ description: 'Components with health Critical' }),
              health: z
                .string()
                .meta({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
              ok: z.int().meta({ description: 'Components with health OK' }),
              total: z.int().meta({ description: 'Number of components' }),
              unknown: z.int().meta({ description: 'Components whose health is not reported' }),
              warning: z.int().meta({ description: 'Components with health Warning' }),
            })
            .meta({ description: 'power components' }),
          processors: z
            .object({
              components: z
                .array(
                  z.object({
                    chassis_id: z.string().meta({ description: 'Chassis id' }),
                    health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                    id: z.string().meta({ description: 'Component id' }),
                    state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                )
                .meta({
                  description: 'Components; each also carries the fields its category reports',
                }),
              critical: z.int().meta({ description: 'Components with health Critical' }),
              health: z
                .string()
                .meta({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
              ok: z.int().meta({ description: 'Components with health OK' }),
              total: z.int().meta({ description: 'Number of components' }),
              unknown: z.int().meta({ description: 'Components whose health is not reported' }),
              warning: z.int().meta({ description: 'Components with health Warning' }),
            })
            .meta({ description: 'processors components' }),
          storage: z
            .object({
              components: z
                .array(
                  z.object({
                    chassis_id: z.string().meta({ description: 'Chassis id' }),
                    health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                    id: z.string().meta({ description: 'Component id' }),
                    state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                )
                .meta({
                  description: 'Components; each also carries the fields its category reports',
                }),
              critical: z.int().meta({ description: 'Components with health Critical' }),
              health: z
                .string()
                .meta({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
              ok: z.int().meta({ description: 'Components with health OK' }),
              total: z.int().meta({ description: 'Number of components' }),
              unknown: z.int().meta({ description: 'Components whose health is not reported' }),
              warning: z.int().meta({ description: 'Components with health Warning' }),
            })
            .meta({ description: 'storage components' }),
          temperatures: z
            .object({
              components: z
                .array(
                  z.object({
                    chassis_id: z.string().meta({ description: 'Chassis id' }),
                    health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                    id: z.string().meta({ description: 'Component id' }),
                    state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                  }),
                )
                .meta({
                  description: 'Components; each also carries the fields its category reports',
                }),
              critical: z.int().meta({ description: 'Components with health Critical' }),
              health: z
                .string()
                .meta({
                  description: 'Worst health of the components: OK, Unknown, Warning or Critical',
                }),
              ok: z.int().meta({ description: 'Components with health OK' }),
              total: z.int().meta({ description: 'Number of components' }),
              unknown: z.int().meta({ description: 'Components whose health is not reported' }),
              warning: z.int().meta({ description: 'Components with health Warning' }),
            })
            .meta({ description: 'temperatures components' }),
        })
        .meta({ description: 'Hardware per category' })
        .exactOptional(),
    }),
  ),
})

export const getApiHardwareHostsHostnameHandler = defineHandler({
  param: z.object({ hostname: z.string() }),
  response: z.object({
    compression: z
      .object({
        compression_ratio: z.number().meta({ description: 'Logical / physical bytes used' }),
        efficiency_percent: z.number().meta({ description: 'Space saved, in percent' }),
        fcm_drive_count: z.int().meta({ description: 'Number of FCM drives' }),
        log_util_percent: z.number().meta({ description: 'Logical space used, in percent' }),
        phy_util_percent: z.number().meta({ description: 'Physical space used, in percent' }),
        savings_bytes: z.int().meta({ description: 'Logical minus physical bytes used' }),
      })
      .meta({
        description:
          'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
      }),
    firmware: z.array(z.object({})).meta({ description: 'Installed firmware: name -> version' }),
    health: z.string().meta({ description: 'Worst health of the categories that have components' }),
    hostname: z.string().meta({ description: 'Host name' }),
    sn: z.string().meta({ description: 'Serial number' }),
    status: z
      .object({
        fans: z
          .object({
            components: z
              .array(
                z.object({
                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                  health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                  id: z.string().meta({ description: 'Component id' }),
                  state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                }),
              )
              .meta({
                description: 'Components; each also carries the fields its category reports',
              }),
            critical: z.int().meta({ description: 'Components with health Critical' }),
            health: z
              .string()
              .meta({
                description: 'Worst health of the components: OK, Unknown, Warning or Critical',
              }),
            ok: z.int().meta({ description: 'Components with health OK' }),
            total: z.int().meta({ description: 'Number of components' }),
            unknown: z.int().meta({ description: 'Components whose health is not reported' }),
            warning: z.int().meta({ description: 'Components with health Warning' }),
          })
          .meta({ description: 'fans components' }),
        memory: z
          .object({
            components: z
              .array(
                z.object({
                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                  health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                  id: z.string().meta({ description: 'Component id' }),
                  state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                }),
              )
              .meta({
                description: 'Components; each also carries the fields its category reports',
              }),
            critical: z.int().meta({ description: 'Components with health Critical' }),
            health: z
              .string()
              .meta({
                description: 'Worst health of the components: OK, Unknown, Warning or Critical',
              }),
            ok: z.int().meta({ description: 'Components with health OK' }),
            total: z.int().meta({ description: 'Number of components' }),
            unknown: z.int().meta({ description: 'Components whose health is not reported' }),
            warning: z.int().meta({ description: 'Components with health Warning' }),
          })
          .meta({ description: 'memory components' }),
        network: z
          .object({
            components: z
              .array(
                z.object({
                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                  health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                  id: z.string().meta({ description: 'Component id' }),
                  state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                }),
              )
              .meta({
                description: 'Components; each also carries the fields its category reports',
              }),
            critical: z.int().meta({ description: 'Components with health Critical' }),
            health: z
              .string()
              .meta({
                description: 'Worst health of the components: OK, Unknown, Warning or Critical',
              }),
            ok: z.int().meta({ description: 'Components with health OK' }),
            total: z.int().meta({ description: 'Number of components' }),
            unknown: z.int().meta({ description: 'Components whose health is not reported' }),
            warning: z.int().meta({ description: 'Components with health Warning' }),
          })
          .meta({ description: 'network components' }),
        power: z
          .object({
            components: z
              .array(
                z.object({
                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                  health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                  id: z.string().meta({ description: 'Component id' }),
                  state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                }),
              )
              .meta({
                description: 'Components; each also carries the fields its category reports',
              }),
            critical: z.int().meta({ description: 'Components with health Critical' }),
            health: z
              .string()
              .meta({
                description: 'Worst health of the components: OK, Unknown, Warning or Critical',
              }),
            ok: z.int().meta({ description: 'Components with health OK' }),
            total: z.int().meta({ description: 'Number of components' }),
            unknown: z.int().meta({ description: 'Components whose health is not reported' }),
            warning: z.int().meta({ description: 'Components with health Warning' }),
          })
          .meta({ description: 'power components' }),
        processors: z
          .object({
            components: z
              .array(
                z.object({
                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                  health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                  id: z.string().meta({ description: 'Component id' }),
                  state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                }),
              )
              .meta({
                description: 'Components; each also carries the fields its category reports',
              }),
            critical: z.int().meta({ description: 'Components with health Critical' }),
            health: z
              .string()
              .meta({
                description: 'Worst health of the components: OK, Unknown, Warning or Critical',
              }),
            ok: z.int().meta({ description: 'Components with health OK' }),
            total: z.int().meta({ description: 'Number of components' }),
            unknown: z.int().meta({ description: 'Components whose health is not reported' }),
            warning: z.int().meta({ description: 'Components with health Warning' }),
          })
          .meta({ description: 'processors components' }),
        storage: z
          .object({
            components: z
              .array(
                z.object({
                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                  health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                  id: z.string().meta({ description: 'Component id' }),
                  state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                }),
              )
              .meta({
                description: 'Components; each also carries the fields its category reports',
              }),
            critical: z.int().meta({ description: 'Components with health Critical' }),
            health: z
              .string()
              .meta({
                description: 'Worst health of the components: OK, Unknown, Warning or Critical',
              }),
            ok: z.int().meta({ description: 'Components with health OK' }),
            total: z.int().meta({ description: 'Number of components' }),
            unknown: z.int().meta({ description: 'Components whose health is not reported' }),
            warning: z.int().meta({ description: 'Components with health Warning' }),
          })
          .meta({ description: 'storage components' }),
        temperatures: z
          .object({
            components: z
              .array(
                z.object({
                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                  health: z.string().meta({ description: 'OK, Unknown, Warning or Critical' }),
                  id: z.string().meta({ description: 'Component id' }),
                  state: z.string().meta({ description: 'Redfish state, e.g. Enabled' }),
                }),
              )
              .meta({
                description: 'Components; each also carries the fields its category reports',
              }),
            critical: z.int().meta({ description: 'Components with health Critical' }),
            health: z
              .string()
              .meta({
                description: 'Worst health of the components: OK, Unknown, Warning or Critical',
              }),
            ok: z.int().meta({ description: 'Components with health OK' }),
            total: z.int().meta({ description: 'Number of components' }),
            unknown: z.int().meta({ description: 'Components whose health is not reported' }),
            warning: z.int().meta({ description: 'Components with health Warning' }),
          })
          .meta({ description: 'temperatures components' }),
      })
      .meta({ description: 'Hardware per category' }),
  }),
})

export const getApiHardwareSummaryHandler = defineHandler({
  query: z.object({ categories: z.string().exactOptional(), hostname: z.string().exactOptional() }),
  response: z.object({}),
})

export const getApiHealthFullHandler = defineHandler({ response: z.object({}) })

export const getApiHealthGetClusterCapacityHandler = defineHandler({ response: z.object({}) })

export const getApiHealthGetClusterFsidHandler = defineHandler({ response: z.object({}) })

export const getApiHealthGetTelemetryStatusHandler = defineHandler({ response: z.object({}) })

export const getApiHealthMinimalHandler = defineHandler({
  response: z.object({
    client_perf: z
      .object({
        read_bytes_sec: z.int().meta({ description: '' }),
        read_op_per_sec: z.int().meta({ description: '' }),
        recovering_bytes_per_sec: z.int().meta({ description: '' }),
        write_bytes_sec: z.int().meta({ description: '' }),
        write_op_per_sec: z.int().meta({ description: '' }),
      })
      .meta({ description: '' }),
    df: z
      .object({
        stats: z
          .object({
            total_avail_bytes: z.int().meta({ description: '' }),
            total_bytes: z.int().meta({ description: '' }),
            total_used_raw_bytes: z.int().meta({ description: '' }),
          })
          .meta({ description: '' }),
      })
      .meta({ description: '' }),
    fs_map: z
      .object({
        filesystems: z
          .array(
            z.object({
              mdsmap: z
                .object({
                  balancer: z.string().meta({ description: '' }),
                  btime: z.string().meta({ description: '' }),
                  compat: z
                    .object({
                      compat: z.string().meta({ description: '' }),
                      incompat: z.string().meta({ description: '' }),
                      ro_compat: z.string().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  created: z.string().meta({ description: '' }),
                  damaged: z.array(z.int()).meta({ description: '' }),
                  data_pools: z.array(z.int()).meta({ description: '' }),
                  enabled: z.boolean().meta({ description: '' }),
                  epoch: z.int().meta({ description: '' }),
                  ever_allowed_features: z.int().meta({ description: '' }),
                  explicitly_allowed_features: z.int().meta({ description: '' }),
                  failed: z.array(z.int()).meta({ description: '' }),
                  flags: z.int().meta({ description: '' }),
                  fs_name: z.string().meta({ description: '' }),
                  in: z.array(z.int()).meta({ description: '' }),
                  info: z.string().meta({ description: '' }),
                  last_failure: z.int().meta({ description: '' }),
                  last_failure_osd_epoch: z.int().meta({ description: '' }),
                  max_file_size: z.int().meta({ description: '' }),
                  max_mds: z.int().meta({ description: '' }),
                  metadata_pool: z.int().meta({ description: '' }),
                  modified: z.string().meta({ description: '' }),
                  required_client_features: z.string().meta({ description: '' }),
                  root: z.int().meta({ description: '' }),
                  session_autoclose: z.int().meta({ description: '' }),
                  session_timeout: z.int().meta({ description: '' }),
                  standby_count_wanted: z.int().meta({ description: '' }),
                  stopped: z.array(z.int()).meta({ description: '' }),
                  tableserver: z.int().meta({ description: '' }),
                  up: z.string().meta({ description: '' }),
                })
                .meta({ description: '' }),
              standbys: z.string().meta({ description: '' }),
            }),
          )
          .meta({ description: '' }),
      })
      .meta({ description: '' }),
    health: z
      .object({
        checks: z.string().meta({ description: '' }),
        mutes: z.string().meta({ description: '' }),
        status: z.string().meta({ description: '' }),
      })
      .meta({ description: '' }),
    hosts: z.int().meta({ description: '' }),
    iscsi_daemons: z
      .object({ down: z.int().meta({ description: '' }), up: z.int().meta({ description: '' }) })
      .meta({ description: '' }),
    mgr_map: z
      .object({
        active_name: z.string().meta({ description: '' }),
        standbys: z.string().meta({ description: '' }),
      })
      .meta({ description: '' }),
    mon_status: z
      .object({
        monmap: z.object({ mons: z.string().meta({ description: '' }) }).meta({ description: '' }),
        quorum: z.array(z.int()).meta({ description: '' }),
      })
      .meta({ description: '' }),
    osd_map: z
      .object({
        osds: z
          .array(
            z.object({
              in: z.int().meta({ description: '' }),
              up: z.int().meta({ description: '' }),
            }),
          )
          .meta({ description: '' }),
      })
      .meta({ description: '' }),
    pg_info: z
      .object({
        object_stats: z
          .object({
            num_object_copies: z.int().meta({ description: '' }),
            num_objects: z.int().meta({ description: '' }),
            num_objects_degraded: z.int().meta({ description: '' }),
            num_objects_misplaced: z.int().meta({ description: '' }),
            num_objects_unfound: z.int().meta({ description: '' }),
          })
          .meta({ description: '' }),
        pgs_per_osd: z.int().meta({ description: '' }),
        statuses: z.string().meta({ description: '' }),
      })
      .meta({ description: '' }),
    pools: z.string().meta({ description: '' }),
    rgw: z.int().meta({ description: '' }),
    scrub_status: z.string().meta({ description: '' }),
  }),
})

export const getApiHealthSnapshotHandler = defineHandler({
  response: z.object({
    fsid: z.string().meta({ description: 'Cluster filesystem ID' }),
    fsmap: z
      .object({
        num_active: z.int().meta({ description: 'Number of active mds' }),
        num_standbys: z.int().meta({ description: 'Standby MDS count' }),
      })
      .meta({ description: 'Filesystem map details' }),
    health: z
      .object({
        checks: z
          .object({
            '<check_name>': z
              .object({
                muted: z.boolean().meta({ description: 'Whether the check is muted' }),
                severity: z.string().meta({ description: 'Health severity level' }),
                summary: z
                  .object({
                    count: z.int().meta({ description: 'Occurrence count' }),
                    message: z.string().meta({ description: 'Human-readable summary' }),
                  })
                  .meta({ description: 'Summary details' }),
              })
              .meta({ description: 'Individual health check object' }),
          })
          .meta({ description: 'Health checks keyed by name' }),
        mutes: z.array(z.string()).meta({ description: 'List of muted check names' }),
        status: z.string().meta({ description: 'Overall health status' }),
      })
      .meta({ description: 'Cluster health overview' }),
    mgrmap: z
      .object({
        num_active: z.int().meta({ description: 'Number of active managers' }),
        num_standbys: z.int().meta({ description: 'Standby manager count' }),
      })
      .meta({ description: 'Manager map details' }),
    monmap: z
      .object({
        num_mons: z.int().meta({ description: 'Number of monitors' }),
        quorum: z.array(z.int()).meta({ description: 'List of monitors in quorum' }),
      })
      .meta({ description: 'Monitor map details' }),
    num_hosts: z.int().meta({ description: 'Count of hosts' }),
    num_hosts_available: z.int().meta({ description: 'Count of available hosts' }),
    num_iscsi_gateways: z
      .object({
        down: z.int().meta({ description: 'Count of iSCSI gateways not running' }),
        up: z.int().meta({ description: 'Count of iSCSI gateways running' }),
      })
      .meta({ description: 'Iscsi gateways status' }),
    num_rgw_gateways: z.int().meta({ description: 'Count of RGW gateway daemons running' }),
    osdmap: z
      .object({
        in: z.int().meta({ description: 'Number of OSDs in' }),
        num_osds: z.int().meta({ description: 'Total OSD count' }),
        up: z.int().meta({ description: 'Number of OSDs up' }),
      })
      .meta({ description: 'OSD map details' }),
    pgmap: z
      .object({
        bytes_total: z.int().meta({ description: 'Total capacity in bytes' }),
        bytes_used: z.int().meta({ description: 'Used capacity in bytes' }),
        num_pgs: z.int().meta({ description: 'Total PG count' }),
        num_pools: z.int().meta({ description: 'Number of pools' }),
        pgs_by_state: z
          .array(
            z.object({
              count: z.int().meta({ description: 'Count of PGs in this state' }),
              state_name: z.string().meta({ description: 'Placement group state' }),
            }),
          )
          .meta({ description: 'List of PG counts by state' }),
        recovering_bytes_per_sec: z.int().meta({ description: 'Total recovery in bytes' }),
      })
      .meta({ description: 'Placement group map details' }),
  }),
})

export const getApiHostHandler = defineHandler({
  query: z.object({
    sources: z.string().exactOptional(),
    facts: z.stringbool().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    include_service_instances: z.stringbool().exactOptional(),
  }),
  response: z.object({
    addr: z.string().meta({ description: 'Host address' }),
    ceph_version: z.string().meta({ description: 'Ceph version' }),
    hostname: z.string().meta({ description: 'Hostname' }),
    labels: z.array(z.string()).meta({ description: 'Labels related to the host' }),
    service_instances: z
      .array(
        z.object({
          count: z.int().meta({ description: 'Number of instances of the service' }),
          type: z.string().meta({ description: 'type of service' }),
        }),
      )
      .meta({ description: 'Service instances related to the host' }),
    service_type: z.string().meta({ description: '' }),
    services: z
      .array(
        z.object({
          id: z.string().meta({ description: 'Service Id' }),
          type: z.string().meta({ description: 'type of service' }),
        }),
      )
      .meta({ description: 'Services related to the host' }),
    sources: z
      .object({
        ceph: z.boolean().meta({ description: '' }),
        orchestrator: z.boolean().meta({ description: '' }),
      })
      .meta({ description: 'Host Sources' }),
    status: z.string().meta({ description: '' }),
  }),
})

export const postApiHostHandler = defineHandler({
  json: z.object({
    addr: z.string().meta({ description: 'Network Address' }).exactOptional(),
    hostname: z.string().meta({ description: 'Hostname' }),
    labels: z.array(z.string()).meta({ description: 'Host Labels' }).exactOptional(),
    status: z.string().meta({ description: 'Host Status' }).exactOptional(),
  }),
  response: z.object({}),
})

export const getApiHostHostnameHandler = defineHandler({
  param: z.object({ hostname: z.string() }),
  response: z.object({}),
})

export const putApiHostHostnameHandler = defineHandler({
  param: z.object({ hostname: z.string() }),
  json: z.object({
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
  response: z.object({}),
})

export const deleteApiHostHostnameHandler = defineHandler({
  param: z.object({ hostname: z.string() }),
  response: z.object({}),
})

export const getApiHostHostnameDaemonsHandler = defineHandler({
  param: z.object({ hostname: z.string() }),
  response: z.object({}),
})

export const getApiHostHostnameDevicesHandler = defineHandler({
  param: z.object({ hostname: z.string() }),
  response: z.object({}),
})

export const postApiHostHostnameIdentifyDeviceHandler = defineHandler({
  param: z.object({ hostname: z.string() }),
  json: z.object({ device: z.string(), duration: z.string() }),
  response: z.object({}),
})

export const getApiHostHostnameInventoryHandler = defineHandler({
  param: z.object({ hostname: z.string() }),
  query: z.object({ refresh: z.string().exactOptional() }),
  response: z.object({
    addr: z.string().meta({ description: 'Host address' }),
    devices: z
      .array(
        z.object({
          available: z
            .boolean()
            .meta({ description: 'If the device can be provisioned to an OSD' }),
          device_id: z.string().meta({ description: "Device's udev ID" }),
          human_readable_type: z.string().meta({ description: 'Device type. ssd or hdd' }),
          lsm_data: z
            .object({
              errors: z.array(z.string()).meta({ description: '' }),
              health: z.string().meta({ description: '' }),
              ledSupport: z
                .object({
                  FAILstatus: z.string().meta({ description: '' }),
                  FAILsupport: z.string().meta({ description: '' }),
                  IDENTstatus: z.string().meta({ description: '' }),
                  IDENTsupport: z.string().meta({ description: '' }),
                })
                .meta({ description: '' }),
              linkSpeed: z.string().meta({ description: '' }),
              mediaType: z.string().meta({ description: '' }),
              rpm: z.string().meta({ description: '' }),
              serialNum: z.string().meta({ description: '' }),
              transport: z.string().meta({ description: '' }),
            })
            .meta({ description: '' }),
          lvs: z
            .array(
              z.object({
                block_uuid: z.string().meta({ description: '' }),
                cluster_fsid: z.string().meta({ description: '' }),
                cluster_name: z.string().meta({ description: '' }),
                name: z.string().meta({ description: '' }),
                osd_fsid: z.string().meta({ description: '' }),
                osd_id: z.string().meta({ description: '' }),
                osdspec_affinity: z.string().meta({ description: '' }),
                type: z.string().meta({ description: '' }),
              }),
            )
            .meta({ description: '' }),
          osd_ids: z.array(z.int()).meta({ description: 'Device OSD IDs' }),
          path: z.string().meta({ description: 'Device path' }),
          rejected_reasons: z.array(z.string()).meta({ description: '' }),
          sys_api: z
            .object({
              human_readable_size: z.string().meta({ description: '' }),
              locked: z.int().meta({ description: '' }),
              model: z.string().meta({ description: '' }),
              nr_requests: z.string().meta({ description: '' }),
              partitions: z
                .object({
                  partition_name: z
                    .object({
                      holders: z.array(z.string()).meta({ description: '' }),
                      human_readable_size: z.string().meta({ description: '' }),
                      sectors: z.string().meta({ description: '' }),
                      sectorsize: z.int().meta({ description: '' }),
                      size: z.int().meta({ description: '' }),
                      start: z.string().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                })
                .meta({ description: '' }),
              path: z.string().meta({ description: '' }),
              removable: z.string().meta({ description: '' }),
              rev: z.string().meta({ description: '' }),
              ro: z.string().meta({ description: '' }),
              rotational: z.string().meta({ description: '' }),
              sas_address: z.string().meta({ description: '' }),
              sas_device_handle: z.string().meta({ description: '' }),
              scheduler_mode: z.string().meta({ description: '' }),
              sectors: z.int().meta({ description: '' }),
              sectorsize: z.string().meta({ description: '' }),
              size: z.int().meta({ description: '' }),
              support_discard: z.string().meta({ description: '' }),
              vendor: z.string().meta({ description: '' }),
            })
            .meta({ description: '' }),
        }),
      )
      .meta({ description: 'Host devices' }),
    labels: z.array(z.string()).meta({ description: 'Host labels' }),
    name: z.string().meta({ description: 'Hostname' }),
  }),
})

export const getApiHostHostnameSmartHandler = defineHandler({
  param: z.object({ hostname: z.string() }),
  response: z.object({}),
})

export const getApiIscsiDiscoveryauthHandler = defineHandler({
  response: z.array(
    z.object({
      mutual_password: z.string().meta({ description: '' }).exactOptional(),
      mutual_user: z.string().meta({ description: '' }).exactOptional(),
      password: z.string().meta({ description: 'password' }).exactOptional(),
      user: z.string().meta({ description: 'username' }).exactOptional(),
    }),
  ),
})

export const putApiIscsiDiscoveryauthHandler = defineHandler({
  query: z.object({
    user: z.string(),
    password: z.string(),
    mutual_user: z.string(),
    mutual_password: z.string(),
  }),
  json: z.object({
    mutual_password: z.string().meta({ description: 'Mutual Password' }),
    mutual_user: z.string().meta({ description: 'Mutual UserName' }),
    password: z.string().meta({ description: 'Password' }),
    user: z.string().meta({ description: 'Username' }),
  }),
  response: z.object({}),
})

export const getApiIscsiTargetHandler = defineHandler({ response: z.object({}) })

export const postApiIscsiTargetHandler = defineHandler({
  json: z.object({
    acl_enabled: z.string().exactOptional(),
    auth: z.string().exactOptional(),
    clients: z.string().exactOptional(),
    disks: z.string().exactOptional(),
    groups: z.string().exactOptional(),
    portals: z.string().exactOptional(),
    target_controls: z.string().exactOptional(),
    target_iqn: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiIscsiTargetTargetIqnHandler = defineHandler({
  param: z.object({ target_iqn: z.string() }),
  response: z.object({}),
})

export const putApiIscsiTargetTargetIqnHandler = defineHandler({
  param: z.object({ target_iqn: z.string() }),
  json: z.object({
    acl_enabled: z.string().exactOptional(),
    auth: z.string().exactOptional(),
    clients: z.string().exactOptional(),
    disks: z.string().exactOptional(),
    groups: z.string().exactOptional(),
    new_target_iqn: z.string().exactOptional(),
    portals: z.string().exactOptional(),
    target_controls: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiIscsiTargetTargetIqnHandler = defineHandler({
  param: z.object({ target_iqn: z.string() }),
  response: z.object({}),
})

export const getApiLogsAllHandler = defineHandler({
  response: z.object({
    audit_log: z
      .array(
        z.object({
          addrs: z
            .object({
              addrvec: z
                .array(
                  z.object({
                    addr: z.string().meta({ description: 'IP Address' }),
                    nonce: z.int().meta({ description: '' }),
                    type: z.string().meta({ description: '' }),
                  }),
                )
                .meta({ description: '' }),
            })
            .meta({ description: '' }),
          channel: z.string().meta({ description: '' }),
          message: z.string().meta({ description: '' }),
          name: z.string().meta({ description: '' }),
          priority: z.string().meta({ description: '' }),
          rank: z.string().meta({ description: '' }),
          seq: z.int().meta({ description: '' }),
          stamp: z.string().meta({ description: '' }),
        }),
      )
      .meta({ description: 'Audit log' }),
    clog: z.array(z.string()).meta({ description: '' }),
  }),
})

export const getApiLokiLabelNameValuesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({}),
})

export const getApiLokiLabelsHandler = defineHandler({ response: z.object({}) })

export const getApiLokiQueryHandler = defineHandler({ response: z.object({}) })

export const getApiLokiQueryRangeHandler = defineHandler({ response: z.object({}) })

export const getApiMgrModuleHandler = defineHandler({
  response: z.array(
    z.object({
      always_on: z.boolean().meta({ description: 'Is it an always on module?' }).exactOptional(),
      enabled: z.boolean().meta({ description: 'Is Module Enabled' }).exactOptional(),
      name: z.string().meta({ description: 'Module Name' }).exactOptional(),
      options: z
        .object({
          Option_name: z
            .object({
              default_value: z.int().meta({ description: 'Default value for the option' }),
              desc: z.string().meta({ description: 'Description of the option' }),
              enum_allowed: z.array(z.string()).meta({ description: '' }),
              flags: z.int().meta({ description: 'List of flags associated' }),
              level: z.string().meta({ description: 'Option level' }),
              long_desc: z.string().meta({ description: 'Elaborated description' }),
              max: z.string().meta({ description: 'Maximum value' }),
              min: z.string().meta({ description: 'Minimum value' }),
              name: z.string().meta({ description: 'Name of the option' }),
              see_also: z.array(z.string()).meta({ description: 'Related options' }),
              tags: z.array(z.string()).meta({ description: 'Tags associated with the option' }),
              type: z.string().meta({ description: 'Type of the option' }),
            })
            .meta({ description: 'Options' }),
        })
        .meta({ description: 'Module Options' })
        .exactOptional(),
    }),
  ),
})

export const getApiMgrModuleModuleNameHandler = defineHandler({
  param: z.object({ module_name: z.string() }),
  response: z.object({}),
})

export const putApiMgrModuleModuleNameHandler = defineHandler({
  param: z.object({ module_name: z.string() }),
  json: z.object({ config: z.string() }),
  response: z.object({}),
})

export const postApiMgrModuleModuleNameDisableHandler = defineHandler({
  param: z.object({ module_name: z.string() }),
  response: z.object({}),
})

export const postApiMgrModuleModuleNameEnableHandler = defineHandler({
  param: z.object({ module_name: z.string() }),
  json: z.object({
    force: z
      .boolean()
      .default(false)
      .meta({ description: 'Force enablement when not all mgr daemons support the module' })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getApiMgrModuleModuleNameOptionsHandler = defineHandler({
  param: z.object({ module_name: z.string() }),
  response: z.object({}),
})

export const getApiMonitorHandler = defineHandler({
  response: z.object({
    in_quorum: z
      .array(
        z.object({
          addr: z.string().meta({ description: '' }),
          name: z.string().meta({ description: '' }),
          priority: z.int().meta({ description: '' }),
          public_addr: z.string().meta({ description: '' }),
          public_addrs: z
            .object({
              addrvec: z
                .array(
                  z.object({
                    addr: z.string().meta({ description: '' }),
                    nonce: z.int().meta({ description: '' }),
                    type: z.string().meta({ description: '' }),
                  }),
                )
                .meta({ description: '' }),
            })
            .meta({ description: '' }),
          rank: z.int().meta({ description: '' }),
          stats: z
            .object({ num_sessions: z.array(z.int()).meta({ description: '' }) })
            .meta({ description: '' }),
          weight: z.int().meta({ description: '' }),
        }),
      )
      .meta({ description: '' }),
    mon_status: z
      .object({
        election_epoch: z.int().meta({ description: '' }),
        extra_probe_peers: z.array(z.string()).meta({ description: '' }),
        feature_map: z
          .object({
            client: z
              .array(
                z.object({
                  features: z.string().meta({ description: '' }),
                  num: z.int().meta({ description: '' }),
                  release: z.string().meta({ description: '' }),
                }),
              )
              .meta({ description: '' }),
            mds: z
              .array(
                z.object({
                  features: z.string().meta({ description: '' }),
                  num: z.int().meta({ description: '' }),
                  release: z.string().meta({ description: '' }),
                }),
              )
              .meta({ description: '' }),
            mgr: z
              .array(
                z.object({
                  features: z.string().meta({ description: '' }),
                  num: z.int().meta({ description: '' }),
                  release: z.string().meta({ description: '' }),
                }),
              )
              .meta({ description: '' }),
            mon: z
              .array(
                z.object({
                  features: z.string().meta({ description: '' }),
                  num: z.int().meta({ description: '' }),
                  release: z.string().meta({ description: '' }),
                }),
              )
              .meta({ description: '' }),
          })
          .meta({ description: '' }),
        features: z
          .object({
            quorum_con: z.string().meta({ description: '' }),
            quorum_mon: z.array(z.string()).meta({ description: '' }),
            required_con: z.string().meta({ description: '' }),
            required_mon: z.array(z.int()).meta({ description: '' }),
          })
          .meta({ description: '' }),
        monmap: z
          .object({
            created: z.string().meta({ description: '' }),
            epoch: z.int().meta({ description: '' }),
            features: z
              .object({
                optional: z.array(z.string()).meta({ description: '' }),
                persistent: z.array(z.string()).meta({ description: '' }),
              })
              .meta({ description: '' }),
            fsid: z.string().meta({ description: '' }),
            min_mon_release: z.int().meta({ description: '' }),
            min_mon_release_name: z.string().meta({ description: '' }),
            modified: z.string().meta({ description: '' }),
            mons: z
              .array(
                z.object({
                  addr: z.string().meta({ description: '' }),
                  name: z.string().meta({ description: '' }),
                  priority: z.int().meta({ description: '' }),
                  public_addr: z.string().meta({ description: '' }),
                  public_addrs: z
                    .object({
                      addrvec: z
                        .array(
                          z.object({
                            addr: z.string().meta({ description: '' }),
                            nonce: z.int().meta({ description: '' }),
                            type: z.string().meta({ description: '' }),
                          }),
                        )
                        .meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  rank: z.int().meta({ description: '' }),
                  stats: z
                    .object({ num_sessions: z.array(z.int()).meta({ description: '' }) })
                    .meta({ description: '' }),
                  weight: z.int().meta({ description: '' }),
                }),
              )
              .meta({ description: '' }),
          })
          .meta({ description: '' }),
        name: z.string().meta({ description: '' }),
        outside_quorum: z.array(z.string()).meta({ description: '' }),
        quorum: z.array(z.int()).meta({ description: '' }),
        quorum_age: z.int().meta({ description: '' }),
        rank: z.int().meta({ description: '' }),
        state: z.string().meta({ description: '' }),
        sync_provider: z.array(z.string()).meta({ description: '' }),
      })
      .meta({ description: '' }),
    out_quorum: z.array(z.int()).meta({ description: '' }),
  }),
})

export const postApiMotdHandler = defineHandler({
  json: z.object({ expires: z.string(), message: z.string(), severity: z.string() }),
  response: z.object({}),
})

export const deleteApiMotdClearHandler = defineHandler({ response: z.object({}) })

export const postApiMultiClusterAuthHandler = defineHandler({
  json: z.object({
    cluster_alias: z.string(),
    hub_url: z.string().exactOptional(),
    password: z.string().exactOptional(),
    ssl_certificate: z.string().exactOptional(),
    ssl_verify: z.boolean().default(false).exactOptional(),
    ttl: z.string().exactOptional(),
    url: z.string(),
    username: z.string(),
  }),
  response: z.object({}),
})

export const getApiMultiClusterCheckTokenStatusHandler = defineHandler({ response: z.object({}) })

export const deleteApiMultiClusterDeleteClusterClusterNameClusterUserHandler = defineHandler({
  param: z.object({ cluster_name: z.string(), cluster_user: z.string() }),
  response: z.object({}),
})

export const putApiMultiClusterEditClusterHandler = defineHandler({
  json: z.object({
    cluster_alias: z.string(),
    name: z.string(),
    ssl_certificate: z.string().exactOptional(),
    url: z.string(),
    username: z.string(),
    verify: z.boolean().default(false).exactOptional(),
  }),
  response: z.object({}),
})

export const getApiMultiClusterGetConfigHandler = defineHandler({ response: z.object({}) })

export const getApiMultiClusterGetPrometheusApiUrlHandler = defineHandler({
  response: z.object({}),
})

export const putApiMultiClusterReconnectClusterHandler = defineHandler({
  json: z.object({
    cluster_token: z.string().exactOptional(),
    password: z.string().exactOptional(),
    ssl_certificate: z.string().exactOptional(),
    ssl_verify: z.boolean().default(false).exactOptional(),
    ttl: z.string().exactOptional(),
    url: z.string(),
    username: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiMultiClusterSecurityConfigHandler = defineHandler({ response: z.object({}) })

export const putApiMultiClusterSetConfigHandler = defineHandler({
  json: z.object({ config: z.string() }),
  response: z.object({}),
})

export const getApiNfsGaneshaClusterHandler = defineHandler({
  query: z.object({ info: z.stringbool().exactOptional() }),
  response: z.array(
    z.object({
      backend: z
        .array(
          z.object({
            hostname: z.string().meta({ description: 'Backend hostname' }),
            ip: z.string().meta({ description: 'Backend IP address' }),
            port: z.int().meta({ description: 'Backend port' }).exactOptional(),
            status: z.string().meta({ description: 'Backend daemon status' }).exactOptional(),
          }),
        )
        .meta({ description: 'List of NFS backend daemons' })
        .exactOptional(),
      deployment_type: z
        .string()
        .meta({ description: 'Deployment type (standalone, active-active, or active-passive)' })
        .exactOptional(),
      enable_nfsv3: z
        .boolean()
        .meta({ description: 'Whether NFSv3 is enabled for the cluster' })
        .exactOptional(),
      enable_rdma: z
        .boolean()
        .meta({ description: 'Whether RDMA transport is enabled for the cluster' })
        .exactOptional(),
      error: z
        .string()
        .meta({ description: 'Error encountered while fetching the cluster info' })
        .exactOptional(),
      ingress_mode: z.string().meta({ description: 'Ingress mode' }).exactOptional(),
      monitor_port: z.int().meta({ description: 'Monitor port' }).exactOptional(),
      name: z.string().meta({ description: 'Cluster identifier' }).exactOptional(),
      placement: z
        .object({
          count: z.int().meta({ description: 'Number of daemons' }).exactOptional(),
          hosts: z.array(z.string()).meta({ description: 'List of hosts' }).exactOptional(),
          label: z.string().meta({ description: 'Host label' }).exactOptional(),
        })
        .meta({ description: 'Orchestrator placement specification' })
        .exactOptional(),
      port: z.int().meta({ description: 'Ingress port' }).exactOptional(),
      virtual_ip: z.string().meta({ description: 'Virtual IP address' }).exactOptional(),
    }),
  ),
})

export const postApiNfsGaneshaClusterHandler = defineHandler({
  json: z.object({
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
        description: 'Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)',
      })
      .exactOptional(),
    ingress_placement: z.string().meta({ description: 'Ingress placement spec' }).exactOptional(),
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
  response: z.object({}),
})

export const getApiNfsGaneshaClusterClusterIdHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  response: z.object({
    backend: z
      .array(
        z.object({
          hostname: z.string().meta({ description: 'Backend hostname' }),
          ip: z.string().meta({ description: 'Backend IP address' }),
          port: z.int().meta({ description: 'Backend port' }).exactOptional(),
          status: z.string().meta({ description: 'Backend daemon status' }).exactOptional(),
        }),
      )
      .meta({ description: 'List of NFS backend daemons' }),
    deployment_type: z
      .string()
      .meta({ description: 'Deployment type (standalone, active-active, or active-passive)' })
      .exactOptional(),
    enable_nfsv3: z
      .boolean()
      .meta({ description: 'Whether NFSv3 is enabled for the cluster' })
      .exactOptional(),
    enable_rdma: z
      .boolean()
      .meta({ description: 'Whether RDMA transport is enabled for the cluster' })
      .exactOptional(),
    error: z
      .string()
      .meta({ description: 'Error encountered while fetching the cluster info' })
      .exactOptional(),
    ingress_mode: z.string().meta({ description: 'Ingress mode' }).exactOptional(),
    monitor_port: z.int().meta({ description: 'Monitor port' }).exactOptional(),
    name: z.string().meta({ description: 'Cluster identifier' }),
    placement: z
      .object({
        count: z.int().meta({ description: 'Number of daemons' }).exactOptional(),
        hosts: z.array(z.string()).meta({ description: 'List of hosts' }).exactOptional(),
        label: z.string().meta({ description: 'Host label' }).exactOptional(),
      })
      .meta({ description: 'Orchestrator placement specification' }),
    port: z.int().meta({ description: 'Ingress port' }).exactOptional(),
    virtual_ip: z.string().meta({ description: 'Virtual IP address' }).exactOptional(),
  }),
})

export const deleteApiNfsGaneshaClusterClusterIdHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  response: z.object({}),
})

export const getApiNfsGaneshaExportHandler = defineHandler({
  query: z.object({ cluster_id: z.string().exactOptional() }),
  response: z.array(
    z.object({
      access_type: z.string().meta({ description: 'Export access type' }).exactOptional(),
      clients: z
        .array(
          z.object({
            access_type: z.string().meta({ description: 'Client access type' }),
            addresses: z.array(z.string()).meta({ description: 'list of IP addresses' }),
            squash: z.string().meta({ description: 'Client squash policy' }),
          }),
        )
        .meta({ description: 'List of client configurations' })
        .exactOptional(),
      cluster_id: z.string().meta({ description: 'Cluster identifier' }).exactOptional(),
      export_id: z.int().meta({ description: 'Export ID' }).exactOptional(),
      fsal: z
        .object({
          fs_name: z.string().meta({ description: 'CephFS filesystem name' }).exactOptional(),
          name: z.string().meta({ description: 'name of FSAL' }),
          sec_label_xattr: z
            .string()
            .meta({ description: 'Name of xattr for security label' })
            .exactOptional(),
          user_id: z.string().meta({ description: 'User id' }).exactOptional(),
        })
        .meta({ description: 'FSAL configuration' })
        .exactOptional(),
      path: z.string().meta({ description: 'Export path' }).exactOptional(),
      protocols: z.array(z.int()).meta({ description: 'List of protocol types' }).exactOptional(),
      pseudo: z.string().meta({ description: 'Pseudo FS path' }).exactOptional(),
      security_label: z.string().meta({ description: 'Security label' }).exactOptional(),
      squash: z.string().meta({ description: 'Export squash policy' }).exactOptional(),
      transports: z
        .array(z.string())
        .meta({ description: 'List of transport types' })
        .exactOptional(),
    }),
  ),
})

export const postApiNfsGaneshaExportHandler = defineHandler({
  json: z.object({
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
  response: z.union([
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
      export_id: z.int().meta({ description: 'Export ID' }),
      fsal: z
        .object({
          fs_name: z.string().meta({ description: 'CephFS filesystem name' }).exactOptional(),
          name: z.string().meta({ description: 'name of FSAL' }),
          sec_label_xattr: z
            .string()
            .meta({ description: 'Name of xattr for security label' })
            .exactOptional(),
          user_id: z.string().meta({ description: 'User id' }).exactOptional(),
        })
        .meta({ description: 'FSAL configuration' }),
      path: z.string().meta({ description: 'Export path' }),
      protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
      pseudo: z.string().meta({ description: 'Pseudo FS path' }),
      security_label: z.string().meta({ description: 'Security label' }),
      squash: z.string().meta({ description: 'Export squash policy' }),
      transports: z.array(z.string()).meta({ description: 'List of transport types' }),
    }),
    z.object({}),
  ]),
})

export const getApiNfsGaneshaExportClusterIdExportIdHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), export_id: z.string() }),
  response: z.object({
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
    export_id: z.int().meta({ description: 'Export ID' }),
    fsal: z
      .object({
        fs_name: z.string().meta({ description: 'CephFS filesystem name' }).exactOptional(),
        name: z.string().meta({ description: 'name of FSAL' }),
        sec_label_xattr: z
          .string()
          .meta({ description: 'Name of xattr for security label' })
          .exactOptional(),
        user_id: z.string().meta({ description: 'User id' }).exactOptional(),
      })
      .meta({ description: 'FSAL configuration' }),
    path: z.string().meta({ description: 'Export path' }),
    protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
    pseudo: z.string().meta({ description: 'Pseudo FS path' }),
    security_label: z.string().meta({ description: 'Security label' }),
    squash: z.string().meta({ description: 'Export squash policy' }),
    transports: z.array(z.string()).meta({ description: 'List of transport types' }),
  }),
})

export const putApiNfsGaneshaExportClusterIdExportIdHandler = defineHandler({
  param: z.object({
    cluster_id: z.string(),
    export_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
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
  response: z.union([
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
      export_id: z.int().meta({ description: 'Export ID' }),
      fsal: z
        .object({
          fs_name: z.string().meta({ description: 'CephFS filesystem name' }).exactOptional(),
          name: z.string().meta({ description: 'name of FSAL' }),
          sec_label_xattr: z
            .string()
            .meta({ description: 'Name of xattr for security label' })
            .exactOptional(),
          user_id: z.string().meta({ description: 'User id' }).exactOptional(),
        })
        .meta({ description: 'FSAL configuration' }),
      path: z.string().meta({ description: 'Export path' }),
      protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
      pseudo: z.string().meta({ description: 'Pseudo FS path' }),
      security_label: z.string().meta({ description: 'Security label' }),
      squash: z.string().meta({ description: 'Export squash policy' }),
      transports: z.array(z.string()).meta({ description: 'List of transport types' }),
    }),
    z.object({}),
  ]),
})

export const deleteApiNfsGaneshaExportClusterIdExportIdHandler = defineHandler({
  param: z.object({
    cluster_id: z.string(),
    export_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({}),
})

export const getApiNvmeofGatewayHandler = defineHandler({
  query: z.object({
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofGatewayGroupHandler = defineHandler({ response: z.object({}) })

export const putApiNvmeofGatewayIoStatsHandler = defineHandler({
  json: z.object({
    enabled: z.boolean().meta({ description: 'Enable IO statistics collection' }),
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofGatewayListenerInfoNqnHandler = defineHandler({
  param: z.object({ nqn: z.string() }),
  query: z.object({
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofGatewayLogLevelHandler = defineHandler({
  query: z.object({
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofGatewayLogLevelHandler = defineHandler({
  json: z.object({
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    log_level: z.string().meta({ description: 'Log level' }),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofGatewayRefreshNetworkHandler = defineHandler({
  json: z.object({
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    nqn: z.string().default('').meta({ description: 'NVMeoF subsystem NQN' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofGatewayStatsHandler = defineHandler({
  query: z.object({
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofGatewayThreadStatsHandler = defineHandler({
  query: z.object({
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofGatewayVersionHandler = defineHandler({
  query: z.object({
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofSpdkLogLevelHandler = defineHandler({
  query: z.object({
    all_log_flags: z.stringbool().exactOptional(),
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSpdkLogLevelHandler = defineHandler({
  json: z.object({
    extra_log_flags: z.array(z.string()).meta({ description: 'Extra log flags' }).exactOptional(),
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    log_level: z.string().meta({ description: 'SPDK log level' }).exactOptional(),
    print_level: z.string().meta({ description: 'SPDK print level' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSpdkLogLevelDisableHandler = defineHandler({
  json: z.object({
    extra_log_flags: z.array(z.string()).meta({ description: 'Extra log flags' }).exactOptional(),
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofSubsystemHandler = defineHandler({
  query: z.object({
    nqn: z.string().exactOptional(),
    serial_number: z.string().exactOptional(),
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const postApiNvmeofSubsystemHandler = defineHandler({
  json: z.object({
    dhchap_key: z.string().meta({ description: 'Subsystem DH-HMAC-CHAP key' }).exactOptional(),
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    max_namespaces: z.int().meta({ description: 'Maximum number of namespaces' }).exactOptional(),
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
    port: z.int().meta({ description: 'Port to use for the created listeners' }).exactOptional(),
    secure_listeners: z
      .boolean()
      .default(false)
      .meta({ description: 'Make all the auto-listeners for this subsystem secure' })
      .exactOptional(),
    serial_number: z.string().meta({ description: 'Subsystem serial number' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
    use_group_config_network_masks: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Automatically create listeners for this subsystem using the gateway group config's listener network masks",
      })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofSubsystemNqnHandler = defineHandler({
  param: z.object({ nqn: z.string() }),
  query: z.object({
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiNvmeofSubsystemNqnHandler = defineHandler({
  param: z.object({ nqn: z.string() }),
  query: z.object({
    force: z.stringbool().exactOptional(),
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnChangeKeyHandler = defineHandler({
  param: z.object({ nqn: z.string() }),
  json: z.object({
    dhchap_key: z.string().meta({ description: 'Subsystem DH-HMAC-CHAP key' }),
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofSubsystemNqnConnectionHandler = defineHandler({
  param: z.object({ nqn: z.string() }),
  query: z.object({
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofSubsystemNqnHostHandler = defineHandler({
  param: z.object({ nqn: z.string() }),
  query: z.object({
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const postApiNvmeofSubsystemNqnHostHandler = defineHandler({
  param: z.object({ nqn: z.string() }),
  json: z.object({
    dhchap_controller_key: z.string().exactOptional(),
    dhchap_key: z.string().exactOptional(),
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    host_nqn: z.string().meta({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
    psk: z.string().exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiNvmeofSubsystemNqnHostHostNqnHandler = defineHandler({
  param: z.object({ nqn: z.string(), host_nqn: z.string() }),
  query: z.object({
    force: z.stringbool().exactOptional(),
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
    keep_connections: z.stringbool().exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyHandler = defineHandler({
  param: z.object({ nqn: z.string(), host_nqn: z.string() }),
  json: z.object({
    dhchap_controller_key: z.string().meta({ description: 'Host DH-HMAC-CHAP controller key' }),
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnHostHostNqnChangeKeyHandler = defineHandler({
  param: z.object({ nqn: z.string(), host_nqn: z.string() }),
  json: z.object({
    dhchap_key: z.string().meta({ description: 'Host DH-HMAC-CHAP key' }),
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyHandler = defineHandler({
  param: z.object({ nqn: z.string(), host_nqn: z.string() }),
  json: z.object({
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnHostHostNqnDelKeyHandler = defineHandler({
  param: z.object({ nqn: z.string(), host_nqn: z.string() }),
  json: z.object({
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofSubsystemNqnListenerHandler = defineHandler({
  param: z.object({ nqn: z.string() }),
  query: z.object({
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const postApiNvmeofSubsystemNqnListenerHandler = defineHandler({
  param: z.object({ nqn: z.string() }),
  json: z.object({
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
  response: z.object({}),
})

export const deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidHandler = defineHandler({
  param: z.object({
    nqn: z.string(),
    host_name: z.string(),
    traddr: z.string(),
    trsvcid: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    adrfam: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force: z.stringbool().exactOptional(),
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofSubsystemNqnNamespaceHandler = defineHandler({
  param: z.object({ nqn: z.string() }),
  query: z.object({
    nsid: z.string().exactOptional(),
    uuid: z.string().exactOptional(),
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const postApiNvmeofSubsystemNqnNamespaceHandler = defineHandler({
  param: z.object({ nqn: z.string() }),
  json: z.object({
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
      .meta({ description: 'Key ID(s) to use for encryption pass phrases, separated by commas' })
      .exactOptional(),
    load_balancing_group: z.int().meta({ description: 'Load balancing group' }).exactOptional(),
    location: z.string().meta({ description: 'Gateway location for namespace' }).exactOptional(),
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
    size: z.int().meta({ description: 'Deprecated. Use `rbd_image_size` instead' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
    trash_image: z
      .boolean()
      .default(false)
      .meta({ description: 'Trash the RBD image when namespace is removed' })
      .exactOptional(),
    uuid: z.string().meta({ description: 'UUID' }).exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofSubsystemNqnNamespaceListHostsHandler = defineHandler({
  param: z.object({ nqn: z.string() }),
  query: z.object({
    nsid: z.string().exactOptional(),
    uuid: z.string().exactOptional(),
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofSubsystemNqnNamespaceListLocationsHandler = defineHandler({
  param: z.object({ nqn: z.string() }),
  query: z.object({
    nsid: z.string().exactOptional(),
    uuid: z.string().exactOptional(),
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofSubsystemNqnNamespaceNsidHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  query: z.object({
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiNvmeofSubsystemNqnNamespaceNsidHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  query: z.object({
    force: z.stringbool().exactOptional(),
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const patchApiNvmeofSubsystemNqnNamespaceNsidHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  json: z.object({
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    load_balancing_group: z.int().meta({ description: 'Load balancing group' }).exactOptional(),
    location: z.string().meta({ description: 'Namespace location' }).exactOptional(),
    r_mbytes_per_second: z.int().meta({ description: 'Read MB/s' }).exactOptional(),
    rbd_image_size: z.int().meta({ description: 'RBD image size' }).exactOptional(),
    rw_ios_per_second: z.int().meta({ description: 'Read/Write IOPS' }).exactOptional(),
    rw_mbytes_per_second: z.int().meta({ description: 'Read/Write MB/s' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
    trash_image: z
      .boolean()
      .meta({ description: 'Trash RBD image after removing namespace' })
      .exactOptional(),
    w_mbytes_per_second: z.int().meta({ description: 'Write MB/s' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnNamespaceNsidAddHostHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  json: z.object({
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
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  json: z.object({
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    load_balancing_group: z.int().meta({ description: 'Load balancing group' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnNamespaceNsidChangeLocationHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  json: z.object({
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    location: z.string().meta({ description: 'Gateway location for namespace' }),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  json: z.object({
    auto_visible: z.boolean().meta({ description: 'True if visible to all hosts' }),
    force: z
      .boolean()
      .default(false)
      .meta({ description: 'True if visible to all hosts' })
      .exactOptional(),
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnNamespaceNsidDelHostHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  json: z.object({
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    host_nqn: z.string().meta({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const getApiNvmeofSubsystemNqnNamespaceNsidIoStatsHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  query: z.object({
    gw_group: z.string().exactOptional(),
    server_address: z.string().exactOptional(),
    traddr: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  json: z.object({
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnNamespaceNsidResizeHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  json: z.object({
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    rbd_image_size: z.int().meta({ description: 'RBD image size' }),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  json: z.object({
    auto_resize_enabled: z
      .boolean()
      .meta({
        description: 'Enable or disable auto resize of namespace when RBD image is resized',
      }),
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnNamespaceNsidSetQosHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  json: z.object({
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
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
    w_mbytes_per_second: z.int().meta({ description: 'Write MB/s' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  json: z.object({
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    rbd_trash_image_on_delete: z.boolean().meta({ description: 'True if active' }),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnNamespaceNsidUnpinHandler = defineHandler({
  param: z.object({ nqn: z.string(), nsid: z.string() }),
  json: z.object({
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
  }),
  response: z.object({}),
})

export const putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksHandler = defineHandler({
  param: z.object({ nqn: z.string() }),
  json: z.object({
    gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
    server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
    traddr: z.string().meta({ description: 'NVMeoF gateway address (deprecated)' }).exactOptional(),
    use_group_config_network_masks: z
      .boolean()
      .meta({ description: 'Enable or disable the group config network mask' }),
  }),
  response: z.object({}),
})

export const getApiOsdHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const postApiOsdHandler = defineHandler({
  json: z.object({ data: z.string(), method: z.string(), tracking_id: z.string() }),
  response: z.object({}),
})

export const getApiOsdFlagsHandler = defineHandler({
  response: z.object({ list_of_flags: z.array(z.string()).meta({ description: '' }) }),
})

export const putApiOsdFlagsHandler = defineHandler({
  json: z.object({
    flags: z
      .array(z.string())
      .meta({
        description:
          'List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.',
      }),
  }),
  response: z.union([
    z.object({ list_of_flags: z.array(z.string()).meta({ description: '' }) }),
    z.object({}),
  ]),
})

export const getApiOsdFlagsIndividualHandler = defineHandler({
  response: z.object({
    flags: z.array(z.string()).meta({ description: 'List of active flags' }),
    osd: z.int().meta({ description: 'OSD ID' }),
  }),
})

export const putApiOsdFlagsIndividualHandler = defineHandler({
  json: z.object({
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
    ids: z.array(z.int()).meta({ description: 'List of OSD ids the flags should be applied to.' }),
  }),
  response: z.union([
    z.object({
      added: z.array(z.string()).meta({ description: 'List of added flags' }),
      ids: z.array(z.int()).meta({ description: 'List of updated OSDs' }),
      removed: z.array(z.string()).meta({ description: 'List of removed flags' }),
    }),
    z.object({}),
  ]),
})

export const getApiOsdSafeToDeleteHandler = defineHandler({
  query: z.object({ svc_ids: z.string() }),
  response: z.object({}),
})

export const getApiOsdSafeToDestroyHandler = defineHandler({
  query: z.object({ ids: z.string() }),
  response: z.object({
    active: z.array(z.int()).meta({ description: '' }),
    is_safe_to_destroy: z.boolean().meta({ description: 'Is OSD safe to destroy?' }),
    missing_stats: z.array(z.string()).meta({ description: '' }),
    safe_to_destroy: z.array(z.string()).meta({ description: 'Is OSD safe to destroy?' }),
    stored_pgs: z.array(z.string()).meta({ description: 'Stored Pool groups in Osd' }),
  }),
})

export const getApiOsdSettingsHandler = defineHandler({ response: z.object({}) })

export const getApiOsdSvcIdHandler = defineHandler({
  param: z.object({ svc_id: z.string() }),
  response: z.object({}),
})

export const putApiOsdSvcIdHandler = defineHandler({
  param: z.object({ svc_id: z.string() }),
  json: z.object({ device_class: z.string() }),
  response: z.object({}),
})

export const deleteApiOsdSvcIdHandler = defineHandler({
  param: z.object({ svc_id: z.string() }),
  query: z.object({ preserve_id: z.string().exactOptional(), force: z.string().exactOptional() }),
  response: z.object({}),
})

export const postApiOsdSvcIdDestroyHandler = defineHandler({
  param: z.object({ svc_id: z.string() }),
  response: z.object({}),
})

export const getApiOsdSvcIdDevicesHandler = defineHandler({
  param: z.object({ svc_id: z.string() }),
  response: z.object({}),
})

export const getApiOsdSvcIdHistogramHandler = defineHandler({
  param: z.object({ svc_id: z.string() }),
  response: z.object({}),
})

export const putApiOsdSvcIdMarkHandler = defineHandler({
  param: z.object({ svc_id: z.string() }),
  json: z.object({ action: z.string() }),
  response: z.object({}),
})

export const postApiOsdSvcIdPurgeHandler = defineHandler({
  param: z.object({ svc_id: z.string() }),
  response: z.object({}),
})

export const postApiOsdSvcIdReweightHandler = defineHandler({
  param: z.object({ svc_id: z.string() }),
  json: z.object({ weight: z.string() }),
  response: z.object({}),
})

export const postApiOsdSvcIdScrubHandler = defineHandler({
  param: z.object({ svc_id: z.string() }),
  query: z.object({ deep: z.stringbool().exactOptional() }),
  json: z.object({ deep: z.boolean().default(false).exactOptional() }),
  response: z.object({}),
})

export const getApiOsdSvcIdSmartHandler = defineHandler({
  param: z.object({ svc_id: z.string() }),
  response: z.object({}),
})

export const getApiPerfCountersHandler = defineHandler({
  response: z.object({
    'mon.a': z
      .object({
        '.cache_bytes': z
          .object({
            description: z.string().meta({ description: '' }),
            nick: z.string().meta({ description: '' }),
            priority: z.int().meta({ description: '' }),
            type: z.int().meta({ description: '' }),
            units: z.int().meta({ description: '' }),
            value: z.int().meta({ description: '' }),
          })
          .meta({ description: '' }),
      })
      .meta({ description: 'Service ID' }),
  }),
})

export const getApiPerfCountersMdsServiceIdHandler = defineHandler({
  param: z.object({ service_id: z.string() }),
  response: z.object({}),
})

export const getApiPerfCountersMgrServiceIdHandler = defineHandler({
  param: z.object({ service_id: z.string() }),
  response: z.object({}),
})

export const getApiPerfCountersMonServiceIdHandler = defineHandler({
  param: z.object({ service_id: z.string() }),
  response: z.object({}),
})

export const getApiPerfCountersOsdServiceIdHandler = defineHandler({
  param: z.object({ service_id: z.string() }),
  response: z.object({}),
})

export const getApiPerfCountersRbdMirrorServiceIdHandler = defineHandler({
  param: z.object({ service_id: z.string() }),
  response: z.object({}),
})

export const getApiPerfCountersRgwServiceIdHandler = defineHandler({
  param: z.object({ service_id: z.string() }),
  response: z.object({}),
})

export const getApiPerfCountersTcmuRunnerServiceIdHandler = defineHandler({
  param: z.object({ service_id: z.string() }),
  response: z.object({}),
})

export const getApiPoolHandler = defineHandler({
  query: z.object({ attrs: z.string().exactOptional(), stats: z.stringbool().exactOptional() }),
  response: z.array(
    z.object({
      application_metadata: z.array(z.string()).meta({ description: '' }).exactOptional(),
      auid: z.int().meta({ description: '' }).exactOptional(),
      cache_min_evict_age: z.int().meta({ description: '' }).exactOptional(),
      cache_min_flush_age: z.int().meta({ description: '' }).exactOptional(),
      cache_mode: z.string().meta({ description: '' }).exactOptional(),
      cache_target_dirty_high_ratio_micro: z.int().meta({ description: '' }).exactOptional(),
      cache_target_dirty_ratio_micro: z.int().meta({ description: '' }).exactOptional(),
      cache_target_full_ratio_micro: z.int().meta({ description: '' }).exactOptional(),
      create_time: z.string().meta({ description: '' }).exactOptional(),
      crush_rule: z.string().meta({ description: '' }).exactOptional(),
      erasure_code_profile: z.string().meta({ description: '' }).exactOptional(),
      expected_num_objects: z.int().meta({ description: '' }).exactOptional(),
      fast_read: z.boolean().meta({ description: '' }).exactOptional(),
      flags: z.int().meta({ description: '' }).exactOptional(),
      flags_names: z.string().meta({ description: 'flags name' }).exactOptional(),
      grade_table: z.array(z.string()).meta({ description: '' }).exactOptional(),
      hit_set_count: z.int().meta({ description: '' }).exactOptional(),
      hit_set_grade_decay_rate: z.int().meta({ description: '' }).exactOptional(),
      hit_set_params: z
        .object({ type: z.string().meta({ description: '' }) })
        .meta({ description: '' })
        .exactOptional(),
      hit_set_period: z.int().meta({ description: '' }).exactOptional(),
      hit_set_search_last_n: z.int().meta({ description: '' }).exactOptional(),
      last_change: z.string().meta({ description: '' }).exactOptional(),
      last_force_op_resend: z.string().meta({ description: '' }).exactOptional(),
      last_force_op_resend_preluminous: z.string().meta({ description: '' }).exactOptional(),
      last_force_op_resend_prenautilus: z.string().meta({ description: '' }).exactOptional(),
      last_pg_merge_meta: z
        .object({
          last_epoch_clean: z.int().meta({ description: '' }),
          last_epoch_started: z.int().meta({ description: '' }),
          ready_epoch: z.int().meta({ description: '' }),
          source_pgid: z.string().meta({ description: '' }),
          source_version: z.string().meta({ description: '' }),
          target_version: z.string().meta({ description: '' }),
        })
        .meta({ description: '' })
        .exactOptional(),
      min_read_recency_for_promote: z.int().meta({ description: '' }).exactOptional(),
      min_size: z.int().meta({ description: '' }).exactOptional(),
      min_write_recency_for_promote: z.int().meta({ description: '' }).exactOptional(),
      object_hash: z.int().meta({ description: '' }).exactOptional(),
      options: z
        .object({
          pg_num_max: z.int().meta({ description: '' }),
          pg_num_min: z.int().meta({ description: '' }),
        })
        .meta({ description: '' })
        .exactOptional(),
      pg_autoscale_mode: z.string().meta({ description: '' }).exactOptional(),
      pg_num: z.int().meta({ description: '' }).exactOptional(),
      pg_num_pending: z.int().meta({ description: '' }).exactOptional(),
      pg_num_target: z.int().meta({ description: '' }).exactOptional(),
      pg_placement_num: z.int().meta({ description: '' }).exactOptional(),
      pg_placement_num_target: z.int().meta({ description: '' }).exactOptional(),
      pool: z.int().meta({ description: 'pool id' }).exactOptional(),
      pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
      pool_snaps: z.array(z.string()).meta({ description: '' }).exactOptional(),
      quota_max_bytes: z.int().meta({ description: '' }).exactOptional(),
      quota_max_objects: z.int().meta({ description: '' }).exactOptional(),
      read_tier: z.int().meta({ description: '' }).exactOptional(),
      removed_snaps: z.array(z.string()).meta({ description: '' }).exactOptional(),
      size: z.int().meta({ description: 'pool size' }).exactOptional(),
      snap_epoch: z.int().meta({ description: '' }).exactOptional(),
      snap_mode: z.string().meta({ description: '' }).exactOptional(),
      snap_seq: z.int().meta({ description: '' }).exactOptional(),
      stripe_width: z.int().meta({ description: '' }).exactOptional(),
      target_max_bytes: z.int().meta({ description: '' }).exactOptional(),
      target_max_objects: z.int().meta({ description: '' }).exactOptional(),
      tier_of: z.int().meta({ description: '' }).exactOptional(),
      tiers: z.array(z.string()).meta({ description: '' }).exactOptional(),
      type: z.string().meta({ description: 'type of pool' }).exactOptional(),
      use_gmt_hitset: z.boolean().meta({ description: '' }).exactOptional(),
      write_tier: z.int().meta({ description: '' }).exactOptional(),
    }),
  ),
})

export const postApiPoolHandler = defineHandler({
  json: z.object({ pool: z.string().default('rbd-mirror').exactOptional() }),
  response: z.object({}),
})

export const getApiPoolPoolNameHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  query: z.object({ attrs: z.string().exactOptional(), stats: z.stringbool().exactOptional() }),
  response: z.object({}),
})

export const putApiPoolPoolNameHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  json: z.object({
    application_metadata: z.string().exactOptional(),
    configuration: z.string().exactOptional(),
    flags: z.string().exactOptional(),
    rbd_mirroring: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiPoolPoolNameHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  response: z.object({}),
})

export const getApiPoolPoolNameConfigurationHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  response: z.object({}),
})

export const postApiPoolPoolNameMigrateHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  json: z.object({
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
  response: z.object({}),
})

export const getApiPrometheusHandler = defineHandler({
  query: z.object({ cluster_filter: z.stringbool().exactOptional() }),
  response: z.object({}),
})

export const getApiPrometheusAlertgroupHandler = defineHandler({
  query: z.object({ cluster_filter: z.stringbool().exactOptional() }),
  response: z.object({}),
})

export const getApiPrometheusDataHandler = defineHandler({ response: z.object({}) })

export const getApiPrometheusNotificationsHandler = defineHandler({ response: z.object({}) })

export const getApiPrometheusPrometheusQueryDataHandler = defineHandler({ response: z.object({}) })

export const putApiPrometheusRemoveRemoteWriteHandler = defineHandler({
  json: z.object({ url: z.string() }),
  response: z.object({}),
})

export const getApiPrometheusRulesHandler = defineHandler({ response: z.object({}) })

export const putApiPrometheusSetRemoteWriteHandler = defineHandler({
  json: z.object({ remote_write_allowed_metrics: z.string(), remote_write_url: z.string() }),
  response: z.object({}),
})

export const postApiPrometheusSilenceHandler = defineHandler({ response: z.object({}) })

export const deleteApiPrometheusSilenceSIdHandler = defineHandler({
  param: z.object({ s_id: z.string() }),
  response: z.object({}),
})

export const getApiPrometheusSilencesHandler = defineHandler({ response: z.object({}) })

export const getApiRgwAccountsHandler = defineHandler({
  query: z.object({
    daemon_name: z.string().exactOptional(),
    detailed: z.stringbool().exactOptional(),
  }),
  response: z.object({}),
})

export const postApiRgwAccountsHandler = defineHandler({
  json: z.object({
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
  response: z.object({}),
})

export const getApiRgwAccountsExistsHandler = defineHandler({
  query: z.object({ account_name: z.string(), daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const getApiRgwAccountsAccountIdHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  query: z.object({ daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const putApiRgwAccountsAccountIdHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  json: z.object({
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
  response: z.object({}),
})

export const deleteApiRgwAccountsAccountIdHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  query: z.object({ daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const putApiRgwAccountsAccountIdQuotaHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  json: z.object({
    enabled: z.string(),
    max_objects: z.string().meta({ description: 'Max objects' }),
    max_size: z.string().meta({ description: 'Max size' }),
    quota_type: z.string().meta({ description: 'Quota type' }),
  }),
  response: z.object({}),
})

export const putApiRgwAccountsAccountIdQuotaStatusHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  json: z.object({
    quota_status: z.string().meta({ description: 'Quota status' }),
    quota_type: z.string().meta({ description: 'Quota type' }),
  }),
  response: z.object({}),
})

export const getApiRgwAccountsAccountIdRolesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({}),
})

export const putApiRgwAccountsAccountIdRolesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ max_session_duration: z.string(), role_name: z.string() }),
  response: z.object({}),
})

export const postApiRgwAccountsAccountIdRolesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    role_assume_policy_doc: z.string().default('').exactOptional(),
    role_name: z.string().default('').exactOptional(),
    role_path: z.string().default('').exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRgwAccountsAccountIdRolesRoleNameHandler = defineHandler({
  param: z.object({
    role_name: z.string(),
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({}),
})

export const deleteApiRgwAccountsAccountIdRolesRoleNameHandler = defineHandler({
  param: z.object({
    role_name: z.string(),
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({}),
})

export const getApiRgwAccountsAccountIdRolesRoleNamePolicyHandler = defineHandler({
  param: z.object({ role_name: z.string(), account_id: z.string() }),
  response: z.object({}),
})

export const postApiRgwAccountsAccountIdRolesRoleNamePolicyHandler = defineHandler({
  param: z.object({ role_name: z.string(), account_id: z.string() }),
  json: z.object({
    policy_doc: z.string().meta({ description: 'Policy document JSON' }),
    policy_name: z.string().meta({ description: 'Policy name' }),
  }),
  response: z.object({}),
})

export const getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameHandler = defineHandler({
  param: z.object({ role_name: z.string(), policy_name: z.string(), account_id: z.string() }),
  response: z.object({}),
})

export const deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameHandler = defineHandler({
  param: z.object({ role_name: z.string(), policy_name: z.string(), account_id: z.string() }),
  response: z.object({}),
})

export const getApiRgwBucketHandler = defineHandler({
  query: z.object({
    stats: z.stringbool().exactOptional(),
    daemon_name: z.string().exactOptional(),
    uid: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const postApiRgwBucketHandler = defineHandler({
  json: z.object({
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
  response: z.object({}),
})

export const deleteApiRgwBucketDeleteEncryptionHandler = defineHandler({
  query: z.object({
    bucket_name: z.string(),
    daemon_name: z.string().exactOptional(),
    owner: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRgwBucketGetEncryptionHandler = defineHandler({
  query: z.object({
    bucket_name: z.string(),
    daemon_name: z.string().exactOptional(),
    owner: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRgwBucketGetEncryptionConfigHandler = defineHandler({
  query: z.object({ daemon_name: z.string().exactOptional(), owner: z.string().exactOptional() }),
  response: z.object({}),
})

export const getApiRgwBucketLifecycleHandler = defineHandler({
  query: z.object({
    bucket_name: z.string().exactOptional(),
    daemon_name: z.string().exactOptional(),
    owner: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const putApiRgwBucketLifecycleHandler = defineHandler({
  json: z.object({
    bucket_name: z.string().default('').exactOptional(),
    daemon_name: z.string().exactOptional(),
    lifecycle: z.string().default('').exactOptional(),
    owner: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRgwBucketNotificationHandler = defineHandler({
  query: z.object({
    bucket_name: z.string(),
    daemon_name: z.string().exactOptional(),
    owner: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const putApiRgwBucketNotificationHandler = defineHandler({
  json: z.object({
    bucket_name: z.string(),
    daemon_name: z.string().exactOptional(),
    notification: z.string().default('').exactOptional(),
    owner: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiRgwBucketNotificationHandler = defineHandler({
  query: z.object({
    bucket_name: z.string(),
    notification_id: z.string(),
    daemon_name: z.string().exactOptional(),
    owner: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRgwBucketRatelimitHandler = defineHandler({
  query: z.object({ daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const putApiRgwBucketSetEncryptionConfigHandler = defineHandler({
  json: z.object({
    config: z.string().exactOptional(),
    daemon_name: z.string().exactOptional(),
    encryption_type: z.string().exactOptional(),
    kms_provider: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRgwBucketBucketHandler = defineHandler({
  param: z.object({ bucket: z.string() }),
  query: z.object({ daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const putApiRgwBucketBucketHandler = defineHandler({
  param: z.object({ bucket: z.string() }),
  json: z.object({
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
  response: z.object({}),
})

export const deleteApiRgwBucketBucketHandler = defineHandler({
  param: z.object({ bucket: z.string() }),
  query: z.object({ daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const getApiRgwBucketUidRatelimitHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  query: z.object({ daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const putApiRgwBucketUidRatelimitHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  json: z.object({
    daemon_name: z.string().exactOptional(),
    enabled: z.string(),
    max_read_bytes: z.string(),
    max_read_ops: z.string(),
    max_write_bytes: z.string(),
    max_write_ops: z.string(),
  }),
  response: z.object({}),
})

export const getApiRgwDaemonHandler = defineHandler({
  response: z.array(
    z.object({
      http_port: z.int().meta({ description: 'HTTP Port' }).exactOptional(),
      id: z.string().meta({ description: 'Daemon ID' }).exactOptional(),
      port: z.int().meta({ description: 'Port' }).exactOptional(),
      server_hostname: z.string().meta({ description: '' }).exactOptional(),
      version: z.string().meta({ description: 'Ceph Version' }).exactOptional(),
      zone_name: z.string().meta({ description: 'Zone' }).exactOptional(),
      zonegroup_name: z.string().meta({ description: 'Zone Group' }).exactOptional(),
    }),
  ),
})

export const putApiRgwDaemonSetMultisiteConfigHandler = defineHandler({
  json: z.object({
    daemon_name: z.string().exactOptional(),
    realm_name: z.string().exactOptional(),
    zone_name: z.string().exactOptional(),
    zonegroup_name: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRgwDaemonSvcIdHandler = defineHandler({
  param: z.object({ svc_id: z.string() }),
  response: z.object({}),
})

export const putApiRgwMultisiteSyncFlowHandler = defineHandler({
  json: z.object({
    bucket_name: z.string().default('').exactOptional(),
    daemon_name: z.string().default('').exactOptional(),
    destination_zone: z.string().exactOptional(),
    flow_id: z.string(),
    flow_type: z.string(),
    group_id: z.string(),
    source_zone: z.string().exactOptional(),
    zones: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdHandler = defineHandler({
  param: z.object({ flow_id: z.string(), flow_type: z.string(), group_id: z.string() }),
  query: z.object({
    source_zone: z.string().exactOptional(),
    destination_zone: z.string().exactOptional(),
    zones: z.string().exactOptional(),
    bucket_name: z.string().exactOptional(),
    daemon_name: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const putApiRgwMultisiteSyncPipeHandler = defineHandler({
  json: z.object({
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
  response: z.object({}),
})

export const deleteApiRgwMultisiteSyncPipeGroupIdPipeIdHandler = defineHandler({
  param: z.object({ group_id: z.string(), pipe_id: z.string() }),
  query: z.object({
    source_zones: z.string().exactOptional(),
    destination_zones: z.string().exactOptional(),
    bucket_name: z.string().exactOptional(),
    daemon_name: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRgwMultisiteSyncPolicyHandler = defineHandler({
  query: z.object({
    bucket_name: z.string().exactOptional(),
    zonegroup_name: z.string().exactOptional(),
    all_policy: z.string().exactOptional(),
    daemon_name: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const putApiRgwMultisiteSyncPolicyGroupHandler = defineHandler({
  json: z.object({
    bucket_name: z.string().default('').exactOptional(),
    daemon_name: z.string().default('').exactOptional(),
    group_id: z.string(),
    status: z.string(),
  }),
  response: z.object({}),
})

export const postApiRgwMultisiteSyncPolicyGroupHandler = defineHandler({
  json: z.object({
    bucket_name: z.string().default('').exactOptional(),
    daemon_name: z.string().default('').exactOptional(),
    group_id: z.string(),
    status: z.string(),
  }),
  response: z.object({}),
})

export const getApiRgwMultisiteSyncPolicyGroupGroupIdHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  query: z.object({
    bucket_name: z.string().exactOptional(),
    daemon_name: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiRgwMultisiteSyncPolicyGroupGroupIdHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  query: z.object({
    bucket_name: z.string().exactOptional(),
    daemon_name: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRgwMultisiteSyncStatusHandler = defineHandler({
  query: z.object({ daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const getApiRgwRealmHandler = defineHandler({
  query: z.object({ replicable: z.string().exactOptional() }),
  response: z.object({}),
})

export const postApiRgwRealmHandler = defineHandler({
  json: z.object({ default: z.string(), realm_name: z.string() }),
  response: z.object({}),
})

export const getApiRgwRealmGetAllRealmsInfoHandler = defineHandler({ response: z.object({}) })

export const getApiRgwRealmGetRealmTokensHandler = defineHandler({ response: z.object({}) })

export const postApiRgwRealmImportRealmTokenHandler = defineHandler({
  json: z.object({
    placement_spec: z.string().exactOptional(),
    port: z.string(),
    realm_token: z.string(),
    tier_type: z.string().exactOptional(),
    zone_name: z.string(),
  }),
  response: z.object({}),
})

export const getApiRgwRealmRealmNameHandler = defineHandler({
  param: z.object({ realm_name: z.string() }),
  response: z.object({}),
})

export const putApiRgwRealmRealmNameHandler = defineHandler({
  param: z.object({ realm_name: z.string() }),
  json: z.object({ default: z.string().default('').exactOptional(), new_realm_name: z.string() }),
  response: z.object({}),
})

export const deleteApiRgwRealmRealmNameHandler = defineHandler({
  param: z.object({ realm_name: z.string() }),
  response: z.object({}),
})

export const getApiRgwSiteHandler = defineHandler({
  query: z.object({ query: z.string().exactOptional(), daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const getApiRgwTopicHandler = defineHandler({ response: z.object({}) })

export const postApiRgwTopicHandler = defineHandler({
  json: z.object({
    ack_level: z.string().meta({ description: 'Amqp ack level' }).exactOptional(),
    amqp_exchange: z.string().meta({ description: 'Amqp exchange' }).exactOptional(),
    ca_location: z.string().meta({ description: 'Ca location' }).exactOptional(),
    cloud_events: z.string().default('false').meta({ description: 'Cloud events' }).exactOptional(),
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
    retry_sleep_duration: z.string().meta({ description: 'Retry sleep duration' }).exactOptional(),
    time_to_live: z.string().meta({ description: 'Time to live' }).exactOptional(),
    use_ssl: z.boolean().default(false).meta({ description: 'Use ssl' }).exactOptional(),
    verify_ssl: z.boolean().default(false).meta({ description: 'Verify ssl' }).exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRgwTopicKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: z.object({}),
})

export const deleteApiRgwTopicKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: z.object({}),
})

export const getApiRgwUserHandler = defineHandler({
  query: z.object({
    daemon_name: z.string().exactOptional(),
    detailed: z.stringbool().exactOptional(),
  }),
  response: z.object({
    list_of_users: z.array(z.string()).meta({ description: 'list of rgw users' }),
  }),
})

export const postApiRgwUserHandler = defineHandler({
  json: z.object({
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
  response: z.object({}),
})

export const getApiRgwUserGetEmailsHandler = defineHandler({
  query: z.object({ daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const getApiRgwUserRatelimitHandler = defineHandler({
  query: z.object({ daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const getApiRgwUserUidHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  query: z.object({
    daemon_name: z.string().exactOptional(),
    stats: z.stringbool().exactOptional(),
  }),
  response: z.object({}),
})

export const putApiRgwUserUidHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  json: z.object({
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
  response: z.object({}),
})

export const deleteApiRgwUserUidHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  query: z.object({ daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const postApiRgwUserUidCapabilityHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  json: z.object({ daemon_name: z.string().exactOptional(), perm: z.string(), type: z.string() }),
  response: z.object({}),
})

export const deleteApiRgwUserUidCapabilityHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  query: z.object({ type: z.string(), perm: z.string(), daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const postApiRgwUserUidKeyHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  json: z.object({
    access_key: z.string().exactOptional(),
    daemon_name: z.string().exactOptional(),
    generate_key: z.string().default('true').exactOptional(),
    key_type: z.string().default('s3').exactOptional(),
    secret_key: z.string().exactOptional(),
    subuser: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiRgwUserUidKeyHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  query: z.object({
    key_type: z.string().exactOptional(),
    subuser: z.string().exactOptional(),
    access_key: z.string().exactOptional(),
    daemon_name: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRgwUserUidQuotaHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  query: z.object({ daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const putApiRgwUserUidQuotaHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  json: z.object({
    daemon_name: z.string().exactOptional(),
    enabled: z.string(),
    max_objects: z.string(),
    max_size_kb: z.int(),
    quota_type: z.string(),
  }),
  response: z.object({}),
})

export const getApiRgwUserUidRatelimitHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  query: z.object({ daemon_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const putApiRgwUserUidRatelimitHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  json: z.object({
    daemon_name: z.string().exactOptional(),
    enabled: z.boolean().default(false).exactOptional(),
    max_read_bytes: z.int().default(0).exactOptional(),
    max_read_ops: z.int().default(0).exactOptional(),
    max_write_bytes: z.int().default(0).exactOptional(),
    max_write_ops: z.int().default(0).exactOptional(),
  }),
  response: z.object({}),
})

export const postApiRgwUserUidSubuserHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  json: z.object({
    access: z.string(),
    access_key: z.string().exactOptional(),
    daemon_name: z.string().exactOptional(),
    generate_secret: z.string().default('true').exactOptional(),
    key_type: z.string().default('s3').exactOptional(),
    secret_key: z.string().exactOptional(),
    subuser: z.string(),
  }),
  response: z.object({}),
})

export const deleteApiRgwUserUidSubuserSubuserHandler = defineHandler({
  param: z.object({ uid: z.string(), subuser: z.string() }),
  query: z.object({
    purge_keys: z.string().exactOptional(),
    daemon_name: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRgwZoneHandler = defineHandler({ response: z.object({}) })

export const postApiRgwZoneHandler = defineHandler({
  json: z.object({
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
  response: z.object({}),
})

export const putApiRgwZoneCreateSystemUserHandler = defineHandler({
  json: z.object({ userName: z.string(), zoneName: z.string() }),
  response: z.object({}),
})

export const getApiRgwZoneGetAllZonesInfoHandler = defineHandler({ response: z.object({}) })

export const getApiRgwZoneGetPoolNamesHandler = defineHandler({ response: z.object({}) })

export const getApiRgwZoneGetUserListHandler = defineHandler({
  query: z.object({ zoneName: z.string().exactOptional(), realmName: z.string().exactOptional() }),
  response: z.object({}),
})

export const putApiRgwZoneStorageClassHandler = defineHandler({
  json: z.object({
    compression: z.string().default('').exactOptional(),
    data_pool: z.string(),
    placement_target: z.string(),
    storage_class: z.string(),
    zone_name: z.string(),
  }),
  response: z.object({}),
})

export const postApiRgwZoneStorageClassHandler = defineHandler({
  json: z.object({
    compression: z.string().default('').exactOptional(),
    data_pool: z.string(),
    placement_target: z.string(),
    storage_class: z.string(),
    zone_name: z.string(),
  }),
  response: z.object({}),
})

export const getApiRgwZoneZoneNameHandler = defineHandler({
  param: z.object({ zone_name: z.string() }),
  response: z.object({}),
})

export const putApiRgwZoneZoneNameHandler = defineHandler({
  param: z.object({ zone_name: z.string() }),
  json: z.object({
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
  response: z.object({}),
})

export const deleteApiRgwZoneZoneNameHandler = defineHandler({
  param: z.object({ zone_name: z.string() }),
  query: z.object({
    delete_pools: z.string(),
    pools: z.string().exactOptional(),
    zonegroup_name: z.string().exactOptional(),
    realm_name: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRgwZonegroupHandler = defineHandler({ response: z.object({}) })

export const postApiRgwZonegroupHandler = defineHandler({
  json: z.object({
    default: z.string().exactOptional(),
    master: z.string().exactOptional(),
    realm_name: z.string(),
    zonegroup_endpoints: z.string().exactOptional(),
    zonegroup_name: z.string(),
  }),
  response: z.object({}),
})

export const getApiRgwZonegroupGetAllZonegroupsInfoHandler = defineHandler({
  response: z.object({}),
})

export const getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdHandler = defineHandler({
  param: z.object({ placement_id: z.string() }),
  response: z.object({}),
})

export const putApiRgwZonegroupStorageClassHandler = defineHandler({
  json: z.object({ placement_targets: z.string().exactOptional(), zone_group: z.string() }),
  response: z.object({}),
})

export const postApiRgwZonegroupStorageClassHandler = defineHandler({
  json: z.object({ placement_targets: z.string().exactOptional(), zone_group: z.string() }),
  response: z.object({}),
})

export const deleteApiRgwZonegroupStorageClassPlacementIdStorageClassHandler = defineHandler({
  param: z.object({ placement_id: z.string(), storage_class: z.string() }),
  query: z.object({ zone_name: z.string().exactOptional() }),
  response: z.object({}),
})

export const getApiRgwZonegroupZonegroupNameHandler = defineHandler({
  param: z.object({ zonegroup_name: z.string() }),
  response: z.object({}),
})

export const putApiRgwZonegroupZonegroupNameHandler = defineHandler({
  param: z.object({ zonegroup_name: z.string() }),
  json: z.object({
    add_zones: z.string().exactOptional(),
    default: z.string().default('').exactOptional(),
    master: z.string().default('').exactOptional(),
    new_zonegroup_name: z.string(),
    placement_targets: z.string().exactOptional(),
    realm_name: z.string(),
    remove_zones: z.string().exactOptional(),
    zonegroup_endpoints: z.string().default('').exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiRgwZonegroupZonegroupNameHandler = defineHandler({
  param: z.object({ zonegroup_name: z.string() }),
  query: z.object({
    delete_pools: z.string(),
    pools: z.string().exactOptional(),
    realm_name: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRoleHandler = defineHandler({
  response: z.array(
    z.object({
      description: z.string().meta({ description: 'Role Descriptions' }).exactOptional(),
      name: z.string().meta({ description: 'Role Name' }).exactOptional(),
      scopes_permissions: z
        .object({ cephfs: z.array(z.string()).meta({ description: '' }) })
        .meta({ description: '' })
        .exactOptional(),
      system: z.boolean().meta({ description: '' }).exactOptional(),
    }),
  ),
})

export const postApiRoleHandler = defineHandler({
  json: z.object({
    description: z.string().exactOptional(),
    name: z.string().exactOptional(),
    scopes_permissions: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiRoleNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({}),
})

export const putApiRoleNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.object({
    description: z.string().exactOptional(),
    scopes_permissions: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiRoleNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({}),
})

export const postApiRoleNameCloneHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.object({ new_name: z.string() }),
  response: z.object({}),
})

export const getApiServiceHandler = defineHandler({
  query: z.object({
    service_name: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const postApiServiceHandler = defineHandler({
  json: z.object({ service_name: z.string(), service_spec: z.string() }),
  response: z.object({}),
})

export const getApiServiceCertificateHandler = defineHandler({
  query: z.object({
    status: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    service_type: z.string().exactOptional(),
    include_cephadm_signed: z.stringbool().exactOptional(),
  }),
  response: z.array(
    z.object({
      cert_name: z.string().meta({ description: 'Certificate name' }).exactOptional(),
      common_name: z.string().meta({ description: 'Certificate common name (CN)' }).exactOptional(),
      days_to_expiration: z
        .int()
        .meta({ description: 'Days remaining until expiration' })
        .exactOptional(),
      expiry_date: z.string().meta({ description: 'Certificate expiration date' }).exactOptional(),
      issuer: z
        .string()
        .meta({ description: 'Certificate issuer distinguished name' })
        .exactOptional(),
      scope: z
        .string()
        .meta({ description: 'Certificate scope (SERVICE, HOST, or GLOBAL)' })
        .exactOptional(),
      signed_by: z
        .string()
        .meta({ description: 'Certificate issuer (user or cephadm)' })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: 'Certificate status (valid, expiring, expired, invalid)' })
        .exactOptional(),
      target: z
        .string()
        .meta({ description: 'Certificate target (service name or hostname)' })
        .exactOptional(),
    }),
  ),
})

export const getApiServiceCertificateRootCaHandler = defineHandler({
  response: z.object({
    certificate: z.string().meta({ description: 'Root CA certificate in PEM format' }),
  }),
})

export const getApiServiceCertificateServiceNameHandler = defineHandler({
  param: z.object({ service_name: z.string() }),
  response: z.object({}),
})

export const getApiServiceKnownTypesHandler = defineHandler({ response: z.object({}) })

export const getApiServiceServiceNameHandler = defineHandler({
  param: z.object({ service_name: z.string() }),
  response: z.object({}),
})

export const putApiServiceServiceNameHandler = defineHandler({
  param: z.object({ service_name: z.string() }),
  json: z.object({ service_spec: z.string() }),
  response: z.object({}),
})

export const deleteApiServiceServiceNameHandler = defineHandler({
  param: z.object({ service_name: z.string() }),
  response: z.object({}),
})

export const getApiServiceServiceNameDaemonsHandler = defineHandler({
  param: z.object({ service_name: z.string() }),
  response: z.object({}),
})

export const getApiSettingsHandler = defineHandler({
  query: z.object({ names: z.string().exactOptional() }),
  response: z.array(
    z.object({
      default: z.boolean().meta({ description: 'Default Settings' }).exactOptional(),
      name: z.string().meta({ description: 'Settings Name' }).exactOptional(),
      type: z.string().meta({ description: 'Type of Settings' }).exactOptional(),
      value: z.boolean().meta({ description: 'Settings Value' }).exactOptional(),
    }),
  ),
})

export const putApiSettingsHandler = defineHandler({ response: z.object({}) })

export const getApiSettingsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({}),
})

export const putApiSettingsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.object({ value: z.string() }),
  response: z.object({}),
})

export const deleteApiSettingsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({}),
})

export const getApiSmbClusterHandler = defineHandler({
  response: z.array(
    z.object({
      auth_mode: z
        .string()
        .meta({ description: "Either 'active-directory' or 'user'" })
        .exactOptional(),
      cluster_id: z
        .string()
        .meta({ description: 'Unique identifier for the cluster' })
        .exactOptional(),
      custom_dns: z
        .array(z.string())
        .meta({ description: 'List of custom DNS server addresses' })
        .exactOptional(),
      domain_settings: z
        .object({
          join_sources: z
            .array(
              z.object({
                ref: z
                  .string()
                  .meta({ description: 'Reference identifier for the join auth resource' }),
                source_type: z.string().meta({ description: 'resource' }),
              }),
            )
            .meta({ description: 'List of join auth sources for domain settings' }),
          realm: z.string().meta({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
        })
        .meta({ description: 'Domain-specific settings for active-directory auth mode' })
        .exactOptional(),
      intent: z
        .string()
        .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" })
        .exactOptional(),
      placement: z
        .object({ count: z.int().meta({ description: 'Number of instances to place' }) })
        .meta({ description: 'Placement configuration for the resource' })
        .exactOptional(),
      public_addrs: z
        .array(
          z.object({
            address: z
              .string()
              .meta({
                description: "This address will be assigned to one of the host's network devices",
              }),
            destination: z
              .string()
              .meta({ description: 'Defines where the system will assign the managed IPs.' }),
          }),
        )
        .meta({ description: 'Public Address' })
        .exactOptional(),
      resource_type: z.string().meta({ description: 'ceph.smb.cluster' }).exactOptional(),
      user_group_settings: z
        .array(
          z.object({
            ref: z
              .string()
              .meta({ description: 'Reference identifier for the user group resource' }),
            source_type: z.string().meta({ description: 'resource' }),
          }),
        )
        .meta({ description: 'User group settings for user auth mode' })
        .exactOptional(),
    }),
  ),
})

export const postApiSmbClusterHandler = defineHandler({
  json: z.object({ cluster_resource: z.string().meta({ description: 'cluster_resource' }) }),
  response: z.union([
    z.object({
      results: z
        .array(
          z.object({
            resource: z
              .object({
                auth_mode: z.string().meta({ description: "Either 'active-directory' or 'user'" }),
                cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
                custom_dns: z
                  .array(z.string())
                  .meta({ description: 'List of custom DNS server addresses' }),
                domain_settings: z
                  .object({
                    join_sources: z
                      .array(
                        z.object({
                          ref: z
                            .string()
                            .meta({
                              description: 'Reference identifier for the join auth resource',
                            }),
                          source_type: z.string().meta({ description: 'resource' }),
                        }),
                      )
                      .meta({ description: 'List of join auth sources for domain settings' }),
                    realm: z
                      .string()
                      .meta({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
                  })
                  .meta({ description: 'Domain-specific settings for active-directory auth mode' }),
                intent: z
                  .string()
                  .meta({
                    description: "Desired state of the resource, e.g., 'present' or 'removed'",
                  }),
                placement: z
                  .object({ count: z.int().meta({ description: 'Number of instances to place' }) })
                  .meta({ description: 'Placement configuration for the resource' }),
                public_addrs: z
                  .array(
                    z.object({
                      address: z
                        .string()
                        .meta({
                          description:
                            "This address will be assigned to one of the host's network devices",
                        }),
                      destination: z
                        .string()
                        .meta({
                          description: 'Defines where the system will assign the managed IPs.',
                        }),
                    }),
                  )
                  .meta({ description: 'Public Address' }),
                resource_type: z.string().meta({ description: 'ceph.smb.cluster' }),
                user_group_settings: z
                  .array(
                    z.object({
                      ref: z
                        .string()
                        .meta({ description: 'Reference identifier for the user group resource' }),
                      source_type: z.string().meta({ description: 'resource' }),
                    }),
                  )
                  .meta({ description: 'User group settings for user auth mode' }),
              })
              .meta({ description: 'Resource' }),
            state: z
              .string()
              .meta({
                description:
                  "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              }),
            success: z.boolean().meta({ description: 'Indicates if the operation was successful' }),
          }),
        )
        .meta({ description: 'List of operation results' }),
      success: z
        .boolean()
        .meta({ description: 'Indicates if the overall operation was successful' }),
    }),
    z.object({}),
  ]),
})

export const getApiSmbClusterClusterIdHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  response: z.object({
    auth_mode: z.string().meta({ description: "Either 'active-directory' or 'user'" }),
    cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
    custom_dns: z.array(z.string()).meta({ description: 'List of custom DNS server addresses' }),
    domain_settings: z
      .object({
        join_sources: z
          .array(
            z.object({
              ref: z
                .string()
                .meta({ description: 'Reference identifier for the join auth resource' }),
              source_type: z.string().meta({ description: 'resource' }),
            }),
          )
          .meta({ description: 'List of join auth sources for domain settings' }),
        realm: z.string().meta({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
      })
      .meta({ description: 'Domain-specific settings for active-directory auth mode' }),
    intent: z
      .string()
      .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" }),
    placement: z
      .object({ count: z.int().meta({ description: 'Number of instances to place' }) })
      .meta({ description: 'Placement configuration for the resource' }),
    public_addrs: z
      .array(
        z.object({
          address: z
            .string()
            .meta({
              description: "This address will be assigned to one of the host's network devices",
            }),
          destination: z
            .string()
            .meta({ description: 'Defines where the system will assign the managed IPs.' }),
        }),
      )
      .meta({ description: 'Public Address' }),
    resource_type: z.string().meta({ description: 'ceph.smb.cluster' }),
    user_group_settings: z
      .array(
        z.object({
          ref: z.string().meta({ description: 'Reference identifier for the user group resource' }),
          source_type: z.string().meta({ description: 'resource' }),
        }),
      )
      .meta({ description: 'User group settings for user auth mode' }),
  }),
})

export const deleteApiSmbClusterClusterIdHandler = defineHandler({
  param: z.object({ cluster_id: z.string() }),
  response: z.object({}),
})

export const getApiSmbJoinauthHandler = defineHandler({
  response: z.array(
    z.object({
      auth: z
        .object({
          password: z.string().meta({ description: 'Password for authentication' }),
          username: z.string().meta({ description: 'Username for authentication' }),
        })
        .meta({ description: 'Authentication credentials' })
        .exactOptional(),
      auth_id: z
        .string()
        .meta({ description: 'Unique identifier for the join auth resource' })
        .exactOptional(),
      intent: z
        .string()
        .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" })
        .exactOptional(),
      linked_to_cluster: z
        .string()
        .meta({
          description:
            'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
        })
        .exactOptional(),
      resource_type: z.string().meta({ description: 'ceph.smb.join.auth' }).exactOptional(),
    }),
  ),
})

export const postApiSmbJoinauthHandler = defineHandler({
  json: z.object({ join_auth: z.string() }),
  response: z.union([
    z.object({
      results: z
        .array(
          z.object({
            resource: z
              .object({
                auth: z
                  .object({
                    password: z.string().meta({ description: 'Password for authentication' }),
                    username: z.string().meta({ description: 'Username for authentication' }),
                  })
                  .meta({ description: 'Authentication credentials' }),
                auth_id: z
                  .string()
                  .meta({ description: 'Unique identifier for the join auth resource' }),
                intent: z
                  .string()
                  .meta({
                    description: "Desired state of the resource, e.g., 'present' or 'removed'",
                  }),
                linked_to_cluster: z
                  .string()
                  .meta({
                    description:
                      'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                  }),
                resource_type: z.string().meta({ description: 'ceph.smb.join.auth' }),
              })
              .meta({ description: 'Resource' }),
            state: z
              .string()
              .meta({
                description:
                  "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              }),
            success: z.boolean().meta({ description: 'Indicates if the operation was successful' }),
          }),
        )
        .meta({ description: 'List of operation results' }),
      success: z
        .boolean()
        .meta({ description: 'Indicates if the overall operation was successful' }),
    }),
    z.object({}),
  ]),
})

export const getApiSmbJoinauthAuthIdHandler = defineHandler({
  param: z.object({ auth_id: z.string() }),
  response: z.object({
    auth: z
      .object({
        password: z.string().meta({ description: 'Password for authentication' }),
        username: z.string().meta({ description: 'Username for authentication' }),
      })
      .meta({ description: 'Authentication credentials' }),
    auth_id: z.string().meta({ description: 'Unique identifier for the join auth resource' }),
    intent: z
      .string()
      .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" }),
    linked_to_cluster: z
      .string()
      .meta({
        description:
          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
      }),
    resource_type: z.string().meta({ description: 'ceph.smb.join.auth' }),
  }),
})

export const deleteApiSmbJoinauthAuthIdHandler = defineHandler({
  param: z.object({ auth_id: z.string() }),
  response: z.object({}),
})

export const getApiSmbShareHandler = defineHandler({
  query: z.object({ cluster_id: z.string().exactOptional() }),
  response: z.object({
    browseable: z.boolean().meta({ description: 'Indicates if the share is browseable' }),
    cephfs: z
      .object({
        path: z.string().meta({ description: 'Path within the CephFS file system' }),
        provider: z
          .string()
          .meta({ description: "Provider of the CephFS share, e.g., 'samba-vfs'" }),
        subvolume: z.string().meta({ description: 'Subvolume within the CephFS file system' }),
        subvolumegroup: z.string().meta({ description: 'Subvolume Group in CephFS file system' }),
        volume: z.string().meta({ description: 'Name of the CephFS file system' }),
      })
      .meta({ description: 'Configuration for the CephFS share' }),
    cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
    intent: z
      .string()
      .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" }),
    name: z.string().meta({ description: 'Name of the share' }),
    read_bw_limit: z.int().meta({ description: 'QoS: max read bandwidth B/s (0=disabled)' }),
    read_delay_max: z.int().meta({ description: 'QoS: max read delay in seconds (0-300)' }),
    read_iops_limit: z.int().meta({ description: 'QoS: max read IOPS (0=disabled)' }),
    readonly: z.boolean().meta({ description: 'Indicates if the share is read-only' }),
    resource_type: z.string().meta({ description: 'ceph.smb.share' }),
    share_id: z.string().meta({ description: 'Unique identifier for the share' }),
    write_bw_limit: z.int().meta({ description: 'QoS: max write bandwidth B/s (0=disabled)' }),
    write_delay_max: z.int().meta({ description: 'QoS: max write delay in seconds (0-300)' }),
    write_iops_limit: z.int().meta({ description: 'QoS: max write IOPS (0=disabled)' }),
  }),
})

export const postApiSmbShareHandler = defineHandler({
  json: z.object({ share_resource: z.string().meta({ description: 'share_resource' }) }),
  response: z.union([
    z.object({
      results: z
        .array(
          z.object({
            resource: z
              .object({
                browseable: z
                  .boolean()
                  .meta({ description: 'Indicates if the share is browseable' }),
                cephfs: z
                  .object({
                    path: z.string().meta({ description: 'Path within the CephFS file system' }),
                    provider: z
                      .string()
                      .meta({ description: "Provider of the CephFS share, e.g., 'samba-vfs'" }),
                    subvolume: z
                      .string()
                      .meta({ description: 'Subvolume within the CephFS file system' }),
                    subvolumegroup: z
                      .string()
                      .meta({ description: 'Subvolume Group in CephFS file system' }),
                    volume: z.string().meta({ description: 'Name of the CephFS file system' }),
                  })
                  .meta({ description: 'Configuration for the CephFS share' }),
                cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
                intent: z
                  .string()
                  .meta({
                    description: "Desired state of the resource, e.g., 'present' or 'removed'",
                  }),
                name: z.string().meta({ description: 'Name of the share' }),
                read_bw_limit: z
                  .int()
                  .meta({ description: 'QoS: max read bandwidth B/s (0=disabled)' }),
                read_delay_max: z
                  .int()
                  .meta({ description: 'QoS: max read delay in seconds (0-300)' }),
                read_iops_limit: z.int().meta({ description: 'QoS: max read IOPS (0=disabled)' }),
                readonly: z.boolean().meta({ description: 'Indicates if the share is read-only' }),
                resource_type: z.string().meta({ description: 'ceph.smb.share' }),
                share_id: z.string().meta({ description: 'Unique identifier for the share' }),
                write_bw_limit: z
                  .int()
                  .meta({ description: 'QoS: max write bandwidth B/s (0=disabled)' }),
                write_delay_max: z
                  .int()
                  .meta({ description: 'QoS: max write delay in seconds (0-300)' }),
                write_iops_limit: z.int().meta({ description: 'QoS: max write IOPS (0=disabled)' }),
              })
              .meta({ description: 'Resource' }),
            state: z
              .string()
              .meta({
                description:
                  "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              }),
            success: z.boolean().meta({ description: 'Indicates if the operation was successful' }),
          }),
        )
        .meta({ description: 'List of operation results' }),
      success: z
        .boolean()
        .meta({ description: 'Indicates if the overall operation was successful' }),
    }),
    z.object({}),
  ]),
})

export const putApiSmbShareQosHandler = defineHandler({
  json: z.object({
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
  response: z.object({}),
})

export const getApiSmbShareClusterIdShareIdHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), share_id: z.string() }),
  response: z.object({
    browseable: z.boolean().meta({ description: 'Indicates if the share is browseable' }),
    cephfs: z
      .object({
        path: z.string().meta({ description: 'Path within the CephFS file system' }),
        provider: z
          .string()
          .meta({ description: "Provider of the CephFS share, e.g., 'samba-vfs'" }),
        subvolume: z.string().meta({ description: 'Subvolume within the CephFS file system' }),
        subvolumegroup: z.string().meta({ description: 'Subvolume Group in CephFS file system' }),
        volume: z.string().meta({ description: 'Name of the CephFS file system' }),
      })
      .meta({ description: 'Configuration for the CephFS share' }),
    cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
    intent: z
      .string()
      .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" }),
    name: z.string().meta({ description: 'Name of the share' }),
    read_bw_limit: z.int().meta({ description: 'QoS: max read bandwidth B/s (0=disabled)' }),
    read_delay_max: z.int().meta({ description: 'QoS: max read delay in seconds (0-300)' }),
    read_iops_limit: z.int().meta({ description: 'QoS: max read IOPS (0=disabled)' }),
    readonly: z.boolean().meta({ description: 'Indicates if the share is read-only' }),
    resource_type: z.string().meta({ description: 'ceph.smb.share' }),
    share_id: z.string().meta({ description: 'Unique identifier for the share' }),
    write_bw_limit: z.int().meta({ description: 'QoS: max write bandwidth B/s (0=disabled)' }),
    write_delay_max: z.int().meta({ description: 'QoS: max write delay in seconds (0-300)' }),
    write_iops_limit: z.int().meta({ description: 'QoS: max write IOPS (0=disabled)' }),
  }),
})

export const deleteApiSmbShareClusterIdShareIdHandler = defineHandler({
  param: z.object({ cluster_id: z.string(), share_id: z.string() }),
  response: z.object({}),
})

export const getApiSmbUsersgroupsHandler = defineHandler({
  response: z.array(
    z.object({
      intent: z
        .string()
        .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" })
        .exactOptional(),
      linked_to_cluster: z
        .string()
        .meta({
          description:
            'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
        })
        .exactOptional(),
      resource_type: z.string().meta({ description: 'ceph.smb.usersgroups' }).exactOptional(),
      users_groups_id: z
        .string()
        .meta({ description: 'A short string identifying the usersgroups resource' })
        .exactOptional(),
      values: z
        .object({
          groups: z
            .array(z.object({ name: z.string().meta({ description: 'The name of the group' }) }))
            .meta({ description: 'List of group objects, each containing a name' }),
          users: z
            .array(
              z.object({
                name: z.string().meta({ description: 'The user name' }),
                password: z.string().meta({ description: 'The password for the user' }),
              }),
            )
            .meta({ description: 'List of user objects, each containing a name and password' }),
        })
        .meta({ description: 'Required object containing users and groups information' })
        .exactOptional(),
    }),
  ),
})

export const postApiSmbUsersgroupsHandler = defineHandler({
  json: z.object({ usersgroups: z.string() }),
  response: z.union([
    z.object({
      results: z
        .array(
          z.object({
            resource: z
              .object({
                results: z
                  .array(
                    z.object({
                      resource: z
                        .object({
                          auth: z
                            .object({
                              password: z
                                .string()
                                .meta({ description: 'Password for authentication' }),
                              username: z
                                .string()
                                .meta({ description: 'Username for authentication' }),
                            })
                            .meta({ description: 'Authentication credentials' }),
                          auth_id: z
                            .string()
                            .meta({ description: 'Unique identifier for the join auth resource' }),
                          intent: z
                            .string()
                            .meta({
                              description:
                                "Desired state of the resource, e.g., 'present' or 'removed'",
                            }),
                          linked_to_cluster: z
                            .string()
                            .meta({
                              description:
                                'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                            }),
                          resource_type: z.string().meta({ description: 'ceph.smb.join.auth' }),
                        })
                        .meta({ description: 'Resource' }),
                      state: z
                        .string()
                        .meta({
                          description:
                            "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                        }),
                      success: z
                        .boolean()
                        .meta({ description: 'Indicates if the operation was successful' }),
                    }),
                  )
                  .meta({ description: 'List of operation results' }),
                success: z
                  .boolean()
                  .meta({ description: 'Indicates if the overall operation was successful' }),
              })
              .meta({ description: 'Resource' }),
            state: z
              .string()
              .meta({
                description:
                  "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
              }),
            success: z.boolean().meta({ description: 'Indicates if the operation was successful' }),
          }),
        )
        .meta({ description: 'List of operation results' }),
      success: z
        .boolean()
        .meta({ description: 'Indicates if the overall operation was successful' }),
    }),
    z.object({}),
  ]),
})

export const getApiSmbUsersgroupsUsersGroupsIdHandler = defineHandler({
  param: z.object({ users_groups_id: z.string() }),
  response: z.object({
    intent: z
      .string()
      .meta({ description: "Desired state of the resource, e.g., 'present' or 'removed'" }),
    linked_to_cluster: z
      .string()
      .meta({
        description:
          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
      }),
    resource_type: z.string().meta({ description: 'ceph.smb.usersgroups' }),
    users_groups_id: z
      .string()
      .meta({ description: 'A short string identifying the usersgroups resource' }),
    values: z
      .object({
        groups: z
          .array(z.object({ name: z.string().meta({ description: 'The name of the group' }) }))
          .meta({ description: 'List of group objects, each containing a name' }),
        users: z
          .array(
            z.object({
              name: z.string().meta({ description: 'The user name' }),
              password: z.string().meta({ description: 'The password for the user' }),
            }),
          )
          .meta({ description: 'List of user objects, each containing a name and password' }),
      })
      .meta({ description: 'Required object containing users and groups information' }),
  }),
})

export const deleteApiSmbUsersgroupsUsersGroupsIdHandler = defineHandler({
  param: z.object({ users_groups_id: z.string() }),
  response: z.object({}),
})

export const getApiSummaryHandler = defineHandler({
  response: z.object({
    executing_tasks: z.array(z.string()).meta({ description: '' }),
    finished_tasks: z
      .array(
        z.object({
          begin_time: z.string().meta({ description: '' }),
          duration: z.int().meta({ description: '' }),
          end_time: z.string().meta({ description: '' }),
          exception: z.string().meta({ description: '' }),
          metadata: z.object({ pool: z.int().meta({ description: '' }) }).meta({ description: '' }),
          name: z.string().meta({ description: '' }),
          progress: z.int().meta({ description: '' }),
          ret_value: z.string().meta({ description: '' }),
          success: z.boolean().meta({ description: '' }),
        }),
      )
      .meta({ description: '' }),
    have_mon_connection: z.string().meta({ description: '' }),
    health_status: z.string().meta({ description: '' }),
    mgr_host: z.string().meta({ description: '' }),
    mgr_id: z.string().meta({ description: '' }),
    rbd_mirroring: z
      .object({
        errors: z.int().meta({ description: '' }),
        warnings: z.int().meta({ description: '' }),
      })
      .meta({ description: '' }),
    version: z.string().meta({ description: '' }),
  }),
})

export const getApiTaskHandler = defineHandler({
  query: z.object({ name: z.string().exactOptional() }),
  response: z.object({
    executing_tasks: z.string().meta({ description: 'ongoing executing tasks' }),
    finished_tasks: z
      .array(
        z.object({
          begin_time: z.string().meta({ description: 'Task begin time' }),
          duration: z.int().meta({ description: '' }),
          end_time: z.string().meta({ description: 'Task end time' }),
          exception: z.boolean().meta({ description: '' }),
          metadata: z.object({ pool: z.int().meta({ description: '' }) }).meta({ description: '' }),
          name: z.string().meta({ description: 'finished tasks name' }),
          progress: z.int().meta({ description: 'Progress of tasks' }),
          ret_value: z.boolean().meta({ description: '' }),
          success: z.boolean().meta({ description: '' }),
        }),
      )
      .meta({ description: '' }),
  }),
})

export const putApiTelemetryHandler = defineHandler({
  json: z.object({
    enable: z.boolean().default(true).exactOptional(),
    license_name: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiTelemetryReportHandler = defineHandler({
  response: z.object({
    device_report: z.string().meta({ description: '' }),
    report: z
      .object({
        balancer: z
          .object({
            active: z.boolean().meta({ description: '' }),
            mode: z.string().meta({ description: '' }),
          })
          .meta({ description: '' }),
        channels: z.array(z.string()).meta({ description: '' }),
        channels_available: z.array(z.string()).meta({ description: '' }),
        config: z
          .object({
            active_changed: z.array(z.string()).meta({ description: '' }),
            cluster_changed: z.array(z.string()).meta({ description: '' }),
          })
          .meta({ description: '' }),
        crashes: z.array(z.int()).meta({ description: '' }),
        created: z.string().meta({ description: '' }),
        crush: z
          .object({
            bucket_algs: z
              .object({ straw2: z.int().meta({ description: '' }) })
              .meta({ description: '' }),
            bucket_sizes: z
              .object({
                '1': z.int().meta({ description: '' }),
                '3': z.int().meta({ description: '' }),
              })
              .meta({ description: '' }),
            bucket_types: z
              .object({
                '1': z.int().meta({ description: '' }),
                '11': z.int().meta({ description: '' }),
              })
              .meta({ description: '' }),
            compat_weight_set: z.boolean().meta({ description: '' }),
            device_classes: z.array(z.int()).meta({ description: '' }),
            num_buckets: z.int().meta({ description: '' }),
            num_devices: z.int().meta({ description: '' }),
            num_rules: z.int().meta({ description: '' }),
            num_types: z.int().meta({ description: '' }),
            num_weight_sets: z.int().meta({ description: '' }),
            tunables: z
              .object({
                allowed_bucket_algs: z.int().meta({ description: '' }),
                choose_local_fallback_tries: z.int().meta({ description: '' }),
                choose_local_tries: z.int().meta({ description: '' }),
                choose_total_tries: z.int().meta({ description: '' }),
                chooseleaf_descend_once: z.int().meta({ description: '' }),
                chooseleaf_stable: z.int().meta({ description: '' }),
                chooseleaf_vary_r: z.int().meta({ description: '' }),
                has_v2_rules: z.int().meta({ description: '' }),
                has_v3_rules: z.int().meta({ description: '' }),
                has_v4_buckets: z.int().meta({ description: '' }),
                has_v5_rules: z.int().meta({ description: '' }),
                legacy_tunables: z.int().meta({ description: '' }),
                minimum_required_version: z.string().meta({ description: '' }),
                optimal_tunables: z.int().meta({ description: '' }),
                profile: z.string().meta({ description: '' }),
                require_feature_tunables: z.int().meta({ description: '' }),
                require_feature_tunables2: z.int().meta({ description: '' }),
                require_feature_tunables3: z.int().meta({ description: '' }),
                require_feature_tunables5: z.int().meta({ description: '' }),
                straw_calc_version: z.int().meta({ description: '' }),
              })
              .meta({ description: '' }),
          })
          .meta({ description: '' }),
        fs: z
          .object({
            count: z.int().meta({ description: '' }),
            feature_flags: z
              .object({
                enable_multiple: z.boolean().meta({ description: '' }),
                ever_enabled_multiple: z.boolean().meta({ description: '' }),
              })
              .meta({ description: '' }),
            filesystems: z.array(z.int()).meta({ description: '' }),
            num_standby_mds: z.int().meta({ description: '' }),
            total_num_mds: z.int().meta({ description: '' }),
          })
          .meta({ description: '' }),
        hosts: z
          .object({
            num: z.int().meta({ description: '' }),
            num_with_mds: z.int().meta({ description: '' }),
            num_with_mgr: z.int().meta({ description: '' }),
            num_with_mon: z.int().meta({ description: '' }),
            num_with_osd: z.int().meta({ description: '' }),
          })
          .meta({ description: '' }),
        leaderboard: z.boolean().meta({ description: '' }),
        license: z.string().meta({ description: '' }),
        metadata: z
          .object({
            mon: z
              .object({
                arch: z
                  .object({ x86_64: z.int().meta({ description: '' }) })
                  .meta({ description: '' }),
                ceph_version: z
                  .object({
                    'ceph version 16.0.0-3151-gf202994fcf': z.int().meta({ description: '' }),
                  })
                  .meta({ description: '' }),
                cpu: z
                  .object({
                    'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': z.int().meta({ description: '' }),
                  })
                  .meta({ description: '' }),
                distro: z
                  .object({ centos: z.int().meta({ description: '' }) })
                  .meta({ description: '' }),
                distro_description: z
                  .object({ 'CentOS Linux 8 (Core)': z.int().meta({ description: '' }) })
                  .meta({ description: '' }),
                kernel_description: z
                  .object({
                    '#1 SMP Wed Jul 1 19:53:01 UTC 2020': z.int().meta({ description: '' }),
                  })
                  .meta({ description: '' }),
                kernel_version: z
                  .object({ '5.7.7-200.fc32.x86_64': z.int().meta({ description: '' }) })
                  .meta({ description: '' }),
                os: z
                  .object({ Linux: z.int().meta({ description: '' }) })
                  .meta({ description: '' }),
              })
              .meta({ description: '' }),
            osd: z
              .object({
                arch: z
                  .object({ x86_64: z.int().meta({ description: '' }) })
                  .meta({ description: '' }),
                ceph_version: z
                  .object({
                    'ceph version 16.0.0-3151-gf202994fcf': z.int().meta({ description: '' }),
                  })
                  .meta({ description: '' }),
                cpu: z
                  .object({
                    'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': z.int().meta({ description: '' }),
                  })
                  .meta({ description: '' }),
                distro: z
                  .object({ centos: z.int().meta({ description: '' }) })
                  .meta({ description: '' }),
                distro_description: z
                  .object({ 'CentOS Linux 8 (Core)': z.int().meta({ description: '' }) })
                  .meta({ description: '' }),
                kernel_description: z
                  .object({
                    '#1 SMP Wed Jul 1 19:53:01 UTC 2020': z.int().meta({ description: '' }),
                  })
                  .meta({ description: '' }),
                kernel_version: z
                  .object({ '5.7.7-200.fc32.x86_64': z.int().meta({ description: '' }) })
                  .meta({ description: '' }),
                os: z
                  .object({ Linux: z.int().meta({ description: '' }) })
                  .meta({ description: '' }),
                osd_objectstore: z
                  .object({ bluestore: z.int().meta({ description: '' }) })
                  .meta({ description: '' }),
                rotational: z
                  .object({ '1': z.int().meta({ description: '' }) })
                  .meta({ description: '' }),
              })
              .meta({ description: '' }),
          })
          .meta({ description: '' }),
        mon: z
          .object({
            count: z.int().meta({ description: '' }),
            features: z
              .object({
                optional: z.array(z.int()).meta({ description: '' }),
                persistent: z.array(z.string()).meta({ description: '' }),
              })
              .meta({ description: '' }),
            ipv4_addr_mons: z.int().meta({ description: '' }),
            ipv6_addr_mons: z.int().meta({ description: '' }),
            min_mon_release: z.int().meta({ description: '' }),
            v1_addr_mons: z.int().meta({ description: '' }),
            v2_addr_mons: z.int().meta({ description: '' }),
          })
          .meta({ description: '' }),
        osd: z
          .object({
            cluster_network: z.boolean().meta({ description: '' }),
            count: z.int().meta({ description: '' }),
            require_min_compat_client: z.string().meta({ description: '' }),
            require_osd_release: z.string().meta({ description: '' }),
          })
          .meta({ description: '' }),
        pools: z
          .array(
            z.object({
              cache_mode: z.string().meta({ description: '' }),
              erasure_code_profile: z.string().meta({ description: '' }),
              min_size: z.int().meta({ description: '' }),
              pg_autoscale_mode: z.string().meta({ description: '' }),
              pg_num: z.int().meta({ description: '' }),
              pgp_num: z.int().meta({ description: '' }),
              pool: z.int().meta({ description: '' }),
              size: z.int().meta({ description: '' }),
              target_max_bytes: z.int().meta({ description: '' }),
              target_max_objects: z.int().meta({ description: '' }),
              type: z.string().meta({ description: '' }),
            }),
          )
          .meta({ description: '' }),
        rbd: z
          .object({
            mirroring_by_pool: z.array(z.boolean()).meta({ description: '' }),
            num_images_by_pool: z.array(z.int()).meta({ description: '' }),
            num_pools: z.int().meta({ description: '' }),
          })
          .meta({ description: '' }),
        report_id: z.string().meta({ description: '' }),
        report_timestamp: z.string().meta({ description: '' }),
        report_version: z.int().meta({ description: '' }),
        rgw: z
          .object({
            count: z.int().meta({ description: '' }),
            frontends: z.array(z.string()).meta({ description: '' }),
            zonegroups: z.int().meta({ description: '' }),
            zones: z.int().meta({ description: '' }),
          })
          .meta({ description: '' }),
        services: z.object({ rgw: z.int().meta({ description: '' }) }).meta({ description: '' }),
        usage: z
          .object({
            pg_num: z.int().meta({ description: '' }),
            pools: z.int().meta({ description: '' }),
            total_avail_bytes: z.int().meta({ description: '' }),
            total_bytes: z.int().meta({ description: '' }),
            total_used_bytes: z.int().meta({ description: '' }),
          })
          .meta({ description: '' }),
      })
      .meta({ description: '' }),
  }),
})

export const getApiUserHandler = defineHandler({
  response: z.object({
    email: z.string().meta({ description: 'User email address' }),
    enabled: z.boolean().meta({ description: 'Is the user enabled?' }),
    lastUpdate: z.int().meta({ description: 'Details last updated' }),
    name: z.string().meta({ description: 'User Name' }),
    pwdExpirationDate: z.string().meta({ description: 'Password Expiration date' }),
    pwdUpdateRequired: z.boolean().meta({ description: 'Is Password Update Required?' }),
    roles: z.array(z.string()).meta({ description: 'User Roles' }),
    username: z.string().meta({ description: 'Username of the user' }),
  }),
})

export const postApiUserHandler = defineHandler({
  json: z.object({
    email: z.string().exactOptional(),
    enabled: z.boolean().default(true).exactOptional(),
    name: z.string().exactOptional(),
    password: z.string().exactOptional(),
    pwdExpirationDate: z.string().exactOptional(),
    pwdUpdateRequired: z.boolean().default(true).exactOptional(),
    roles: z.string().exactOptional(),
    username: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const postApiUserValidatePasswordHandler = defineHandler({
  json: z.object({
    old_password: z.string().exactOptional(),
    password: z.string(),
    username: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const getApiUserUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: z.object({}),
})

export const putApiUserUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: z.object({
    email: z.string().exactOptional(),
    enabled: z.string().exactOptional(),
    name: z.string().exactOptional(),
    password: z.string().exactOptional(),
    pwdExpirationDate: z.string().exactOptional(),
    pwdUpdateRequired: z.boolean().default(false).exactOptional(),
    roles: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const deleteApiUserUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: z.object({}),
})

export const postApiUserUsernameChangePasswordHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: z.object({ new_password: z.string(), old_password: z.string() }),
  response: z.object({}),
})
