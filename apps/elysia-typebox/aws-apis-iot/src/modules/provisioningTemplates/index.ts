import { Elysia } from 'elysia'
import {
  CertificateIdSchema,
  CertificatePemSchema,
  ConflictingResourceUpdateExceptionSchema,
  CreateProvisioningClaimResponseSchema,
  CreateProvisioningTemplateResponseSchema,
  CreateProvisioningTemplateVersionResponseSchema,
  DateTypeSchema,
  DeleteConflictExceptionSchema,
  DeleteProvisioningTemplateResponseSchema,
  DeleteProvisioningTemplateVersionResponseSchema,
  DescribeProvisioningTemplateResponseSchema,
  DescribeProvisioningTemplateVersionResponseSchema,
  EnabledSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  IsDefaultVersionSchema,
  KeyPairSchema,
  LimitExceededExceptionSchema,
  ListProvisioningTemplateVersionsResponseSchema,
  ListProvisioningTemplatesResponseSchema,
  NextTokenSchema,
  PayloadVersionSchema,
  PrivateKeySchema,
  ProvisioningHookSchema,
  ProvisioningTemplateListingSchema,
  ProvisioningTemplateSummarySchema,
  ProvisioningTemplateVersionListingSchema,
  ProvisioningTemplateVersionSummarySchema,
  PublicKeySchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TargetArnSchema,
  TemplateArnSchema,
  TemplateBodySchema,
  TemplateDescriptionSchema,
  TemplateNameSchema,
  TemplateTypeSchema,
  TemplateVersionIdSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  UpdateProvisioningTemplateResponseSchema,
  VersionsLimitExceededExceptionSchema,
} from '../../components/schemas'
import { ProvisioningTemplatesModel } from './model'

