import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CdrGetSyncUsageReportResponseSchema,
  ExternalWdrGetDetailResponseSchema,
  MdrDeleteDetailReportResponseSchema,
  MdrDeleteUsageReportsResponseSchema,
  MdrGetDetailReportByIdResponseSchema,
  MdrGetDetailReportResponseSchema,
  MdrGetDetailResponseSchema,
  MdrGetSyncUsageReportResponseSchema,
  MdrGetUsageReportsByIdResponseSchema,
  MdrGetUsageReportsResponseSchema,
  MdrPostDetailReportRequestSchema,
  MdrPostDetailReportResponseSchema,
  MdrPostUsageReportsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReportsBatchMdrReports: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page[size]?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(MdrGetDetailReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsBatchMdrReports: t.procedure
    .input(MdrPostDetailReportRequestSchema)
    .output(MdrPostDetailReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsBatchMdrReportsId: t.procedure
    .output(MdrGetDetailReportByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsBatchMdrReportsId: t.procedure
    .output(MdrDeleteDetailReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsCdrUsageReportsSync: t.procedure
    .input(
      type({
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        aggregation_type: "'NO_AGGREGATION' | 'CONNECTION' | 'TAG' | 'BILLING_GROUP'",
        product_breakdown:
          "'NO_BREAKDOWN' | 'DID_VS_TOLL_FREE' | 'COUNTRY' | 'DID_VS_TOLL_FREE_PER_COUNTRY'",
        'connections?': 'number[]',
      }),
    )
    .output(CdrGetSyncUsageReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMdrUsageReports: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page[size]?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(MdrGetUsageReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsMdrUsageReports: t.procedure.output(MdrPostUsageReportsResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportsMdrUsageReportsSync: t.procedure
    .input(
      type({
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        aggregation_type: "'NO_AGGREGATION' | 'PROFILE' | 'TAGS'",
        'profiles?': 'string[]',
      }),
    )
    .output(MdrGetSyncUsageReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMdrUsageReportsId: t.procedure
    .output(MdrGetUsageReportsByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsMdrUsageReportsId: t.procedure
    .output(MdrDeleteUsageReportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMdrs: t.procedure
    .input(
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'id?': type('string').describe('Message uuid'),
        'direction?': type("'INBOUND' | 'OUTBOUND'").describe('Direction (inbound or outbound)'),
        'profile?': type('string').describe('Name of the profile'),
        'cld?': type('string').describe('Destination number'),
        'cli?': type('string').describe('Origination number'),
        'status?': type(
          "'GW_TIMEOUT' | 'DELIVERED' | 'DLR_UNCONFIRMED' | 'DLR_TIMEOUT' | 'RECEIVED' | 'GW_REJECT' | 'FAILED'",
        ).describe('Message status'),
        'message_type?': type("'SMS' | 'MMS'").describe('Type of message'),
      }),
    )
    .output(MdrGetDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsWdrs: t.procedure
    .input(
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'id?': type('string').describe('WDR uuid'),
        'mcc?': type('string').describe('Mobile country code'),
        'mnc?': type('string').describe('Mobile network code'),
        'imsi?': type('string').describe('International mobile subscriber identity'),
        'sim_group_name?': type('string').describe('Sim group name'),
        'sim_group_id?': type('string').describe('Sim group unique identifier'),
        'sim_card_id?': type('string').describe('Sim card unique identifier'),
        'phone_number?': type('string').describe('Phone number'),
        'page[number]?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page[size]?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': type('string[]').describe(
          "Field used to order the data. If no field is specified, default value is 'created_at'",
        ),
      }),
    )
    .output(ExternalWdrGetDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
