import { Elysia } from 'elysia'
import {
  EntityDescriptionSchema,
  EntityIdSchema,
  EntityNameSchema,
  IPAddressSchema,
  IPAddressesSchema,
  LockTokenSchema,
  ScopeSchema,
  UpdateIPSetRequestSchema,
  UpdateIPSetResponseSchema,
  WAFDuplicateItemExceptionSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFLimitsExceededExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFOptimisticLockExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729UpdateipsetModel } from './model'

export const xAmzTargetAwswaf20190729Updateipset = new Elysia()
  .model({
    EntityDescription: EntityDescriptionSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    IPAddress: IPAddressSchema,
    IPAddresses: IPAddressesSchema,
    LockToken: LockTokenSchema,
    Scope: ScopeSchema,
    UpdateIPSetRequest: UpdateIPSetRequestSchema,
    UpdateIPSetResponse: UpdateIPSetResponseSchema,
    WAFDuplicateItemException: WAFDuplicateItemExceptionSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFLimitsExceededException: WAFLimitsExceededExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFOptimisticLockException: WAFOptimisticLockExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.UpdateIPSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729UpdateipsetModel.UpdateIPSetHeaders,
    body: 'UpdateIPSetRequest',
    response: {
      200: 'UpdateIPSetResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFNonexistentItemException',
      483: 'WAFDuplicateItemException',
      484: 'WAFOptimisticLockException',
      485: 'WAFLimitsExceededException',
      486: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified <a>IPSet</a>. </p> <note> <p>This operation completely replaces the mutable specifications that you already have for the IP set with the ones that you provide to this call. </p> <p>To modify an IP set, do the following: </p> <ol> <li> <p>Retrieve it by calling <a>GetIPSet</a> </p> </li> <li> <p>Update its settings as needed</p> </li> <li> <p>Provide the complete IP set specification to this call</p> </li> </ol> </note> <p>When you make changes to web ACLs or web ACL components, like rules and rule groups, WAF propagates the changes everywhere that the web ACL and its components are stored and used. Your changes are applied within seconds, but there might be a brief period of inconsistency when the changes have arrived in some places and not in others. So, for example, if you change a rule action setting, the action might be the old action in one area and the new action in another area. Or if you add an IP address to an IP set used in a blocking rule, the new address might briefly be blocked in one area while still allowed in another. This temporary inconsistency can occur when you first associate a web ACL with an Amazon Web Services resource and when you change a web ACL that is already associated with a resource. Generally, any inconsistencies of this type last only a few seconds.</p>',
      operationId: 'UpdateIPSet',
    },
  })
