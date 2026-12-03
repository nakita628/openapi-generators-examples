import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PublicContactRecordSchema,
  PublicContactSchema,
  PublicConversationSchema,
  PublicInboxSchema,
  PublicMessageSchema,
} from '../components'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicApiV1InboxesInboxIdentifier: t.procedure
    .input(type({ inbox_identifier: 'string' }))
    .output(PublicInboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicApiV1InboxesInboxIdentifierContacts: t.procedure
    .input(
      type({
        inbox_identifier: 'string',
        'identifier?': type('string').describe('External identifier of the contact'),
        'identifier_hash?': type('string').describe(
          'Identifier hash prepared for HMAC authentication',
        ),
        'email?': type('string').describe('Email of the contact'),
        'name?': type('string').describe('Name of the contact'),
        'phone_number?': type('string').describe('Phone number of the contact'),
        'avatar?': type('File').describe(
          'Send the form data with the avatar image binary or use the avatar_url',
        ),
        'custom_attributes?': type({}).describe('Custom attributes of the customer'),
      }),
    )
    .output(PublicContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifier: t.procedure
    .input(type({ inbox_identifier: 'string', contact_identifier: 'string' }))
    .output(PublicContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifier: t.procedure
    .input(
      type({
        inbox_identifier: 'string',
        contact_identifier: 'string',
        'identifier?': type('string').describe('External identifier of the contact'),
        'identifier_hash?': type('string').describe(
          'Identifier hash prepared for HMAC authentication',
        ),
        'email?': type('string').describe('Email of the contact'),
        'name?': type('string').describe('Name of the contact'),
        'phone_number?': type('string').describe('Phone number of the contact'),
        'avatar?': type('File').describe(
          'Send the form data with the avatar image binary or use the avatar_url',
        ),
        'custom_attributes?': type({}).describe('Custom attributes of the customer'),
      }),
    )
    .output(PublicContactRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations: t.procedure
    .input(
      type({
        inbox_identifier: 'string',
        contact_identifier: 'string',
        'identifier_hash?': 'string',
      }),
    )
    .output(type(PublicConversationSchema).array().describe('Array of conversations'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations: t.procedure
    .input(
      type({
        inbox_identifier: 'string',
        contact_identifier: 'string',
        'identifier_hash?': 'string',
        'custom_attributes?': type({}).describe('Custom attributes of the conversation'),
      }),
    )
    .output(PublicConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationId:
    t.procedure
      .input(
        type({
          inbox_identifier: 'string',
          contact_identifier: 'string',
          'identifier_hash?': 'string',
          conversation_id: 'number.integer',
        }),
      )
      .output(PublicConversationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatus:
    t.procedure
      .input(
        type({
          inbox_identifier: 'string',
          contact_identifier: 'string',
          'identifier_hash?': 'string',
          conversation_id: 'number.integer',
        }),
      )
      .output(PublicConversationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTyping:
    t.procedure
      .input(
        type({
          inbox_identifier: 'string',
          contact_identifier: 'string',
          'identifier_hash?': 'string',
          conversation_id: 'number.integer',
          typing_status: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeen:
    t.procedure
      .input(
        type({
          inbox_identifier: 'string',
          contact_identifier: 'string',
          'identifier_hash?': 'string',
          conversation_id: 'number.integer',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages:
    t.procedure
      .input(
        type({
          inbox_identifier: 'string',
          contact_identifier: 'string',
          'identifier_hash?': 'string',
          conversation_id: 'number.integer',
        }),
      )
      .output(type(PublicMessageSchema).array().describe('Array of messages'))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages:
    t.procedure
      .input(
        type({
          inbox_identifier: 'string',
          contact_identifier: 'string',
          'identifier_hash?': 'string',
          conversation_id: 'number.integer',
          'content?': type('string').describe('Content for the message'),
          'echo_id?': type('string').describe(
            'Temporary identifier which will be passed back via websockets',
          ),
        }),
      )
      .output(PublicMessageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageId:
    t.procedure
      .input(
        type({
          inbox_identifier: 'string',
          contact_identifier: 'string',
          'identifier_hash?': 'string',
          conversation_id: 'number.integer',
          message_id: 'number.integer',
          'submitted_values?': type({
            'name?': type('string').describe('The name of the submiitted value'),
            'title?': type('string').describe('The title of the submitted value'),
            'value?': type('string').describe('The value of the submitted value'),
            'csat_survey_response?': type({
              'feedback_message?': type('string').describe(
                'The feedback message of the CSAT survey response',
              ),
              'rating?': type('number.integer').describe('The rating of the CSAT survey response'),
            }).describe('The CSAT survey response'),
          }).describe('Replies to the Bot Message Types'),
        }),
      )
      .output(PublicMessageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
