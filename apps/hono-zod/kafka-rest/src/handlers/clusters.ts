import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ cluster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/acls:batch',
    sValidator('param', z.object({ cluster_id: z.string() })),
    sValidator('json', CreateAclRequestDataListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/acls',
    sValidator('param', z.object({ cluster_id: z.string() })),
    sValidator(
      'query',
      z.object({
        resource_type: AclResourceTypeSchema.exactOptional(),
        resource_name: z.string().exactOptional(),
        pattern_type: AclPatternTypeSchema.exactOptional(),
        principal: z.string().exactOptional(),
        host: z.string().exactOptional(),
        operation: AclOperationSchema.exactOptional(),
        permission: AclPermissionSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/acls',
    sValidator('param', z.object({ cluster_id: z.string() })),
    sValidator('json', CreateAclRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/acls',
    sValidator('param', z.object({ cluster_id: z.string() })),
    sValidator(
      'query',
      z.object({
        resource_type: AclResourceTypeSchema,
        resource_name: z.string().exactOptional(),
        pattern_type: AclPatternTypeSchema,
        principal: z.string().exactOptional(),
        host: z.string().exactOptional(),
        operation: AclOperationSchema,
        permission: AclPermissionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/broker-configs',
    sValidator('param', z.object({ cluster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/broker-configs:alter',
    sValidator('param', z.object({ cluster_id: z.string() })),
    sValidator('json', AlterConfigBatchRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/broker-configs/:name',
    sValidator('param', z.object({ cluster_id: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/broker-configs/:name',
    sValidator('param', z.object({ cluster_id: z.string(), name: z.string() })),
    sValidator('json', UpdateConfigRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/broker-configs/:name',
    sValidator('param', z.object({ cluster_id: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers',
    sValidator('param', z.object({ cluster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        broker_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/-/configs',
    sValidator('param', z.object({ cluster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/configs',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        broker_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/brokers/:broker_id/configs:alter',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        broker_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        cluster_id: z.string(),
        broker_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        broker_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string(),
      }),
    ),
    sValidator('json', UpdateConfigRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        broker_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/partition-replicas',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        broker_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups',
    sValidator('param', z.object({ cluster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id',
    sValidator('param', z.object({ cluster_id: z.string(), consumer_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers',
    sValidator('param', z.object({ cluster_id: z.string(), consumer_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lag-summary',
    sValidator('param', z.object({ cluster_id: z.string(), consumer_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags',
    sValidator('param', z.object({ cluster_id: z.string(), consumer_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags/:topic_name/partitions/:partition_id',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        consumer_group_id: z.string(),
        topic_name: z.string(),
        partition_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id',
    sValidator(
      'param',
      z.object({ cluster_id: z.string(), consumer_group_id: z.string(), consumer_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments',
    sValidator(
      'param',
      z.object({ cluster_id: z.string(), consumer_group_id: z.string(), consumer_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments/:topic_name/partitions/:partition_id',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        consumer_group_id: z.string(),
        consumer_id: z.string(),
        topic_name: z.string(),
        partition_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics',
    sValidator('param', z.object({ cluster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics',
    sValidator('param', z.object({ cluster_id: z.string() })),
    sValidator('json', CreateTopicRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name',
    sValidator('param', z.object({ cluster_id: z.string(), topic_name: z.string() })),
    sValidator(
      'query',
      z.object({ include_authorized_operations: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/topics/:topic_name',
    sValidator('param', z.object({ cluster_id: z.string(), topic_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/clusters/:cluster_id/topics/:topic_name',
    sValidator('param', z.object({ cluster_id: z.string(), topic_name: z.string() })),
    sValidator('json', UpdatePartitionCountRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/configs',
    sValidator('param', z.object({ cluster_id: z.string(), topic_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/configs:alter',
    sValidator('param', z.object({ cluster_id: z.string(), topic_name: z.string() })),
    sValidator('json', AlterConfigBatchRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    sValidator(
      'param',
      z.object({ cluster_id: z.string(), topic_name: z.string(), name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    sValidator(
      'param',
      z.object({ cluster_id: z.string(), topic_name: z.string(), name: z.string() }),
    ),
    sValidator('json', UpdateConfigRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    sValidator(
      'param',
      z.object({ cluster_id: z.string(), topic_name: z.string(), name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/offset',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        topic_name: z.string(),
        partition_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ offset_type: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions',
    sValidator('param', z.object({ cluster_id: z.string(), topic_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        topic_name: z.string(),
        partition_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/-/partitions/-/reassignment',
    sValidator('param', z.object({ cluster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/-/reassignment',
    sValidator('param', z.object({ cluster_id: z.string(), topic_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/reassignment',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        topic_name: z.string(),
        partition_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        topic_name: z.string(),
        partition_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas/:broker_id',
    sValidator(
      'param',
      z.object({
        cluster_id: z.string(),
        topic_name: z.string(),
        partition_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        broker_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/-/configs',
    sValidator('param', z.object({ cluster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/records',
    sValidator('param', z.object({ cluster_id: z.string(), topic_name: z.string() })),
    sValidator('json', ProduceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/records:batch',
    sValidator('param', z.object({ cluster_id: z.string(), topic_name: z.string() })),
    sValidator('json', ProduceBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
