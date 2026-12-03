import { Elysia } from 'elysia'
import {
  ApplicationSchema,
  ApplicationArnSchema,
  ApplicationIdSchema,
  ApplicationSummariesSchema,
  ApplicationSummarySchema,
  ArnSchema,
  AssociateAttributeGroupResponseSchema,
  AssociateResourceResponseSchema,
  AssociationCountSchema,
  AttributeGroupArnSchema,
  AttributeGroupDetailsSchema,
  AttributeGroupDetailsListSchema,
  AttributeGroupIdSchema,
  AttributeGroupIdsSchema,
  ConflictExceptionSchema,
  CreateApplicationResponseSchema,
  CreatedBySchema,
  DeleteApplicationResponseSchema,
  DescriptionSchema,
  DisassociateAttributeGroupResponseSchema,
  DisassociateResourceResponseSchema,
  GetApplicationResponseSchema,
  GetAssociatedResourceResponseSchema,
  IntegrationsSchema,
  InternalServerExceptionSchema,
  ListApplicationsResponseSchema,
  ListAssociatedAttributeGroupsResponseSchema,
  ListAssociatedResourcesResponseSchema,
  ListAttributeGroupsForApplicationResponseSchema,
  NameSchema,
  NextTokenSchema,
  ResourceSchema,
  ResourceDetailsSchema,
  ResourceGroupSchema,
  ResourceGroupStateSchema,
  ResourceInfoSchema,
  ResourceIntegrationsSchema,
  ResourceNotFoundExceptionSchema,
  ResourceSpecifierSchema,
  ResourceTypeSchema,
  ResourcesSchema,
  ServiceQuotaExceededExceptionSchema,
  StackArnSchema,
  StringSchema,
  TagValueSchema,
  TagsSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateApplicationResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ApplicationsModel } from './model'

