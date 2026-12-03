import { Elysia } from 'elysia'
import {
  BotInformationSchema,
  DataHelloSchema,
  DataOnboardSchema,
  ErrorSchema,
  FileSchema,
  MetadataSchema,
  PresenceSchema,
  RelationshipSchema,
  RelationshipStatusSchema,
  UserSchema,
  UserStatusSchema,
} from '../../components/schemas'
import { OnboardModel } from './model'

export const onboard = new Elysia()
  .model({
    BotInformation: BotInformationSchema,
    DataHello: DataHelloSchema,
    DataOnboard: DataOnboardSchema,
    Error: ErrorSchema,
    File: FileSchema,
    Metadata: MetadataSchema,
    Presence: PresenceSchema,
    Relationship: RelationshipSchema,
    RelationshipStatus: RelationshipStatusSchema,
    User: UserSchema,
    UserStatus: UserStatusSchema,
  })
  .get('/onboard/hello', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataHello' },
    detail: {
      tags: ['Onboarding'],
      summary: 'Check Onboarding Status',
      description:
        "This will tell you whether the current account requires onboarding or whether you can continue to send requests as usual. You may skip calling this if you're restoring an existing session.",
      operationId: 'hello_hello',
      security: [{ 'Session Token': [] }, { 'Session Token': [] }],
    },
  })
  .post('/onboard/complete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataOnboard',
    response: { 200: 'User', default: 'Error' },
    detail: {
      tags: ['Onboarding'],
      summary: 'Complete Onboarding',
      description:
        'This sets a new username, completes onboarding and allows a user to start using Revolt.',
      operationId: 'complete_complete',
      security: [{ 'Session Token': [] }, { 'Session Token': [] }],
    },
  })
