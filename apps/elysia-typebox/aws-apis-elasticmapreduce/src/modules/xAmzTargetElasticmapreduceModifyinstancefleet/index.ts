import { Elysia, t } from 'elysia'
import {
  ClusterIdSchema,
  InstanceFleetIdSchema,
  InstanceFleetModifyConfigSchema,
  InstanceFleetResizingSpecificationsSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ModifyInstanceFleetInputSchema,
  OnDemandResizingSpecificationSchema,
  SpotResizingSpecificationSchema,
  WholeNumberSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceModifyinstancefleetModel } from './model'

export const xAmzTargetElasticmapreduceModifyinstancefleet = new Elysia()
  .model({
    ClusterId: ClusterIdSchema,
    InstanceFleetId: InstanceFleetIdSchema,
    InstanceFleetModifyConfig: InstanceFleetModifyConfigSchema,
    InstanceFleetResizingSpecifications: InstanceFleetResizingSpecificationsSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ModifyInstanceFleetInput: ModifyInstanceFleetInputSchema,
    OnDemandResizingSpecification: OnDemandResizingSpecificationSchema,
    SpotResizingSpecification: SpotResizingSpecificationSchema,
    WholeNumber: WholeNumberSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceModifyinstancefleetModel.ModifyInstanceFleetHeaders,
    body: 'ModifyInstanceFleetInput',
    response: { 200: t.Void(), 480: 'InternalServerException', 481: 'InvalidRequestException' },
    detail: {
      tags: [],
      description:
        '<p>Modifies the target On-Demand and target Spot capacities for the instance fleet with the specified InstanceFleetID within the cluster specified using ClusterID. The call either succeeds or fails atomically.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
      operationId: 'ModifyInstanceFleet',
    },
  })
