import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .get('/clusters/:cluster_id', sValidator('param', type({ cluster_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/clusters/:cluster_id/acls:batch',
    sValidator('param', type({ cluster_id: 'string' })),
    sValidator('json', CreateAclRequestDataListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/acls',
    sValidator('param', type({ cluster_id: 'string' })),
    sValidator(
      'query',
      type({
        'resource_type?': AclResourceTypeSchema,
        'resource_name?': 'string',
        'pattern_type?': AclPatternTypeSchema,
        'principal?': 'string',
        'host?': 'string',
        'operation?': AclOperationSchema,
        'permission?': AclPermissionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/acls',
    sValidator('param', type({ cluster_id: 'string' })),
    sValidator('json', CreateAclRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/acls',
    sValidator('param', type({ cluster_id: 'string' })),
    sValidator(
      'query',
      type({
        resource_type: AclResourceTypeSchema,
        'resource_name?': 'string',
        pattern_type: AclPatternTypeSchema,
        'principal?': 'string',
        'host?': 'string',
        operation: AclOperationSchema,
        permission: AclPermissionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/broker-configs',
    sValidator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/broker-configs:alter',
    sValidator('param', type({ cluster_id: 'string' })),
    sValidator('json', AlterConfigBatchRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/broker-configs/:name',
    sValidator('param', type({ cluster_id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/broker-configs/:name',
    sValidator('param', type({ cluster_id: 'string', name: 'string' })),
    sValidator('json', UpdateConfigRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/broker-configs/:name',
    sValidator('param', type({ cluster_id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers',
    sValidator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        broker_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/-/configs',
    sValidator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/configs',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        broker_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/brokers/:broker_id/configs:alter',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        broker_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', AlterConfigBatchRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        broker_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        broker_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: 'string',
      }),
    ),
    sValidator('json', UpdateConfigRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        broker_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/partition-replicas',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        broker_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups',
    sValidator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id',
    sValidator('param', type({ cluster_id: 'string', consumer_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers',
    sValidator('param', type({ cluster_id: 'string', consumer_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lag-summary',
    sValidator('param', type({ cluster_id: 'string', consumer_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags',
    sValidator('param', type({ cluster_id: 'string', consumer_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags/:topic_name/partitions/:partition_id',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        consumer_group_id: 'string',
        topic_name: 'string',
        partition_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id',
    sValidator(
      'param',
      type({ cluster_id: 'string', consumer_group_id: 'string', consumer_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments',
    sValidator(
      'param',
      type({ cluster_id: 'string', consumer_group_id: 'string', consumer_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments/:topic_name/partitions/:partition_id',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        consumer_group_id: 'string',
        consumer_id: 'string',
        topic_name: 'string',
        partition_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics',
    sValidator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics',
    sValidator('param', type({ cluster_id: 'string' })),
    sValidator('json', CreateTopicRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name',
    sValidator('param', type({ cluster_id: 'string', topic_name: 'string' })),
    sValidator(
      'query',
      type({
        'include_authorized_operations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/topics/:topic_name',
    sValidator('param', type({ cluster_id: 'string', topic_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/clusters/:cluster_id/topics/:topic_name',
    sValidator('param', type({ cluster_id: 'string', topic_name: 'string' })),
    sValidator('json', UpdatePartitionCountRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/configs',
    sValidator('param', type({ cluster_id: 'string', topic_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/configs:alter',
    sValidator('param', type({ cluster_id: 'string', topic_name: 'string' })),
    sValidator('json', AlterConfigBatchRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    sValidator('param', type({ cluster_id: 'string', topic_name: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    sValidator('param', type({ cluster_id: 'string', topic_name: 'string', name: 'string' })),
    sValidator('json', UpdateConfigRequestDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    sValidator('param', type({ cluster_id: 'string', topic_name: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/offset',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        topic_name: 'string',
        partition_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'offset_type?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions',
    sValidator('param', type({ cluster_id: 'string', topic_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        topic_name: 'string',
        partition_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/-/partitions/-/reassignment',
    sValidator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/-/reassignment',
    sValidator('param', type({ cluster_id: 'string', topic_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/reassignment',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        topic_name: 'string',
        partition_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        topic_name: 'string',
        partition_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas/:broker_id',
    sValidator(
      'param',
      type({
        cluster_id: 'string',
        topic_name: 'string',
        partition_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        broker_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/-/configs',
    sValidator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/records',
    sValidator('param', type({ cluster_id: 'string', topic_name: 'string' })),
    sValidator('json', ProduceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/records:batch',
    sValidator('param', type({ cluster_id: 'string', topic_name: 'string' })),
    sValidator('json', ProduceBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
