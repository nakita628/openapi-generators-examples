import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContactTypeSchema,
  InternalServerExceptionSchema,
  ListPageResolutionsRequestSchema,
  ListPageResolutionsResultSchema,
  PaginationTokenSchema,
  ResolutionContactSchema,
  ResolutionListSchema,
  ResourceNotFoundExceptionSchema,
  SsmContactsArnSchema,
  StageIndexSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsListpageresolutionsModel } from './model'

export const xAmzTargetSsmcontactsListpageresolutions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContactType: ContactTypeSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListPageResolutionsRequest: ListPageResolutionsRequestSchema,
    ListPageResolutionsResult: ListPageResolutionsResultSchema,
    PaginationToken: PaginationTokenSchema,
    ResolutionContact: ResolutionContactSchema,
    ResolutionList: ResolutionListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    StageIndex: StageIndexSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.ListPageResolutions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSsmcontactsListpageresolutionsModel.ListPageResolutionsQuery,
    headers: XAmzTargetSsmcontactsListpageresolutionsModel.ListPageResolutionsHeaders,
    body: 'ListPageResolutionsRequest',
    response: {
      200: 'ListPageResolutionsResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Returns the resolution path of an engagement. For example, the escalation plan engaged in an incident might target an on-call schedule that includes several contacts in a rotation, but just one contact on-call when the incident starts. The resolution path indicates the hierarchy of <i>escalation plan &gt; on-call schedule &gt; contact</i>.',
      operationId: 'ListPageResolutions',
    },
  })
