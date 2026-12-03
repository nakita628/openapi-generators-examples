import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ChartAxesSchema,
  ChartAxisDataTypesSchema,
  ChartChartDataSchema,
  ChartChartDataDTOSchema,
  ChartChartsSchema,
  ChartChartsDetailsSchema,
  ChartColumnCollectionsSchema,
  ChartColumnsSchema,
  ChartDataPointsSchema,
  ChartPlotTypeSchema,
  ChartRowColSchema,
  ChartRowCollectionsSchema,
  ChartRowNameFormatTypesSchema,
  ChartRowsSchema,
  ChildObjectsSchema,
  OoxmlDTOSchema,
  ProblemDetailsSchema,
} from '../components'

export const chartsHandler = new Hono()
  .get(
    '/Charts/Axes/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Axes object by its primary key (id)',
      operationId: 'chart_axes_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartAxesSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Axes: Get by Id',
      tags: ['Charts/Axes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/AxisDataTypes',
    describeRoute({
      description:
        'List Types: Use this method to retreive a list of possible options for the AxisDataTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
      operationId: 'chart_axisdatatypes_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ChartAxisDataTypesSchema)) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'AxisDataTypes: List All Possible Types',
      tags: ['Charts/AxisDataTypes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/AxisDataTypes/TypeId/:type_id',
    describeRoute({
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'chart_axisdatatypes_typeid_get_type_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartAxisDataTypesSchema) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'AxisDataTypes: Get By Type Id',
      tags: ['Charts/AxisDataTypes'],
    }),
    validator(
      'param',
      v.object({
        type_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/AxisDataTypes/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a AxisDataTypes object by its primary key (id)',
      operationId: 'chart_axisdatatypes_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartAxisDataTypesSchema) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'AxisDataTypes: Get by Id',
      tags: ['Charts/AxisDataTypes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(''),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/ChartData/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a ChartData object by its primary key (id)',
      operationId: 'chart_chartdata_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartChartDataSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'ChartData: Get by Id',
      tags: ['Charts/ChartData'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/ChartUpdate/:id',
    describeRoute({
      description:
        'Gets a ChartDataDTO object, usually used for downstream analytics and chart updates',
      operationId: 'charts_charts_chartupdate_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartChartDataDTOSchema) } },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Charts: Get Chart Data',
      tags: ['Charts'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(''),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Charts/ChartUpdate/:id',
    describeRoute({
      description: 'Simplifies chart update by allowing users to supply data via ChartDataDTO',
      operationId: 'charts_charts_chartupdate_put_id',
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Charts: Update Chart Data',
      tags: ['Charts'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The Chart Id'),
        ),
      }),
    ),
    validator('json', ChartChartDataDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/ChildObjects/:id',
    describeRoute({
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Chart and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
      operationId: 'charts_charts_childobjects_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ChildObjectsSchema)) } },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Forbidden',
        },
      },
      summary: 'Charts: Get Dependent Objects Tree',
      tags: ['Charts'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/ColumnCollections/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a ColumnCollections object by its primary key (id)',
      operationId: 'chart_columncollections_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartColumnCollectionsSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'ColumnCollections: Get by Id',
      tags: ['Charts/ColumnCollections'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/Columns/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a Columns object by its primary key (id)',
      operationId: 'chart_columns_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartColumnsSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Columns: Get by Id',
      tags: ['Charts/Columns'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/DataPoints/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a DataPoints object by its primary key (id)',
      operationId: 'chart_datapoints_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartDataPointsSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'DataPoints: Get by Id',
      tags: ['Charts/DataPoints'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/Details/:id',
    describeRoute({
      description: 'Returns object metadata and information about relative dependent objects ',
      operationId: 'charts_charts_details_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartChartsDetailsSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Charts: Get Details',
      tags: ['Charts'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/OpenOfficeXml/:id',
    describeRoute({
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Chart object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Chart objects.',
      operationId: 'charts_charts_openofficexml_get_id_updated',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OoxmlDTOSchema) } },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Charts: Get Underlying Xml',
      tags: ['Charts'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        updated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Charts/OpenOfficeXml/:id',
    describeRoute({
      description:
        'Directly eidt the underlying xml of a Chart object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Chart objects.',
      operationId: 'charts_charts_openofficexml_put_id',
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Charts: Modify Underlying Xml',
      tags: ['Charts'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', OoxmlDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/PlotType',
    describeRoute({
      description:
        'List Types: Use this method to retreive a list of possible options for the PlotType type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
      operationId: 'chart_plottype_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ChartPlotTypeSchema)) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'PlotType: List All Possible Types',
      tags: ['Charts/PlotType'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/PlotType/TypeId/:type_id',
    describeRoute({
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'chart_plottype_typeid_get_type_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartPlotTypeSchema) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'PlotType: Get By Type Id',
      tags: ['Charts/PlotType'],
    }),
    validator(
      'param',
      v.object({
        type_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/PlotType/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a PlotType object by its primary key (id)',
      operationId: 'chart_plottype_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartPlotTypeSchema) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'PlotType: Get by Id',
      tags: ['Charts/PlotType'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(''),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/RowCol',
    describeRoute({
      description:
        'List Types: Use this method to retreive a list of possible options for the RowCol type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
      operationId: 'chart_rowcol_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ChartRowColSchema)) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'RowCol: List All Possible Types',
      tags: ['Charts/RowCol'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/RowCol/TypeId/:type_id',
    describeRoute({
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'chart_rowcol_typeid_get_type_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartRowColSchema) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'RowCol: Get By Type Id',
      tags: ['Charts/RowCol'],
    }),
    validator(
      'param',
      v.object({
        type_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/RowCol/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a RowCol object by its primary key (id)',
      operationId: 'chart_rowcol_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartRowColSchema) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'RowCol: Get by Id',
      tags: ['Charts/RowCol'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(''),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/RowCollections/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a RowCollections object by its primary key (id)',
      operationId: 'chart_rowcollections_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartRowCollectionsSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'RowCollections: Get by Id',
      tags: ['Charts/RowCollections'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/RowNameFormatTypes',
    describeRoute({
      description:
        'List Types: Use this method to retreive a list of possible options for the RowNameFormatTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
      operationId: 'chart_rownameformattypes_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(ChartRowNameFormatTypesSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'RowNameFormatTypes: List All Possible Types',
      tags: ['Charts/RowNameFormatTypes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/RowNameFormatTypes/TypeId/:type_id',
    describeRoute({
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'chart_rownameformattypes_typeid_get_type_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartRowNameFormatTypesSchema) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'RowNameFormatTypes: Get By Type Id',
      tags: ['Charts/RowNameFormatTypes'],
    }),
    validator(
      'param',
      v.object({
        type_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/RowNameFormatTypes/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a RowNameFormatTypes object by its primary key (id)',
      operationId: 'chart_rownameformattypes_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartRowNameFormatTypesSchema) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'RowNameFormatTypes: Get by Id',
      tags: ['Charts/RowNameFormatTypes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(''),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/Rows/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Rows object by its primary key (id)',
      operationId: 'chart_rows_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartRowsSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Rows: Get by Id',
      tags: ['Charts/Rows'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/Svg/:id',
    describeRoute({
      description:
        'This endpoint is helpful for rending this Chart as an svg or image object that can then be rendered in a story, dashboard or website.',
      operationId: 'charts_charts_svg_get_id_use_cache',
      responses: {
        '200': {
          content: {
            'image/svg+xml': {
              schema: resolver(v.pipe(v.file(), v.description('The file byte stream.'))),
            },
          },
          description: 'Returns an svg formatted-image of this object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Charts: Get Svg file',
      tags: ['Charts'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        use_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Charts/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Charts object by its primary key (id)',
      operationId: 'charts_charts_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartChartsSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Charts: Get by Id',
      tags: ['Charts'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('An Id of the respository DTO elemennt'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
