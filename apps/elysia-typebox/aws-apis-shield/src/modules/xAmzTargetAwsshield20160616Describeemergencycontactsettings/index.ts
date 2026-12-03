import { Elysia } from 'elysia'
import {
  ContactNotesSchema,
  DescribeEmergencyContactSettingsRequestSchema,
  DescribeEmergencyContactSettingsResponseSchema,
  EmailAddressSchema,
  EmergencyContactSchema,
  EmergencyContactListSchema,
  InternalErrorExceptionSchema,
  PhoneNumberSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616DescribeemergencycontactsettingsModel } from './model'

export const xAmzTargetAwsshield20160616Describeemergencycontactsettings = new Elysia()
  .model({
    ContactNotes: ContactNotesSchema,
    DescribeEmergencyContactSettingsRequest: DescribeEmergencyContactSettingsRequestSchema,
    DescribeEmergencyContactSettingsResponse: DescribeEmergencyContactSettingsResponseSchema,
    EmailAddress: EmailAddressSchema,
    EmergencyContact: EmergencyContactSchema,
    EmergencyContactList: EmergencyContactListSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    PhoneNumber: PhoneNumberSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsshield20160616DescribeemergencycontactsettingsModel.DescribeEmergencyContactSettingsHeaders,
      body: 'DescribeEmergencyContactSettingsRequest',
      response: {
        200: 'DescribeEmergencyContactSettingsResponse',
        480: 'InternalErrorException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
        operationId: 'DescribeEmergencyContactSettings',
      },
    },
  )
