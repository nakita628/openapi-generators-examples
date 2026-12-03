import { t, type UnwrapSchema } from 'elysia'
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

export const LegsModel = {
  listLegsResponse200: t.Object(
    {
      _embedded: t.Object(
        {
          legs: t.Array(
            t.Object({
              _embedded: t.Optional(t.Object({})),
              _links: t.Optional(t.Object({})),
              conversation_uuid: t.Optional(ConversationIdSchema),
              from: t.Optional(t.Object({})),
              start_end: t.Optional(TimestampLegEndTimeSchema),
              start_time: t.Optional(TimestampLegStartTimeSchema),
              state: t.Optional(LegStateSchema),
              to: t.Optional(t.Object({})),
              type: t.Optional(ChannelTypeSchema),
              uuid: LegIdSchema,
            }),
          ),
        },
        {
          description:
            'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
        },
      ),
      _links: t.Object({ self: t.Object({ href: t.Optional(t.String()) }) }),
      count: t.Number({
        example: '100',
        description: 'The total number of records returned by your request.',
      }),
      page_size: PageSizeSchema,
      record_index: RecordIndexSchema,
    },
    {
      example: {
        _embedded: {
          legs: [
            {
              _links: {
                self: {
                  href: 'https://api.nexmo.com/v0.1/legs/2a71f8a1-b6f1-42b3-9eef-c69729e17513',
                },
              },
              conversation_uuid: 'CON-511d076b-9d39-498c-baa7-b7a4bfbd6e32',
              end_time: '',
              from: { type: 'app' },
              rtc: { session_id: 'SES-84ebef0d-321a-47e6-8446-f4fcc5ca74b9', state: 'terminated' },
              start_time: '',
              status: 'completed',
              to: { type: 'app' },
              type: 'app',
              uuid: '2a71f8a1-b6f1-42b3-9eef-c69729e17513',
            },
          ],
        },
        _links: { self: { href: 'https://api.nexmo.com/v0.1/legs' } },
        count: 1,
        page_size: 10,
        record_index: 0,
      },
      description: 'List Legs Response Payload Object',
    },
  ),
  deleteLegParams: t.Object({ leg_id: t.String() }),
  deleteLegResponse200: t.Object({}, { example: {}, description: 'Empty JSON payload' }),
} as const

export type LegsModel = { [k in keyof typeof LegsModel]: UnwrapSchema<(typeof LegsModel)[k]> }
