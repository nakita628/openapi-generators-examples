import { Elysia, t } from 'elysia'
import {
  ChartAxesSchema,
  ChartAxesDetailsSchema,
  ChartAxisDataTypesSchema,
  ChartChartDataSchema,
  ChartChartDataDetailsSchema,
  ChartChartDataDTOSchema,
  ChartChartsSchema,
  ChartChartsDetailsSchema,
  ChartColumnCollectionsSchema,
  ChartColumnCollectionsDetailsSchema,
  ChartColumnsSchema,
  ChartColumnsDetailsSchema,
  ChartDataPointsSchema,
  ChartDataPointsDetailsSchema,
  ChartPlotTypeSchema,
  ChartRowColSchema,
  ChartRowCollectionsSchema,
  ChartRowCollectionsDetailsSchema,
  ChartRowNameFormatTypesSchema,
  ChartRowsSchema,
  ChartRowsDetailsSchema,
  ChildObjectsSchema,
  DocumentDetailsSchema,
  OoxmlDTOSchema,
  ProblemDetailsSchema,
  SharedColorTransformationAttributesDetailsSchema,
  SharedColorTransformationsDetailsSchema,
  SharedEffectAttributesDetailsSchema,
  SharedEffectsDetailsSchema,
  SharedFillMapDetailsSchema,
  SharedGradientFillsDetailsSchema,
  SharedGradientStopsDetailsSchema,
  SharedImageFillsDetailsSchema,
  SharedLinesDetailsSchema,
  SharedParagraphDetailsSchema,
  SharedPicturesDetailsSchema,
  SharedSolidFillsDetailsSchema,
  SharedTextDetailsSchema,
  SharedTextContainerDetailsSchema,
  SlideColorMapsDetailsSchema,
  SlideConnectorDetailsSchema,
  SlideGraphicsDetailsSchema,
  SlideGroupElementTypesDetailsSchema,
  SlideGroupElementsDetailsSchema,
  SlideGroupsDetailsSchema,
  SlideShapeTreesDetailsSchema,
  SlideShapesDetailsSchema,
  SlideSlideMastersDetailsSchema,
  SlideSlidesDetailsSchema,
  SlideSmartArtsDetailsSchema,
  TableBordersDetailsSchema,
  TableCellsDetailsSchema,
  TableColumnsDetailsSchema,
  TableRowsDetailsSchema,
  TableTablesDetailsSchema,
  ThemeBackgroundFillsDetailsSchema,
  ThemeColorsDetailsSchema,
  ThemeCustomColorsDetailsSchema,
  ThemeEffectMapDetailsSchema,
  ThemeFillsDetailsSchema,
  ThemeFontsDetailsSchema,
  ThemeLineMapDetailsSchema,
  ThemeThemesDetailsSchema,
} from '../../components/schemas'
import { ChartsModel } from './model'

