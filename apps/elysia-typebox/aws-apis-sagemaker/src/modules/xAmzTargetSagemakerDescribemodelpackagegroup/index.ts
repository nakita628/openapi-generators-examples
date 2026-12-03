import { Elysia } from 'elysia'
import {
  ArnOrNameSchema,
  CreationTimeSchema,
  DescribeModelPackageGroupInputSchema,
  DescribeModelPackageGroupOutputSchema,
  EntityDescriptionSchema,
  EntityNameSchema,
  IamIdentitySchema,
  ModelPackageGroupArnSchema,
  ModelPackageGroupStatusSchema,
  StringSchema,
  UserContextSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribemodelpackagegroupModel } from './model'

export const xAmzTargetSagemakerDescribemodelpackagegroup = new Elysia()
  .model({
    ArnOrName: ArnOrNameSchema,
    CreationTime: CreationTimeSchema,
    DescribeModelPackageGroupInput: DescribeModelPackageGroupInputSchema,
    DescribeModelPackageGroupOutput: DescribeModelPackageGroupOutputSchema,
    EntityDescription: EntityDescriptionSchema,
    EntityName: EntityNameSchema,
    IamIdentity: IamIdentitySchema,
    ModelPackageGroupArn: ModelPackageGroupArnSchema,
    ModelPackageGroupStatus: ModelPackageGroupStatusSchema,
    String: StringSchema,
    UserContext: UserContextSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeModelPackageGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribemodelpackagegroupModel.DescribeModelPackageGroupHeaders,
    body: 'DescribeModelPackageGroupInput',
    response: { 200: 'DescribeModelPackageGroupOutput' },
    detail: {
      tags: [],
      description: 'Gets a description for the specified model group.',
      operationId: 'DescribeModelPackageGroup',
    },
  })
