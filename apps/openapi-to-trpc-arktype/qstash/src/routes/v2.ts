import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BulkActionSchema,
  DLQMessageSchema,
  EndpointSchema,
  FlowControlKeySchema,
  LogEntrySchema,
  MessageSchema,
  PublishResponseSchema,
  PublishToUrlGroupResponseSchema,
  QueueSchema,
  ScheduleSchema,
  SigningKeysSchema,
  URLGroupSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2PublishDestination: t.procedure
    .input(type({ destination: 'string', body: type({}) }))
    .output(
      type(PublishResponseSchema.describe('Published to a URL destination')).or(
        type({ 'messages?': type(PublishToUrlGroupResponseSchema).array() }).describe(
          'Published to URL Group and created multiple messages for each endpoint the URL Group',
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EnqueueQueueNameDestination: t.procedure
    .input(type({ queueName: 'string', destination: 'string', body: type({}) }))
    .output(
      type(PublishResponseSchema.describe('Enqueued a message to a URL destination')).or(
        type({ 'messages?': type(PublishToUrlGroupResponseSchema).array() }).describe(
          'Enqueued to URL Group and created multiple messages for each endpoint the URL Group',
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Batch: t.procedure
    .input(
      type(
        type({
          destination: type('string').describe(
            'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
          ),
          'body?': type('string').describe('The raw request message passed to the endpoints as is'),
          'headers?': type({ '[string]': 'string' }).describe(
            'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
          ),
          'queue?': type('string').describe('Queue name to enqueue the message to if desired.'),
        }),
      ).array(),
    )
    .output(type(PublishResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MessagesMessageId: t.procedure
    .input(type({ messageId: 'string' }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2MessagesMessageId: t.procedure
    .input(type({ messageId: 'string' }))
    .output(
      type({
        'cancelled?': type('number.integer').describe('Number of messages cancelled. Always `1`.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MessagesMessageIdRetry: t.procedure.input(type({ messageId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV2Messages: t.procedure
    .input(
      type({
        'messageIds?': 'string[]',
        'topicName?': 'string[]',
        'queueName?': 'string[]',
        'url?': 'string[]',
        'host?': 'string[]',
        'path?': 'string[]',
        'label?': 'string[]',
        'flowControlKey?': 'string[]',
        'fromDate?': 'number.integer',
        'toDate?': 'number.integer',
        'scheduleId?': 'string[]',
        'callerIp?': 'string[]',
        'callerIP?': 'string[]',
        'async?': 'boolean',
        'count?': 'number.integer',
      }),
    )
    .output(
      type({
        'cancelled?': type('number.integer').describe(
          'When cancelling by `messageIds`, the number of messages cancelled.\n\nFor filter-based cancels, the number of in-progress messages that matched the filters when the request was accepted.\n',
        ),
        'actionId?': type('string').describe(
          'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BulkActions: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'count?': 'number.integer >= 1 & number.integer <= 1000',
        'state?': "'IN_PROGRESS' | 'FINISHED'",
      }),
    )
    .output(
      type({
        'bulkActions?': type(BulkActionSchema).array(),
        'cursor?': type('string').describe(
          'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BulkActionsActionId: t.procedure
    .input(type({ actionId: 'string' }))
    .output(BulkActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Queues: t.procedure.output(type(QueueSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2Queues: t.procedure
    .input(
      type({
        queueName: type('string').describe('The name of the queue'),
        parallelism: type('number.integer >= 1').describe(
          'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QueuesQueueName: t.procedure
    .input(type({ queueName: 'string' }))
    .output(QueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2QueuesQueueName: t.procedure.input(type({ queueName: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2QueuesQueueNamePause: t.procedure.input(type({ queueName: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2QueuesQueueNameResume: t.procedure.input(type({ queueName: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2SchedulesDestination: t.procedure
    .input(type({ destination: 'string', body: type({}) }))
    .output(type({ 'scheduleId?': type('string').describe('Unique identifier for the schedule') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Schedules: t.procedure.output(type(ScheduleSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2SchedulesScheduleId: t.procedure
    .input(type({ scheduleId: 'string' }))
    .output(ScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SchedulesScheduleId: t.procedure.input(type({ scheduleId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2SchedulesScheduleIdPause: t.procedure.input(type({ scheduleId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2SchedulesScheduleIdResume: t.procedure
    .input(type({ scheduleId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Topics: t.procedure.output(type(URLGroupSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2TopicsUrlGroupName: t.procedure
    .input(type({ urlGroupName: 'string' }))
    .output(URLGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TopicsUrlGroupName: t.procedure.input(type({ urlGroupName: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2TopicsUrlGroupNameEndpoints: t.procedure
    .input(
      type({
        urlGroupName: 'string',
        endpoints: type(
          type({
            url: type('string').describe('The URL of the endpoint'),
            'name?': type('string').describe('Optional name for the endpoint'),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TopicsUrlGroupNameEndpoints: t.procedure
    .input(
      type({
        urlGroupName: 'string',
        endpoints: type(EndpointSchema)
          .array()
          .describe(
            'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Dlq: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'messageId?': 'string',
        'url?': 'string[]',
        'topicName?': 'string[]',
        'scheduleId?': 'string[]',
        'queueName?': 'string[]',
        'fromDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'responseStatus?': 'number.integer[]',
        'callerIp?': 'string[]',
        'label?': 'string[]',
        'count?': 'number.integer <= 100',
      }),
    )
    .output(
      type({
        'cursor?': type('string').describe(
          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
        ),
        'messages?': type(DLQMessageSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Dlq: t.procedure
    .input(
      type({
        'dlqIds?': 'string[]',
        'cursor?': 'string',
        'messageId?': 'string',
        'url?': 'string[]',
        'topicName?': 'string[]',
        'scheduleId?': 'string[]',
        'queueName?': 'string[]',
        'fromDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'responseStatus?': 'number.integer[]',
        'callerIp?': 'string[]',
        'label?': 'string[]',
        'flowControlKey?': 'string[]',
        'count?': 'number.integer <= 100',
      }),
    )
    .output(
      type({
        'cursor?': type('string').describe(
          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
        ),
        'deleted?': type('number.integer').describe('The number of messages that were deleted.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DlqDlqId: t.procedure
    .input(type({ dlqId: 'string' }))
    .output(DLQMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DlqDlqId: t.procedure.input(type({ dlqId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2DlqRetryDlqId: t.procedure
    .input(type({ dlqId: 'string' }))
    .output(PublishResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DlqRetry: t.procedure
    .input(
      type({
        'dlqIds?': 'string[]',
        'messageId?': 'string',
        'url?': 'string[]',
        'topicName?': 'string[]',
        'scheduleId?': 'string[]',
        'queueName?': 'string[]',
        'fromDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'responseStatus?': 'number.integer[]',
        'callerIp?': 'string[]',
        'label?': 'string[]',
        'flowControlKey?': 'string[]',
      }),
    )
    .output(
      type({
        'cursor?': type('string').describe(
          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
        ),
        'responses?': type(PublishResponseSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FlowControl: t.procedure.output(type(FlowControlKeySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2FlowControlFlowControlKey: t.procedure
    .input(type({ flowControlKey: 'string' }))
    .output(FlowControlKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyPause: t.procedure
    .input(type({ flowControlKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyResume: t.procedure
    .input(type({ flowControlKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyPin: t.procedure
    .input(
      type({
        flowControlKey: 'string',
        'parallelism?': 'number.integer',
        'rate?': 'number.integer',
        'period?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyUnpin: t.procedure
    .input(type({ flowControlKey: 'string', 'parallelism?': 'boolean', 'rate?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyResetRate: t.procedure
    .input(type({ flowControlKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlobalParallelism: t.procedure
    .output(
      type({
        'parallelismMax?': type('number.integer').describe(
          'The configured maximum global parallelism',
        ),
        'parallelismCount?': type('number.integer').describe(
          'The current number of messages running globally in parallel',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Keys: t.procedure.output(SigningKeysSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2KeysRotate: t.procedure.output(SigningKeysSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Logs: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'messageId?': 'string',
        'state?':
          "'CREATED' | 'ACTIVE' | 'RETRY' | 'ERROR' | 'IN_PROGRESS' | 'DELIVERED' | 'CANCEL_REQUESTED' | 'CANCELLED'",
        'url?': 'string',
        'topicName?': 'string',
        'scheduleId?': 'string',
        'queueName?': 'string',
        'fromDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'count?': 'number.integer <= 100',
        'label?': 'string[]',
      }),
    )
    .output(
      type({
        'cursor?': type('string').describe(
          'A cursor which you can use in subsequent requests to paginate through all logs. \nIf no cursor is returned, you have reached the end of the logs.\n',
        ),
        'logs?': type(LogEntrySchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
