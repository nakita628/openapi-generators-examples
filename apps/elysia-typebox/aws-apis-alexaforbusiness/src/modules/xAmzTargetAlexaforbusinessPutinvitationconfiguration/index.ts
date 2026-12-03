import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  EmailSchema,
  NotFoundExceptionSchema,
  OrganizationNameSchema,
  PutInvitationConfigurationRequestSchema,
  PutInvitationConfigurationResponseSchema,
  ShortSkillIdListSchema,
  SkillIdSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessPutinvitationconfigurationModel } from './model'

export const xAmzTargetAlexaforbusinessPutinvitationconfiguration = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    Email: EmailSchema,
    NotFoundException: NotFoundExceptionSchema,
    OrganizationName: OrganizationNameSchema,
    PutInvitationConfigurationRequest: PutInvitationConfigurationRequestSchema,
    PutInvitationConfigurationResponse: PutInvitationConfigurationResponseSchema,
    ShortSkillIdList: ShortSkillIdListSchema,
    SkillId: SkillIdSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessPutinvitationconfigurationModel.PutInvitationConfigurationHeaders,
    body: 'PutInvitationConfigurationRequest',
    response: {
      200: 'PutInvitationConfigurationResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Configures the email template for the user enrollment invitation with the specified attributes.',
      operationId: 'PutInvitationConfiguration',
    },
  })
