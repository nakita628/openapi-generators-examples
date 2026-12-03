import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  AmazonResourceNameSchema,
  ArrivalDateSchema,
  BounceTypeSchema,
  BouncedRecipientInfoSchema,
  DiagnosticCodeSchema,
  DsnActionSchema,
  DsnStatusSchema,
  ExtensionFieldSchema,
  ExtensionFieldListSchema,
  ExtensionFieldNameSchema,
  ExtensionFieldValueSchema,
  LastAttemptDateSchema,
  RecipientDsnFieldsSchema,
  RemoteMtaSchema,
  ReportingMtaSchema,
} from '../../components/schemas'
import { ActionSendbounceModel } from './model'

export const actionSendbounce = new Elysia()
  .model({
    Address: AddressSchema,
    AmazonResourceName: AmazonResourceNameSchema,
    ArrivalDate: ArrivalDateSchema,
    BounceType: BounceTypeSchema,
    BouncedRecipientInfo: BouncedRecipientInfoSchema,
    DiagnosticCode: DiagnosticCodeSchema,
    DsnAction: DsnActionSchema,
    DsnStatus: DsnStatusSchema,
    ExtensionField: ExtensionFieldSchema,
    ExtensionFieldList: ExtensionFieldListSchema,
    ExtensionFieldName: ExtensionFieldNameSchema,
    ExtensionFieldValue: ExtensionFieldValueSchema,
    LastAttemptDate: LastAttemptDateSchema,
    RecipientDsnFields: RecipientDsnFieldsSchema,
    RemoteMta: RemoteMtaSchema,
    ReportingMta: ReportingMtaSchema,
  })
  .get('/#Action=SendBounce', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSendbounceModel.GET_SendBounceQuery,
    headers: ActionSendbounceModel.GET_SendBounceHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Generates and sends a bounce message to the sender of an email you received through Amazon SES. You can only use this API on an email up to 24 hours after you receive it.</p> <note> <p>You cannot use this API to send generic bounces for mail that was not received by Amazon SES.</p> </note> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_SendBounce',
    },
  })
  .post('/#Action=SendBounce', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSendbounceModel.POST_SendBounceQuery,
    headers: ActionSendbounceModel.POST_SendBounceHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Generates and sends a bounce message to the sender of an email you received through Amazon SES. You can only use this API on an email up to 24 hours after you receive it.</p> <note> <p>You cannot use this API to send generic bounces for mail that was not received by Amazon SES.</p> </note> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_SendBounce',
    },
  })
