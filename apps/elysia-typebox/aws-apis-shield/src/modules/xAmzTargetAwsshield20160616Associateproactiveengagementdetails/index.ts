import { Elysia } from 'elysia'
import {
  AssociateProactiveEngagementDetailsRequestSchema,
  AssociateProactiveEngagementDetailsResponseSchema,
  ContactNotesSchema,
  EmailAddressSchema,
  EmergencyContactSchema,
  EmergencyContactListSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  OptimisticLockExceptionSchema,
  PhoneNumberSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616AssociateproactiveengagementdetailsModel } from './model'

export const xAmzTargetAwsshield20160616Associateproactiveengagementdetails = new Elysia()
  .model({
    AssociateProactiveEngagementDetailsRequest: AssociateProactiveEngagementDetailsRequestSchema,
    AssociateProactiveEngagementDetailsResponse: AssociateProactiveEngagementDetailsResponseSchema,
    ContactNotes: ContactNotesSchema,
    EmailAddress: EmailAddressSchema,
    EmergencyContact: EmergencyContactSchema,
    EmergencyContactList: EmergencyContactListSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    PhoneNumber: PhoneNumberSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsshield20160616AssociateproactiveengagementdetailsModel.AssociateProactiveEngagementDetailsHeaders,
      body: 'AssociateProactiveEngagementDetailsRequest',
      response: {
        200: 'AssociateProactiveEngagementDetailsResponse',
        480: 'InternalErrorException',
        481: 'InvalidOperationException',
        482: 'InvalidParameterException',
        483: 'ResourceNotFoundException',
        484: 'OptimisticLockException',
      },
      detail: {
        tags: [],
        description:
          '<p>Initializes proactive engagement and sets the list of contacts for the Shield Response Team (SRT) to use. You must provide at least one phone number in the emergency contact list. </p> <p>After you have initialized proactive engagement using this call, to disable or enable proactive engagement, use the calls <code>DisableProactiveEngagement</code> and <code>EnableProactiveEngagement</code>. </p> <note> <p>This call defines the list of email addresses and phone numbers that the SRT can use to contact you for escalations to the SRT and to initiate proactive customer support.</p> <p>The contacts that you provide in the request replace any contacts that were already defined. If you already have contacts defined and want to use them, retrieve the list using <code>DescribeEmergencyContactSettings</code> and then provide it to this call. </p> </note>',
        operationId: 'AssociateProactiveEngagementDetails',
      },
    },
  )