export const charts = new Elysia()
  .model({
    ChartAxes: ChartAxesSchema,
    ChartAxesDetails: ChartAxesDetailsSchema,
    ChartAxisDataTypes: ChartAxisDataTypesSchema,
    ChartChartData: ChartChartDataSchema,
    ChartChartDataDetails: ChartChartDataDetailsSchema,
    ChartChartDataDTO: ChartChartDataDTOSchema,
    ChartCharts: ChartChartsSchema,
    ChartChartsDetails: ChartChartsDetailsSchema,
    ChartColumnCollections: ChartColumnCollectionsSchema,
    ChartColumnCollectionsDetails: ChartColumnCollectionsDetailsSchema,
    ChartColumns: ChartColumnsSchema,
    ChartColumnsDetails: ChartColumnsDetailsSchema,
    ChartDataPoints: ChartDataPointsSchema,
    ChartDataPointsDetails: ChartDataPointsDetailsSchema,
    ChartPlotType: ChartPlotTypeSchema,
    ChartRowCol: ChartRowColSchema,
    ChartRowCollections: ChartRowCollectionsSchema,
    ChartRowCollectionsDetails: ChartRowCollectionsDetailsSchema,
    ChartRowNameFormatTypes: ChartRowNameFormatTypesSchema,
    ChartRows: ChartRowsSchema,
    ChartRowsDetails: ChartRowsDetailsSchema,
    ChildObjects: ChildObjectsSchema,
    DocumentDetails: DocumentDetailsSchema,
    OoxmlDTO: OoxmlDTOSchema,
    ProblemDetails: ProblemDetailsSchema,
    SharedColorTransformationAttributesDetails: SharedColorTransformationAttributesDetailsSchema,
    SharedColorTransformationsDetails: SharedColorTransformationsDetailsSchema,
    SharedEffectAttributesDetails: SharedEffectAttributesDetailsSchema,
    SharedEffectsDetails: SharedEffectsDetailsSchema,
    SharedFillMapDetails: SharedFillMapDetailsSchema,
    SharedGradientFillsDetails: SharedGradientFillsDetailsSchema,
    SharedGradientStopsDetails: SharedGradientStopsDetailsSchema,
    SharedImageFillsDetails: SharedImageFillsDetailsSchema,
    SharedLinesDetails: SharedLinesDetailsSchema,
    SharedParagraphDetails: SharedParagraphDetailsSchema,
    SharedPicturesDetails: SharedPicturesDetailsSchema,
    SharedSolidFillsDetails: SharedSolidFillsDetailsSchema,
    SharedTextDetails: SharedTextDetailsSchema,
    SharedTextContainerDetails: SharedTextContainerDetailsSchema,
    SlideColorMapsDetails: SlideColorMapsDetailsSchema,
    SlideConnectorDetails: SlideConnectorDetailsSchema,
    SlideGraphicsDetails: SlideGraphicsDetailsSchema,
    SlideGroupElementTypesDetails: SlideGroupElementTypesDetailsSchema,
    SlideGroupElementsDetails: SlideGroupElementsDetailsSchema,
    SlideGroupsDetails: SlideGroupsDetailsSchema,
    SlideShapeTreesDetails: SlideShapeTreesDetailsSchema,
    SlideShapesDetails: SlideShapesDetailsSchema,
    SlideSlideMastersDetails: SlideSlideMastersDetailsSchema,
    SlideSlidesDetails: SlideSlidesDetailsSchema,
    SlideSmartArtsDetails: SlideSmartArtsDetailsSchema,
    TableBordersDetails: TableBordersDetailsSchema,
    TableCellsDetails: TableCellsDetailsSchema,
    TableColumnsDetails: TableColumnsDetailsSchema,
    TableRowsDetails: TableRowsDetailsSchema,
    TableTablesDetails: TableTablesDetailsSchema,
    ThemeBackgroundFillsDetails: ThemeBackgroundFillsDetailsSchema,
    ThemeColorsDetails: ThemeColorsDetailsSchema,
    ThemeCustomColorsDetails: ThemeCustomColorsDetailsSchema,
    ThemeEffectMapDetails: ThemeEffectMapDetailsSchema,
    ThemeFillsDetails: ThemeFillsDetailsSchema,
    ThemeFontsDetails: ThemeFontsDetailsSchema,
    ThemeLineMapDetails: ThemeLineMapDetailsSchema,
    ThemeThemesDetails: ThemeThemesDetailsSchema,
  })
  .get('/Charts/Axes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_axes_get_idParams,
    response: { 200: 'ChartAxes', 401: t.Void() },
    detail: {
      tags: ['Charts/Axes'],
      summary: 'Axes: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Axes object by its primary key (id)',
      operationId: 'chart_axes_get_id',
    },
  })
  .get('/Charts/AxisDataTypes', () => { throw new Error('Not implemented') }, {
    response: {
      200: ChartsModel.chart_axisdatatypes_getResponse200,
      400: 'ProblemDetails',
      401: t.Void(),
    },
    detail: {
      tags: ['Charts/AxisDataTypes'],
      summary: 'AxisDataTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the AxisDataTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
      operationId: 'chart_axisdatatypes_get',
    },
  })
  .get('/Charts/AxisDataTypes/TypeId/:type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_axisdatatypes_typeid_get_type_idParams,
    response: { 200: 'ChartAxisDataTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Charts/AxisDataTypes'],
      summary: 'AxisDataTypes: Get By Type Id',
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'chart_axisdatatypes_typeid_get_type_id',
    },
  })
  .get('/Charts/AxisDataTypes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_axisdatatypes_get_idParams,
    response: { 200: 'ChartAxisDataTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Charts/AxisDataTypes'],
      summary: 'AxisDataTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a AxisDataTypes object by its primary key (id)',
      operationId: 'chart_axisdatatypes_get_id',
    },
  })
  .get('/Charts/ChartData/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_chartdata_get_idParams,
    response: { 200: 'ChartChartData', 401: t.Void() },
    detail: {
      tags: ['Charts/ChartData'],
      summary: 'ChartData: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a ChartData object by its primary key (id)',
      operationId: 'chart_chartdata_get_id',
    },
  })
  .get('/Charts/ChartUpdate/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.charts_charts_chartupdate_get_idParams,
    response: { 200: 'ChartChartDataDTO', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Charts'],
      summary: 'Charts: Get Chart Data',
      description:
        'Gets a ChartDataDTO object, usually used for downstream analytics and chart updates',
      operationId: 'charts_charts_chartupdate_get_id',
    },
  })
  .put('/Charts/ChartUpdate/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.charts_charts_chartupdate_put_idParams,
    body: 'ChartChartDataDTO',
    response: { 200: t.Void(), 400: 'ProblemDetails' },
    detail: {
      tags: ['Charts'],
      summary: 'Charts: Update Chart Data',
      description: 'Simplifies chart update by allowing users to supply data via ChartDataDTO',
      operationId: 'charts_charts_chartupdate_put_id',
    },
  })
  .get('/Charts/ChildObjects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.charts_charts_childobjects_get_idParams,
    response: {
      200: ChartsModel.charts_charts_childobjects_get_idResponse200,
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
    },
    detail: {
      tags: ['Charts'],
      summary: 'Charts: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Chart and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
      operationId: 'charts_charts_childobjects_get_id',
    },
  })
  .get('/Charts/ColumnCollections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_columncollections_get_idParams,
    response: { 200: 'ChartColumnCollections', 401: t.Void() },
    detail: {
      tags: ['Charts/ColumnCollections'],
      summary: 'ColumnCollections: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a ColumnCollections object by its primary key (id)',
      operationId: 'chart_columncollections_get_id',
    },
  })
  .get('/Charts/Columns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_columns_get_idParams,
    response: { 200: 'ChartColumns', 401: t.Void() },
    detail: {
      tags: ['Charts/Columns'],
      summary: 'Columns: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Columns object by its primary key (id)',
      operationId: 'chart_columns_get_id',
    },
  })
  .get('/Charts/DataPoints/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_datapoints_get_idParams,
    response: { 200: 'ChartDataPoints', 401: t.Void() },
    detail: {
      tags: ['Charts/DataPoints'],
      summary: 'DataPoints: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a DataPoints object by its primary key (id)',
      operationId: 'chart_datapoints_get_id',
    },
  })
  .get('/Charts/Details/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.charts_charts_details_get_idParams,
    response: { 200: 'ChartChartsDetails', 401: t.Void() },
    detail: {
      tags: ['Charts'],
      summary: 'Charts: Get Details',
      description: 'Returns object metadata and information about relative dependent objects ',
      operationId: 'charts_charts_details_get_id',
    },
  })
  .get('/Charts/OpenOfficeXml/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.charts_charts_openofficexml_get_id_updatedParams,
    query: ChartsModel.charts_charts_openofficexml_get_id_updatedQuery,
    response: { 200: 'OoxmlDTO', 400: 'ProblemDetails' },
    detail: {
      tags: ['Charts'],
      summary: 'Charts: Get Underlying Xml',
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Chart object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Chart objects.',
      operationId: 'charts_charts_openofficexml_get_id_updated',
    },
  })
  .put('/Charts/OpenOfficeXml/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.charts_charts_openofficexml_put_idParams,
    body: 'OoxmlDTO',
    response: { 200: t.Void(), 400: 'ProblemDetails' },
    detail: {
      tags: ['Charts'],
      summary: 'Charts: Modify Underlying Xml',
      description:
        'Directly eidt the underlying xml of a Chart object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Chart objects.',
      operationId: 'charts_charts_openofficexml_put_id',
    },
  })
  .get('/Charts/PlotType', () => { throw new Error('Not implemented') }, {
    response: {
      200: ChartsModel.chart_plottype_getResponse200,
      400: 'ProblemDetails',
      401: t.Void(),
    },
    detail: {
      tags: ['Charts/PlotType'],
      summary: 'PlotType: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the PlotType type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
      operationId: 'chart_plottype_get',
    },
  })
  .get('/Charts/PlotType/TypeId/:type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_plottype_typeid_get_type_idParams,
    response: { 200: 'ChartPlotType', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Charts/PlotType'],
      summary: 'PlotType: Get By Type Id',
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'chart_plottype_typeid_get_type_id',
    },
  })
  .get('/Charts/PlotType/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_plottype_get_idParams,
    response: { 200: 'ChartPlotType', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Charts/PlotType'],
      summary: 'PlotType: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a PlotType object by its primary key (id)',
      operationId: 'chart_plottype_get_id',
    },
  })
  .get('/Charts/RowCol', () => { throw new Error('Not implemented') }, {
    response: {
      200: ChartsModel.chart_rowcol_getResponse200,
      400: 'ProblemDetails',
      401: t.Void(),
    },
    detail: {
      tags: ['Charts/RowCol'],
      summary: 'RowCol: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the RowCol type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
      operationId: 'chart_rowcol_get',
    },
  })
  .get('/Charts/RowCol/TypeId/:type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_rowcol_typeid_get_type_idParams,
    response: { 200: 'ChartRowCol', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Charts/RowCol'],
      summary: 'RowCol: Get By Type Id',
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'chart_rowcol_typeid_get_type_id',
    },
  })
  .get('/Charts/RowCol/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_rowcol_get_idParams,
    response: { 200: 'ChartRowCol', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Charts/RowCol'],
      summary: 'RowCol: Get by Id',
      description: 'Get by Id: Use this method to retrieve a RowCol object by its primary key (id)',
      operationId: 'chart_rowcol_get_id',
    },
  })
  .get('/Charts/RowCollections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_rowcollections_get_idParams,
    response: { 200: 'ChartRowCollections', 401: t.Void() },
    detail: {
      tags: ['Charts/RowCollections'],
      summary: 'RowCollections: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a RowCollections object by its primary key (id)',
      operationId: 'chart_rowcollections_get_id',
    },
  })
  .get('/Charts/RowNameFormatTypes', () => { throw new Error('Not implemented') }, {
    response: {
      200: ChartsModel.chart_rownameformattypes_getResponse200,
      400: 'ProblemDetails',
      401: t.Void(),
    },
    detail: {
      tags: ['Charts/RowNameFormatTypes'],
      summary: 'RowNameFormatTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the RowNameFormatTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Chart object space.',
      operationId: 'chart_rownameformattypes_get',
    },
  })
  .get('/Charts/RowNameFormatTypes/TypeId/:type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_rownameformattypes_typeid_get_type_idParams,
    response: { 200: 'ChartRowNameFormatTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Charts/RowNameFormatTypes'],
      summary: 'RowNameFormatTypes: Get By Type Id',
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'chart_rownameformattypes_typeid_get_type_id',
    },
  })
  .get('/Charts/RowNameFormatTypes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_rownameformattypes_get_idParams,
    response: { 200: 'ChartRowNameFormatTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Charts/RowNameFormatTypes'],
      summary: 'RowNameFormatTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a RowNameFormatTypes object by its primary key (id)',
      operationId: 'chart_rownameformattypes_get_id',
    },
  })
  .get('/Charts/Rows/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.chart_rows_get_idParams,
    response: { 200: 'ChartRows', 401: t.Void() },
    detail: {
      tags: ['Charts/Rows'],
      summary: 'Rows: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Rows object by its primary key (id)',
      operationId: 'chart_rows_get_id',
    },
  })
  .get('/Charts/Svg/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.charts_charts_svg_get_id_use_cacheParams,
    query: ChartsModel.charts_charts_svg_get_id_use_cacheQuery,
    response: { 200: t.Void(), 400: 'ProblemDetails' },
    detail: {
      tags: ['Charts'],
      summary: 'Charts: Get Svg file',
      description:
        'This endpoint is helpful for rending this Chart as an svg or image object that can then be rendered in a story, dashboard or website.',
      operationId: 'charts_charts_svg_get_id_use_cache',
    },
  })
  .get('/Charts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartsModel.charts_charts_get_idParams,
    response: { 200: 'ChartCharts', 401: t.Void() },
    detail: {
      tags: ['Charts'],
      summary: 'Charts: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Charts object by its primary key (id)',
      operationId: 'charts_charts_get_id',
    },
  })
