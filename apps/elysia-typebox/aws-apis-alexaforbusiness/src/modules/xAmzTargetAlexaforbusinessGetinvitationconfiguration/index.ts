import { Elysia } from 'elysia'
import {
  EmailSchema,
  GetInvitationConfigurationRequestSchema,
  GetInvitationConfigurationResponseSchema,
  NotFoundExceptionSchema,
  OrganizationNameSchema,
  ShortSkillIdListSchema,
  SkillIdSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessGetinvitationconfigurationModel } from './model'

export const xAmzTargetAlexaforbusinessGetinvitationconfiguration = new Elysia()
  .model({
    Email: EmailSchema,
    GetInvitationConfigurationRequest: GetInvitationConfigurationRequestSchema,
    GetInvitationConfigurationResponse: GetInvitationConfigurationResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    OrganizationName: OrganizationNameSchema,
    ShortSkillIdList: ShortSkillIdListSchema,
    SkillId: SkillIdSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessGetinvitationconfigurationModel.GetInvitationConfigurationHeaders,
    body: 'GetInvitationConfigurationRequest',
    response: { 200: 'GetInvitationConfigurationResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description:
        'Retrieves the configured values for the user enrollment invitation email template.',
      operationId: 'GetInvitationConfiguration',
    },
  })
