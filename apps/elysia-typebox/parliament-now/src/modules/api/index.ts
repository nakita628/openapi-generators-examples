import { Elysia, t } from 'elysia'
import {
  AnnunciatorMessageTypeSchema,
  ContentStyleSchema,
  ContentTypeSchema,
  HorizontalAlignmentSchema,
  HouseMembershipViewModelSchema,
  LineViewModelSchema,
  MemberViewModelSchema,
  MessageViewModelSchema,
  PartyViewModelSchema,
  ScrollingMessageAlertTypeSchema,
  ScrollingMessageViewModelSchema,
  SlideTypeSchema,
  SlideViewModelSchema,
  SoundsSchema,
  VerticalAlignmentSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AnnunciatorMessageType: AnnunciatorMessageTypeSchema,
    ContentStyle: ContentStyleSchema,
    ContentType: ContentTypeSchema,
    HorizontalAlignment: HorizontalAlignmentSchema,
    HouseMembershipViewModel: HouseMembershipViewModelSchema,
    LineViewModel: LineViewModelSchema,
    MemberViewModel: MemberViewModelSchema,
    MessageViewModel: MessageViewModelSchema,
    PartyViewModel: PartyViewModelSchema,
    ScrollingMessageAlertType: ScrollingMessageAlertTypeSchema,
    ScrollingMessageViewModel: ScrollingMessageViewModelSchema,
    SlideType: SlideTypeSchema,
    SlideViewModel: SlideViewModelSchema,
    Sounds: SoundsSchema,
    VerticalAlignment: VerticalAlignmentSchema,
  })
  .get('/api/Message/message/:annunciator/current', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMessageMessageByAnnunciatorCurrentParams,
    response: { 200: 'MessageViewModel', 404: t.Void() },
    detail: {
      tags: ['Message'],
      summary: 'Return the current message by annunciator type',
      operationId: 'getApiMessageMessageByAnnunciatorCurrent',
    },
  })
  .get('/api/Message/message/:annunciator/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMessageMessageByAnnunciatorByDateParams,
    response: { 200: 'MessageViewModel', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Message'],
      summary: 'Return the most recent message by annunciator after date time specified',
      operationId: 'getApiMessageMessageByAnnunciatorByDate',
    },
  })
