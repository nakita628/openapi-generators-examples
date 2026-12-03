import { Elysia } from 'elysia'
import {
  ClientRequestTokenSchema,
  ConcurrentModificationExceptionSchema,
  CreatedTimestampSchema,
  DescribeProjectRequestSchema,
  DescribeProjectResultSchema,
  InvalidServiceRoleExceptionSchema,
  ProjectArnSchema,
  ProjectConfigurationExceptionSchema,
  ProjectDescriptionSchema,
  ProjectIdSchema,
  ProjectNameSchema,
  ProjectNotFoundExceptionSchema,
  ProjectStatusSchema,
  ProjectTemplateIdSchema,
  ReasonSchema,
  StackIdSchema,
  StateSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419DescribeprojectModel } from './model'

export const xAmzTargetCodestar20170419Describeproject = new Elysia()
  .model({
    ClientRequestToken: ClientRequestTokenSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    CreatedTimestamp: CreatedTimestampSchema,
    DescribeProjectRequest: DescribeProjectRequestSchema,
    DescribeProjectResult: DescribeProjectResultSchema,
    InvalidServiceRoleException: InvalidServiceRoleExceptionSchema,
    ProjectArn: ProjectArnSchema,
    ProjectConfigurationException: ProjectConfigurationExceptionSchema,
    ProjectDescription: ProjectDescriptionSchema,
    ProjectId: ProjectIdSchema,
    ProjectName: ProjectNameSchema,
    ProjectNotFoundException: ProjectNotFoundExceptionSchema,
    ProjectStatus: ProjectStatusSchema,
    ProjectTemplateId: ProjectTemplateIdSchema,
    Reason: ReasonSchema,
    StackId: StackIdSchema,
    State: StateSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.DescribeProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419DescribeprojectModel.DescribeProjectHeaders,
    body: 'DescribeProjectRequest',
    response: {
      200: 'DescribeProjectResult',
      480: 'ProjectNotFoundException',
      481: 'ValidationException',
      482: 'InvalidServiceRoleException',
      483: 'ProjectConfigurationException',
      484: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Describes a project and its resources.',
      operationId: 'DescribeProject',
    },
  })
