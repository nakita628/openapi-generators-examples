import { Elysia } from 'elysia'
import {
  EntityDescriptionSchema,
  EntityIdSchema,
  EntityNameSchema,
  GetIPSetRequestSchema,
  GetIPSetResponseSchema,
  IPAddressSchema,
  IPAddressVersionSchema,
  IPAddressesSchema,
  IPSetSchema,
  LockTokenSchema,
  ResourceArnSchema,
  ScopeSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729GetipsetModel } from './model'

export const xAmzTargetAwswaf20190729Getipset = new Elysia()
  .model({
    EntityDescription: EntityDescriptionSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    GetIPSetRequest: GetIPSetRequestSchema,
    GetIPSetResponse: GetIPSetResponseSchema,
    IPAddress: IPAddressSchema,
    IPAddressVersion: IPAddressVersionSchema,
    IPAddresses: IPAddressesSchema,
    IPSet: IPSetSchema,
    LockToken: LockTokenSchema,
    ResourceArn: ResourceArnSchema,
    Scope: ScopeSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.GetIPSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729GetipsetModel.GetIPSetHeaders,
    body: 'GetIPSetRequest',
    response: {
      200: 'GetIPSetResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFNonexistentItemException',
      483: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the specified <a>IPSet</a>.',
      operationId: 'GetIPSet',
    },
  })
