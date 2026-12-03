import { Elysia } from 'elysia'
import {
  Base62IdSchema,
  DescriptionSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  PutResourceSetRequestSchema,
  PutResourceSetResponseSchema,
  ResourceArnSchema,
  ResourceSetSchema,
  ResourceSetStatusSchema,
  ResourceTypeSchema,
  ResourceTypeListSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimeStampSchema,
  UpdateTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101PutresourcesetModel } from './model'

export const xAmzTargetAwsfms20180101Putresourceset = new Elysia()
  .model({
    Base62Id: Base62IdSchema,
    Description: DescriptionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    PutResourceSetRequest: PutResourceSetRequestSchema,
    PutResourceSetResponse: PutResourceSetResponseSchema,
    ResourceArn: ResourceArnSchema,
    ResourceSet: ResourceSetSchema,
    ResourceSetStatus: ResourceSetStatusSchema,
    ResourceType: ResourceTypeSchema,
    ResourceTypeList: ResourceTypeListSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TimeStamp: TimeStampSchema,
    UpdateToken: UpdateTokenSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.PutResourceSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101PutresourcesetModel.PutResourceSetHeaders,
    body: 'PutResourceSetRequest',
    response: {
      200: 'PutResourceSetResponse',
      480: 'InvalidOperationException',
      481: 'InvalidInputException',
      482: 'LimitExceededException',
      483: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates the resource set.</p> <p>An Firewall Manager resource set defines the resources to import into an Firewall Manager policy from another Amazon Web Services service.</p>',
      operationId: 'PutResourceSet',
    },
  })
