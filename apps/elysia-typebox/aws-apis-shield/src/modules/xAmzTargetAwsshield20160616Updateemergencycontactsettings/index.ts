import { Elysia } from 'elysia'
import {
  ContactNotesSchema,
  EmailAddressSchema,
  EmergencyContactSchema,
  EmergencyContactListSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  OptimisticLockExceptionSchema,
  PhoneNumberSchema,
  ResourceNotFoundExceptionSchema,
  UpdateEmergencyContactSettingsRequestSchema,
  UpdateEmergencyContactSettingsResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616UpdateemergencycontactsettingsModel } from './model'

export const xAmzTargetAwsshield20160616Updateemergencycontactsettings = new Elysia()
  .model({
    ContactNotes: ContactNotesSchema,
    EmailAddress: EmailAddressSchema,
    EmergencyContact: EmergencyContactSchema,
    EmergencyContactList: EmergencyContactListSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    PhoneNumber: PhoneNumberSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateEmergencyContactSettingsRequest: UpdateEmergencyContactSettingsRequestSchema,
    UpdateEmergencyContactSettingsResponse: UpdateEmergencyContactSettingsResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsshield20160616UpdateemergencycontactsettingsModel.UpdateEmergencyContactSettingsHeaders,
      body: 'UpdateEmergencyContactSettingsRequest',
      response: {
        200: 'UpdateEmergencyContactSettingsResponse',
        480: 'InternalErrorException',
        481: 'InvalidParameterException',
        482: 'OptimisticLockException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Updates the details of the list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
        operationId: 'UpdateEmergencyContactSettings',
      },
    },
  )
