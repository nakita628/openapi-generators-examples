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
  TableBordersDetailsSchema,
  TableCellsDetailsSchema,
  TableColumnsDetailsSchema,
  TableRowsDetailsSchema,
  TableTablesDetailsSchema,
  ThemeBackgroundFillsSchema,
  ThemeBackgroundFillsDetailsSchema,
  ThemeColorsSchema,
  ThemeColorsDetailsSchema,
  ThemeCustomColorsSchema,
  ThemeCustomColorsDetailsSchema,
  ThemeEffectMapSchema,
  ThemeEffectMapDetailsSchema,
  ThemeFillsSchema,
  ThemeFillsDetailsSchema,
  ThemeFontsSchema,
  ThemeFontsDetailsSchema,
  ThemeIntensitySchema,
  ThemeLineMapSchema,
  ThemeLineMapDetailsSchema,
  ThemeThemesSchema,
  ThemeThemesDetailsSchema,
} from '../../components/schemas'
import { ThemesModel } from './model'

export const themes = new Elysia()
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
    TableBordersDetails: TableBordersDetailsSchema,
    TableCellsDetails: TableCellsDetailsSchema,
    TableColumnsDetails: TableColumnsDetailsSchema,
    TableRowsDetails: TableRowsDetailsSchema,
    TableTablesDetails: TableTablesDetailsSchema,
    ThemeBackgroundFills: ThemeBackgroundFillsSchema,
    ThemeBackgroundFillsDetails: ThemeBackgroundFillsDetailsSchema,
    ThemeColors: ThemeColorsSchema,
    ThemeColorsDetails: ThemeColorsDetailsSchema,
    ThemeCustomColors: ThemeCustomColorsSchema,
    ThemeCustomColorsDetails: ThemeCustomColorsDetailsSchema,
    ThemeEffectMap: ThemeEffectMapSchema,
    ThemeEffectMapDetails: ThemeEffectMapDetailsSchema,
    ThemeFills: ThemeFillsSchema,
    ThemeFillsDetails: ThemeFillsDetailsSchema,
    ThemeFonts: ThemeFontsSchema,
    ThemeFontsDetails: ThemeFontsDetailsSchema,
    ThemeIntensity: ThemeIntensitySchema,
    ThemeLineMap: ThemeLineMapSchema,
    ThemeLineMapDetails: ThemeLineMapDetailsSchema,
    ThemeThemes: ThemeThemesSchema,
    ThemeThemesDetails: ThemeThemesDetailsSchema,
  })
  .get('/Themes/BackgroundFills/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.themes_backgroundfills_get_idParams,
    response: { 200: 'ThemeBackgroundFills', 401: t.Void() },
    detail: {
      tags: ['Themes/BackgroundFills'],
      summary: 'BackgroundFills: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a BackgroundFills object by its primary key (id)',
      operationId: 'themes_backgroundfills_get_id',
    },
  })
  .get('/Themes/ChildObjects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.theme_themes_childobjects_get_idParams,
    response: {
      200: ThemesModel.theme_themes_childobjects_get_idResponse200,
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
    },
    detail: {
      tags: ['Themes'],
      summary: 'Theme: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Theme and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
      operationId: 'theme_themes_childobjects_get_id',
    },
  })
  .get('/Themes/Colors/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.themes_colors_get_idParams,
    response: { 200: 'ThemeColors', 401: t.Void() },
    detail: {
      tags: ['Themes/Colors'],
      summary: 'Colors: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Colors object by its primary key (id)',
      operationId: 'themes_colors_get_id',
    },
  })
  .get('/Themes/CustomColors/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.themes_customcolors_get_idParams,
    response: { 200: 'ThemeCustomColors', 401: t.Void() },
    detail: {
      tags: ['Themes/CustomColors'],
      summary: 'CustomColors: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a CustomColors object by its primary key (id)',
      operationId: 'themes_customcolors_get_id',
    },
  })
  .get('/Themes/Details/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.theme_themes_details_get_idParams,
    response: { 200: 'ThemeThemesDetails', 401: t.Void() },
    detail: {
      tags: ['Themes'],
      summary: 'Theme: Get Details',
      description: 'Returns object metadata and information about relative dependent objects ',
      operationId: 'theme_themes_details_get_id',
    },
  })
  .get('/Themes/EffectMap/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.themes_effectmap_get_idParams,
    response: { 200: 'ThemeEffectMap', 401: t.Void() },
    detail: {
      tags: ['Themes/EffectMap'],
      summary: 'EffectMap: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a EffectMap object by its primary key (id)',
      operationId: 'themes_effectmap_get_id',
    },
  })
  .get('/Themes/Fills/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.themes_fills_get_idParams,
    response: { 200: 'ThemeFills', 401: t.Void() },
    detail: {
      tags: ['Themes/Fills'],
      summary: 'Fills: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Fills object by its primary key (id)',
      operationId: 'themes_fills_get_id',
    },
  })
  .get('/Themes/Fonts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.themes_fonts_get_idParams,
    response: { 200: 'ThemeFonts', 401: t.Void() },
    detail: {
      tags: ['Themes/Fonts'],
      summary: 'Fonts: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Fonts object by its primary key (id)',
      operationId: 'themes_fonts_get_id',
    },
  })
  .get('/Themes/Intensity', () => { throw new Error('Not implemented') }, {
    response: {
      200: ThemesModel.themes_intensity_getResponse200,
      400: 'ProblemDetails',
      401: t.Void(),
    },
    detail: {
      tags: ['Themes/Intensity'],
      summary: 'Intensity: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the Intensity type. Use the Id from oneof the returned elements on to make changes to elements in the Themes object space.',
      operationId: 'themes_intensity_get',
    },
  })
  .get('/Themes/Intensity/TypeId/:type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.themes_intensity_typeid_get_type_idParams,
    response: { 200: 'ThemeIntensity', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Themes/Intensity'],
      summary: 'Intensity: Get By Type Id',
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'themes_intensity_typeid_get_type_id',
    },
  })
  .get('/Themes/Intensity/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.themes_intensity_get_idParams,
    response: { 200: 'ThemeIntensity', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Themes/Intensity'],
      summary: 'Intensity: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Intensity object by its primary key (id)',
      operationId: 'themes_intensity_get_id',
    },
  })
  .get('/Themes/LineMap/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.themes_linemap_get_idParams,
    response: { 200: 'ThemeLineMap', 401: t.Void() },
    detail: {
      tags: ['Themes/LineMap'],
      summary: 'LineMap: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a LineMap object by its primary key (id)',
      operationId: 'themes_linemap_get_id',
    },
  })
  .get('/Themes/OpenOfficeXml/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.theme_themes_openofficexml_get_id_updatedParams,
    query: ThemesModel.theme_themes_openofficexml_get_id_updatedQuery,
    response: { 200: 'OoxmlDTO', 400: 'ProblemDetails' },
    detail: {
      tags: ['Themes'],
      summary: 'Theme: Get Underlying Xml',
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Theme object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Theme objects.',
      operationId: 'theme_themes_openofficexml_get_id_updated',
    },
  })
  .put('/Themes/OpenOfficeXml/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.theme_themes_openofficexml_put_idParams,
    body: 'OoxmlDTO',
    response: { 200: t.Void(), 400: 'ProblemDetails' },
    detail: {
      tags: ['Themes'],
      summary: 'Theme: Modify Underlying Xml',
      description:
        'Directly eidt the underlying xml of a Theme object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Theme objects.',
      operationId: 'theme_themes_openofficexml_put_id',
    },
  })
  .get('/Themes/Svg/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.theme_themes_svg_get_id_use_cacheParams,
    query: ThemesModel.theme_themes_svg_get_id_use_cacheQuery,
    response: { 200: t.Void(), 400: 'ProblemDetails' },
    detail: {
      tags: ['Themes'],
      summary: 'Theme: Get Svg file',
      description:
        'This endpoint is helpful for rending this Theme as an svg or image object that can then be rendered in a story, dashboard or website.',
      operationId: 'theme_themes_svg_get_id_use_cache',
    },
  })
  .get('/Themes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.theme_themes_get_idParams,
    response: { 200: 'ThemeThemes', 401: t.Void() },
    detail: {
      tags: ['Themes'],
      summary: 'Themes: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Themes object by its primary key (id)',
      operationId: 'theme_themes_get_id',
    },
  })
