import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DeleteOrganizationRequestSchema,
  DeleteOrganizationResponseSchema,
  IdempotencyClientTokenSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDeleteorganizationModel } from './model'

export const xAmzTargetWorkmailserviceDeleteorganization = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DeleteOrganizationRequest: DeleteOrganizationRequestSchema,
    DeleteOrganizationResponse: DeleteOrganizationResponseSchema,
    IdempotencyClientToken: IdempotencyClientTokenSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DeleteOrganization', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDeleteorganizationModel.DeleteOrganizationHeaders,
    body: 'DeleteOrganizationRequest',
    response: {
      200: 'DeleteOrganizationResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        'Deletes an WorkMail organization and all underlying AWS resources managed by WorkMail as part of the organization. You can choose whether to delete the associated directory. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/remove_organization.html">Removing an organization</a> in the <i>WorkMail Administrator Guide</i>.',
      operationId: 'DeleteOrganization',
    },
  })
