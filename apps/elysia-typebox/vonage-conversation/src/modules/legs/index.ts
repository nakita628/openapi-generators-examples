import { Elysia } from 'elysia'
import {
  ChannelTypeSchema,
  ConversationIdSchema,
  LegIdSchema,
  LegStateSchema,
  PageSizeSchema,
  RecordIndexSchema,
  TimestampLegEndTimeSchema,
  TimestampLegStartTimeSchema,
} from '../../components/schemas'
import { LegsModel } from './model'

export const legs = new Elysia()
  .model({
    ChannelType: ChannelTypeSchema,
    ConversationId: ConversationIdSchema,
    LegId: LegIdSchema,
    LegState: LegStateSchema,
    PageSize: PageSizeSchema,
    RecordIndex: RecordIndexSchema,
    TimestampLegEndTime: TimestampLegEndTimeSchema,
    TimestampLegStartTime: TimestampLegStartTimeSchema,
  })
  .get('/legs', () => { throw new Error('Not implemented') }, {
    response: { 200: LegsModel.listLegsResponse200 },
    detail: { tags: ['leg'], summary: 'List legs', operationId: 'listLegs' },
  })
  .delete('/legs/:leg_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegsModel.deleteLegParams,
    response: { 200: LegsModel.deleteLegResponse200 },
    detail: { tags: ['leg'], summary: 'Delete a leg', operationId: 'deleteLeg' },
  })
