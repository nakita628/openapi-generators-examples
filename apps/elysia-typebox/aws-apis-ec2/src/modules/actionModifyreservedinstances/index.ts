import { Elysia, t } from 'elysia'
import {
  InstanceTypeSchema,
  IntegerSchema,
  ReservedInstancesConfigurationSchema,
  StringSchema,
  ScopeSchema,
} from '../../components/schemas'
import { ActionModifyreservedinstancesModel } from './model'

export const actionModifyreservedinstances = new Elysia()
  .model({
    InstanceType: InstanceTypeSchema,
    Integer: IntegerSchema,
    ReservedInstancesConfiguration: ReservedInstancesConfigurationSchema,
    String: StringSchema,
    Scope: ScopeSchema,
  })
  .get('/#Action=ModifyReservedInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyreservedinstancesModel.GET_ModifyReservedInstancesQuery,
    headers: ActionModifyreservedinstancesModel.GET_ModifyReservedInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the configuration of your Reserved Instances, such as the Availability Zone, instance count, or instance type. The Reserved Instances to be modified must be identical, except for Availability Zone, network platform, and instance type.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-modifying.html">Modifying Reserved Instances</a> in the <i>Amazon EC2 User Guide</i>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'GET_ModifyReservedInstances',
    },
  })
  .post('/#Action=ModifyReservedInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyreservedinstancesModel.POST_ModifyReservedInstancesQuery,
    headers: ActionModifyreservedinstancesModel.POST_ModifyReservedInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the configuration of your Reserved Instances, such as the Availability Zone, instance count, or instance type. The Reserved Instances to be modified must be identical, except for Availability Zone, network platform, and instance type.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-modifying.html">Modifying Reserved Instances</a> in the <i>Amazon EC2 User Guide</i>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'POST_ModifyReservedInstances',
    },
  })
