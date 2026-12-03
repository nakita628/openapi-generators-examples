import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/acls:batch',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    tbValidator('json', CreateAclRequestDataListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/acls',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        resource_type: Type.Optional(AclResourceTypeSchema),
        resource_name: Type.Optional(Type.String()),
        pattern_type: Type.Optional(AclPatternTypeSchema),
        principal: Type.Optional(Type.String()),
        host: Type.Optional(Type.String()),
        operation: Type.Optional(AclOperationSchema),
        permission: Type.Optional(AclPermissionSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/acls',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    tbValidator('json', CreateAclRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/acls',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        resource_type: AclResourceTypeSchema,
        resource_name: Type.Optional(Type.String()),
        pattern_type: AclPatternTypeSchema,
        principal: Type.Optional(Type.String()),
        host: Type.Optional(Type.String()),
        operation: AclOperationSchema,
        permission: AclPermissionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/broker-configs',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/broker-configs:alter',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    tbValidator('json', AlterConfigBatchRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/broker-configs/:name',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/broker-configs/:name',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), name: Type.String() })),
    tbValidator('json', UpdateConfigRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/broker-configs/:name',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        broker_id: Codec(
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
    '/clusters/:cluster_id/brokers/-/configs',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/configs',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        broker_id: Codec(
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
  .post(
    '/clusters/:cluster_id/brokers/:broker_id/configs:alter',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        broker_id: Codec(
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
    tbValidator('json', AlterConfigBatchRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        broker_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        broker_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        name: Type.String(),
      }),
    ),
    tbValidator('json', UpdateConfigRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        broker_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/partition-replicas',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        broker_id: Codec(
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
    '/clusters/:cluster_id/consumer-groups',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id',
    tbValidator(
      'param',
      Type.Object({ cluster_id: Type.String(), consumer_group_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers',
    tbValidator(
      'param',
      Type.Object({ cluster_id: Type.String(), consumer_group_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lag-summary',
    tbValidator(
      'param',
      Type.Object({ cluster_id: Type.String(), consumer_group_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags',
    tbValidator(
      'param',
      Type.Object({ cluster_id: Type.String(), consumer_group_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags/:topic_name/partitions/:partition_id',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        consumer_group_id: Type.String(),
        topic_name: Type.String(),
        partition_id: Codec(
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
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        consumer_group_id: Type.String(),
        consumer_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        consumer_group_id: Type.String(),
        consumer_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments/:topic_name/partitions/:partition_id',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        consumer_group_id: Type.String(),
        consumer_id: Type.String(),
        topic_name: Type.String(),
        partition_id: Codec(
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
    '/clusters/:cluster_id/topics',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    tbValidator('json', CreateTopicRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), topic_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_authorized_operations: Type.Optional(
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
    '/clusters/:cluster_id/topics/:topic_name',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), topic_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/clusters/:cluster_id/topics/:topic_name',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), topic_name: Type.String() })),
    tbValidator('json', UpdatePartitionCountRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/configs',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), topic_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/configs:alter',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), topic_name: Type.String() })),
    tbValidator('json', AlterConfigBatchRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    tbValidator(
      'param',
      Type.Object({ cluster_id: Type.String(), topic_name: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    tbValidator(
      'param',
      Type.Object({ cluster_id: Type.String(), topic_name: Type.String(), name: Type.String() }),
    ),
    tbValidator('json', UpdateConfigRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    tbValidator(
      'param',
      Type.Object({ cluster_id: Type.String(), topic_name: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/offset',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        topic_name: Type.String(),
        partition_id: Codec(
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
    tbValidator('query', Type.Object({ offset_type: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), topic_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        topic_name: Type.String(),
        partition_id: Codec(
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
    '/clusters/:cluster_id/topics/-/partitions/-/reassignment',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/-/reassignment',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), topic_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/reassignment',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        topic_name: Type.String(),
        partition_id: Codec(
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
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        topic_name: Type.String(),
        partition_id: Codec(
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
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas/:broker_id',
    tbValidator(
      'param',
      Type.Object({
        cluster_id: Type.String(),
        topic_name: Type.String(),
        partition_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        broker_id: Codec(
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
    '/clusters/:cluster_id/topics/-/configs',
    tbValidator('param', Type.Object({ cluster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/records',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), topic_name: Type.String() })),
    tbValidator('json', ProduceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/records:batch',
    tbValidator('param', Type.Object({ cluster_id: Type.String(), topic_name: Type.String() })),
    tbValidator('json', ProduceBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
