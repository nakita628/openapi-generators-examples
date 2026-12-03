import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChartCacheScreenshotResponseSchemaSchema,
  ChartDataQueryContextSchemaSchema,
  ChartDataResponseSchemaSchema,
  ChartRestApiGetListSchema,
  ChartRestApiGetSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
  GetFavStarIdsSchemaSchema,
  RelatedResponseSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const chartRouter = t.router({
  getChart: t.procedure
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
        'result?': type(ChartRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChart: t.procedure
    .input(ChartRestApiPostSchema)
    .output(type({ 'id?': 'number', 'result?': ChartRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChart: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChartInfo: t.procedure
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
  postChartData: t.procedure
    .input(ChartDataQueryContextSchemaSchema)
    .output(ChartDataResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartDataCacheKey: t.procedure
    .input(type({ cache_key: 'string' }))
    .output(ChartDataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChartFavoriteStatus: t.procedure.output(GetFavStarIdsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postChartImport: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChartRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPk: t.procedure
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
        'result?': ChartRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChartPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'cache_timeout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
        ),
        'dashboards?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'A list of dashboards to include this new chart to.',
          ),
        ).array(),
        'datasource_id?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
        ),
        'datasource_type?': type("'druid' | 'table' | 'view' | null").describe(
          'The type of dataset/datasource identified on `datasource_id`.',
        ),
        'description?': type('string | null').describe('A description of the chart propose.'),
        'owners?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
          ),
        ).array(),
        'params?': type('string | null').describe(
          'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
        ),
        'query_context?': type('string | null').describe(
          'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
        ),
        'slice_name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        )
          .or('null')
          .describe('The name of the chart.'),
        'viz_type?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        )
          .or('null')
          .describe('The type of chart visualization used.'),
      }),
    )
    .output(type({ 'id?': 'number', 'result?': ChartRestApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChartPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkCacheScreenshot: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(ChartCacheScreenshotResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkData: t.procedure
    .input(type({ pk: 'number.integer', 'format?': 'string', 'type?': 'string' }))
    .output(ChartDataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkScreenshotDigest: t.procedure
    .input(type({ pk: 'number.integer', digest: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkThumbnailDigest: t.procedure
    .input(type({ pk: 'number.integer', digest: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
