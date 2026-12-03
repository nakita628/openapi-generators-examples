import { Elysia } from 'elysia'
import {
  DescribeLocationEfsRequestSchema,
  DescribeLocationEfsResponseSchema,
  Ec2ConfigSchema,
  Ec2SecurityGroupArnSchema,
  Ec2SecurityGroupArnListSchema,
  Ec2SubnetArnSchema,
  EfsAccessPointArnSchema,
  EfsInTransitEncryptionSchema,
  IamRoleArnSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  LocationUriSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceDescribelocationefsModel } from './model'

export const xAmzTargetFmrsserviceDescribelocationefs = new Elysia()
  .model({
    DescribeLocationEfsRequest: DescribeLocationEfsRequestSchema,
    DescribeLocationEfsResponse: DescribeLocationEfsResponseSchema,
    Ec2Config: Ec2ConfigSchema,
    Ec2SecurityGroupArn: Ec2SecurityGroupArnSchema,
    Ec2SecurityGroupArnList: Ec2SecurityGroupArnListSchema,
    Ec2SubnetArn: Ec2SubnetArnSchema,
    EfsAccessPointArn: EfsAccessPointArnSchema,
    EfsInTransitEncryption: EfsInTransitEncryptionSchema,
    IamRoleArn: IamRoleArnSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    LocationUri: LocationUriSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=FmrsService.DescribeLocationEfs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceDescribelocationefsModel.DescribeLocationEfsHeaders,
    body: 'DescribeLocationEfsRequest',
    response: {
      200: 'DescribeLocationEfsResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Returns metadata about your DataSync location for an Amazon EFS file system.',
      operationId: 'DescribeLocationEfs',
    },
  })
