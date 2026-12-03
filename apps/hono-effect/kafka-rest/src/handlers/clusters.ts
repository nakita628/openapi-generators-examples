import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AclOperationSchema,
  AclPatternTypeSchema,
  AclPermissionSchema,
  AclResourceTypeSchema,
  AlterConfigBatchRequestDataSchema,
  CreateAclRequestDataSchema,
  CreateAclRequestDataListSchema,
  CreateTopicRequestDataSchema,
  ProduceBatchRequestSchema,
  ProduceRequestSchema,
  UpdateConfigRequestDataSchema,
  UpdatePartitionCountRequestDataSchema,
} from '../components'

export const clustersHandler = new Hono()
  .get('/clusters', (c) => { throw new Error('Not implemented') })
  .get(
    '/clusters/:cluster_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/acls:batch',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateAclRequestDataListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/acls',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.optionalKey(AclResourceTypeSchema),
          resource_name: Schema.optionalKey(Schema.String),
          pattern_type: Schema.optionalKey(AclPatternTypeSchema),
          principal: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
          operation: Schema.optionalKey(AclOperationSchema),
          permission: Schema.optionalKey(AclPermissionSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/acls',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateAclRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/acls',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: AclResourceTypeSchema,
          resource_name: Schema.optionalKey(Schema.String),
          pattern_type: AclPatternTypeSchema,
          principal: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
          operation: AclOperationSchema,
          permission: AclPermissionSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/broker-configs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/broker-configs:alter',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AlterConfigBatchRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/broker-configs/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/broker-configs/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String, name: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateConfigRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/broker-configs/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/clusters/:cluster_id/brokers/-/configs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/configs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/clusters/:cluster_id/brokers/:broker_id/configs:alter',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    sValidator('json', Schema.toStandardSchemaV1(AlterConfigBatchRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          name: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateConfigRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/partition-replicas',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/clusters/:cluster_id/consumer-groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lag-summary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags/:topic_name/partitions/:partition_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          consumer_group_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          consumer_group_id: Schema.String,
          consumer_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          consumer_group_id: Schema.String,
          consumer_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments/:topic_name/partitions/:partition_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          consumer_group_id: Schema.String,
          consumer_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/clusters/:cluster_id/topics',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateTopicRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_authorized_operations: Schema.optionalKey(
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
    '/clusters/:cluster_id/topics/:topic_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/clusters/:cluster_id/topics/:topic_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePartitionCountRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/configs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/configs:alter',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AlterConfigBatchRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateConfigRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/offset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      Schema.toStandardSchemaV1(Schema.Struct({ offset_type: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/clusters/:cluster_id/topics/-/partitions/-/reassignment',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/-/reassignment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/reassignment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas/:broker_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/clusters/:cluster_id/topics/-/configs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/records',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProduceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/records:batch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProduceBatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
