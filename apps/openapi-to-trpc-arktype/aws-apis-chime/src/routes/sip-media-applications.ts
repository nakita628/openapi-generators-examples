import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  CreateSipMediaApplicationCallResponseSchema,
  CreateSipMediaApplicationResponseSchema,
  GetSipMediaApplicationLoggingConfigurationResponseSchema,
  GetSipMediaApplicationResponseSchema,
  ListSipMediaApplicationsResponseSchema,
  PutSipMediaApplicationLoggingConfigurationResponseSchema,
  SensitiveStringSchema,
  SipMediaApplicationEndpointSchema,
  UpdateSipMediaApplicationCallResponseSchema,
  UpdateSipMediaApplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sipMediaApplicationsRouter = t.router({
  getSipMediaApplications: t.procedure
    .input(
      type({
        'max-results?': 'number.integer >= 1 & number.integer <= 99',
        'next-token?': type('string').narrow(
          (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
        ),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListSipMediaApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipMediaApplications: t.procedure
    .input(
      type({
        AwsRegion: type('string').describe('The AWS Region assigned to the SIP media application.'),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The SIP media application name.'),
        Endpoints: type(type(SipMediaApplicationEndpointSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
          ),
      }),
    )
    .output(CreateSipMediaApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipMediaApplicationsSipMediaApplicationIdCalls: t.procedure
    .input(
      type({
        sipMediaApplicationId: type('string').and(/.*\S.*/),
        FromPhoneNumber: type('string')
          .and(/^\+?[1-9]\d{1,14}$/)
          .describe(
            'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
          ),
        ToPhoneNumber: type('string')
          .and(/^\+?[1-9]\d{1,14}$/)
          .describe('The phone number that the service should call.'),
        'SipHeaders?': type({ '[string]': SensitiveStringSchema }).describe(
          'The SIP headers added to an outbound call leg.',
        ),
      }),
    )
    .output(CreateSipMediaApplicationCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSipMediaApplicationsSipMediaApplicationId: t.procedure
    .input(type({ sipMediaApplicationId: type('string').and(/.*\S.*/) }))
    .output(GetSipMediaApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSipMediaApplicationsSipMediaApplicationId: t.procedure
    .input(
      type({
        sipMediaApplicationId: type('string').and(/.*\S.*/),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The new name for the specified SIP media application.'),
        'Endpoints?': type(type(SipMediaApplicationEndpointSchema).array())
          .and(type('unknown[] == 1'))
          .describe('The new set of endpoints for the specified SIP media application.'),
      }),
    )
    .output(UpdateSipMediaApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSipMediaApplicationsSipMediaApplicationId: t.procedure
    .input(type({ sipMediaApplicationId: type('string').and(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration: t.procedure
    .input(type({ sipMediaApplicationId: type('string').and(/.*\S.*/) }))
    .output(GetSipMediaApplicationLoggingConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration: t.procedure
    .input(
      type({
        sipMediaApplicationId: type('string').and(/.*\S.*/),
        'SipMediaApplicationLoggingConfiguration?': type({
          'EnableSipMediaApplicationMessageLogs?': type(BooleanSchema).and(
            type('unknown').describe(
              'Enables application message logs for the SIP media application.',
            ),
          ),
        }).describe('Logging configuration of the SIP media application.'),
      }),
    )
    .output(PutSipMediaApplicationLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipMediaApplicationsSipMediaApplicationIdCallsTransactionId: t.procedure
    .input(
      type({
        sipMediaApplicationId: type('string').and(/.*\S.*/),
        transactionId: type('string').and(/.*\S.*/),
        Arguments: type({ '[string]': SensitiveStringSchema }).describe(
          'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
        ),
      }),
    )
    .output(UpdateSipMediaApplicationCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
