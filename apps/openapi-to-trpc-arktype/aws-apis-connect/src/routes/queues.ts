import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContactFlowIdSchema,
  CreateQueueResponseSchema,
  DescribeQueueResponseSchema,
  ListQueueQuickConnectsResponseSchema,
  OutboundCallerIdNameSchema,
  PhoneNumberIdSchema,
  QuickConnectIdSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const queuesRouter = t.router({
  postQueuesInstanceIdQueueIdAssociateQuickConnects: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        QueueId: 'string',
        QuickConnectIds: type(type(QuickConnectIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('The quick connects to associate with this queue.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueuesInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe('The name of the queue.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('The description of the queue.'),
        'OutboundCallerConfig?': type({
          'OutboundCallerIdName?': type(OutboundCallerIdNameSchema).and(
            type('unknown').describe('The caller ID name.'),
          ),
          'OutboundCallerIdNumberId?': type(PhoneNumberIdSchema).and(
            type('unknown').describe('The caller ID number.'),
          ),
          'OutboundFlowId?': type(ContactFlowIdSchema).and(
            type('unknown').describe(
              'The outbound whisper flow to be used during an outbound call.',
            ),
          ),
        }).describe('The outbound caller ID name, number, and outbound whisper flow.'),
        HoursOfOperationId: type('string').describe('The identifier for the hours of operation.'),
        'MaxContacts?': type('number.integer >= 0').describe(
          'The maximum number of contacts that can be in the queue before it is considered full.',
        ),
        'QuickConnectIds?': type(type(QuickConnectIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('The quick connects available to agents who are working the queue.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      }),
    )
    .output(CreateQueueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesInstanceIdQueueId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        QueueId: 'string',
      }),
    )
    .output(DescribeQueueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdDisassociateQuickConnects: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        QueueId: 'string',
        QuickConnectIds: type(type(QuickConnectIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('The quick connects to disassociate from the queue.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesInstanceIdQueueIdQuickConnects: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        QueueId: 'string',
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListQueueQuickConnectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdHoursOfOperation: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        QueueId: 'string',
        HoursOfOperationId: type('string').describe('The identifier for the hours of operation.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdMaxContacts: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        QueueId: 'string',
        'MaxContacts?': type('number.integer >= 0').describe(
          'The maximum number of contacts that can be in the queue before it is considered full.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdName: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        QueueId: 'string',
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe('The name of the queue.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('The description of the queue.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdOutboundCallerConfig: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        QueueId: 'string',
        OutboundCallerConfig: type({
          'OutboundCallerIdName?': type(OutboundCallerIdNameSchema).and(
            type('unknown').describe('The caller ID name.'),
          ),
          'OutboundCallerIdNumberId?': type(PhoneNumberIdSchema).and(
            type('unknown').describe('The caller ID number.'),
          ),
          'OutboundFlowId?': type(ContactFlowIdSchema).and(
            type('unknown').describe(
              'The outbound whisper flow to be used during an outbound call.',
            ),
          ),
        }).describe('The outbound caller ID name, number, and outbound whisper flow.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdStatus: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        QueueId: 'string',
        Status: type("'ENABLED' | 'DISABLED'").describe('The status of the queue.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
