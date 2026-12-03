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
  SlideColorMapsSchema,
  SlideColorMapsDetailsSchema,
  SlideConnectorDetailsSchema,
  SlideGraphicTypesSchema,
  SlideGraphicsSchema,
  SlideGraphicsDetailsSchema,
  SlideGroupElementTypesSchema,
  SlideGroupElementTypesDetailsSchema,
  SlideGroupElementsSchema,
  SlideGroupElementsDetailsSchema,
  SlideGroupsDetailsSchema,
  SlideShapeTreesDetailsSchema,
  SlideShapesDetailsSchema,
  SlideSlideMastersSchema,
  SlideSlideMastersDetailsSchema,
  SlideSlidesSchema,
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
import { SlidesModel } from './model'

export const slides = new Elysia()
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
    SlideColorMaps: SlideColorMapsSchema,
    SlideColorMapsDetails: SlideColorMapsDetailsSchema,
    SlideConnectorDetails: SlideConnectorDetailsSchema,
    SlideGraphicTypes: SlideGraphicTypesSchema,
    SlideGraphics: SlideGraphicsSchema,
    SlideGraphicsDetails: SlideGraphicsDetailsSchema,
    SlideGroupElementTypes: SlideGroupElementTypesSchema,
    SlideGroupElementTypesDetails: SlideGroupElementTypesDetailsSchema,
    SlideGroupElements: SlideGroupElementsSchema,
    SlideGroupElementsDetails: SlideGroupElementsDetailsSchema,
    SlideGroupsDetails: SlideGroupsDetailsSchema,
    SlideShapeTreesDetails: SlideShapeTreesDetailsSchema,
    SlideShapesDetails: SlideShapesDetailsSchema,
    SlideSlideMasters: SlideSlideMastersSchema,
    SlideSlideMastersDetails: SlideSlideMastersDetailsSchema,
    SlideSlides: SlideSlidesSchema,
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
  .get('/Slides/ChildObjects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SlidesModel.slides_slides_childobjects_get_idParams,
    response: {
      200: SlidesModel.slides_slides_childobjects_get_idResponse200,
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
    },
    detail: {
      tags: ['Slides'],
      summary: 'Slides: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Slide and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
      operationId: 'slides_slides_childobjects_get_id',
    },
  })
  .get('/Slides/ColorMaps/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SlidesModel.slides_colormaps_get_idParams,
    response: { 200: 'SlideColorMaps', 401: t.Void() },
    detail: {
      tags: ['Slides/ColorMaps'],
      summary: 'ColorMaps: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a ColorMaps object by its primary key (id)',
      operationId: 'slides_colormaps_get_id',
    },
  })
  .get('/Slides/Details/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SlidesModel.slides_slides_details_get_idParams,
    response: { 200: 'SlideSlidesDetails', 401: t.Void() },
    detail: {
      tags: ['Slides'],
      summary: 'Slides: Get Details',
      description: 'Returns object metadata and information about relative dependent objects ',
      operationId: 'slides_slides_details_get_id',
    },
  })
  .get('/Slides/GraphicTypes', () => { throw new Error('Not implemented') }, {
    response: {
      200: SlidesModel.slides_graphictypes_getResponse200,
      400: 'ProblemDetails',
      401: t.Void(),
    },
    detail: {
      tags: ['Slides/GraphicTypes'],
      summary: 'GraphicTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the GraphicTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Slides object space.',
      operationId: 'slides_graphictypes_get',
    },
  })
  .get('/Slides/GraphicTypes/TypeId/:type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SlidesModel.slides_graphictypes_typeid_get_type_idParams,
    response: { 200: 'SlideGraphicTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Slides/GraphicTypes'],
      summary: 'GraphicTypes: Get By Type Id',
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'slides_graphictypes_typeid_get_type_id',
    },
  })
  .get('/Slides/GraphicTypes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SlidesModel.slides_graphictypes_get_idParams,
    response: { 200: 'SlideGraphicTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Slides/GraphicTypes'],
      summary: 'GraphicTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a GraphicTypes object by its primary key (id)',
      operationId: 'slides_graphictypes_get_id',
    },
  })
  .get('/Slides/Graphics/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SlidesModel.slides_graphics_get_idParams,
    response: { 200: 'SlideGraphics', 401: t.Void() },
    detail: {
      tags: ['Slides/Graphics'],
      summary: 'Graphics: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Graphics object by its primary key (id)',
      operationId: 'slides_graphics_get_id',
    },
  })
  .get('/Slides/GroupElementTypes', () => { throw new Error('Not implemented') }, {
    response: {
      200: SlidesModel.slides_groupelementtypes_getResponse200,
      400: 'ProblemDetails',
      401: t.Void(),
    },
    detail: {
      tags: ['Slides/GroupElementTypes'],
      summary: 'GroupElementTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the GroupElementTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Slides object space.',
      operationId: 'slides_groupelementtypes_get',
    },
  })
  .get('/Slides/GroupElementTypes/TypeId/:type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SlidesModel.slides_groupelementtypes_typeid_get_type_idParams,
    response: { 200: 'SlideGroupElementTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Slides/GroupElementTypes'],
      summary: 'GroupElementTypes: Get By Type Id',
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'slides_groupelementtypes_typeid_get_type_id',
    },
  })
  .get('/Slides/GroupElementTypes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SlidesModel.slides_groupelementtypes_get_idParams,
    response: { 200: 'SlideGroupElementTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Slides/GroupElementTypes'],
      summary: 'GroupElementTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a GroupElementTypes object by its primary key (id)',
      operationId: 'slides_groupelementtypes_get_id',
    },
  })
  .get('/Slides/GroupElements/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SlidesModel.slides_groupelements_get_idParams,
    response: { 200: 'SlideGroupElements', 401: t.Void() },
    detail: {
      tags: ['Slides/GroupElements'],
      summary: 'GroupElements: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a GroupElements object by its primary key (id)',
      operationId: 'slides_groupelements_get_id',
    },
  })
  .get('/Slides/OpenOfficeXml/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SlidesModel.slides_slides_openofficexml_get_id_updatedParams,
    query: SlidesModel.slides_slides_openofficexml_get_id_updatedQuery,
    response: { 200: 'OoxmlDTO', 400: 'ProblemDetails' },
    detail: {
      tags: ['Slides'],
      summary: 'Slides: Get Underlying Xml',
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Slide object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Slide objects.',
      operationId: 'slides_slides_openofficexml_get_id_updated',
    },
  })
  .put('/Slides/OpenOfficeXml/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SlidesModel.slides_slides_openofficexml_put_idParams,
    body: 'OoxmlDTO',
    response: { 200: t.Void(), 400: 'ProblemDetails' },
    detail: {
      tags: ['Slides'],
      summary: 'Slides: Modify Underlying Xml',
      description:
        'Directly eidt the underlying xml of a Slide object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Slide objects.',
      operationId: 'slides_slides_openofficexml_put_id',
    },
  })
  .get('/Slides/SlideMasters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SlidesModel.slides_slidemasters_get_idParams,
    response: { 200: 'SlideSlideMasters', 401: t.Void() },
    detail: {
      tags: ['Slides/SlideMasters'],
      summary: 'SlideMasters: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a SlideMasters object by its primary key (id)',
      operationId: 'slides_slidemasters_get_id',
    },
  })
  .get('/Slides/Svg/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SlidesModel.slides_slides_svg_get_id_use_cacheParams,
    query: SlidesModel.slides_slides_svg_get_id_use_cacheQuery,
    response: { 200: t.Void(), 400: 'ProblemDetails' },
    detail: {
      tags: ['Slides'],
      summary: 'Slides: Get Svg file',
      description:
        'This endpoint is helpful for rending this Slide as an svg or image object that can then be rendered in a story, dashboard or website.',
      operationId: 'slides_slides_svg_get_id_use_cache',
    },
  })
  .get('/Slides/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SlidesModel.slides_slides_get_idParams,
    response: { 200: 'SlideSlides', 401: t.Void() },
    detail: {
      tags: ['Slides'],
      summary: 'Slides: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Slides object by its primary key (id)',
      operationId: 'slides_slides_get_id',
    },
  })
