import { Elysia, t } from 'elysia'
import {
  ClusterIdSchema,
  ConfigurationSchema,
  ConfigurationListSchema,
  EC2InstanceIdsListSchema,
  EC2InstanceIdsToTerminateListSchema,
  InstanceGroupModifyConfigSchema,
  InstanceGroupModifyConfigListSchema,
  InstanceIdSchema,
  InstanceResizePolicySchema,
  IntegerSchema,
  InternalServerErrorSchema,
  ModifyInstanceGroupsInputSchema,
  ReconfigurationTypeSchema,
  ShrinkPolicySchema,
  StringSchema,
  StringMapSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceModifyinstancegroupsModel } from './model'

export const xAmzTargetElasticmapreduceModifyinstancegroups = new Elysia()
  .model({
    ClusterId: ClusterIdSchema,
    Configuration: ConfigurationSchema,
    ConfigurationList: ConfigurationListSchema,
    EC2InstanceIdsList: EC2InstanceIdsListSchema,
    EC2InstanceIdsToTerminateList: EC2InstanceIdsToTerminateListSchema,
    InstanceGroupModifyConfig: InstanceGroupModifyConfigSchema,
    InstanceGroupModifyConfigList: InstanceGroupModifyConfigListSchema,
    InstanceId: InstanceIdSchema,
    InstanceResizePolicy: InstanceResizePolicySchema,
    Integer: IntegerSchema,
    InternalServerError: InternalServerErrorSchema,
    ModifyInstanceGroupsInput: ModifyInstanceGroupsInputSchema,
    ReconfigurationType: ReconfigurationTypeSchema,
    ShrinkPolicy: ShrinkPolicySchema,
    String: StringSchema,
    StringMap: StringMapSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceModifyinstancegroupsModel.ModifyInstanceGroupsHeaders,
    body: 'ModifyInstanceGroupsInput',
    response: { 200: t.Void(), 480: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        'ModifyInstanceGroups modifies the number of nodes and configuration settings of an instance group. The input parameters include the new target instance count for the group and the instance group ID. The call will either succeed or fail atomically.',
      operationId: 'ModifyInstanceGroups',
    },
  })
