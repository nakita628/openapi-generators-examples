import { Elysia, t } from 'elysia'
import {
  ChartAxesDetailsSchema,
  ChartChartDataDetailsSchema,
  ChartChartsDetailsSchema,
  ChartColumnCollectionsDetailsSchema,
  ChartColumnsDetailsSchema,
  ChartDataPointsDetailsSchema,
  ChartRowCollectionsDetailsSchema,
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
  TableBordersSchema,
  TableBordersDetailsSchema,
  TableCellsSchema,
  TableCellsDetailsSchema,
  TableColumnsSchema,
  TableColumnsDetailsSchema,
  TableRowsSchema,
  TableRowsDetailsSchema,
  TableTableDataDTOSchema,
  TableTablesSchema,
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
import { TablesModel } from './model'

export const tables = new Elysia()
  .model({
    ChartAxesDetails: ChartAxesDetailsSchema,
    ChartChartDataDetails: ChartChartDataDetailsSchema,
    ChartChartsDetails: ChartChartsDetailsSchema,
    ChartColumnCollectionsDetails: ChartColumnCollectionsDetailsSchema,
    ChartColumnsDetails: ChartColumnsDetailsSchema,
    ChartDataPointsDetails: ChartDataPointsDetailsSchema,
    ChartRowCollectionsDetails: ChartRowCollectionsDetailsSchema,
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
    TableBorders: TableBordersSchema,
    TableBordersDetails: TableBordersDetailsSchema,
    TableCells: TableCellsSchema,
    TableCellsDetails: TableCellsDetailsSchema,
    TableColumns: TableColumnsSchema,
    TableColumnsDetails: TableColumnsDetailsSchema,
    TableRows: TableRowsSchema,
    TableRowsDetails: TableRowsDetailsSchema,
    TableTableDataDTO: TableTableDataDTOSchema,
    TableTables: TableTablesSchema,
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
  .get('/Tables/Borders/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tables_borders_get_idParams,
    response: { 200: 'TableBorders', 401: t.Void() },
    detail: {
      tags: ['Tables/Borders'],
      summary: 'Borders: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Borders object by its primary key (id)',
      operationId: 'tables_borders_get_id',
    },
  })
  .get('/Tables/Cells/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tables_cells_get_idParams,
    response: { 200: 'TableCells', 401: t.Void() },
    detail: {
      tags: ['Tables/Cells'],
      summary: 'Cells: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Cells object by its primary key (id)',
      operationId: 'tables_cells_get_id',
    },
  })
  .get('/Tables/ChildObjects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tables_tables_childobjects_get_idParams,
    response: {
      200: TablesModel.tables_tables_childobjects_get_idResponse200,
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
    },
    detail: {
      tags: ['Tables'],
      summary: 'Tables: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Table and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
      operationId: 'tables_tables_childobjects_get_id',
    },
  })
  .get('/Tables/Columns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tables_columns_get_idParams,
    response: { 200: 'TableColumns', 401: t.Void() },
    detail: {
      tags: ['Tables/Columns'],
      summary: 'Columns: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Columns object by its primary key (id)',
      operationId: 'tables_columns_get_id',
    },
  })
  .get('/Tables/Details/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tables_tables_details_get_idParams,
    response: { 200: 'TableTablesDetails', 401: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Tables: Get Details',
      description: 'Returns object metadata and information about relative dependent objects ',
      operationId: 'tables_tables_details_get_id',
    },
  })
  .get('/Tables/OpenOfficeXml/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tables_tables_openofficexml_get_id_updatedParams,
    query: TablesModel.tables_tables_openofficexml_get_id_updatedQuery,
    response: { 200: 'OoxmlDTO', 400: 'ProblemDetails' },
    detail: {
      tags: ['Tables'],
      summary: 'Tables: Get Underlying Xml',
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Table object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Table objects.',
      operationId: 'tables_tables_openofficexml_get_id_updated',
    },
  })
  .put('/Tables/OpenOfficeXml/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tables_tables_openofficexml_put_idParams,
    body: 'OoxmlDTO',
    response: { 200: t.Void(), 400: 'ProblemDetails' },
    detail: {
      tags: ['Tables'],
      summary: 'Tables: Modify Underlying Xml',
      description:
        'Directly eidt the underlying xml of a Table object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Table objects.',
      operationId: 'tables_tables_openofficexml_put_id',
    },
  })
  .get('/Tables/Rows/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tables_rows_get_idParams,
    response: { 200: 'TableRows', 401: t.Void() },
    detail: {
      tags: ['Tables/Rows'],
      summary: 'Rows: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Rows object by its primary key (id)',
      operationId: 'tables_rows_get_id',
    },
  })
  .get('/Tables/Svg/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tables_tables_svg_get_id_use_cacheParams,
    query: TablesModel.tables_tables_svg_get_id_use_cacheQuery,
    response: { 200: t.Void(), 400: 'ProblemDetails' },
    detail: {
      tags: ['Tables'],
      summary: 'Tables: Get Svg file',
      description:
        'This endpoint is helpful for rending this Table as an svg or image object that can then be rendered in a story, dashboard or website.',
      operationId: 'tables_tables_svg_get_id_use_cache',
    },
  })
  .get('/Tables/TableUpdate/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tables_tables_tableupdate_get_idParams,
    response: { 200: 'TableTableDataDTO', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Table: Get Table Data',
      description:
        'Gets a TabletDataDTO object, usually used for downstream updates to table content',
      operationId: 'tables_tables_tableupdate_get_id',
    },
  })
  .put('/Tables/TableUpdate/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tables_tables_tableupdate_put_idParams,
    body: 'TableTableDataDTO',
    response: { 200: t.Void(), 400: 'ProblemDetails' },
    detail: {
      tags: ['Tables'],
      summary: 'Tables: Update Table Data',
      description:
        'Simplifies table update by allowing users to supply strings to table cells  via TableDataDTO',
      operationId: 'tables_tables_tableupdate_put_id',
    },
  })
  .get('/Tables/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tables_tables_get_idParams,
    response: { 200: 'TableTables', 401: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Tables: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Tables object by its primary key (id)',
      operationId: 'tables_tables_get_id',
    },
  })
