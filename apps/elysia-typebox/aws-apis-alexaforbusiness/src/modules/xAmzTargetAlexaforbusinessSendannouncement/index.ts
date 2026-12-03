import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  ArnSchema,
  AudioSchema,
  AudioListSchema,
  AudioLocationSchema,
  ClientRequestTokenSchema,
  ContentSchema,
  FilterSchema,
  FilterKeySchema,
  FilterListSchema,
  FilterValueSchema,
  FilterValueListSchema,
  LimitExceededExceptionSchema,
  LocaleSchema,
  SendAnnouncementRequestSchema,
  SendAnnouncementResponseSchema,
  SsmlSchema,
  SsmlListSchema,
  SsmlValueSchema,
  TextSchema,
  TextListSchema,
  TextValueSchema,
  TimeToLiveInSecondsSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessSendannouncementModel } from './model'

export const xAmzTargetAlexaforbusinessSendannouncement = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    Arn: ArnSchema,
    Audio: AudioSchema,
    AudioList: AudioListSchema,
    AudioLocation: AudioLocationSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    Content: ContentSchema,
    Filter: FilterSchema,
    FilterKey: FilterKeySchema,
    FilterList: FilterListSchema,
    FilterValue: FilterValueSchema,
    FilterValueList: FilterValueListSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Locale: LocaleSchema,
    SendAnnouncementRequest: SendAnnouncementRequestSchema,
    SendAnnouncementResponse: SendAnnouncementResponseSchema,
    Ssml: SsmlSchema,
    SsmlList: SsmlListSchema,
    SsmlValue: SsmlValueSchema,
    Text: TextSchema,
    TextList: TextListSchema,
    TextValue: TextValueSchema,
    TimeToLiveInSeconds: TimeToLiveInSecondsSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.SendAnnouncement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessSendannouncementModel.SendAnnouncementHeaders,
    body: 'SendAnnouncementRequest',
    response: {
      200: 'SendAnnouncementResponse',
      480: 'LimitExceededException',
      481: 'AlreadyExistsException',
    },
    detail: {
      tags: [],
      description:
        'Triggers an asynchronous flow to send text, SSML, or audio announcements to rooms that are identified by a search or filter. ',
      operationId: 'SendAnnouncement',
    },
  })
