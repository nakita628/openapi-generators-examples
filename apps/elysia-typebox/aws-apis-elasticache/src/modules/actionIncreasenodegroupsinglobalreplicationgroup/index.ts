import { Elysia, t } from 'elysia'
import {
  AllowedNodeGroupIdSchema,
  AvailabilityZonesListSchema,
  RegionalConfigurationSchema,
  ReshardingConfigurationSchema,
  ReshardingConfigurationListSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionIncreasenodegroupsinglobalreplicationgroupModel } from './model'

export const actionIncreasenodegroupsinglobalreplicationgroup = new Elysia()
  .model({
    AllowedNodeGroupId: AllowedNodeGroupIdSchema,
    AvailabilityZonesList: AvailabilityZonesListSchema,
    RegionalConfiguration: RegionalConfigurationSchema,
    ReshardingConfiguration: ReshardingConfigurationSchema,
    ReshardingConfigurationList: ReshardingConfigurationListSchema,
    String: StringSchema,
  })
  .get('/#Action=IncreaseNodeGroupsInGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionIncreasenodegroupsinglobalreplicationgroupModel.GET_IncreaseNodeGroupsInGlobalReplicationGroupQuery,
    headers:
      ActionIncreasenodegroupsinglobalreplicationgroupModel.GET_IncreaseNodeGroupsInGlobalReplicationGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Increase the number of node groups in the Global datastore',
      operationId: 'GET_IncreaseNodeGroupsInGlobalReplicationGroup',
    },
  })
  .post('/#Action=IncreaseNodeGroupsInGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionIncreasenodegroupsinglobalreplicationgroupModel.POST_IncreaseNodeGroupsInGlobalReplicationGroupQuery,
    headers:
      ActionIncreasenodegroupsinglobalreplicationgroupModel.POST_IncreaseNodeGroupsInGlobalReplicationGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Increase the number of node groups in the Global datastore',
      operationId: 'POST_IncreaseNodeGroupsInGlobalReplicationGroup',
    },
  })
