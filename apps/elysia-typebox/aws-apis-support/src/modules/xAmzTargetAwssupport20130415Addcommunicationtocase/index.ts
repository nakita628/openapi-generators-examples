import { Elysia } from 'elysia'
import {
  AddCommunicationToCaseRequestSchema,
  AddCommunicationToCaseResponseSchema,
  AttachmentSetExpiredSchema,
  AttachmentSetIdSchema,
  AttachmentSetIdNotFoundSchema,
  CaseIdSchema,
  CaseIdNotFoundSchema,
  CcEmailAddressSchema,
  CcEmailAddressListSchema,
  CommunicationBodySchema,
  InternalServerErrorSchema,
  ResultSchema,
} from '../../components/schemas'
import { XAmzTargetAwssupport20130415AddcommunicationtocaseModel } from './model'

export const xAmzTargetAwssupport20130415Addcommunicationtocase = new Elysia()
  .model({
    AddCommunicationToCaseRequest: AddCommunicationToCaseRequestSchema,
    AddCommunicationToCaseResponse: AddCommunicationToCaseResponseSchema,
    AttachmentSetExpired: AttachmentSetExpiredSchema,
    AttachmentSetId: AttachmentSetIdSchema,
    AttachmentSetIdNotFound: AttachmentSetIdNotFoundSchema,
    CaseId: CaseIdSchema,
    CaseIdNotFound: CaseIdNotFoundSchema,
    CcEmailAddress: CcEmailAddressSchema,
    CcEmailAddressList: CcEmailAddressListSchema,
    CommunicationBody: CommunicationBodySchema,
    InternalServerError: InternalServerErrorSchema,
    Result: ResultSchema,
  })
  .post('/#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwssupport20130415AddcommunicationtocaseModel.AddCommunicationToCaseHeaders,
    body: 'AddCommunicationToCaseRequest',
    response: {
      200: 'AddCommunicationToCaseResponse',
      480: 'InternalServerError',
      481: 'CaseIdNotFound',
      482: 'AttachmentSetIdNotFound',
      483: 'AttachmentSetExpired',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds additional customer communication to an Amazon Web Services Support case. Use the <code>caseId</code> parameter to identify the case to which to add communication. You can list a set of email addresses to copy on the communication by using the <code>ccEmailAddresses</code> parameter. The <code>communicationBody</code> value contains the text of the communication.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
      operationId: 'AddCommunicationToCase',
    },
  })
