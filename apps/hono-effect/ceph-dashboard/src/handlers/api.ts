import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .post(
    '/api/auth',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.String.annotate({ description: 'Password' }),
          ttl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Token Time to Live (in hours)',
            }),
          ),
          username: Schema.String.annotate({ description: 'Username' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/check',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String.annotate({ description: 'Authentication Token' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/auth/logout', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/block/image',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configuration: Schema.optionalKey(Schema.String),
          data_pool: Schema.optionalKey(Schema.String),
          features: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.String),
          mirror_mode: Schema.optionalKey(Schema.String),
          name: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
          obj_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pool_name: Schema.String,
          schedule_interval: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          size: Schema.Number.check(Schema.isInt()),
          stripe_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          stripe_unit: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/image/clone_format_version', (c) => { throw new Error('Not implemented') })
  .get('/api/block/image/default_features', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/block/image/trash',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/trash/purge',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/trash/:image_id_spec',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ image_id_spec: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/trash/:image_id_spec/restore',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ image_id_spec: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ new_image_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/image/:image_spec',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ image_spec: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          omit_usage: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/image/:image_spec',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ image_spec: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configuration: Schema.optionalKey(Schema.String),
          enable_mirror: Schema.optionalKey(Schema.String),
          features: Schema.optionalKey(Schema.String),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          image_mirror_mode: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.String),
          mirror_mode: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          primary: Schema.optionalKey(Schema.String),
          remove_scheduling: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          resync: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          schedule_interval: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          schedule_level: Schema.optionalKey(Schema.String),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/:image_spec',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ image_spec: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/copy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ image_spec: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configuration: Schema.optionalKey(Schema.String),
          data_pool: Schema.optionalKey(Schema.String),
          dest_image_name: Schema.String,
          dest_namespace: Schema.String,
          dest_pool_name: Schema.String,
          features: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.String),
          obj_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          snapshot_name: Schema.optionalKey(Schema.String),
          stripe_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          stripe_unit: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/flatten',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ image_spec: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/move_trash',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ image_spec: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delay: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ image_spec: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mirrorImageSnapshot: Schema.String, snapshot_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ image_spec: Schema.String, snapshot_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_protected: Schema.optionalKey(Schema.Boolean),
          new_snap_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ image_spec: Schema.String, snapshot_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/clone',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ image_spec: Schema.String, snapshot_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          child_image_name: Schema.String,
          child_namespace: Schema.optionalKey(Schema.String),
          child_pool_name: Schema.String,
          clone_by_snap_id: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          configuration: Schema.optionalKey(Schema.String),
          data_pool: Schema.optionalKey(Schema.String),
          features: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.String),
          obj_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          stripe_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          stripe_unit: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/rollback',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ image_spec: Schema.String, snapshot_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/pool/:pool_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ mirror_mode: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/peer',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ direction: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/peer',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          cluster_name: Schema.String,
          key: Schema.optionalKey(Schema.String),
          mon_host: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, peer_uuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, peer_uuid: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String),
          cluster_name: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          mon_host: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, peer_uuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/mirroring/site_name', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/block/mirroring/site_name',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ site_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/block/mirroring/summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/block/mirroring/:pool_name/:image_name/summary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, image_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name for the new group' }),
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, group_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, group_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            }),
          ),
          new_name: Schema.String.annotate({ description: 'New name for the group' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, group_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, group_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image_name: Schema.String.annotate({
            description: 'Name of the image to add to the group',
          }),
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, group_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ image_name: Schema.String, namespace: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, group_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, group_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flags: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Snapshot creation flags (optional)' }),
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            }),
          ),
          snapshot_name: Schema.String.annotate({ description: 'Name for the new snapshot' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            }),
          ),
          new_snap_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'New name for the snapshot' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name/rollback',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          group_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/namespace',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/namespace',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/namespace/:namespace',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pool_name: Schema.String, namespace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cephfs',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_pool: Schema.optionalKey(Schema.String),
          metadata_pool: Schema.optionalKey(Schema.String),
          name: Schema.String,
          service_spec: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/auth',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caps: Schema.String.annotate({ description: 'Path and given capabilities' }),
          client_id: Schema.String.annotate({ description: 'Cephx user ID' }),
          fs_name: Schema.String.annotate({ description: 'File system name' }),
          root_squash: Schema.String.annotate({ description: 'File System Identifier' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs_name: Schema.String.annotate({ description: 'File system name' }),
          token: Schema.String.annotate({ description: 'Bootstrap token' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cephfs/mirror/daemon/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/cephfs/mirror/directory',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs_name: Schema.String.annotate({ description: 'File system name' }),
          path: Schema.String.annotate({ description: 'Directory path to mirror' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/directory',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fs_name: Schema.String, path: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/directory/:fs_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/disable',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fs_name: Schema.String.annotate({ description: 'File system name' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/enable',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fs_name: Schema.String.annotate({ description: 'File system name' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/token',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_name: Schema.String.annotate({ description: "Client entity's name" }),
          fs_name: Schema.String.annotate({ description: 'File system name' }),
          site_name: Schema.String.annotate({ description: 'Site name' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_name: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String.annotate({ description: 'Mirrored directory path' }),
          snap_name: Schema.String.annotate({ description: 'Snapshot name' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, snap_name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint/now',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ path: Schema.String.annotate({ description: 'Mirrored directory path' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.optionalKey(Schema.String),
          peer_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/:peer_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fs_name: Schema.String, peer_uuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/remove/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/rename',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Existing FS Name' }),
          new_name: Schema.String.annotate({ description: 'New FS Name' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fs: Schema.String,
          group: Schema.optionalKey(Schema.String),
          path: Schema.String,
          retention_policy: Schema.optionalKey(Schema.String),
          snap_schedule: Schema.String,
          start: Schema.String,
          subvol: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/snapshot/schedule/:fs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.optionalKey(Schema.String),
          recursive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/snapshot/schedule/:fs/:path',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fs: Schema.String, path: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(Schema.String),
          retention_to_add: Schema.optionalKey(Schema.String),
          retention_to_remove: Schema.optionalKey(Schema.String),
          subvol: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/activate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fs: Schema.String, path: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(Schema.String),
          schedule: Schema.String,
          start: Schema.String,
          subvol: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/deactivate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fs: Schema.String, path: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(Schema.String),
          schedule: Schema.String,
          start: Schema.String,
          subvol: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/snapshot/schedule/:fs/:path/delete_snapshot',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fs: Schema.String, path: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schedule: Schema.String,
          start: Schema.String,
          retention_policy: Schema.optionalKey(Schema.String),
          subvol: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subvol_name: Schema.String, vol_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/group',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_name: Schema.String, vol_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ vol_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          info: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/group/:vol_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ vol_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_name: Schema.String, size: Schema.Number.check(Schema.isInt()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/group/:vol_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ vol_name: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ group_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name/info',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ vol_name: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ group_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/snapshot',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          snap_name: Schema.String,
          subvol_name: Schema.String,
          vol_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/snapshot/clone',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clone_name: Schema.String,
          group_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          snap_name: Schema.String,
          subvol_name: Schema.String,
          target_group_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          vol_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ vol_name: Schema.String, subvol_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_name: Schema.optionalKey(Schema.String),
          info: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ vol_name: Schema.String, subvol_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          snap_name: Schema.String,
          group_name: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name/info',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ vol_name: Schema.String, subvol_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ snap_name: Schema.String, group_name: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ vol_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_name: Schema.optionalKey(Schema.String),
          info: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/:vol_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ vol_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          size: Schema.Number.check(Schema.isInt()),
          subvol_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/:vol_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ vol_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subvol_name: Schema.String,
          group_name: Schema.optionalKey(Schema.String),
          retain_snapshots: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/exists',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ vol_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ group_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/info',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ vol_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subvol_name: Schema.String,
          group_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ vol_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subvol_name: Schema.String,
          group_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ vol_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          subvol_name: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/client/:client_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String, client_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/clients',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/get_root_directory',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/ls_dir',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.optionalKey(Schema.String),
          depth: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/mds_counters',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          counters: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/quota',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/:fs_id/quota',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_bytes: Schema.optionalKey(Schema.String),
          max_files: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/:fs_id/rename-path',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dst_path: Schema.String, src_path: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/snapshot',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.optionalKey(Schema.String), path: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/snapshot',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/statfs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/tree',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/tree',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/unlink',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/write_to_file',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fs_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ buf: Schema.String, path: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/cluster',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.String.annotate({ description: 'Cluster Status' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster/upgrade',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          image: Schema.optionalKey(Schema.String),
          show_all_versions: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_types: Schema.optionalKey(Schema.String),
          host_placement: Schema.optionalKey(Schema.String),
          image: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          services: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capabilities: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cap: Schema.String.annotate({ description: 'Capability to edit; eg. allow *' }),
                entity: Schema.String.annotate({ description: 'Entity to edit' }),
              }),
            ).annotate({ description: 'List of updated capabilities to user_entity' }),
          ),
          user_entity: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Entity to edit',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster/user',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capabilities: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cap: Schema.String.annotate({ description: 'Capability to add; eg. allow *' }),
                entity: Schema.String.annotate({ description: 'Entity to add' }),
              }),
            ).annotate({ description: 'List of capabilities to add to user_entity' }),
          ),
          import_data: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          user_entity: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Entity to add',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster/user/export',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entities: Schema.Array(Schema.String).annotate({
            description: 'List of entities to export',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cluster/user/:user_entities',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_entities: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cluster_conf', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/cluster_conf',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ options: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster_conf',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force_update: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Force update the config option' }),
          ),
          name: Schema.String.annotate({ description: 'Config option name' }),
          value: Schema.Array(
            Schema.Struct({
              section: Schema.String.annotate({
                description: 'Section/Client where config needs to be updated',
              }),
              value: Schema.String.annotate({ description: 'Value of the config option' }),
            }),
          ).annotate({ description: 'Section and Value of the config option' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster_conf/filter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ names: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster_conf/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cluster_conf/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ section: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/crush_rule', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/crush_rule',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_class: Schema.optionalKey(Schema.String),
          failure_domain: Schema.String,
          name: Schema.String,
          pool_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('replication'))),
          profile: Schema.optionalKey(Schema.String),
          root: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/crush_rule/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/crush_rule/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/daemon',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_types: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/daemon/:daemon_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          container_image: Schema.optionalKey(Schema.String),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/erasure_code_profile', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/erasure_code_profile',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/erasure_code_profile/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/erasure_code_profile/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/feature_toggles', (c) => { throw new Error('Not implemented') })
  .get('/api/feedback', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/feedback',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          description: Schema.String,
          project: Schema.String,
          subject: Schema.String,
          tracker: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/feedback/api_key', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/feedback/api_key',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/feedback/api_key', (c) => { throw new Error('Not implemented') })
  .post('/api/grafana/dashboards', (c) => { throw new Error('Not implemented') })
  .get('/api/grafana/url', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/grafana/validation/:params',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ params: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/hardware/compression', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/hardware/hosts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/hosts/:hostname',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/summary',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.optionalKey(Schema.String),
          hostname: Schema.optionalKey(Schema.String),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sources: Schema.optionalKey(Schema.String),
          facts: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          include_service_instances: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addr: Schema.optionalKey(Schema.String.annotate({ description: 'Network Address' })),
          hostname: Schema.String.annotate({ description: 'Hostname' }),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Host Labels' }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ description: 'Host Status' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/host/:hostname',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          drain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Drain Host',
          }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Force Enter Maintenance',
          }),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Host Labels' }),
          ),
          maintenance: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Enter/Exit Maintenance' }),
          update_labels: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Update Labels' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/host/:hostname',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/daemons',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/devices',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/host/:hostname/identify_device',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ device: Schema.String, duration: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/inventory',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ refresh: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/smart',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/iscsi/discoveryauth', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/iscsi/discoveryauth',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          password: Schema.String,
          mutual_user: Schema.String,
          mutual_password: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mutual_password: Schema.String.annotate({ description: 'Mutual Password' }),
          mutual_user: Schema.String.annotate({ description: 'Mutual UserName' }),
          password: Schema.String.annotate({ description: 'Password' }),
          user: Schema.String.annotate({ description: 'Username' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/iscsi/target', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/iscsi/target',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acl_enabled: Schema.optionalKey(Schema.String),
          auth: Schema.optionalKey(Schema.String),
          clients: Schema.optionalKey(Schema.String),
          disks: Schema.optionalKey(Schema.String),
          groups: Schema.optionalKey(Schema.String),
          portals: Schema.optionalKey(Schema.String),
          target_controls: Schema.optionalKey(Schema.String),
          target_iqn: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iscsi/target/:target_iqn',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_iqn: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/iscsi/target/:target_iqn',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_iqn: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acl_enabled: Schema.optionalKey(Schema.String),
          auth: Schema.optionalKey(Schema.String),
          clients: Schema.optionalKey(Schema.String),
          disks: Schema.optionalKey(Schema.String),
          groups: Schema.optionalKey(Schema.String),
          new_target_iqn: Schema.optionalKey(Schema.String),
          portals: Schema.optionalKey(Schema.String),
          target_controls: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/iscsi/target/:target_iqn',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target_iqn: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/logs/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/loki/label/:name/values',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/loki/labels', (c) => { throw new Error('Not implemented') })
  .get('/api/loki/query', (c) => { throw new Error('Not implemented') })
  .get('/api/loki/query_range', (c) => { throw new Error('Not implemented') })
  .get('/api/mgr/module', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/mgr/module/:module_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ module_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/mgr/module/:module_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ module_name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ config: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/mgr/module/:module_name/disable',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ module_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/mgr/module/:module_name/enable',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ module_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Force enablement when not all mgr daemons support the module',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/mgr/module/:module_name/options',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ module_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/monitor', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/motd',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ expires: Schema.String, message: Schema.String, severity: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/motd/clear', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/multi-cluster/auth',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_alias: Schema.String,
          hub_url: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          ssl_certificate: Schema.optionalKey(Schema.String),
          ssl_verify: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ttl: Schema.optionalKey(Schema.String),
          url: Schema.String,
          username: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/multi-cluster/check_token_status', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/multi-cluster/delete_cluster/:cluster_name/:cluster_user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_name: Schema.String, cluster_user: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/multi-cluster/edit_cluster',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_alias: Schema.String,
          name: Schema.String,
          ssl_certificate: Schema.optionalKey(Schema.String),
          url: Schema.String,
          username: Schema.String,
          verify: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/multi-cluster/get_config', (c) => { throw new Error('Not implemented') })
  .get('/api/multi-cluster/get_prometheus_api_url', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/multi-cluster/reconnect_cluster',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_token: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          ssl_certificate: Schema.optionalKey(Schema.String),
          ssl_verify: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ttl: Schema.optionalKey(Schema.String),
          url: Schema.String,
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/multi-cluster/security_config', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/multi-cluster/set_config',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ config: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/cluster',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          info: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bind_addrs: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'Host to IP bind address mappings',
            }),
          ),
          cluster_id: Schema.String.annotate({ description: 'Cluster identifier' }),
          enable_nfsv3: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable NFSv3 protocol' }),
          ),
          enable_rdma: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable NFS over RDMA' }),
          ),
          ingress: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enable ingress' })),
          ingress_mode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)',
            }),
          ),
          ingress_placement: Schema.optionalKey(
            Schema.String.annotate({ description: 'Ingress placement spec' }),
          ),
          monitoring_addrs: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'Host to IP monitoring address mappings',
            }),
          ),
          monitoring_port: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Monitoring port' }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Public networks' }),
          ),
          placement: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Placement spec as string (e.g. "2 host1 host2") or object with hosts/label/count properties',
            }),
          ),
          port: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Port to use' }),
          ),
          rdma_port: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'RDMA port' }),
          ),
          virtual_ip: Schema.optionalKey(
            Schema.String.annotate({ description: 'Virtual IP for ingress' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/cluster/:cluster_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nfs-ganesha/cluster/:cluster_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/export',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nfs-ganesha/export',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_type: Schema.String.annotate({ description: 'Export access type' }),
          clients: Schema.Array(
            Schema.Struct({
              access_type: Schema.String.annotate({ description: 'Client access type' }),
              addresses: Schema.Array(Schema.String).annotate({
                description: 'list of IP addresses',
              }),
              squash: Schema.String.annotate({ description: 'Client squash policy' }),
            }),
          ).annotate({ description: 'List of client configurations' }),
          cluster_id: Schema.String.annotate({ description: 'Cluster identifier' }),
          fsal: Schema.Struct({
            fs_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'CephFS filesystem name' }),
            ),
            name: Schema.String.annotate({ description: 'name of FSAL' }),
            sec_label_xattr: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of xattr for security label' }),
            ),
          }).annotate({ description: 'FSAL configuration' }),
          path: Schema.String.annotate({ description: 'Export path' }),
          protocols: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'List of protocol types',
          }),
          pseudo: Schema.String.annotate({ description: 'Pseudo FS path' }),
          security_label: Schema.String.annotate({ description: 'Security label' }),
          squash: Schema.String.annotate({ description: 'Export squash policy' }),
          transports: Schema.Array(Schema.String).annotate({
            description: 'List of transport types',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, export_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          export_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_type: Schema.String.annotate({ description: 'Export access type' }),
          clients: Schema.Array(
            Schema.Struct({
              access_type: Schema.String.annotate({ description: 'Client access type' }),
              addresses: Schema.Array(Schema.String).annotate({
                description: 'list of IP addresses',
              }),
              squash: Schema.String.annotate({ description: 'Client squash policy' }),
            }),
          ).annotate({ description: 'List of client configurations' }),
          fsal: Schema.Struct({
            fs_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'CephFS filesystem name' }),
            ),
            name: Schema.String.annotate({ description: 'name of FSAL' }),
            sec_label_xattr: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of xattr for security label' }),
            ),
          }).annotate({ description: 'FSAL configuration' }),
          path: Schema.String.annotate({ description: 'Export path' }),
          protocols: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'List of protocol types',
          }),
          pseudo: Schema.String.annotate({ description: 'Pseudo FS path' }),
          security_label: Schema.String.annotate({ description: 'Security label' }),
          squash: Schema.String.annotate({ description: 'Export squash policy' }),
          transports: Schema.Array(Schema.String).annotate({
            description: 'List of transport types',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          export_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/nvmeof/gateway/group', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/nvmeof/gateway/io_stats',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({ description: 'Enable IO statistics collection' }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/listener_info/:nqn',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/log_level',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/gateway/log_level',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          log_level: Schema.String.annotate({ description: 'Log level' }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/gateway/refresh_network',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          nqn: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'NVMeoF subsystem NQN',
          }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/stats',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/thread_stats',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/version',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/spdk/log_level',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all_log_flags: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/spdk/log_level',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extra_log_flags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Extra log flags' }),
          ),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          log_level: Schema.optionalKey(Schema.String.annotate({ description: 'SPDK log level' })),
          print_level: Schema.optionalKey(
            Schema.String.annotate({ description: 'SPDK print level' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/spdk/log_level/disable',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extra_log_flags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Extra log flags' }),
          ),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.optionalKey(Schema.String),
          serial_number: Schema.optionalKey(Schema.String),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dhchap_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subsystem DH-HMAC-CHAP key' }),
          ),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          max_namespaces: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of namespaces',
            }),
          ),
          model_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subsystem model name' }),
          ),
          network_mask: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Network mask to automatically create listeners',
            }),
          ),
          no_group_append: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Do not append gateway group name to the NQN' }),
          nqn: Schema.String.annotate({ description: 'NVMeoF subsystem NQN' }),
          port: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Port to use for the created listeners',
            }),
          ),
          secure_listeners: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Make all the auto-listeners for this subsystem secure' }),
          serial_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subsystem serial number' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
          use_group_config_network_masks: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Automatically create listeners for this subsystem using the gateway group config's listener network masks",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/change_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dhchap_key: Schema.String.annotate({ description: 'Subsystem DH-HMAC-CHAP key' }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/connection',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/host',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/host',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dhchap_controller_key: Schema.optionalKey(Schema.String),
          dhchap_key: Schema.optionalKey(Schema.String),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          host_nqn: Schema.String.annotate({
            description: 'NVMeoF host NQN. Use "*" to allow any host.',
          }),
          psk: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, host_nqn: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
          keep_connections: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_controller_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, host_nqn: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dhchap_controller_key: Schema.String.annotate({
            description: 'Host DH-HMAC-CHAP controller key',
          }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, host_nqn: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dhchap_key: Schema.String.annotate({ description: 'Host DH-HMAC-CHAP key' }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_controller_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, host_nqn: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, host_nqn: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/listener',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/listener',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adrfam: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'NVMeoF address family (0 - IPv4, 1 - IPv6)' }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Allow contradiction in security with existing listeners',
          }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          host_name: Schema.String.annotate({ description: 'NVMeoF hostname' }),
          secure: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Use a secure channel',
          }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.String.annotate({ description: 'NVMeoF transport address' }),
          trsvcid: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'NVMeoF transport service port',
            }),
          ),
          verify_host_name: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: "Fail if the host name doesn't match the gateway's host name",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/listener/:host_name/:traddr/:trsvcid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nqn: Schema.String,
          host_name: Schema.String,
          traddr: Schema.String,
          trsvcid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adrfam: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nsid: Schema.optionalKey(Schema.String),
          uuid: Schema.optionalKey(Schema.String),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/namespace',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(512)))
            .annotate({ description: 'NVMeoF namespace block size' }),
          create_image: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Create RBD image' }),
          disable_auto_resize: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ).annotate({ description: 'Disable auto resize' }),
          encryption_algorithm: Schema.optionalKey(
            Schema.String.annotate({ description: 'Algorithm to use for encryption' }),
          ),
          encryption_format: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Encryption format(s) to use, LUKS1 or LUKS2, separated by commas',
            }),
          ),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Force create namespace even it image is used by other namespace',
          }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          key_id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Key ID(s) to use for encryption pass phrases, separated by commas',
            }),
          ),
          load_balancing_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Load balancing group' }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gateway location for namespace' }),
          ),
          no_auto_visible: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Namespace will be visible only for the allowed hosts' }),
          nsid: Schema.optionalKey(Schema.String.annotate({ description: 'Namespace ID' })),
          rados_namespace: Schema.optionalKey(
            Schema.String.annotate({ description: 'RADOS namespace name' }),
          ),
          rbd_data_pool: Schema.optionalKey(
            Schema.String.annotate({ description: 'RBD data pool name' }),
          ),
          rbd_image_name: Schema.String.annotate({ description: 'RBD image name' }),
          rbd_image_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'RBD image size' }),
          ),
          rbd_pool: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('rbd'))).annotate({
            description: 'RBD pool name',
          }),
          read_only: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ).annotate({ description: 'Read only namespace' }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Deprecated. Use `rbd_image_size` instead',
            }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
          trash_image: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Trash the RBD image when namespace is removed' }),
          uuid: Schema.optionalKey(Schema.String.annotate({ description: 'UUID' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/list_hosts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nsid: Schema.optionalKey(Schema.String),
          uuid: Schema.optionalKey(Schema.String),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/list_locations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nsid: Schema.optionalKey(Schema.String),
          uuid: Schema.optionalKey(Schema.String),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(Schema.String),
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          load_balancing_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Load balancing group' }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({ description: 'Namespace location' }),
          ),
          r_mbytes_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Read MB/s' }),
          ),
          rbd_image_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'RBD image size' }),
          ),
          rw_ios_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Read/Write IOPS' }),
          ),
          rw_mbytes_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Read/Write MB/s' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
          trash_image: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Trash RBD image after removing namespace' }),
          ),
          w_mbytes_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Write MB/s' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/add_host',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow adding the host to the namespace even if the host has no access to the subsystem',
            }),
          ),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          host_nqn: Schema.String.annotate({
            description: 'NVMeoF host NQN. Use "*" to allow any host.',
          }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_load_balancing_group',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          load_balancing_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Load balancing group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_location',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          location: Schema.String.annotate({ description: 'Gateway location for namespace' }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_visibility',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auto_visible: Schema.Boolean.annotate({ description: 'True if visible to all hosts' }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'True if visible to all hosts',
          }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/del_host',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          host_nqn: Schema.String.annotate({
            description: 'NVMeoF host NQN. Use "*" to allow any host.',
          }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/io_stats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(Schema.String),
          server_address: Schema.optionalKey(Schema.String),
          traddr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/refresh_size',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/resize',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          rbd_image_size: Schema.Number.check(Schema.isInt()).annotate({
            description: 'RBD image size',
          }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_auto_resize',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auto_resize_enabled: Schema.Boolean.annotate({
            description: 'Enable or disable auto resize of namespace when RBD image is resized',
          }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_qos',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Set QOS limits even if they were changed by RBD',
          }),
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          r_mbytes_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Read MB/s' }),
          ),
          rw_ios_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Read/Write IOPS' }),
          ),
          rw_mbytes_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Read/Write MB/s' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
          w_mbytes_per_second: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Write MB/s' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_rbd_trash_image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          rbd_trash_image_on_delete: Schema.Boolean.annotate({ description: 'True if active' }),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/unpin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String, nsid: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/use_group_config_network_masks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ nqn: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gw_group: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway group' }),
          ),
          server_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address' }),
          ),
          traddr: Schema.optionalKey(
            Schema.String.annotate({ description: 'NVMeoF gateway address (deprecated)' }),
          ),
          use_group_config_network_masks: Schema.Boolean.annotate({
            description: 'Enable or disable the group config network mask',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.String, method: Schema.String, tracking_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/flags', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/osd/flags',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flags: Schema.Array(Schema.String).annotate({
            description:
              'List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/flags/individual', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/osd/flags/individual',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flags: Schema.Struct({
            nodown: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Sets/unsets `nodown`' }),
            ),
            noin: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Sets/unsets `noin`' }),
            ),
            noout: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Sets/unsets `noout`' }),
            ),
            noup: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Sets/unsets `noup`' }),
            ),
          }).annotate({
            description:
              'Directory of flags to set or unset. The flags `noin`, `noout`, `noup` and `nodown` are going to be considered only.',
          }),
          ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'List of OSD ids the flags should be applied to.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/safe_to_delete',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ svc_ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/safe_to_destroy',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/osd/settings', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/osd/:svc_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/osd/:svc_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ device_class: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/osd/:svc_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          preserve_id: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/destroy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/:svc_id/devices',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/:svc_id/histogram',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/osd/:svc_id/mark',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/purge',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/reweight',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ weight: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/scrub',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deep: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deep: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/:svc_id/smart',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/perf_counters', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/perf_counters/mds/:service_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mgr/:service_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mon/:service_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/osd/:service_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/rbd-mirror/:service_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/rgw/:service_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/tcmu-runner/:service_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attrs: Schema.optionalKey(Schema.String),
          stats: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pool',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('rbd-mirror'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool/:pool_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attrs: Schema.optionalKey(Schema.String),
          stats: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pool/:pool_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application_metadata: Schema.optionalKey(Schema.String),
          configuration: Schema.optionalKey(Schema.String),
          flags: Schema.optionalKey(Schema.String),
          rbd_mirroring: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pool/:pool_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool/:pool_name/configuration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pool/:pool_name/migrate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          autoscale_mode: Schema.optionalKey(Schema.String),
          bulk: Schema.optionalKey(Schema.String),
          crimson: Schema.optionalKey(Schema.String),
          enable_ec_optimizations: Schema.optionalKey(Schema.String),
          erasure_code_profile: Schema.optionalKey(Schema.String),
          expected_num_objects: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_pg_limit: Schema.optionalKey(Schema.String),
          pg_num: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pg_num_max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pg_num_min: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pgp_num: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pool_type: Schema.optionalKey(Schema.String),
          rule: Schema.optionalKey(Schema.String),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          target_size_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          target_size_ratio: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          yes_i_really_mean_it: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_filter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_filter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/prometheus/rules', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/prometheus/set_remote_write',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          remote_write_allowed_metrics: Schema.String,
          remote_write_url: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/prometheus/silence', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/prometheus/silence/:s_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ s_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/prometheus/silences', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/accounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_name: Schema.optionalKey(Schema.String),
          detailed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.String.annotate({ description: 'Account name' }),
          daemon_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the daemon' }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Email' })),
          max_access_keys: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max access keys' }),
          ),
          max_buckets: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max buckets' }),
          ),
          max_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max groups' }),
          ),
          max_roles: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max roles' }),
          ),
          max_users: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max users' }),
          ),
          tenant: Schema.optionalKey(Schema.String.annotate({ description: 'Tenant' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/exists',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.String.annotate({ description: 'Account name' }),
          daemon_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the daemon' }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Email' })),
          max_access_keys: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max access keys' }),
          ),
          max_buckets: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max buckets' }),
          ),
          max_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max groups' }),
          ),
          max_roles: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max roles' }),
          ),
          max_users: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Max users' }),
          ),
          tenant: Schema.optionalKey(Schema.String.annotate({ description: 'Tenant' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/quota',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.String,
          max_objects: Schema.String.annotate({ description: 'Max objects' }),
          max_size: Schema.String.annotate({ description: 'Max size' }),
          quota_type: Schema.String.annotate({ description: 'Quota type' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/quota/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quota_status: Schema.String.annotate({ description: 'Quota status' }),
          quota_type: Schema.String.annotate({ description: 'Quota type' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ max_session_duration: Schema.String, role_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts/:account_id/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_assume_policy_doc: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ),
          role_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          role_path: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_name: Schema.String,
          account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_name: Schema.String,
          account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ role_name: Schema.String, account_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ role_name: Schema.String, account_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_doc: Schema.String.annotate({ description: 'Policy document JSON' }),
          policy_name: Schema.String.annotate({ description: 'Policy name' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_name: Schema.String,
          policy_name: Schema.String,
          account_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_name: Schema.String,
          policy_name: Schema.String,
          account_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stats: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          daemon_name: Schema.optionalKey(Schema.String),
          uid: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/bucket',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket: Schema.String,
          bucket_policy: Schema.optionalKey(Schema.String),
          canned_acl: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
          encryption_state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          encryption_type: Schema.optionalKey(Schema.String),
          key_id: Schema.optionalKey(Schema.String),
          lock_enabled: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          lock_mode: Schema.optionalKey(Schema.String),
          lock_retention_period_days: Schema.optionalKey(Schema.String),
          lock_retention_period_years: Schema.optionalKey(Schema.String),
          placement_target: Schema.optionalKey(Schema.String),
          replication: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          tags: Schema.optionalKey(Schema.String),
          uid: Schema.String,
          zonegroup: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/deleteEncryption',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/getEncryption',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/getEncryptionConfig',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/lifecycle',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/lifecycle',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          daemon_name: Schema.optionalKey(Schema.String),
          lifecycle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          owner: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/notification',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/notification',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          notification: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/notification',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String,
          notification_id: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/ratelimit',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/setEncryptionConfig',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
          encryption_type: Schema.optionalKey(Schema.String),
          kms_provider: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/:bucket',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/:bucket',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_id: Schema.String,
          bucket_policy: Schema.optionalKey(Schema.String),
          canned_acl: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
          encryption_state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))),
          encryption_type: Schema.optionalKey(Schema.String),
          key_id: Schema.optionalKey(Schema.String),
          lifecycle: Schema.optionalKey(Schema.String),
          lock_mode: Schema.optionalKey(Schema.String),
          lock_retention_period_days: Schema.optionalKey(Schema.String),
          lock_retention_period_years: Schema.optionalKey(Schema.String),
          mfa_delete: Schema.optionalKey(Schema.String),
          mfa_token_pin: Schema.optionalKey(Schema.String),
          mfa_token_serial: Schema.optionalKey(Schema.String),
          replication: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          uid: Schema.optionalKey(Schema.String),
          versioning_state: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/:bucket',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/:uid/ratelimit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/:uid/ratelimit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_name: Schema.optionalKey(Schema.String),
          enabled: Schema.String,
          max_read_bytes: Schema.String,
          max_read_ops: Schema.String,
          max_write_bytes: Schema.String,
          max_write_ops: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/daemon', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/rgw/daemon/set_multisite_config',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_name: Schema.optionalKey(Schema.String),
          realm_name: Schema.optionalKey(Schema.String),
          zone_name: Schema.optionalKey(Schema.String),
          zonegroup_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/daemon/:svc_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ svc_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-flow',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          daemon_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          destination_zone: Schema.optionalKey(Schema.String),
          flow_id: Schema.String,
          flow_type: Schema.String,
          group_id: Schema.String,
          source_zone: Schema.optionalKey(Schema.String),
          zones: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-flow/:flow_id/:flow_type/:group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flow_id: Schema.String,
          flow_type: Schema.String,
          group_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_zone: Schema.optionalKey(Schema.String),
          destination_zone: Schema.optionalKey(Schema.String),
          zones: Schema.optionalKey(Schema.String),
          bucket_name: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-pipe',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          daemon_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          destination_bucket: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          destination_zones: Schema.String,
          group_id: Schema.String,
          mode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          pipe_id: Schema.String,
          source_bucket: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          source_zones: Schema.String,
          user: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-pipe/:group_id/:pipe_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String, pipe_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_zones: Schema.optionalKey(Schema.String),
          destination_zones: Schema.optionalKey(Schema.String),
          bucket_name: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync-policy',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.optionalKey(Schema.String),
          zonegroup_name: Schema.optionalKey(Schema.String),
          all_policy: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-policy-group',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          daemon_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          group_id: Schema.String,
          status: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/multisite/sync-policy-group',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          daemon_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          group_id: Schema.String,
          status: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_name: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync_status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/realm',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ replicable: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/realm',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ default: Schema.String, realm_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/realm/get_all_realms_info', (c) => { throw new Error('Not implemented') })
  .get('/api/rgw/realm/get_realm_tokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/realm/import_realm_token',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          placement_spec: Schema.optionalKey(Schema.String),
          port: Schema.String,
          realm_token: Schema.String,
          tier_type: Schema.optionalKey(Schema.String),
          zone_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/realm/:realm_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/realm/:realm_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          default: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          new_realm_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/realm/:realm_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ realm_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/site',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/topic', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/topic',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ack_level: Schema.optionalKey(Schema.String.annotate({ description: 'Amqp ack level' })),
          amqp_exchange: Schema.optionalKey(
            Schema.String.annotate({ description: 'Amqp exchange' }),
          ),
          ca_location: Schema.optionalKey(Schema.String.annotate({ description: 'Ca location' })),
          cloud_events: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ).annotate({ description: 'Cloud events' }),
          daemon_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the daemon' }),
          ),
          kafka_brokers: Schema.optionalKey(
            Schema.String.annotate({ description: 'Kafka brokers' }),
          ),
          max_retries: Schema.optionalKey(Schema.String.annotate({ description: 'Max retries' })),
          mechanism: Schema.optionalKey(Schema.String.annotate({ description: 'Mechanism' })),
          name: Schema.String.annotate({ description: 'Name of the topic' }),
          opaque_data: Schema.optionalKey(Schema.String.annotate({ description: 'OpaqueData' })),
          owner: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the owner' })),
          persistent: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Persistent' }),
          policy: Schema.optionalKey(Schema.String.annotate({ description: 'Policy' })),
          push_endpoint: Schema.optionalKey(
            Schema.String.annotate({ description: 'Push Endpoint' }),
          ),
          retry_sleep_duration: Schema.optionalKey(
            Schema.String.annotate({ description: 'Retry sleep duration' }),
          ),
          time_to_live: Schema.optionalKey(Schema.String.annotate({ description: 'Time to live' })),
          use_ssl: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Use ssl',
          }),
          verify_ssl: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Verify ssl' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/topic/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/topic/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_name: Schema.optionalKey(Schema.String),
          detailed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_key: Schema.optionalKey(Schema.String),
          account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          account_policies: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          account_root_user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          daemon_name: Schema.optionalKey(Schema.String),
          display_name: Schema.String,
          email: Schema.optionalKey(Schema.String),
          generate_key: Schema.optionalKey(Schema.String),
          max_buckets: Schema.optionalKey(Schema.String),
          secret_key: Schema.optionalKey(Schema.String),
          suspended: Schema.optionalKey(Schema.String),
          system: Schema.optionalKey(Schema.String),
          uid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/get_emails',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/ratelimit',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_name: Schema.optionalKey(Schema.String),
          stats: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          account_policies: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          account_root_user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          daemon_name: Schema.optionalKey(Schema.String),
          display_name: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          max_buckets: Schema.optionalKey(Schema.String),
          suspended: Schema.optionalKey(Schema.String),
          system: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/capability',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_name: Schema.optionalKey(Schema.String),
          perm: Schema.String,
          type: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/capability',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String,
          perm: Schema.String,
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_key: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
          generate_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('true'))),
          key_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('s3'))),
          secret_key: Schema.optionalKey(Schema.String),
          subuser: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_type: Schema.optionalKey(Schema.String),
          subuser: Schema.optionalKey(Schema.String),
          access_key: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid/quota',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid/quota',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_name: Schema.optionalKey(Schema.String),
          enabled: Schema.String,
          max_objects: Schema.String,
          max_size_kb: Schema.Number.check(Schema.isInt()),
          quota_type: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid/ratelimit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ daemon_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid/ratelimit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          daemon_name: Schema.optionalKey(Schema.String),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          max_read_bytes: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          max_read_ops: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          max_write_bytes: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          max_write_ops: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/subuser',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: Schema.String,
          access_key: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
          generate_secret: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('true'))),
          key_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('s3'))),
          secret_key: Schema.optionalKey(Schema.String),
          subuser: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/subuser/:subuser',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String, subuser: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          purge_keys: Schema.optionalKey(Schema.String),
          daemon_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zone', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/zone',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_key: Schema.optionalKey(Schema.String),
          default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          secret_key: Schema.optionalKey(Schema.String),
          sync_from: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          sync_from_all: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          tier_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          zone_endpoints: Schema.optionalKey(Schema.String),
          zone_name: Schema.String,
          zonegroup_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/create_system_user',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userName: Schema.String, zoneName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zone/get_all_zones_info', (c) => { throw new Error('Not implemented') })
  .get('/api/rgw/zone/get_pool_names', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/zone/get_user_list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zoneName: Schema.optionalKey(Schema.String),
          realmName: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/storage-class',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          compression: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          data_pool: Schema.String,
          placement_target: Schema.String,
          storage_class: Schema.String,
          zone_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zone/storage-class',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          compression: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          data_pool: Schema.String,
          placement_target: Schema.String,
          storage_class: Schema.String,
          zone_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zone/:zone_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ zone_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/:zone_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ zone_name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          compression: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          data_extra_pool: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          data_pool: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          data_pool_class: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          default: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          index_pool: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          master: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          new_zone_name: Schema.String,
          placement_target: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          secret_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          storage_class: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          sync_from: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          sync_from_all: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          sync_from_rm: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          tier_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          zone_endpoints: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          zonegroup_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zone/:zone_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ zone_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delete_pools: Schema.String,
          pools: Schema.optionalKey(Schema.String),
          zonegroup_name: Schema.optionalKey(Schema.String),
          realm_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zonegroup', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/rgw/zonegroup',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          default: Schema.optionalKey(Schema.String),
          master: Schema.optionalKey(Schema.String),
          realm_name: Schema.String,
          zonegroup_endpoints: Schema.optionalKey(Schema.String),
          zonegroup_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/rgw/zonegroup/get_all_zonegroups_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/rgw/zonegroup/get_placement_target_by_placement_id/:placement_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ placement_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zonegroup/storage-class',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          placement_targets: Schema.optionalKey(Schema.String),
          zone_group: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zonegroup/storage-class',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          placement_targets: Schema.optionalKey(Schema.String),
          zone_group: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zonegroup/storage-class/:placement_id/:storage_class',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ placement_id: Schema.String, storage_class: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ zone_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zonegroup/:zonegroup_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ zonegroup_name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zonegroup/:zonegroup_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ zonegroup_name: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_zones: Schema.optionalKey(Schema.String),
          default: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          master: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          new_zonegroup_name: Schema.String,
          placement_targets: Schema.optionalKey(Schema.String),
          realm_name: Schema.String,
          remove_zones: Schema.optionalKey(Schema.String),
          zonegroup_endpoints: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zonegroup/:zonegroup_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ zonegroup_name: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delete_pools: Schema.String,
          pools: Schema.optionalKey(Schema.String),
          realm_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/role', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/role',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          scopes_permissions: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/role/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/role/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          scopes_permissions: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/role/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/role/:name/clone',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ new_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_name: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/service',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_name: Schema.String, service_spec: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/certificate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          service_type: Schema.optionalKey(Schema.String),
          include_cephadm_signed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/service/certificate/root-ca', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/service/certificate/:service_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ service_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/service/known_types', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/service/:service_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ service_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/service/:service_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ service_name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ service_spec: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/service/:service_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ service_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/:service_name/daemons',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ service_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ names: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/settings', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/settings/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/settings/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/settings/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/smb/cluster', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/smb/cluster',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_resource: Schema.String.annotate({ description: 'cluster_resource' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/cluster/:cluster_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/cluster/:cluster_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/smb/joinauth', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/smb/joinauth',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ join_auth: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/joinauth/:auth_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ auth_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/joinauth/:auth_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ auth_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/share',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/smb/share',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          share_resource: Schema.String.annotate({ description: 'share_resource' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/smb/share/qos',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String.annotate({ description: 'Unique identifier for the cluster' }),
          read_bw_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Max read bandwidth B/s (0=disabled)',
            }),
          ),
          read_delay_max: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Max read delay in seconds (0-300)',
            }),
          ),
          read_iops_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Max read IOPS (0=disabled, 0-1000000)',
            }),
          ),
          share_id: Schema.String.annotate({ description: 'Unique identifier for the share' }),
          write_bw_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Max write bandwidth B/s (0=disabled)',
            }),
          ),
          write_delay_max: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Max write delay in seconds (0-300)',
            }),
          ),
          write_iops_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Max write IOPS (0=disabled, 0-1000000)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/share/:cluster_id/:share_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, share_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/share/:cluster_id/:share_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, share_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/smb/usersgroups', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/smb/usersgroups',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ usersgroups: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/usersgroups/:users_groups_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ users_groups_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/usersgroups/:users_groups_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ users_groups_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/task',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/telemetry',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          license_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/telemetry/report', (c) => { throw new Error('Not implemented') })
  .get('/api/user', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/user',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          name: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          pwdExpirationDate: Schema.optionalKey(Schema.String),
          pwdUpdateRequired: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          roles: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/validate_password',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          old_password: Schema.optionalKey(Schema.String),
          password: Schema.String,
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/:username',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          pwdExpirationDate: Schema.optionalKey(Schema.String),
          pwdUpdateRequired: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          roles: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/:username',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/:username/change_password',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ new_password: Schema.String, old_password: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