export const applications = new Elysia()
  .model({
    Application: ApplicationSchema,
    ApplicationArn: ApplicationArnSchema,
    ApplicationId: ApplicationIdSchema,
    ApplicationSummaries: ApplicationSummariesSchema,
    ApplicationSummary: ApplicationSummarySchema,
    Arn: ArnSchema,
    AssociateAttributeGroupResponse: AssociateAttributeGroupResponseSchema,
    AssociateResourceResponse: AssociateResourceResponseSchema,
    AssociationCount: AssociationCountSchema,
    AttributeGroupArn: AttributeGroupArnSchema,
    AttributeGroupDetails: AttributeGroupDetailsSchema,
    AttributeGroupDetailsList: AttributeGroupDetailsListSchema,
    AttributeGroupId: AttributeGroupIdSchema,
    AttributeGroupIds: AttributeGroupIdsSchema,
    ConflictException: ConflictExceptionSchema,
    CreateApplicationResponse: CreateApplicationResponseSchema,
    CreatedBy: CreatedBySchema,
    DeleteApplicationResponse: DeleteApplicationResponseSchema,
    Description: DescriptionSchema,
    DisassociateAttributeGroupResponse: DisassociateAttributeGroupResponseSchema,
    DisassociateResourceResponse: DisassociateResourceResponseSchema,
    GetApplicationResponse: GetApplicationResponseSchema,
    GetAssociatedResourceResponse: GetAssociatedResourceResponseSchema,
    Integrations: IntegrationsSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListApplicationsResponse: ListApplicationsResponseSchema,
    ListAssociatedAttributeGroupsResponse: ListAssociatedAttributeGroupsResponseSchema,
    ListAssociatedResourcesResponse: ListAssociatedResourcesResponseSchema,
    ListAttributeGroupsForApplicationResponse: ListAttributeGroupsForApplicationResponseSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Resource: ResourceSchema,
    ResourceDetails: ResourceDetailsSchema,
    ResourceGroup: ResourceGroupSchema,
    ResourceGroupState: ResourceGroupStateSchema,
    ResourceInfo: ResourceInfoSchema,
    ResourceIntegrations: ResourceIntegrationsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceSpecifier: ResourceSpecifierSchema,
    ResourceType: ResourceTypeSchema,
    Resources: ResourcesSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    StackArn: StackArnSchema,
    String: StringSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateApplicationResponse: UpdateApplicationResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .put('/applications/:application/attribute-groups/:attributeGroup', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.AssociateAttributeGroupParams,
    headers: ApplicationsModel.AssociateAttributeGroupHeaders,
    response: {
      200: 'AssociateAttributeGroupResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ServiceQuotaExceededException',
      484: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        "Associates an attribute group with an application to augment the application's metadata with the group's attributes. This feature enables applications to be described with user-defined details that are machine-readable, such as third-party integrations.",
      operationId: 'AssociateAttributeGroup',
    },
  })
  .delete(
    '/applications/:application/attribute-groups/:attributeGroup',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.DisassociateAttributeGroupParams,
      headers: ApplicationsModel.DisassociateAttributeGroupHeaders,
      response: {
        200: 'DisassociateAttributeGroupResponse',
        480: 'ResourceNotFoundException',
        481: 'ValidationException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          "Disassociates an attribute group from an application to remove the extra attributes contained in the attribute group from the application's metadata. This operation reverts <code>AssociateAttributeGroup</code>.",
        operationId: 'DisassociateAttributeGroup',
      },
    },
  )
  .get(
    '/applications/:application/resources/:resourceType/:resource',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.GetAssociatedResourceParams,
      headers: ApplicationsModel.GetAssociatedResourceHeaders,
      response: {
        200: 'GetAssociatedResourceResponse',
        480: 'ResourceNotFoundException',
        481: 'ValidationException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Gets the resource associated with the application.',
        operationId: 'GetAssociatedResource',
      },
    },
  )
  .put(
    '/applications/:application/resources/:resourceType/:resource',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.AssociateResourceParams,
      headers: ApplicationsModel.AssociateResourceHeaders,
      response: {
        200: 'AssociateResourceResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ServiceQuotaExceededException',
        483: 'ConflictException',
        484: 'ValidationException',
        485: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          ' Associates a resource with an application. The resource can be specified by its ARN or name. The application can be specified by ARN, ID, or name. ',
        operationId: 'AssociateResource',
      },
    },
  )
  .delete(
    '/applications/:application/resources/:resourceType/:resource',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.DisassociateResourceParams,
      headers: ApplicationsModel.DisassociateResourceHeaders,
      response: {
        200: 'DisassociateResourceResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ValidationException',
        483: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          'Disassociates a resource from application. Both the resource and the application can be specified either by ID or name.',
        operationId: 'DisassociateResource',
      },
    },
  )
  .get('/applications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApplicationsModel.ListApplicationsQuery,
    headers: ApplicationsModel.ListApplicationsHeaders,
    response: {
      200: 'ListApplicationsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a list of all of your applications. Results are paginated.',
      operationId: 'ListApplications',
    },
  })
  .post('/applications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApplicationsModel.CreateApplicationHeaders,
    body: ApplicationsModel.CreateApplicationBody,
    response: {
      201: 'CreateApplicationResponse',
      480: 'ServiceQuotaExceededException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ValidationException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Creates a new application that is the top-level node in a hierarchy of related cloud resource abstractions.',
      operationId: 'CreateApplication',
    },
  })
  .get('/applications/:application', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.GetApplicationParams,
    headers: ApplicationsModel.GetApplicationHeaders,
    response: {
      200: 'GetApplicationResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        ' Retrieves metadata information about one of your applications. The application can be specified by its ARN, ID, or name (which is unique within one account in one region at a given point in time). Specify by ARN or ID in automated workflows if you want to make sure that the exact same application is returned or a <code>ResourceNotFoundException</code> is thrown, avoiding the ABA addressing problem. ',
      operationId: 'GetApplication',
    },
  })
  .delete('/applications/:application', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.DeleteApplicationParams,
    headers: ApplicationsModel.DeleteApplicationHeaders,
    response: {
      200: 'DeleteApplicationResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Deletes an application that is specified either by its application ID, name, or ARN. All associated attribute groups and resources must be disassociated from it before deleting an application.',
      operationId: 'DeleteApplication',
    },
  })
  .patch('/applications/:application', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.UpdateApplicationParams,
    headers: ApplicationsModel.UpdateApplicationHeaders,
    body: ApplicationsModel.UpdateApplicationBody,
    response: {
      200: 'UpdateApplicationResponse',
      480: 'ResourceNotFoundException',
      481: 'ConflictException',
      482: 'ValidationException',
      483: 'InternalServerException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Updates an existing application with new attributes.',
      operationId: 'UpdateApplication',
    },
  })
  .get('/applications/:application/attribute-groups', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.ListAssociatedAttributeGroupsParams,
    query: ApplicationsModel.ListAssociatedAttributeGroupsQuery,
    headers: ApplicationsModel.ListAssociatedAttributeGroupsHeaders,
    response: {
      200: 'ListAssociatedAttributeGroupsResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Lists all attribute groups that are associated with specified application. Results are paginated.',
      operationId: 'ListAssociatedAttributeGroups',
    },
  })
  .get('/applications/:application/resources', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.ListAssociatedResourcesParams,
    query: ApplicationsModel.ListAssociatedResourcesQuery,
    headers: ApplicationsModel.ListAssociatedResourcesHeaders,
    response: {
      200: 'ListAssociatedResourcesResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p> Lists all of the resources that are associated with the specified application. Results are paginated. </p> <note> <p> If you share an application, and a consumer account associates a tag query to the application, all of the users who can access the application can also view the tag values in all accounts that are associated with it using this API. </p> </note>',
      operationId: 'ListAssociatedResources',
    },
  })
  .get('/applications/:application/attribute-group-details', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.ListAttributeGroupsForApplicationParams,
    query: ApplicationsModel.ListAttributeGroupsForApplicationQuery,
    headers: ApplicationsModel.ListAttributeGroupsForApplicationHeaders,
    response: {
      200: 'ListAttributeGroupsForApplicationResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Lists the details of all attribute groups associated with a specific application. The results display in pages.',
      operationId: 'ListAttributeGroupsForApplication',
    },
  })
