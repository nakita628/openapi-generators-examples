import { Elysia } from 'elysia'
import {
  ARNSchema,
  AssetErrorCodeSchema,
  AssetErrorDetailsSchema,
  AssetErrorMessageSchema,
  AssetIDsSchema,
  BatchAssociateProjectAssetsErrorsSchema,
  BatchAssociateProjectAssetsResponseSchema,
  BatchDisassociateProjectAssetsErrorsSchema,
  BatchDisassociateProjectAssetsResponseSchema,
  CreateProjectResponseSchema,
  DeleteProjectResponseSchema,
  DescribeProjectResponseSchema,
  DescriptionSchema,
  IDSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListProjectAssetsResponseSchema,
  NameSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateProjectResponseSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    ARN: ARNSchema,
    AssetErrorCode: AssetErrorCodeSchema,
    AssetErrorDetails: AssetErrorDetailsSchema,
    AssetErrorMessage: AssetErrorMessageSchema,
    AssetIDs: AssetIDsSchema,
    BatchAssociateProjectAssetsErrors: BatchAssociateProjectAssetsErrorsSchema,
    BatchAssociateProjectAssetsResponse: BatchAssociateProjectAssetsResponseSchema,
    BatchDisassociateProjectAssetsErrors: BatchDisassociateProjectAssetsErrorsSchema,
    BatchDisassociateProjectAssetsResponse: BatchDisassociateProjectAssetsResponseSchema,
    CreateProjectResponse: CreateProjectResponseSchema,
    DeleteProjectResponse: DeleteProjectResponseSchema,
    DescribeProjectResponse: DescribeProjectResponseSchema,
    Description: DescriptionSchema,
    ID: IDSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListProjectAssetsResponse: ListProjectAssetsResponseSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateProjectResponse: UpdateProjectResponseSchema,
  })
  .post('/projects/:projectId/assets/associate', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.BatchAssociateProjectAssetsParams,
    headers: ProjectsModel.BatchAssociateProjectAssetsHeaders,
    body: ProjectsModel.BatchAssociateProjectAssetsBody,
    response: {
      200: 'BatchAssociateProjectAssetsResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Associates a group (batch) of assets with an IoT SiteWise Monitor project.',
      operationId: 'BatchAssociateProjectAssets',
    },
  })
  .post('/projects/:projectId/assets/disassociate', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.BatchDisassociateProjectAssetsParams,
    headers: ProjectsModel.BatchDisassociateProjectAssetsHeaders,
    body: ProjectsModel.BatchDisassociateProjectAssetsBody,
    response: {
      200: 'BatchDisassociateProjectAssetsResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Disassociates a group (batch) of assets from an IoT SiteWise Monitor project.',
      operationId: 'BatchDisassociateProjectAssets',
    },
  })
  .post('/projects', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ProjectsModel.CreateProjectHeaders,
    body: ProjectsModel.CreateProjectBody,
    response: {
      201: 'CreateProjectResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        "<p>Creates a project in the specified portal.</p> <note> <p>Make sure that the project name and description don't contain confidential information.</p> </note>",
      operationId: 'CreateProject',
    },
  })
  .get('/projects/:projectId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.DescribeProjectParams,
    headers: ProjectsModel.DescribeProjectHeaders,
    response: {
      200: 'DescribeProjectResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Retrieves information about a project.',
      operationId: 'DescribeProject',
    },
  })
  .put('/projects/:projectId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.UpdateProjectParams,
    headers: ProjectsModel.UpdateProjectHeaders,
    body: ProjectsModel.UpdateProjectBody,
    response: {
      200: 'UpdateProjectResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Updates an IoT SiteWise Monitor project.',
      operationId: 'UpdateProject',
    },
  })
  .delete('/projects/:projectId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.DeleteProjectParams,
    query: ProjectsModel.DeleteProjectQuery,
    headers: ProjectsModel.DeleteProjectHeaders,
    response: {
      204: 'DeleteProjectResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Deletes a project from IoT SiteWise Monitor.',
      operationId: 'DeleteProject',
    },
  })
  .get('/projects/:projectId/assets', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.ListProjectAssetsParams,
    query: ProjectsModel.ListProjectAssetsQuery,
    headers: ProjectsModel.ListProjectAssetsHeaders,
    response: {
      200: 'ListProjectAssetsResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a paginated list of assets associated with an IoT SiteWise Monitor project.',
      operationId: 'ListProjectAssets',
    },
  })
