import { Elysia } from 'elysia'
import {
  AssociateDeviceWithPlacementResponseSchema,
  AttributeDefaultValueSchema,
  AttributeValueSchema,
  CreatePlacementResponseSchema,
  CreateProjectResponseSchema,
  DefaultPlacementAttributeMapSchema,
  DeletePlacementResponseSchema,
  DeleteProjectResponseSchema,
  DescribePlacementResponseSchema,
  DescribeProjectResponseSchema,
  DescriptionSchema,
  DeviceCallbackOverrideMapSchema,
  DeviceCallbackValueSchema,
  DeviceIdSchema,
  DeviceMapSchema,
  DeviceTemplateSchema,
  DeviceTemplateMapSchema,
  DeviceTypeSchema,
  DisassociateDeviceFromPlacementResponseSchema,
  GetDevicesInPlacementResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListPlacementsResponseSchema,
  ListProjectsResponseSchema,
  NextTokenSchema,
  PlacementAttributeMapSchema,
  PlacementDescriptionSchema,
  PlacementNameSchema,
  PlacementSummarySchema,
  PlacementSummaryListSchema,
  PlacementTemplateSchema,
  ProjectArnSchema,
  ProjectDescriptionSchema,
  ProjectNameSchema,
  ProjectSummarySchema,
  ProjectSummaryListSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  TimeSchema,
  TooManyRequestsExceptionSchema,
  UpdatePlacementResponseSchema,
  UpdateProjectResponseSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    AssociateDeviceWithPlacementResponse: AssociateDeviceWithPlacementResponseSchema,
    AttributeDefaultValue: AttributeDefaultValueSchema,
    AttributeValue: AttributeValueSchema,
    CreatePlacementResponse: CreatePlacementResponseSchema,
    CreateProjectResponse: CreateProjectResponseSchema,
    DefaultPlacementAttributeMap: DefaultPlacementAttributeMapSchema,
    DeletePlacementResponse: DeletePlacementResponseSchema,
    DeleteProjectResponse: DeleteProjectResponseSchema,
    DescribePlacementResponse: DescribePlacementResponseSchema,
    DescribeProjectResponse: DescribeProjectResponseSchema,
    Description: DescriptionSchema,
    DeviceCallbackOverrideMap: DeviceCallbackOverrideMapSchema,
    DeviceCallbackValue: DeviceCallbackValueSchema,
    DeviceId: DeviceIdSchema,
    DeviceMap: DeviceMapSchema,
    DeviceTemplate: DeviceTemplateSchema,
    DeviceTemplateMap: DeviceTemplateMapSchema,
    DeviceType: DeviceTypeSchema,
    DisassociateDeviceFromPlacementResponse: DisassociateDeviceFromPlacementResponseSchema,
    GetDevicesInPlacementResponse: GetDevicesInPlacementResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListPlacementsResponse: ListPlacementsResponseSchema,
    ListProjectsResponse: ListProjectsResponseSchema,
    NextToken: NextTokenSchema,
    PlacementAttributeMap: PlacementAttributeMapSchema,
    PlacementDescription: PlacementDescriptionSchema,
    PlacementName: PlacementNameSchema,
    PlacementSummary: PlacementSummarySchema,
    PlacementSummaryList: PlacementSummaryListSchema,
    PlacementTemplate: PlacementTemplateSchema,
    ProjectArn: ProjectArnSchema,
    ProjectDescription: ProjectDescriptionSchema,
    ProjectName: ProjectNameSchema,
    ProjectSummary: ProjectSummarySchema,
    ProjectSummaryList: ProjectSummaryListSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    Time: TimeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdatePlacementResponse: UpdatePlacementResponseSchema,
    UpdateProjectResponse: UpdateProjectResponseSchema,
  })
  .put(
    '/projects/:projectName/placements/:placementName/devices/:deviceTemplateName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.AssociateDeviceWithPlacementParams,
      headers: ProjectsModel.AssociateDeviceWithPlacementHeaders,
      body: ProjectsModel.AssociateDeviceWithPlacementBody,
      response: {
        200: 'AssociateDeviceWithPlacementResponse',
        480: 'InternalFailureException',
        481: 'InvalidRequestException',
        482: 'ResourceConflictException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Associates a physical device with a placement.',
        operationId: 'AssociateDeviceWithPlacement',
      },
    },
  )
  .delete(
    '/projects/:projectName/placements/:placementName/devices/:deviceTemplateName',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.DisassociateDeviceFromPlacementParams,
      headers: ProjectsModel.DisassociateDeviceFromPlacementHeaders,
      response: {
        200: 'DisassociateDeviceFromPlacementResponse',
        480: 'InternalFailureException',
        481: 'InvalidRequestException',
        482: 'ResourceNotFoundException',
        483: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Removes a physical device from a placement.',
        operationId: 'DisassociateDeviceFromPlacement',
      },
    },
  )
  .get('/projects/:projectName/placements', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.ListPlacementsParams,
    query: ProjectsModel.ListPlacementsQuery,
    headers: ProjectsModel.ListPlacementsHeaders,
    response: {
      200: 'ListPlacementsResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Lists the placement(s) of a project.',
      operationId: 'ListPlacements',
    },
  })
  .post('/projects/:projectName/placements', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.CreatePlacementParams,
    headers: ProjectsModel.CreatePlacementHeaders,
    body: ProjectsModel.CreatePlacementBody,
    response: {
      200: 'CreatePlacementResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceConflictException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Creates an empty placement.',
      operationId: 'CreatePlacement',
    },
  })
  .get('/projects', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.ListProjectsQuery,
    headers: ProjectsModel.ListProjectsHeaders,
    response: {
      200: 'ListProjectsResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Lists the AWS IoT 1-Click project(s) associated with your AWS account and region.',
      operationId: 'ListProjects',
    },
  })
  .post('/projects', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ProjectsModel.CreateProjectHeaders,
    body: ProjectsModel.CreateProjectBody,
    response: {
      200: 'CreateProjectResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceConflictException',
    },
    detail: {
      tags: [],
      description:
        'Creates an empty project with a placement template. A project contains zero or more placements that adhere to the placement template defined in the project.',
      operationId: 'CreateProject',
    },
  })
  .get('/projects/:projectName/placements/:placementName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.DescribePlacementParams,
    headers: ProjectsModel.DescribePlacementHeaders,
    response: {
      200: 'DescribePlacementResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Describes a placement in a project.',
      operationId: 'DescribePlacement',
    },
  })
  .put('/projects/:projectName/placements/:placementName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.UpdatePlacementParams,
    headers: ProjectsModel.UpdatePlacementHeaders,
    body: ProjectsModel.UpdatePlacementBody,
    response: {
      200: 'UpdatePlacementResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Updates a placement with the given attributes. To clear an attribute, pass an empty value (i.e., "").',
      operationId: 'UpdatePlacement',
    },
  })
  .delete('/projects/:projectName/placements/:placementName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.DeletePlacementParams,
    headers: ProjectsModel.DeletePlacementHeaders,
    response: {
      200: 'DeletePlacementResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a placement. To delete a placement, it must not have any devices associated with it.</p> <note> <p>When you delete a placement, all associated data becomes irretrievable.</p> </note>',
      operationId: 'DeletePlacement',
    },
  })
  .get('/projects/:projectName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.DescribeProjectParams,
    headers: ProjectsModel.DescribeProjectHeaders,
    response: {
      200: 'DescribeProjectResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns an object describing a project.',
      operationId: 'DescribeProject',
    },
  })
  .put('/projects/:projectName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.UpdateProjectParams,
    headers: ProjectsModel.UpdateProjectHeaders,
    body: ProjectsModel.UpdateProjectBody,
    response: {
      200: 'UpdateProjectResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Updates a project associated with your AWS account and region. With the exception of device template names, you can pass just the values that need to be updated because the update request will change only the values that are provided. To clear a value, pass the empty string (i.e., <code>""</code>).',
      operationId: 'UpdateProject',
    },
  })
  .delete('/projects/:projectName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.DeleteProjectParams,
    headers: ProjectsModel.DeleteProjectHeaders,
    response: {
      200: 'DeleteProjectResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a project. To delete a project, it must not have any placements associated with it.</p> <note> <p>When you delete a project, all associated data becomes irretrievable.</p> </note>',
      operationId: 'DeleteProject',
    },
  })
  .get('/projects/:projectName/placements/:placementName/devices', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetDevicesInPlacementParams,
    headers: ProjectsModel.GetDevicesInPlacementHeaders,
    response: {
      200: 'GetDevicesInPlacementResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns an object enumerating the devices in a placement.',
      operationId: 'GetDevicesInPlacement',
    },
  })
