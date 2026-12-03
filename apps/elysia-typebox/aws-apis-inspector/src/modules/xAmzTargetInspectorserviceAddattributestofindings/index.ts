import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AddAttributesToFindingsRequestSchema,
  AddAttributesToFindingsResponseSchema,
  AddRemoveAttributesFindingArnListSchema,
  ArnSchema,
  AttributeSchema,
  AttributeKeySchema,
  AttributeValueSchema,
  BoolSchema,
  FailedItemDetailsSchema,
  FailedItemErrorCodeSchema,
  FailedItemsSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  UserAttributeListSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceAddattributestofindingsModel } from './model'

export const xAmzTargetInspectorserviceAddattributestofindings = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AddAttributesToFindingsRequest: AddAttributesToFindingsRequestSchema,
    AddAttributesToFindingsResponse: AddAttributesToFindingsResponseSchema,
    AddRemoveAttributesFindingArnList: AddRemoveAttributesFindingArnListSchema,
    Arn: ArnSchema,
    Attribute: AttributeSchema,
    AttributeKey: AttributeKeySchema,
    AttributeValue: AttributeValueSchema,
    Bool: BoolSchema,
    FailedItemDetails: FailedItemDetailsSchema,
    FailedItemErrorCode: FailedItemErrorCodeSchema,
    FailedItems: FailedItemsSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
    UserAttributeList: UserAttributeListSchema,
  })
  .post('/#X-Amz-Target=InspectorService.AddAttributesToFindings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetInspectorserviceAddattributestofindingsModel.AddAttributesToFindingsHeaders,
    body: 'AddAttributesToFindingsRequest',
    response: {
      200: 'AddAttributesToFindingsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
      483: 'NoSuchEntityException',
      484: 'ServiceTemporarilyUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Assigns attributes (key and value pairs) to the findings that are specified by the ARNs of the findings.',
      operationId: 'AddAttributesToFindings',
    },
  })
