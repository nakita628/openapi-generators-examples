import { Elysia } from 'elysia'
import {
  DeregisterFromWorkMailRequestSchema,
  DeregisterFromWorkMailResponseSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDeregisterfromworkmailModel } from './model'

export const xAmzTargetWorkmailserviceDeregisterfromworkmail = new Elysia()
  .model({
    DeregisterFromWorkMailRequest: DeregisterFromWorkMailRequestSchema,
    DeregisterFromWorkMailResponse: DeregisterFromWorkMailResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DeregisterFromWorkMail', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDeregisterfromworkmailModel.DeregisterFromWorkMailHeaders,
    body: 'DeregisterFromWorkMailRequest',
    response: {
      200: 'DeregisterFromWorkMailResponse',
      480: 'EntityNotFoundException',
      481: 'EntityStateException',
      482: 'InvalidParameterException',
      483: 'OrganizationNotFoundException',
      484: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        'Mark a user, group, or resource as no longer used in WorkMail. This action disassociates the mailbox and schedules it for clean-up. WorkMail keeps mailboxes for 30 days before they are permanently removed. The functionality in the console is <i>Disable</i>.',
      operationId: 'DeregisterFromWorkMail',
    },
  })
