import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ cluster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/acls:batch',
    sValidator('param', v.object({ cluster_id: v.string() })),
    sValidator('json', CreateAclRequestDataListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/acls',
    sValidator('param', v.object({ cluster_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          resource_type: AclResourceTypeSchema,
          resource_name: v.string(),
          pattern_type: AclPatternTypeSchema,
          principal: v.string(),
          host: v.string(),
          operation: AclOperationSchema,
          permission: AclPermissionSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/acls',
    sValidator('param', v.object({ cluster_id: v.string() })),
    sValidator('json', CreateAclRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/acls',
    sValidator('param', v.object({ cluster_id: v.string() })),
    sValidator(
      'query',
      v.object({
        resource_type: AclResourceTypeSchema,
        resource_name: v.optional(v.string()),
        pattern_type: AclPatternTypeSchema,
        principal: v.optional(v.string()),
        host: v.optional(v.string()),
        operation: AclOperationSchema,
        permission: AclPermissionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/broker-configs',
    sValidator('param', v.object({ cluster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/broker-configs:alter',
    sValidator('param', v.object({ cluster_id: v.string() })),
    sValidator('json', AlterConfigBatchRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/broker-configs/:name',
    sValidator('param', v.object({ cluster_id: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/broker-configs/:name',
    sValidator('param', v.object({ cluster_id: v.string(), name: v.string() })),
    sValidator('json', UpdateConfigRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/broker-configs/:name',
    sValidator('param', v.object({ cluster_id: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers',
    sValidator('param', v.object({ cluster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        broker_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/-/configs',
    sValidator('param', v.object({ cluster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/configs',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        broker_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/brokers/:broker_id/configs:alter',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        broker_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', AlterConfigBatchRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        broker_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        broker_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.string(),
      }),
    ),
    sValidator('json', UpdateConfigRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        broker_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/partition-replicas',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        broker_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups',
    sValidator('param', v.object({ cluster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id',
    sValidator('param', v.object({ cluster_id: v.string(), consumer_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers',
    sValidator('param', v.object({ cluster_id: v.string(), consumer_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lag-summary',
    sValidator('param', v.object({ cluster_id: v.string(), consumer_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags',
    sValidator('param', v.object({ cluster_id: v.string(), consumer_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags/:topic_name/partitions/:partition_id',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        consumer_group_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id',
    sValidator(
      'param',
      v.object({ cluster_id: v.string(), consumer_group_id: v.string(), consumer_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments',
    sValidator(
      'param',
      v.object({ cluster_id: v.string(), consumer_group_id: v.string(), consumer_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments/:topic_name/partitions/:partition_id',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        consumer_group_id: v.string(),
        consumer_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics',
    sValidator('param', v.object({ cluster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics',
    sValidator('param', v.object({ cluster_id: v.string() })),
    sValidator('json', CreateTopicRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name',
    sValidator('param', v.object({ cluster_id: v.string(), topic_name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_authorized_operations: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/topics/:topic_name',
    sValidator('param', v.object({ cluster_id: v.string(), topic_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/clusters/:cluster_id/topics/:topic_name',
    sValidator('param', v.object({ cluster_id: v.string(), topic_name: v.string() })),
    sValidator('json', UpdatePartitionCountRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/configs',
    sValidator('param', v.object({ cluster_id: v.string(), topic_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/configs:alter',
    sValidator('param', v.object({ cluster_id: v.string(), topic_name: v.string() })),
    sValidator('json', AlterConfigBatchRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    sValidator(
      'param',
      v.object({ cluster_id: v.string(), topic_name: v.string(), name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    sValidator(
      'param',
      v.object({ cluster_id: v.string(), topic_name: v.string(), name: v.string() }),
    ),
    sValidator('json', UpdateConfigRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    sValidator(
      'param',
      v.object({ cluster_id: v.string(), topic_name: v.string(), name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/offset',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ offset_type: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions',
    sValidator('param', v.object({ cluster_id: v.string(), topic_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/-/partitions/-/reassignment',
    sValidator('param', v.object({ cluster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/-/reassignment',
    sValidator('param', v.object({ cluster_id: v.string(), topic_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/reassignment',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas/:broker_id',
    sValidator(
      'param',
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        broker_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/-/configs',
    sValidator('param', v.object({ cluster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/records',
    sValidator('param', v.object({ cluster_id: v.string(), topic_name: v.string() })),
    sValidator('json', ProduceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/records:batch',
    sValidator('param', v.object({ cluster_id: v.string(), topic_name: v.string() })),
    sValidator('json', ProduceBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