export const provisioningTemplates = new Elysia()
  .model({
    CertificateId: CertificateIdSchema,
    CertificatePem: CertificatePemSchema,
    ConflictingResourceUpdateException: ConflictingResourceUpdateExceptionSchema,
    CreateProvisioningClaimResponse: CreateProvisioningClaimResponseSchema,
    CreateProvisioningTemplateResponse: CreateProvisioningTemplateResponseSchema,
    CreateProvisioningTemplateVersionResponse: CreateProvisioningTemplateVersionResponseSchema,
    DateType: DateTypeSchema,
    DeleteConflictException: DeleteConflictExceptionSchema,
    DeleteProvisioningTemplateResponse: DeleteProvisioningTemplateResponseSchema,
    DeleteProvisioningTemplateVersionResponse: DeleteProvisioningTemplateVersionResponseSchema,
    DescribeProvisioningTemplateResponse: DescribeProvisioningTemplateResponseSchema,
    DescribeProvisioningTemplateVersionResponse: DescribeProvisioningTemplateVersionResponseSchema,
    Enabled: EnabledSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    IsDefaultVersion: IsDefaultVersionSchema,
    KeyPair: KeyPairSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListProvisioningTemplateVersionsResponse: ListProvisioningTemplateVersionsResponseSchema,
    ListProvisioningTemplatesResponse: ListProvisioningTemplatesResponseSchema,
    NextToken: NextTokenSchema,
    PayloadVersion: PayloadVersionSchema,
    PrivateKey: PrivateKeySchema,
    ProvisioningHook: ProvisioningHookSchema,
    ProvisioningTemplateListing: ProvisioningTemplateListingSchema,
    ProvisioningTemplateSummary: ProvisioningTemplateSummarySchema,
    ProvisioningTemplateVersionListing: ProvisioningTemplateVersionListingSchema,
    ProvisioningTemplateVersionSummary: ProvisioningTemplateVersionSummarySchema,
    PublicKey: PublicKeySchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    TargetArn: TargetArnSchema,
    TemplateArn: TemplateArnSchema,
    TemplateBody: TemplateBodySchema,
    TemplateDescription: TemplateDescriptionSchema,
    TemplateName: TemplateNameSchema,
    TemplateType: TemplateTypeSchema,
    TemplateVersionId: TemplateVersionIdSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateProvisioningTemplateResponse: UpdateProvisioningTemplateResponseSchema,
    VersionsLimitExceededException: VersionsLimitExceededExceptionSchema,
  })
  .post('/provisioning-templates/:templateName/provisioning-claim', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvisioningTemplatesModel.CreateProvisioningClaimParams,
    headers: ProvisioningTemplatesModel.CreateProvisioningClaimHeaders,
    response: {
      200: 'CreateProvisioningClaimResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a provisioning claim.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateProvisioningClaim</a> action.</p>',
      operationId: 'CreateProvisioningClaim',
    },
  })
  .get('/provisioning-templates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProvisioningTemplatesModel.ListProvisioningTemplatesQuery,
    headers: ProvisioningTemplatesModel.ListProvisioningTemplatesHeaders,
    response: {
      200: 'ListProvisioningTemplatesResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the provisioning templates in your Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListProvisioningTemplates</a> action.</p>',
      operationId: 'ListProvisioningTemplates',
    },
  })
  .post('/provisioning-templates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ProvisioningTemplatesModel.CreateProvisioningTemplateHeaders,
    body: ProvisioningTemplatesModel.CreateProvisioningTemplateBody,
    response: {
      200: 'CreateProvisioningTemplateResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'LimitExceededException',
      483: 'ThrottlingException',
      484: 'UnauthorizedException',
      485: 'ResourceAlreadyExistsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateProvisioningTemplate</a> action.</p>',
      operationId: 'CreateProvisioningTemplate',
    },
  })
  .get('/provisioning-templates/:templateName/versions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvisioningTemplatesModel.ListProvisioningTemplateVersionsParams,
    query: ProvisioningTemplatesModel.ListProvisioningTemplateVersionsQuery,
    headers: ProvisioningTemplatesModel.ListProvisioningTemplateVersionsHeaders,
    response: {
      200: 'ListProvisioningTemplateVersionsResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'UnauthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>A list of provisioning template versions.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListProvisioningTemplateVersions</a> action.</p>',
      operationId: 'ListProvisioningTemplateVersions',
    },
  })
  .post(
    '/provisioning-templates/:templateName/versions',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProvisioningTemplatesModel.CreateProvisioningTemplateVersionParams,
      query: ProvisioningTemplatesModel.CreateProvisioningTemplateVersionQuery,
      headers: ProvisioningTemplatesModel.CreateProvisioningTemplateVersionHeaders,
      body: ProvisioningTemplatesModel.CreateProvisioningTemplateVersionBody,
      response: {
        200: 'CreateProvisioningTemplateVersionResponse',
        480: 'VersionsLimitExceededException',
        481: 'InternalFailureException',
        482: 'InvalidRequestException',
        483: 'ThrottlingException',
        484: 'ResourceNotFoundException',
        485: 'UnauthorizedException',
        486: 'ConflictingResourceUpdateException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a new version of a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateProvisioningTemplateVersion</a> action.</p>',
        operationId: 'CreateProvisioningTemplateVersion',
      },
    },
  )
  .get('/provisioning-templates/:templateName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvisioningTemplatesModel.DescribeProvisioningTemplateParams,
    headers: ProvisioningTemplatesModel.DescribeProvisioningTemplateHeaders,
    response: {
      200: 'DescribeProvisioningTemplateResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'UnauthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeProvisioningTemplate</a> action.</p>',
      operationId: 'DescribeProvisioningTemplate',
    },
  })
  .delete('/provisioning-templates/:templateName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvisioningTemplatesModel.DeleteProvisioningTemplateParams,
    headers: ProvisioningTemplatesModel.DeleteProvisioningTemplateHeaders,
    response: {
      200: 'DeleteProvisioningTemplateResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
      483: 'DeleteConflictException',
      484: 'ThrottlingException',
      485: 'ConflictingResourceUpdateException',
      486: 'UnauthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteProvisioningTemplate</a> action.</p>',
      operationId: 'DeleteProvisioningTemplate',
    },
  })
  .patch('/provisioning-templates/:templateName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProvisioningTemplatesModel.UpdateProvisioningTemplateParams,
    headers: ProvisioningTemplatesModel.UpdateProvisioningTemplateHeaders,
    body: ProvisioningTemplatesModel.UpdateProvisioningTemplateBody,
    response: {
      200: 'UpdateProvisioningTemplateResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
      483: 'UnauthorizedException',
      484: 'ConflictingResourceUpdateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateProvisioningTemplate</a> action.</p>',
      operationId: 'UpdateProvisioningTemplate',
    },
  })
  .get('/provisioning-templates/:templateName/versions/:versionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvisioningTemplatesModel.DescribeProvisioningTemplateVersionParams,
    headers: ProvisioningTemplatesModel.DescribeProvisioningTemplateVersionHeaders,
    response: {
      200: 'DescribeProvisioningTemplateVersionResponse',
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'UnauthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about a provisioning template version.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeProvisioningTemplateVersion</a> action.</p>',
      operationId: 'DescribeProvisioningTemplateVersion',
    },
  })
  .delete(
    '/provisioning-templates/:templateName/versions/:versionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvisioningTemplatesModel.DeleteProvisioningTemplateVersionParams,
      headers: ProvisioningTemplatesModel.DeleteProvisioningTemplateVersionHeaders,
      response: {
        200: 'DeleteProvisioningTemplateVersionResponse',
        480: 'InternalFailureException',
        481: 'InvalidRequestException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
        484: 'UnauthorizedException',
        485: 'ConflictingResourceUpdateException',
        486: 'DeleteConflictException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes a provisioning template version.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteProvisioningTemplateVersion</a> action.</p>',
        operationId: 'DeleteProvisioningTemplateVersion',
      },
    },
  )
