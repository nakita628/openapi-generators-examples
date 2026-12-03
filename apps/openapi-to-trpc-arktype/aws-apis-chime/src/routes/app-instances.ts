import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AppInstanceStreamingConfigurationSchema,
  ChannelRetentionSettingsSchema,
  CreateAppInstanceAdminResponseSchema,
  CreateAppInstanceResponseSchema,
  DescribeAppInstanceAdminResponseSchema,
  DescribeAppInstanceResponseSchema,
  GetAppInstanceRetentionSettingsResponseSchema,
  GetAppInstanceStreamingConfigurationsResponseSchema,
  ListAppInstanceAdminsResponseSchema,
  ListAppInstancesResponseSchema,
  PutAppInstanceRetentionSettingsResponseSchema,
  PutAppInstanceStreamingConfigurationsResponseSchema,
  TagSchema,
  UpdateAppInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const appInstancesRouter = t.router({
  getAppInstances: t.procedure
    .input(
      type({
        'max-results?': 'number.integer >= 1 & number.integer <= 50',
        'next-token?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListAppInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppInstances: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the <code>AppInstance</code>.'),
        'Metadata?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The metadata of the <code>AppInstance</code>. Limited to a 1KB string in UTF-8.',
          ),
        ClientRequestToken: type('string')
          .and(/[-_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The <code>ClientRequestToken</code> of the <code>AppInstance</code>.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Tags assigned to the <code>AppInstance</code>.'),
      }),
    )
    .output(CreateAppInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArnAdmins: t.procedure
    .input(
      type({
        appInstanceArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        'max-results?': 'number.integer >= 1 & number.integer <= 50',
        'next-token?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListAppInstanceAdminsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppInstancesAppInstanceArnAdmins: t.procedure
    .input(
      type({
        appInstanceArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        AppInstanceAdminArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
          .describe('The ARN of the administrator of the current <code>AppInstance</code>.'),
      }),
    )
    .output(CreateAppInstanceAdminResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArn: t.procedure
    .input(
      type({
        appInstanceArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      }),
    )
    .output(DescribeAppInstanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppInstancesAppInstanceArn: t.procedure
    .input(
      type({
        appInstanceArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        Name: type('string')
          .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name that you want to change.'),
        'Metadata?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The metadata that you want to change.'),
      }),
    )
    .output(UpdateAppInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppInstancesAppInstanceArn: t.procedure
    .input(
      type({
        appInstanceArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArnAdminsAppInstanceAdminArn: t.procedure
    .input(
      type({
        appInstanceAdminArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        appInstanceArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      }),
    )
    .output(DescribeAppInstanceAdminResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArn: t.procedure
    .input(
      type({
        appInstanceAdminArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        appInstanceArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArnStreamingConfigurations: t.procedure
    .input(
      type({
        appInstanceArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      }),
    )
    .output(GetAppInstanceStreamingConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppInstancesAppInstanceArnStreamingConfigurations: t.procedure
    .input(
      type({
        appInstanceArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        AppInstanceStreamingConfigurations: type(
          type(AppInstanceStreamingConfigurationSchema).array(),
        )
          .and(type('1 <= unknown[] <= 2'))
          .describe('The streaming configurations set for an <code>AppInstance</code>.'),
      }),
    )
    .output(PutAppInstanceStreamingConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppInstancesAppInstanceArnStreamingConfigurations: t.procedure
    .input(
      type({
        appInstanceArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppInstancesAppInstanceArnRetentionSettings: t.procedure
    .input(
      type({
        appInstanceArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      }),
    )
    .output(GetAppInstanceRetentionSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppInstancesAppInstanceArnRetentionSettings: t.procedure
    .input(
      type({
        appInstanceArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        AppInstanceRetentionSettings: type({
          'ChannelRetentionSettings?': type(ChannelRetentionSettingsSchema).and(
            type('unknown').describe(
              'The length of time in days to retain the messages in a channel.',
            ),
          ),
        }).describe('The details of the data-retention settings for an <code>AppInstance</code>.'),
      }),
    )
    .output(PutAppInstanceRetentionSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
