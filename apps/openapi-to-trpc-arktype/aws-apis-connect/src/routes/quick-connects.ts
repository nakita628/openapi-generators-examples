import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateQuickConnectResponseSchema,
  DescribeQuickConnectResponseSchema,
  ListQuickConnectsResponseSchema,
  PhoneNumberQuickConnectConfigSchema,
  QueueQuickConnectConfigSchema,
  QuickConnectTypeSchema,
  TagValueSchema,
  UserQuickConnectConfigSchema,
} from '../components'

const t = initTRPC.create()

export const quickConnectsRouter = t.router({
  getQuickConnectsInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'QuickConnectTypes?': type(type(QuickConnectTypeSchema).array()).and(
          type('unknown[] <= 3'),
        ),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListQuickConnectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuickConnectsInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe('The name of the quick connect.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('The description of the quick connect.'),
        QuickConnectConfig: type({
          'QuickConnectType?': type(QuickConnectTypeSchema).and(
            type('unknown').describe(
              'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
            ),
          ),
          'UserConfig?': type(UserQuickConnectConfigSchema).and(
            type('unknown').describe(
              'The user configuration. This is required only if QuickConnectType is USER.',
            ),
          ),
          'QueueConfig?': type(QueueQuickConnectConfigSchema).and(
            type('unknown').describe(
              'The queue configuration. This is required only if QuickConnectType is QUEUE.',
            ),
          ),
          'PhoneConfig?': type(PhoneNumberQuickConnectConfigSchema).and(
            type('unknown').describe(
              'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
            ),
          ),
        }).describe('Contains configuration settings for a quick connect.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      }),
    )
    .output(CreateQuickConnectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectsInstanceIdQuickConnectId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        QuickConnectId: 'string',
      }),
    )
    .output(DescribeQuickConnectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuickConnectsInstanceIdQuickConnectId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        QuickConnectId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuickConnectsInstanceIdQuickConnectIdConfig: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        QuickConnectId: 'string',
        QuickConnectConfig: type({
          'QuickConnectType?': type(QuickConnectTypeSchema).and(
            type('unknown').describe(
              'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
            ),
          ),
          'UserConfig?': type(UserQuickConnectConfigSchema).and(
            type('unknown').describe(
              'The user configuration. This is required only if QuickConnectType is USER.',
            ),
          ),
          'QueueConfig?': type(QueueQuickConnectConfigSchema).and(
            type('unknown').describe(
              'The queue configuration. This is required only if QuickConnectType is QUEUE.',
            ),
          ),
          'PhoneConfig?': type(PhoneNumberQuickConnectConfigSchema).and(
            type('unknown').describe(
              'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
            ),
          ),
        }).describe('Contains configuration settings for a quick connect.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuickConnectsInstanceIdQuickConnectIdName: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        QuickConnectId: 'string',
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe('The name of the quick connect.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('The description of the quick connect.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
