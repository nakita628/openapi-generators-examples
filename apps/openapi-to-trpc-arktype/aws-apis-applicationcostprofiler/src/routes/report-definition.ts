import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeleteReportDefinitionResultSchema,
  GetReportDefinitionResultSchema,
  ListReportDefinitionsResultSchema,
  PutReportDefinitionResultSchema,
  S3BucketSchema,
  S3PrefixSchema,
  UpdateReportDefinitionResultSchema,
} from '../components'

const t = initTRPC.create()

export const reportDefinitionRouter = t.router({
  getReportDefinitionReportId: t.procedure
    .input(
      type({
        reportId: type('string')
          .and(/^[0-9A-Za-z\.\-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(GetReportDefinitionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReportDefinitionReportId: t.procedure
    .input(
      type({
        reportId: type('string')
          .and(/^[0-9A-Za-z\.\-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        reportDescription: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Required. Description of the report.'),
        reportFrequency: type("'MONTHLY' | 'DAILY' | 'ALL'").describe(
          'Required. The cadence to generate the report.',
        ),
        format: type("'CSV' | 'PARQUET'").describe(
          'Required. The format to use for the generated report.',
        ),
        destinationS3Location: type({
          'bucket?': type(S3BucketSchema).and(type('unknown').describe('Name of the S3 bucket.')),
          'prefix?': type(S3PrefixSchema).and(
            type('unknown').describe('Prefix for the location to write to.'),
          ),
        }).describe(
          'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
        ),
      }),
    )
    .output(UpdateReportDefinitionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportDefinitionReportId: t.procedure
    .input(
      type({
        reportId: type('string')
          .and(/^[0-9A-Za-z\.\-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteReportDefinitionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportDefinition: t.procedure
    .input(
      type({
        'nextToken?': type('string')
          .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 102400 || ctx.mustBe('at most 102400 characters'),
          ),
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListReportDefinitionsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportDefinition: t.procedure
    .input(
      type({
        reportId: type('string')
          .and(/^[0-9A-Za-z\.\-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
          ),
        reportDescription: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Required. Description of the report.'),
        reportFrequency: type("'MONTHLY' | 'DAILY' | 'ALL'").describe(
          'Required. The cadence to generate the report.',
        ),
        format: type("'CSV' | 'PARQUET'").describe(
          'Required. The format to use for the generated report.',
        ),
        destinationS3Location: type({
          'bucket?': type(S3BucketSchema).and(type('unknown').describe('Name of the S3 bucket.')),
          'prefix?': type(S3PrefixSchema).and(
            type('unknown').describe('Prefix for the location to write to.'),
          ),
        }).describe(
          'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
        ),
      }),
    )
    .output(PutReportDefinitionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
