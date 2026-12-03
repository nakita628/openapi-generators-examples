import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  RelatedResponseSchemaSchema,
  ReportExecutionLogRestApiGetListSchema,
  ReportExecutionLogRestApiGetSchema,
  ReportRecipientSchema,
  ReportScheduleRestApiGetListSchema,
  ReportScheduleRestApiGetSchema,
  ReportScheduleRestApiPostSchema,
  ReportScheduleRestApiPutSchema,
  ValidatorConfigJSONSchema,
} from '../components'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReport: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(ReportScheduleRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReport: t.procedure
    .input(ReportScheduleRestApiPostSchema)
    .output(type({ 'id?': 'number', 'result?': ReportScheduleRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReport: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': ReportScheduleRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReportPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'active?': 'boolean',
        'chart?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'context_markdown?': type('string | null').describe('Markdown description'),
        'creation_method?': type('unknown | null').describe(
          'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
        ),
        'crontab?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
          ),
        'dashboard?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'database?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'description?': type('string | null').describe(
          'Use a nice description to give context to this Alert/Report',
        ),
        'grace_period?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        ).describe(
          'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
        ),
        'log_retention?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        ).describe('How long to keep the logs around for this report (in days)'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('The report schedule name.'),
        'owners?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
          ),
        ).array(),
        'recipients?': type(ReportRecipientSchema).array(),
        'report_format?': "'PNG' | 'CSV' | 'TEXT'",
        'sql?': type('string | null').describe(
          'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
        ),
        'timezone?': type('string').describe(
          'A timezone string that represents the location of the timezone.',
        ),
        'type?': type("'Alert' | 'Report'").describe('The report schedule type'),
        'validator_config_json?': ValidatorConfigJSONSchema,
        'validator_type?': type("'not null' | 'operator' | null").describe(
          'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
        ),
        'working_timeout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 | null',
        ).describe(
          "If an alert is staled at a working state, how long until it's state is reseted to error",
        ),
      }),
    )
    .output(type({ 'id?': 'number', 'result?': ReportScheduleRestApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPkLog: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'ids?': type('string[]').describe('A list of log ids'),
        'result?': type(ReportExecutionLogRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPkLogLogId: t.procedure
    .input(type({ pk: 'number.integer', log_id: 'number.integer' }))
    .output(
      type({
        'id?': type('string').describe('The log id'),
        'result?': ReportExecutionLogRestApiGetSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
