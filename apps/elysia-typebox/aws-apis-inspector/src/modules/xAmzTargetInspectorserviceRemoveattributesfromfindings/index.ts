import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AddRemoveAttributesFindingArnListSchema,
  ArnSchema,
  AttributeKeySchema,
  BoolSchema,
  FailedItemDetailsSchema,
  FailedItemErrorCodeSchema,
  FailedItemsSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  NoSuchEntityExceptionSchema,
  RemoveAttributesFromFindingsRequestSchema,
  RemoveAttributesFromFindingsResponseSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  UserAttributeKeyListSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceRemoveattributesfromfindingsModel } from './model'

export const xAmzTargetInspectorserviceRemoveattributesfromfindings = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AddRemoveAttributesFindingArnList: AddRemoveAttributesFindingArnListSchema,
    Arn: ArnSchema,
    AttributeKey: AttributeKeySchema,
    Bool: BoolSchema,
    FailedItemDetails: FailedItemDetailsSchema,
    FailedItemErrorCode: FailedItemErrorCodeSchema,
    FailedItems: FailedItemsSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    RemoveAttributesFromFindingsRequest: RemoveAttributesFromFindingsRequestSchema,
    RemoveAttributesFromFindingsResponse: RemoveAttributesFromFindingsResponseSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
    UserAttributeKeyList: UserAttributeKeyListSchema,
  })
  .post('/#X-Amz-Target=InspectorService.RemoveAttributesFromFindings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetInspectorserviceRemoveattributesfromfindingsModel.RemoveAttributesFromFindingsHeaders,
    body: 'RemoveAttributesFromFindingsRequest',
    response: {
      200: 'RemoveAttributesFromFindingsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
      483: 'NoSuchEntityException',
      484: 'ServiceTemporarilyUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Removes entire attributes (key and value pairs) from the findings that are specified by the ARNs of the findings where an attribute with the specified key exists.',
      operationId: 'RemoveAttributesFromFindings',
    },
  })
