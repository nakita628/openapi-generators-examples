import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateHoursOfOperationResponseSchema,
  DescribeHoursOfOperationResponseSchema,
  HoursOfOperationConfigSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const hoursOfOperationsRouter = t.router({
  putHoursOfOperationsInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe('The name of the hours of operation.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('The description of the hours of operation.'),
        TimeZone: type('string').describe('The time zone of the hours of operation.'),
        Config: type(type(HoursOfOperationConfigSchema).array())
          .and(type('0 <= unknown[] <= 100'))
          .describe(
            'Configuration information for the hours of operation: day, start time, and end time.',
          ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      }),
    )
    .output(CreateHoursOfOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHoursOfOperationsInstanceIdHoursOfOperationId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        HoursOfOperationId: 'string',
      }),
    )
    .output(DescribeHoursOfOperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHoursOfOperationsInstanceIdHoursOfOperationId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        HoursOfOperationId: 'string',
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe('The name of the hours of operation.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('The description of the hours of operation.'),
        'TimeZone?': type('string').describe('The time zone of the hours of operation.'),
        'Config?': type(type(HoursOfOperationConfigSchema).array())
          .and(type('0 <= unknown[] <= 100'))
          .describe('Configuration information of the hours of operation.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHoursOfOperationsInstanceIdHoursOfOperationId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        HoursOfOperationId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
