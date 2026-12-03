import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ActionSchema,
  ChannelSchema,
  ConversationPropertiesSchema,
  DisplayNameSchema,
  EventBodySchema,
  EventMethodSchema,
  EventTypeSchema,
  EventUrlSchema,
  FormatSchema,
  ImageUrlSchema,
  KnockerIdSchema,
  MediaSchema,
  MemberActionSchema,
  MemberIdSchema,
  MemberIdInvitingSchema,
  NameConversationSchema,
  SplitSchema,
  UserIdSchema,
} from '../components'

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_start: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-01-01 10:00:00'] }),
          ),
          date_end: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-01-01 12:00:00'] }),
          ),
          page_size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({
              description: 'The amount of records returned in this response',
              jsonSchemaExamples: [50],
            }),
          record_index: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({
              description:
                'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
              jsonSchemaExamples: [0],
            }),
          order: Schema.Literals(['asc', 'desc', 'ASC', 'DESC']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('asc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(DisplayNameSchema),
          image_url: Schema.optionalKey(ImageUrlSchema),
          name: Schema.optionalKey(NameConversationSchema),
          properties: Schema.optionalKey(ConversationPropertiesSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(DisplayNameSchema),
          image_url: Schema.optionalKey(ImageUrlSchema),
          name: Schema.optionalKey(NameConversationSchema),
          properties: Schema.optionalKey(ConversationPropertiesSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.optionalKey(EventBodySchema),
          from: MemberIdSchema,
          to: Schema.optionalKey(MemberIdSchema),
          type: EventTypeSchema,
        }).annotate({ description: 'Create New Event Request Payload Object' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/events/:event_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, event_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/events/:event_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, event_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(MemberActionSchema),
          channel: ChannelSchema,
          knocking_id: Schema.optionalKey(KnockerIdSchema),
          media: Schema.optionalKey(MediaSchema),
          member_id: Schema.optionalKey(MemberIdSchema),
          member_id_inviting: Schema.optionalKey(MemberIdInvitingSchema),
          user_id: UserIdSchema,
        }).annotate({ description: 'Create a Member in invite state ' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/members/:member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, member_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/members/:member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, member_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(MemberActionSchema),
          channel: Schema.optionalKey(ChannelSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/members/:member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, member_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/record',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: ActionSchema,
          event_method: Schema.optionalKey(EventMethodSchema),
          event_url: Schema.optionalKey(EventUrlSchema),
          format: Schema.optionalKey(FormatSchema),
          split: Schema.optionalKey(SplitSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
