import { Elysia, t } from 'elysia'
import {
  AllowedNodeGroupIdSchema,
  AvailabilityZonesListSchema,
  ReshardingConfigurationSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifyreplicationgroupshardconfigurationModel } from './model'

export const actionModifyreplicationgroupshardconfiguration = new Elysia()
  .model({
    AllowedNodeGroupId: AllowedNodeGroupIdSchema,
    AvailabilityZonesList: AvailabilityZonesListSchema,
    ReshardingConfiguration: ReshardingConfigurationSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyReplicationGroupShardConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyreplicationgroupshardconfigurationModel.GET_ModifyReplicationGroupShardConfigurationQuery,
    headers:
      ActionModifyreplicationgroupshardconfigurationModel.GET_ModifyReplicationGroupShardConfigurationHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "Modifies a replication group's shards (node groups) by allowing you to add shards, remove shards, or rebalance the keyspaces among existing shards.",
      operationId: 'GET_ModifyReplicationGroupShardConfiguration',
    },
  })
  .post('/#Action=ModifyReplicationGroupShardConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyreplicationgroupshardconfigurationModel.POST_ModifyReplicationGroupShardConfigurationQuery,
    headers:
      ActionModifyreplicationgroupshardconfigurationModel.POST_ModifyReplicationGroupShardConfigurationHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "Modifies a replication group's shards (node groups) by allowing you to add shards, remove shards, or rebalance the keyspaces among existing shards.",
      operationId: 'POST_ModifyReplicationGroupShardConfiguration',
    },
  })
