import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  ActionSchema,
  AttachmentSchema,
  CampaignSchema,
  CampaignSortSchema,
  CampaignSortFieldSchema,
  ChannelSchema,
  ChannelConfigSchema,
  ChannelMemberSchema,
  FieldSchema,
  ImageDataSchema,
  ImagesSchema,
  LabelThresholdsSchema,
  PushNotificationSettingsSchema,
  QueryRecipientsRequestSchema,
  QueryRecipientsResponseSchema,
  RecipientSchema,
  SegmentSchema,
  ThresholdsSchema,
  UserObjectSchema,
} from '../../components/schemas'
import { RecipientsModel } from './model'

export const recipients = new Elysia()
  .model({
    APIError: APIErrorSchema,
    Action: ActionSchema,
    Attachment: AttachmentSchema,
    Campaign: CampaignSchema,
    CampaignSort: CampaignSortSchema,
    CampaignSortField: CampaignSortFieldSchema,
    Channel: ChannelSchema,
    ChannelConfig: ChannelConfigSchema,
    ChannelMember: ChannelMemberSchema,
    Field: FieldSchema,
    ImageData: ImageDataSchema,
    Images: ImagesSchema,
    LabelThresholds: LabelThresholdsSchema,
    PushNotificationSettings: PushNotificationSettingsSchema,
    QueryRecipientsRequest: QueryRecipientsRequestSchema,
    QueryRecipientsResponse: QueryRecipientsResponseSchema,
    Recipient: RecipientSchema,
    Segment: SegmentSchema,
    Thresholds: ThresholdsSchema,
    UserObject: UserObjectSchema,
  })
  .get('/recipients', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipientsModel.QueryRecipientsQuery,
    response: { 200: 'QueryRecipientsResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Campaigns'],
      summary: 'Query recipients',
      description: 'Query recipients',
      operationId: 'QueryRecipients',
    },
  })
