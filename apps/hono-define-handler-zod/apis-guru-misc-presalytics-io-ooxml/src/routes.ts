import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ChartAxesSchema = z.object({
  axisDataTypeId: z.int32().exactOptional(),
  chartsId: z.uuid().exactOptional(),
  id: z.uuid().exactOptional(),
  ooxmlId: z.int32().exactOptional(),
})

export type ChartAxes = z.infer<typeof ChartAxesSchema>

export const SlideGroupElementTypesDetailsSchema = z.object({
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SlideGroupElementTypesDetails = z.infer<typeof SlideGroupElementTypesDetailsSchema>

type ChartAxesDetailsType = {
  axisDataTypeId?: number
  chart?: z.infer<typeof ChartChartsDetailsSchema>
  chartsId?: string
  dateCreated?: string
  dateModified?: string
  id?: string
  ooxmlId?: number
  titleTextContainer?: z.infer<typeof SharedTextContainerDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const ChartAxesDetailsSchema: z.ZodType<ChartAxesDetailsType> = z.object({
  axisDataTypeId: z.int32().exactOptional(),
  chart: z.lazy(() => ChartChartsDetailsSchema).exactOptional(),
  chartsId: z.uuid().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.uuid().exactOptional(),
  ooxmlId: z.int32().exactOptional(),
  titleTextContainer: z.lazy(() => SharedTextContainerDetailsSchema).exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type ChartAxesDetails = z.infer<typeof ChartAxesDetailsSchema>

type ChartChartsDetailsType = {
  axes?: z.infer<typeof ChartAxesDetailsSchema>[] | null
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  chartData?: z.infer<typeof ChartChartDataDetailsSchema>
  dateCreated?: string
  dateModified?: string
  id?: string
  name?: string | null
  packageUri?: string | null
  parentGraphic?: z.infer<typeof SlideGraphicsDetailsSchema>
  parentGraphicId?: string | null
  svgBlobUrl?: string | null
  titleTextContainer?: z.infer<typeof SharedTextContainerDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const ChartChartsDetailsSchema: z.ZodType<ChartChartsDetailsType> = z.object({
  axes: z
    .array(z.lazy(() => ChartAxesDetailsSchema))
    .nullable()
    .exactOptional(),
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  chartData: z.lazy(() => ChartChartDataDetailsSchema).exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  parentGraphic: z.lazy(() => SlideGraphicsDetailsSchema).exactOptional(),
  parentGraphicId: z.uuid().nullable().exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
  titleTextContainer: z.lazy(() => SharedTextContainerDetailsSchema).exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type ChartChartsDetails = z.infer<typeof ChartChartsDetailsSchema>

type ChartChartDataDetailsType = {
  chart?: z.infer<typeof ChartChartsDetailsSchema>
  chartId?: string | null
  columnCollection?: z.infer<typeof ChartColumnCollectionsDetailsSchema>
  dataPoints?: z.infer<typeof ChartDataPointsDetailsSchema>[] | null
  dateCreated?: string
  dateModified?: string
  id?: string
  rowCollection?: z.infer<typeof ChartRowCollectionsDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const ChartChartDataDetailsSchema: z.ZodType<ChartChartDataDetailsType> = z.object({
  chart: z.lazy(() => ChartChartsDetailsSchema).exactOptional(),
  chartId: z.uuid().nullable().exactOptional(),
  columnCollection: z.lazy(() => ChartColumnCollectionsDetailsSchema).exactOptional(),
  dataPoints: z
    .array(z.lazy(() => ChartDataPointsDetailsSchema))
    .nullable()
    .exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.uuid().exactOptional(),
  rowCollection: z.lazy(() => ChartRowCollectionsDetailsSchema).exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type ChartChartDataDetails = z.infer<typeof ChartChartDataDetailsSchema>

type ChartColumnCollectionsDetailsType = {
  chartData?: z.infer<typeof ChartChartDataDetailsSchema>
  chartDataId?: string | null
  columns?: z.infer<typeof ChartColumnsDetailsSchema>[] | null
  dateCreated?: string
  dateModified?: string
  id?: string
  userCreated?: string
  userModified?: string
}

export const ChartColumnCollectionsDetailsSchema: z.ZodType<ChartColumnCollectionsDetailsType> =
  z.object({
    chartData: z.lazy(() => ChartChartDataDetailsSchema).exactOptional(),
    chartDataId: z.uuid().nullable().exactOptional(),
    columns: z
      .array(z.lazy(() => ChartColumnsDetailsSchema))
      .nullable()
      .exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
    dateModified: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.uuid().exactOptional(),
    userCreated: z.uuid().exactOptional(),
    userModified: z.uuid().exactOptional(),
  })

export type ChartColumnCollectionsDetails = z.infer<typeof ChartColumnCollectionsDetailsSchema>

type ChartColumnsDetailsType = {
  axis?: z.infer<typeof ChartAxesDetailsSchema>
  axisId?: string | null
  columnCollection?: z.infer<typeof ChartColumnCollectionsDetailsSchema>
  columnCollectionId?: string | null
  dateCreated?: string
  dateModified?: string
  id?: string
  index?: number
  name?: string | null
  userCreated?: string
  userModified?: string
}

export const ChartColumnsDetailsSchema: z.ZodType<ChartColumnsDetailsType> = z.object({
  axis: z.lazy(() => ChartAxesDetailsSchema).exactOptional(),
  axisId: z.uuid().nullable().exactOptional(),
  columnCollection: z.lazy(() => ChartColumnCollectionsDetailsSchema).exactOptional(),
  columnCollectionId: z.uuid().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.uuid().exactOptional(),
  index: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type ChartColumnsDetails = z.infer<typeof ChartColumnsDetailsSchema>

type ChartDataPointsDetailsType = {
  chartData?: z.infer<typeof ChartChartDataDetailsSchema>
  chartDataId?: string | null
  column?: z.infer<typeof ChartColumnsDetailsSchema>
  columnId?: string | null
  dateCreated?: string
  dateModified?: string
  id?: string
  row?: z.infer<typeof ChartRowsDetailsSchema>
  rowId?: string | null
  userCreated?: string
  userModified?: string
  value?: number
}

export const ChartDataPointsDetailsSchema: z.ZodType<ChartDataPointsDetailsType> = z.object({
  chartData: z.lazy(() => ChartChartDataDetailsSchema).exactOptional(),
  chartDataId: z.uuid().nullable().exactOptional(),
  column: z.lazy(() => ChartColumnsDetailsSchema).exactOptional(),
  columnId: z.uuid().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.uuid().exactOptional(),
  row: z.lazy(() => ChartRowsDetailsSchema).exactOptional(),
  rowId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
  value: z.number().exactOptional(),
})

export type ChartDataPointsDetails = z.infer<typeof ChartDataPointsDetailsSchema>

type ChartRowsDetailsType = {
  dateCreated?: string
  dateModified?: string
  id?: string
  index?: number
  name?: string | null
  rowNameCollection?: z.infer<typeof ChartRowCollectionsDetailsSchema>
  rowNameCollectionId?: string | null
  userCreated?: string
  userModified?: string
}

export const ChartRowsDetailsSchema: z.ZodType<ChartRowsDetailsType> = z.object({
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.uuid().exactOptional(),
  index: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  rowNameCollection: z.lazy(() => ChartRowCollectionsDetailsSchema).exactOptional(),
  rowNameCollectionId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type ChartRowsDetails = z.infer<typeof ChartRowsDetailsSchema>

type ChartRowCollectionsDetailsType = {
  axis?: z.infer<typeof ChartAxesDetailsSchema>
  axisId?: string | null
  chartData?: z.infer<typeof ChartChartDataDetailsSchema>
  chartDataId?: string | null
  dateCreated?: string
  dateModified?: string
  id?: string
  nameFormatType?: number
  rows?: z.infer<typeof ChartRowsDetailsSchema>[] | null
  userCreated?: string
  userModified?: string
}

export const ChartRowCollectionsDetailsSchema: z.ZodType<ChartRowCollectionsDetailsType> = z.object(
  {
    axis: z.lazy(() => ChartAxesDetailsSchema).exactOptional(),
    axisId: z.uuid().nullable().exactOptional(),
    chartData: z.lazy(() => ChartChartDataDetailsSchema).exactOptional(),
    chartDataId: z.uuid().nullable().exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
    dateModified: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.uuid().exactOptional(),
    nameFormatType: z.int32().exactOptional(),
    rows: z
      .array(z.lazy(() => ChartRowsDetailsSchema))
      .nullable()
      .exactOptional(),
    userCreated: z.uuid().exactOptional(),
    userModified: z.uuid().exactOptional(),
  },
)

export type ChartRowCollectionsDetails = z.infer<typeof ChartRowCollectionsDetailsSchema>

type SlideGraphicsDetailsType = {
  chart?: z.infer<typeof ChartChartsDetailsSchema>
  dateCreated?: string
  dateModified?: string
  graphicTypeId?: number
  groupElement?: z.infer<typeof SlideGroupElementsDetailsSchema>
  groupElementsId?: string | null
  height?: number
  id?: string
  name?: string | null
  ooxmlId?: number
  picture?: z.infer<typeof SharedPicturesDetailsSchema>
  smartArt?: z.infer<typeof SlideSmartArtsDetailsSchema>
  table?: z.infer<typeof TableTablesDetailsSchema>
  userCreated?: string
  userModified?: string
  width?: number
  xOffset?: number
  yOffset?: number
}

export const SlideGraphicsDetailsSchema: z.ZodType<SlideGraphicsDetailsType> = z
  .object({
    chart: z.lazy(() => ChartChartsDetailsSchema).exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
    dateModified: z.iso.datetime({ offset: true }).exactOptional(),
    graphicTypeId: z.int32().exactOptional(),
    groupElement: z.lazy(() => SlideGroupElementsDetailsSchema).exactOptional(),
    groupElementsId: z
      .uuid()
      .nullable()
      .meta({ description: 'Foreign key to the GroupElements object' })
      .exactOptional(),
    height: z.int32().exactOptional(),
    id: z.uuid().exactOptional(),
    name: z.string().nullable().exactOptional(),
    ooxmlId: z.int32().exactOptional(),
    picture: z.lazy(() => SharedPicturesDetailsSchema).exactOptional(),
    smartArt: z.lazy(() => SlideSmartArtsDetailsSchema).exactOptional(),
    table: z.lazy(() => TableTablesDetailsSchema).exactOptional(),
    userCreated: z.uuid().exactOptional(),
    userModified: z.uuid().exactOptional(),
    width: z.int32().exactOptional(),
    xOffset: z.int32().exactOptional(),
    yOffset: z.int32().exactOptional(),
  })
  .meta({
    description:
      'The graphics class provides a bridge between the Slides and \r\nlower level models including Charts, Tables, Pictures, and SmartArts',
  })

export type SlideGraphicsDetails = z.infer<typeof SlideGraphicsDetailsSchema>

type SlideGroupElementsDetailsType = {
  childGroupElements?: SlideGroupElementsDetailsType[] | null
  connector?: z.infer<typeof SlideConnectorDetailsSchema>
  dateCreated?: string
  dateModified?: string
  graphic?: z.infer<typeof SlideGraphicsDetailsSchema>
  group?: z.infer<typeof SlideGroupsDetailsSchema>
  groupElementTypeId?: number
  groupElementTypePk?: string | null
  id?: string
  parentGroupElement?: SlideGroupElementsDetailsType
  parentGroupElementId?: string | null
  shape?: z.infer<typeof SlideShapesDetailsSchema>
  shapeTree?: z.infer<typeof SlideShapeTreesDetailsSchema>
  shapeTreeId?: string | null
  typeInfo?: z.infer<typeof SlideGroupElementTypesDetailsSchema>
  ultimateParentShapeTreeId?: string | null
  userCreated?: string
  userModified?: string
}

export const SlideGroupElementsDetailsSchema: z.ZodType<SlideGroupElementsDetailsType> = z.object({
  childGroupElements: z
    .array(z.lazy(() => SlideGroupElementsDetailsSchema))
    .nullable()
    .exactOptional(),
  connector: z.lazy(() => SlideConnectorDetailsSchema).exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  graphic: z.lazy(() => SlideGraphicsDetailsSchema).exactOptional(),
  group: z.lazy(() => SlideGroupsDetailsSchema).exactOptional(),
  groupElementTypeId: z.int32().exactOptional(),
  groupElementTypePk: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  parentGroupElement: z.lazy(() => SlideGroupElementsDetailsSchema).exactOptional(),
  parentGroupElementId: z.uuid().nullable().exactOptional(),
  shape: z.lazy(() => SlideShapesDetailsSchema).exactOptional(),
  shapeTree: z.lazy(() => SlideShapeTreesDetailsSchema).exactOptional(),
  shapeTreeId: z.uuid().nullable().exactOptional(),
  typeInfo: SlideGroupElementTypesDetailsSchema.exactOptional(),
  ultimateParentShapeTreeId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SlideGroupElementsDetails = z.infer<typeof SlideGroupElementsDetailsSchema>

type SlideConnectorDetailsType = {
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  effect?: z.infer<typeof SharedEffectsDetailsSchema>
  endConnectionIdx?: number
  endConnectionShape?: z.infer<typeof SlideShapesDetailsSchema>
  endConnectionShapeId?: string | null
  fillMap?: z.infer<typeof SharedFillMapDetailsSchema>
  flipHorizontal?: boolean
  flipVertical?: boolean
  freeFormPathXml?: string | null
  groupElement?: z.infer<typeof SlideGroupElementsDetailsSchema>
  groupElementsId?: string | null
  hidden?: boolean
  id?: string
  isThemeEffect?: boolean
  isThemeFill?: boolean
  isThemeLine?: boolean
  line?: z.infer<typeof SharedLinesDetailsSchema>
  name?: string | null
  ooxmlId?: number
  packageUri?: string | null
  presetTypeId?: string | null
  rotation?: number
  startConnectionIdx?: number
  startConnectionShape?: z.infer<typeof SlideShapesDetailsSchema>
  startConnectionShapeId?: string | null
  svgBlobUrl?: string | null
  userCreated?: string
  userModified?: string
}

export const SlideConnectorDetailsSchema: z.ZodType<SlideConnectorDetailsType> = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  effect: z.lazy(() => SharedEffectsDetailsSchema).exactOptional(),
  endConnectionIdx: z.int32().exactOptional(),
  endConnectionShape: z.lazy(() => SlideShapesDetailsSchema).exactOptional(),
  endConnectionShapeId: z.uuid().nullable().exactOptional(),
  fillMap: z.lazy(() => SharedFillMapDetailsSchema).exactOptional(),
  flipHorizontal: z.boolean().exactOptional(),
  flipVertical: z.boolean().exactOptional(),
  freeFormPathXml: z.string().nullable().exactOptional(),
  groupElement: z.lazy(() => SlideGroupElementsDetailsSchema).exactOptional(),
  groupElementsId: z.uuid().nullable().exactOptional(),
  hidden: z.boolean().exactOptional(),
  id: z.uuid().exactOptional(),
  isThemeEffect: z.boolean().exactOptional(),
  isThemeFill: z.boolean().exactOptional(),
  isThemeLine: z.boolean().exactOptional(),
  line: z.lazy(() => SharedLinesDetailsSchema).exactOptional(),
  name: z.string().nullable().exactOptional(),
  ooxmlId: z.int32().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  presetTypeId: z.string().nullable().exactOptional(),
  rotation: z.int32().exactOptional(),
  startConnectionIdx: z.int32().exactOptional(),
  startConnectionShape: z.lazy(() => SlideShapesDetailsSchema).exactOptional(),
  startConnectionShapeId: z.uuid().nullable().exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SlideConnectorDetails = z.infer<typeof SlideConnectorDetailsSchema>

type SharedEffectsDetailsType = {
  connectorId?: string | null
  dateCreated?: string
  dateModified?: string
  effectAttributes?: z.infer<typeof SharedEffectAttributesDetailsSchema>[] | null
  effectMap?: z.infer<typeof ThemeEffectMapDetailsSchema>
  effectMapId?: string | null
  id?: string
  name?: string | null
  parentConnector?: z.infer<typeof SlideConnectorDetailsSchema>
  parentShape?: z.infer<typeof SlideShapesDetailsSchema>
  shapeId?: string | null
  userCreated?: string
  userModified?: string
}

export const SharedEffectsDetailsSchema: z.ZodType<SharedEffectsDetailsType> = z.object({
  connectorId: z.uuid().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  effectAttributes: z
    .array(z.lazy(() => SharedEffectAttributesDetailsSchema))
    .nullable()
    .exactOptional(),
  effectMap: z.lazy(() => ThemeEffectMapDetailsSchema).exactOptional(),
  effectMapId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  parentConnector: z.lazy(() => SlideConnectorDetailsSchema).exactOptional(),
  parentShape: z.lazy(() => SlideShapesDetailsSchema).exactOptional(),
  shapeId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SharedEffectsDetails = z.infer<typeof SharedEffectsDetailsSchema>

type SharedEffectAttributesDetailsType = {
  attributesJson?: string | null
  dateCreated?: string
  dateModified?: string
  effect?: z.infer<typeof SharedEffectsDetailsSchema>
  effectId?: string | null
  effectTypeId?: number
  fillMap?: z.infer<typeof SharedFillMapDetailsSchema>
  id?: string
  userCreated?: string
  userModified?: string
}

export const SharedEffectAttributesDetailsSchema: z.ZodType<SharedEffectAttributesDetailsType> =
  z.object({
    attributesJson: z.string().nullable().exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
    dateModified: z.iso.datetime({ offset: true }).exactOptional(),
    effect: z.lazy(() => SharedEffectsDetailsSchema).exactOptional(),
    effectId: z.uuid().nullable().exactOptional(),
    effectTypeId: z.int32().exactOptional(),
    fillMap: z.lazy(() => SharedFillMapDetailsSchema).exactOptional(),
    id: z.uuid().exactOptional(),
    userCreated: z.uuid().exactOptional(),
    userModified: z.uuid().exactOptional(),
  })

export type SharedEffectAttributesDetails = z.infer<typeof SharedEffectAttributesDetailsSchema>

type SharedFillMapDetailsType = {
  connector?: z.infer<typeof SlideConnectorDetailsSchema>
  connectorId?: string | null
  dateCreated?: string
  dateModified?: string
  effectAttribute?: z.infer<typeof SharedEffectAttributesDetailsSchema>
  effectAttributeId?: string | null
  fillTypeId?: number
  gradientFill?: z.infer<typeof SharedGradientFillsDetailsSchema>
  id?: string
  imageFill?: z.infer<typeof SharedImageFillsDetailsSchema>
  shape?: z.infer<typeof SlideShapesDetailsSchema>
  shapeId?: string | null
  solidFill?: z.infer<typeof SharedSolidFillsDetailsSchema>
  tableCell?: z.infer<typeof TableCellsDetailsSchema>
  tableCellId?: string | null
  themeBackgroundFill?: z.infer<typeof ThemeBackgroundFillsDetailsSchema>
  themeBackgroundFillId?: string | null
  themeFill?: z.infer<typeof ThemeFillsDetailsSchema>
  themeFillId?: string | null
  userCreated?: string
  userModified?: string
}

export const SharedFillMapDetailsSchema: z.ZodType<SharedFillMapDetailsType> = z.object({
  connector: z.lazy(() => SlideConnectorDetailsSchema).exactOptional(),
  connectorId: z.uuid().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  effectAttribute: z.lazy(() => SharedEffectAttributesDetailsSchema).exactOptional(),
  effectAttributeId: z.uuid().nullable().exactOptional(),
  fillTypeId: z.int32().exactOptional(),
  gradientFill: z.lazy(() => SharedGradientFillsDetailsSchema).exactOptional(),
  id: z.uuid().exactOptional(),
  imageFill: z.lazy(() => SharedImageFillsDetailsSchema).exactOptional(),
  shape: z.lazy(() => SlideShapesDetailsSchema).exactOptional(),
  shapeId: z.uuid().nullable().exactOptional(),
  solidFill: z.lazy(() => SharedSolidFillsDetailsSchema).exactOptional(),
  tableCell: z.lazy(() => TableCellsDetailsSchema).exactOptional(),
  tableCellId: z.uuid().nullable().exactOptional(),
  themeBackgroundFill: z.lazy(() => ThemeBackgroundFillsDetailsSchema).exactOptional(),
  themeBackgroundFillId: z.uuid().nullable().exactOptional(),
  themeFill: z.lazy(() => ThemeFillsDetailsSchema).exactOptional(),
  themeFillId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SharedFillMapDetails = z.infer<typeof SharedFillMapDetailsSchema>

type SharedGradientFillsDetailsType = {
  angle?: number | null
  dateCreated?: string
  dateModified?: string
  fillMap?: z.infer<typeof SharedFillMapDetailsSchema>
  fillMapId?: string | null
  gradientStops?: z.infer<typeof SharedGradientStopsDetailsSchema>[] | null
  id?: string
  isPath?: boolean
  pathType?: string | null
  rotateWithShape?: boolean
  userCreated?: string
  userModified?: string
}

export const SharedGradientFillsDetailsSchema: z.ZodType<SharedGradientFillsDetailsType> = z.object(
  {
    angle: z.int32().nullable().exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
    dateModified: z.iso.datetime({ offset: true }).exactOptional(),
    fillMap: z.lazy(() => SharedFillMapDetailsSchema).exactOptional(),
    fillMapId: z.uuid().nullable().exactOptional(),
    gradientStops: z
      .array(z.lazy(() => SharedGradientStopsDetailsSchema))
      .nullable()
      .exactOptional(),
    id: z.uuid().exactOptional(),
    isPath: z.boolean().exactOptional(),
    pathType: z.string().nullable().exactOptional(),
    rotateWithShape: z.boolean().exactOptional(),
    userCreated: z.uuid().exactOptional(),
    userModified: z.uuid().exactOptional(),
  },
)

export type SharedGradientFillsDetails = z.infer<typeof SharedGradientFillsDetailsSchema>

type SharedGradientStopsDetailsType = {
  dateCreated?: string
  dateModified?: string
  gradientFill?: z.infer<typeof SharedGradientFillsDetailsSchema>
  gradientFillsId?: string | null
  id?: string
  position?: number
  solidFill?: z.infer<typeof SharedSolidFillsDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const SharedGradientStopsDetailsSchema: z.ZodType<SharedGradientStopsDetailsType> = z.object(
  {
    dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
    dateModified: z.iso.datetime({ offset: true }).exactOptional(),
    gradientFill: z.lazy(() => SharedGradientFillsDetailsSchema).exactOptional(),
    gradientFillsId: z.uuid().nullable().exactOptional(),
    id: z.uuid().exactOptional(),
    position: z.int32().exactOptional(),
    solidFill: z.lazy(() => SharedSolidFillsDetailsSchema).exactOptional(),
    userCreated: z.uuid().exactOptional(),
    userModified: z.uuid().exactOptional(),
  },
)

export type SharedGradientStopsDetails = z.infer<typeof SharedGradientStopsDetailsSchema>

type SharedSolidFillsDetailsType = {
  colorTransformations?: z.infer<typeof SharedColorTransformationsDetailsSchema>
  colorTypeId?: number | null
  dateCreated?: string
  dateModified?: string
  fillMapId?: string | null
  hexValue?: string | null
  id?: string
  isUserColor?: boolean
  parentFillMap?: z.infer<typeof SharedFillMapDetailsSchema>
  parentGradientStop?: z.infer<typeof SharedGradientStopsDetailsSchema>
  parentGradientStopId?: string | null
  parentLine?: z.infer<typeof SharedLinesDetailsSchema>
  parentLineId?: string | null
  parentText?: z.infer<typeof SharedTextDetailsSchema>
  parentTextId?: string | null
  userCreated?: string
  userModified?: string
}

export const SharedSolidFillsDetailsSchema: z.ZodType<SharedSolidFillsDetailsType> = z.object({
  colorTransformations: z.lazy(() => SharedColorTransformationsDetailsSchema).exactOptional(),
  colorTypeId: z.int32().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  fillMapId: z.uuid().nullable().exactOptional(),
  hexValue: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  isUserColor: z.boolean().exactOptional(),
  parentFillMap: z.lazy(() => SharedFillMapDetailsSchema).exactOptional(),
  parentGradientStop: z.lazy(() => SharedGradientStopsDetailsSchema).exactOptional(),
  parentGradientStopId: z.uuid().nullable().exactOptional(),
  parentLine: z.lazy(() => SharedLinesDetailsSchema).exactOptional(),
  parentLineId: z.uuid().nullable().exactOptional(),
  parentText: z.lazy(() => SharedTextDetailsSchema).exactOptional(),
  parentTextId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SharedSolidFillsDetails = z.infer<typeof SharedSolidFillsDetailsSchema>

type SharedColorTransformationsDetailsType = {
  colorTransformationAttributes?:
    | z.infer<typeof SharedColorTransformationAttributesDetailsSchema>[]
    | null
  dateCreated?: string
  dateModified?: string
  id?: string
  name?: string | null
  parentSolidFill?: z.infer<typeof SharedSolidFillsDetailsSchema>
  solidFillsId?: string | null
  userCreated?: string
  userModified?: string
}

export const SharedColorTransformationsDetailsSchema: z.ZodType<SharedColorTransformationsDetailsType> =
  z.object({
    colorTransformationAttributes: z
      .array(z.lazy(() => SharedColorTransformationAttributesDetailsSchema))
      .nullable()
      .exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
    dateModified: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.uuid().exactOptional(),
    name: z.string().nullable().exactOptional(),
    parentSolidFill: z.lazy(() => SharedSolidFillsDetailsSchema).exactOptional(),
    solidFillsId: z.uuid().nullable().exactOptional(),
    userCreated: z.uuid().exactOptional(),
    userModified: z.uuid().exactOptional(),
  })

export type SharedColorTransformationsDetails = z.infer<
  typeof SharedColorTransformationsDetailsSchema
>

type SharedColorTransformationAttributesDetailsType = {
  colorTransformation?: z.infer<typeof SharedColorTransformationsDetailsSchema>
  colorTransformationsId?: string | null
  dateCreated?: string
  dateModified?: string
  id?: string
  name?: string | null
  userCreated?: string
  userModified?: string
  value?: string | null
}

export const SharedColorTransformationAttributesDetailsSchema: z.ZodType<SharedColorTransformationAttributesDetailsType> =
  z.object({
    colorTransformation: z.lazy(() => SharedColorTransformationsDetailsSchema).exactOptional(),
    colorTransformationsId: z.uuid().nullable().exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
    dateModified: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.uuid().exactOptional(),
    name: z.string().nullable().exactOptional(),
    userCreated: z.uuid().exactOptional(),
    userModified: z.uuid().exactOptional(),
    value: z.string().nullable().exactOptional(),
  })

export type SharedColorTransformationAttributesDetails = z.infer<
  typeof SharedColorTransformationAttributesDetailsSchema
>

type SharedLinesDetailsType = {
  bLtoTRBorder?: z.infer<typeof TableBordersDetailsSchema>
  bLtoTRBorderId?: string | null
  bottomBorder?: z.infer<typeof TableBordersDetailsSchema>
  bottomBorderId?: string | null
  connectorId?: string | null
  dashTypeId?: number
  dateCreated?: string
  dateModified?: string
  headEndHeightId?: number
  headEndTypeId?: number
  headEndWidthId?: number
  id?: string
  leftBorder?: z.infer<typeof TableBordersDetailsSchema>
  leftBorderId?: string | null
  lineColorSolidFill?: z.infer<typeof SharedSolidFillsDetailsSchema>
  lineMap?: z.infer<typeof ThemeLineMapDetailsSchema>
  lineMapId?: string | null
  parentConnector?: z.infer<typeof SlideConnectorDetailsSchema>
  parentShape?: z.infer<typeof SlideShapesDetailsSchema>
  rightBorder?: z.infer<typeof TableBordersDetailsSchema>
  rightBorderId?: string | null
  shapeId?: string | null
  tLtoBRBorder?: z.infer<typeof TableBordersDetailsSchema>
  tLtoBRBorderId?: string | null
  tailEndHeightId?: number
  tailEndTypeId?: number
  tailEndWidthId?: number
  topBorder?: z.infer<typeof TableBordersDetailsSchema>
  topBorderId?: string | null
  userCreated?: string
  userModified?: string
  weight?: number
}

export const SharedLinesDetailsSchema: z.ZodType<SharedLinesDetailsType> = z.object({
  bLtoTRBorder: z.lazy(() => TableBordersDetailsSchema).exactOptional(),
  bLtoTRBorderId: z.uuid().nullable().exactOptional(),
  bottomBorder: z.lazy(() => TableBordersDetailsSchema).exactOptional(),
  bottomBorderId: z.uuid().nullable().exactOptional(),
  connectorId: z.uuid().nullable().exactOptional(),
  dashTypeId: z.int32().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  headEndHeightId: z.int32().exactOptional(),
  headEndTypeId: z.int32().exactOptional(),
  headEndWidthId: z.int32().exactOptional(),
  id: z.uuid().exactOptional(),
  leftBorder: z.lazy(() => TableBordersDetailsSchema).exactOptional(),
  leftBorderId: z.uuid().nullable().exactOptional(),
  lineColorSolidFill: z.lazy(() => SharedSolidFillsDetailsSchema).exactOptional(),
  lineMap: z.lazy(() => ThemeLineMapDetailsSchema).exactOptional(),
  lineMapId: z.uuid().nullable().exactOptional(),
  parentConnector: z.lazy(() => SlideConnectorDetailsSchema).exactOptional(),
  parentShape: z.lazy(() => SlideShapesDetailsSchema).exactOptional(),
  rightBorder: z.lazy(() => TableBordersDetailsSchema).exactOptional(),
  rightBorderId: z.uuid().nullable().exactOptional(),
  shapeId: z.uuid().nullable().exactOptional(),
  tLtoBRBorder: z.lazy(() => TableBordersDetailsSchema).exactOptional(),
  tLtoBRBorderId: z.uuid().nullable().exactOptional(),
  tailEndHeightId: z.int32().exactOptional(),
  tailEndTypeId: z.int32().exactOptional(),
  tailEndWidthId: z.int32().exactOptional(),
  topBorder: z.lazy(() => TableBordersDetailsSchema).exactOptional(),
  topBorderId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
  weight: z.int32().exactOptional(),
})

export type SharedLinesDetails = z.infer<typeof SharedLinesDetailsSchema>

type TableBordersDetailsType = {
  bLtoTR?: z.infer<typeof SharedLinesDetailsSchema>
  bottom?: z.infer<typeof SharedLinesDetailsSchema>
  cell?: z.infer<typeof TableCellsDetailsSchema>
  cellId?: string | null
  dateCreated?: string
  dateModified?: string
  id?: string
  left?: z.infer<typeof SharedLinesDetailsSchema>
  right?: z.infer<typeof SharedLinesDetailsSchema>
  tLtoBR?: z.infer<typeof SharedLinesDetailsSchema>
  top?: z.infer<typeof SharedLinesDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const TableBordersDetailsSchema: z.ZodType<TableBordersDetailsType> = z.object({
  bLtoTR: z.lazy(() => SharedLinesDetailsSchema).exactOptional(),
  bottom: z.lazy(() => SharedLinesDetailsSchema).exactOptional(),
  cell: z.lazy(() => TableCellsDetailsSchema).exactOptional(),
  cellId: z.uuid().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.uuid().exactOptional(),
  left: z.lazy(() => SharedLinesDetailsSchema).exactOptional(),
  right: z.lazy(() => SharedLinesDetailsSchema).exactOptional(),
  tLtoBR: z.lazy(() => SharedLinesDetailsSchema).exactOptional(),
  top: z.lazy(() => SharedLinesDetailsSchema).exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type TableBordersDetails = z.infer<typeof TableBordersDetailsSchema>

type TableCellsDetailsType = {
  border?: z.infer<typeof TableBordersDetailsSchema>
  column?: z.infer<typeof TableColumnsDetailsSchema>
  columnId?: string | null
  columnSpan?: number
  dateCreated?: string
  dateModified?: string
  fillMap?: z.infer<typeof SharedFillMapDetailsSchema>
  id?: string
  isMergedHorozontal?: boolean
  isMergedVertical?: boolean
  row?: z.infer<typeof TableRowsDetailsSchema>
  rowId?: string | null
  rowSpan?: number
  textContainer?: z.infer<typeof SharedTextContainerDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const TableCellsDetailsSchema: z.ZodType<TableCellsDetailsType> = z.object({
  border: z.lazy(() => TableBordersDetailsSchema).exactOptional(),
  column: z.lazy(() => TableColumnsDetailsSchema).exactOptional(),
  columnId: z.uuid().nullable().exactOptional(),
  columnSpan: z.int32().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  fillMap: z.lazy(() => SharedFillMapDetailsSchema).exactOptional(),
  id: z.uuid().exactOptional(),
  isMergedHorozontal: z.boolean().exactOptional(),
  isMergedVertical: z.boolean().exactOptional(),
  row: z.lazy(() => TableRowsDetailsSchema).exactOptional(),
  rowId: z.uuid().nullable().exactOptional(),
  rowSpan: z.int32().exactOptional(),
  textContainer: z.lazy(() => SharedTextContainerDetailsSchema).exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type TableCellsDetails = z.infer<typeof TableCellsDetailsSchema>

type TableColumnsDetailsType = {
  cells?: z.infer<typeof TableCellsDetailsSchema>[] | null
  dateCreated?: string
  dateModified?: string
  id?: string
  index?: number
  table?: z.infer<typeof TableTablesDetailsSchema>
  tableId?: string | null
  userCreated?: string
  userModified?: string
  width?: number
}

export const TableColumnsDetailsSchema: z.ZodType<TableColumnsDetailsType> = z.object({
  cells: z
    .array(z.lazy(() => TableCellsDetailsSchema))
    .nullable()
    .exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.uuid().exactOptional(),
  index: z.int32().exactOptional(),
  table: z.lazy(() => TableTablesDetailsSchema).exactOptional(),
  tableId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
  width: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type TableColumnsDetails = z.infer<typeof TableColumnsDetailsSchema>

type TableTablesDetailsType = {
  baseElementBlobUrl?: string | null
  cells?: z.infer<typeof TableCellsDetailsSchema>[] | null
  changedBaseElementBlobUrl?: string | null
  columns?: z.infer<typeof TableColumnsDetailsSchema>[] | null
  dateCreated?: string
  dateModified?: string
  hasStylePart?: boolean
  id?: string
  name?: string | null
  packageUri?: string | null
  parentGraphic?: z.infer<typeof SlideGraphicsDetailsSchema>
  parentGraphicId?: string | null
  rows?: z.infer<typeof TableRowsDetailsSchema>[] | null
  stylePartOuterXml?: string | null
  svgBlobUrl?: string | null
  userCreated?: string
  userModified?: string
}

export const TableTablesDetailsSchema: z.ZodType<TableTablesDetailsType> = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  cells: z
    .array(z.lazy(() => TableCellsDetailsSchema))
    .nullable()
    .exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  columns: z
    .array(z.lazy(() => TableColumnsDetailsSchema))
    .nullable()
    .exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  hasStylePart: z.boolean().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  parentGraphic: z.lazy(() => SlideGraphicsDetailsSchema).exactOptional(),
  parentGraphicId: z.uuid().nullable().exactOptional(),
  rows: z
    .array(z.lazy(() => TableRowsDetailsSchema))
    .nullable()
    .exactOptional(),
  stylePartOuterXml: z.string().nullable().exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type TableTablesDetails = z.infer<typeof TableTablesDetailsSchema>

type TableRowsDetailsType = {
  cells?: z.infer<typeof TableCellsDetailsSchema>[] | null
  dateCreated?: string
  dateModified?: string
  height?: number
  id?: string
  index?: number
  table?: z.infer<typeof TableTablesDetailsSchema>
  tableId?: string | null
  userCreated?: string
  userModified?: string
}

export const TableRowsDetailsSchema: z.ZodType<TableRowsDetailsType> = z.object({
  cells: z
    .array(z.lazy(() => TableCellsDetailsSchema))
    .nullable()
    .exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  height: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z.uuid().exactOptional(),
  index: z.int32().exactOptional(),
  table: z.lazy(() => TableTablesDetailsSchema).exactOptional(),
  tableId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type TableRowsDetails = z.infer<typeof TableRowsDetailsSchema>

type SharedTextContainerDetailsType = {
  axis?: z.infer<typeof ChartAxesDetailsSchema>
  axisId?: string | null
  chart?: z.infer<typeof ChartChartsDetailsSchema>
  chartId?: string | null
  dateCreated?: string
  dateModified?: string
  id?: string
  outerXml?: string | null
  paragraphs?: z.infer<typeof SharedParagraphDetailsSchema>[] | null
  parentShape?: z.infer<typeof SlideShapesDetailsSchema>
  shapeId?: string | null
  tableCell?: z.infer<typeof TableCellsDetailsSchema>
  tableCellId?: string | null
  userCreated?: string
  userModified?: string
}

export const SharedTextContainerDetailsSchema: z.ZodType<SharedTextContainerDetailsType> = z.object(
  {
    axis: z.lazy(() => ChartAxesDetailsSchema).exactOptional(),
    axisId: z.uuid().nullable().exactOptional(),
    chart: z.lazy(() => ChartChartsDetailsSchema).exactOptional(),
    chartId: z.uuid().nullable().exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
    dateModified: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.uuid().exactOptional(),
    outerXml: z.string().nullable().exactOptional(),
    paragraphs: z
      .array(z.lazy(() => SharedParagraphDetailsSchema))
      .nullable()
      .exactOptional(),
    parentShape: z.lazy(() => SlideShapesDetailsSchema).exactOptional(),
    shapeId: z.uuid().nullable().exactOptional(),
    tableCell: z.lazy(() => TableCellsDetailsSchema).exactOptional(),
    tableCellId: z.uuid().nullable().exactOptional(),
    userCreated: z.uuid().exactOptional(),
    userModified: z.uuid().exactOptional(),
  },
)

export type SharedTextContainerDetails = z.infer<typeof SharedTextContainerDetailsSchema>

type SharedParagraphDetailsType = {
  dateCreated?: string
  dateModified?: string
  id?: string
  number?: number
  text?: z.infer<typeof SharedTextDetailsSchema>[] | null
  textContainer?: z.infer<typeof SharedTextContainerDetailsSchema>
  textContainerId?: string | null
  userCreated?: string
  userModified?: string
}

export const SharedParagraphDetailsSchema: z.ZodType<SharedParagraphDetailsType> = z.object({
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.uuid().exactOptional(),
  number: z.int32().exactOptional(),
  text: z
    .array(z.lazy(() => SharedTextDetailsSchema))
    .nullable()
    .exactOptional(),
  textContainer: z.lazy(() => SharedTextContainerDetailsSchema).exactOptional(),
  textContainerId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SharedParagraphDetails = z.infer<typeof SharedParagraphDetailsSchema>

type SharedTextDetailsType = {
  colorSolidFill?: z.infer<typeof SharedSolidFillsDetailsSchema>
  colorSolidFillsId?: string | null
  dateCreated?: string
  dateModified?: string
  font?: string | null
  fontSize?: number | null
  id?: string
  isBold?: boolean
  isItalic?: boolean
  isThemeFont?: boolean
  isUnderline?: boolean
  paragraph?: z.infer<typeof SharedParagraphDetailsSchema>
  paragraphId?: string | null
  rawText?: string | null
  sequence?: number
  userCreated?: string
  userModified?: string
}

export const SharedTextDetailsSchema: z.ZodType<SharedTextDetailsType> = z.object({
  colorSolidFill: z.lazy(() => SharedSolidFillsDetailsSchema).exactOptional(),
  colorSolidFillsId: z.uuid().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  font: z.string().nullable().exactOptional(),
  fontSize: z.int32().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  isBold: z.boolean().exactOptional(),
  isItalic: z.boolean().exactOptional(),
  isThemeFont: z.boolean().exactOptional(),
  isUnderline: z.boolean().exactOptional(),
  paragraph: z.lazy(() => SharedParagraphDetailsSchema).exactOptional(),
  paragraphId: z.uuid().nullable().exactOptional(),
  rawText: z.string().nullable().exactOptional(),
  sequence: z.int32().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SharedTextDetails = z.infer<typeof SharedTextDetailsSchema>

type SlideShapesDetailsType = {
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  effect?: z.infer<typeof SharedEffectsDetailsSchema>
  fillMap?: z.infer<typeof SharedFillMapDetailsSchema>
  flipHorizontal?: boolean
  flipVertical?: boolean
  freeFormPathXml?: string | null
  groupElement?: z.infer<typeof SlideGroupElementsDetailsSchema>
  groupElementsId?: string | null
  height?: number
  hidden?: boolean
  id?: string
  isThemeEffect?: boolean
  isThemeFill?: boolean
  isThemeLine?: boolean
  line?: z.infer<typeof SharedLinesDetailsSchema>
  name?: string | null
  ooxmlId?: number
  packageUri?: string | null
  presetTypeId?: string | null
  rotation?: number
  svgBlobUrl?: string | null
  textContainer?: z.infer<typeof SharedTextContainerDetailsSchema>
  userCreated?: string
  userModified?: string
  width?: number
  xOffset?: number
  yOffset?: number
}

export const SlideShapesDetailsSchema: z.ZodType<SlideShapesDetailsType> = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  effect: z.lazy(() => SharedEffectsDetailsSchema).exactOptional(),
  fillMap: z.lazy(() => SharedFillMapDetailsSchema).exactOptional(),
  flipHorizontal: z.boolean().exactOptional(),
  flipVertical: z.boolean().exactOptional(),
  freeFormPathXml: z.string().nullable().exactOptional(),
  groupElement: z.lazy(() => SlideGroupElementsDetailsSchema).exactOptional(),
  groupElementsId: z.uuid().nullable().exactOptional(),
  height: z.int32().exactOptional(),
  hidden: z.boolean().exactOptional(),
  id: z.uuid().exactOptional(),
  isThemeEffect: z.boolean().exactOptional(),
  isThemeFill: z.boolean().exactOptional(),
  isThemeLine: z.boolean().exactOptional(),
  line: z.lazy(() => SharedLinesDetailsSchema).exactOptional(),
  name: z.string().nullable().exactOptional(),
  ooxmlId: z.int32().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  presetTypeId: z.string().nullable().exactOptional(),
  rotation: z.int32().exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
  textContainer: z.lazy(() => SharedTextContainerDetailsSchema).exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
  width: z.int32().exactOptional(),
  xOffset: z.int32().exactOptional(),
  yOffset: z.int32().exactOptional(),
})

export type SlideShapesDetails = z.infer<typeof SlideShapesDetailsSchema>

type ThemeLineMapDetailsType = {
  dateCreated?: string
  dateModified?: string
  id?: string
  intensityId?: number
  line?: z.infer<typeof SharedLinesDetailsSchema>
  theme?: z.infer<typeof ThemeThemesDetailsSchema>
  themeId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeLineMapDetailsSchema: z.ZodType<ThemeLineMapDetailsType> = z.object({
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.uuid().exactOptional(),
  intensityId: z.int32().exactOptional(),
  line: z.lazy(() => SharedLinesDetailsSchema).exactOptional(),
  theme: z.lazy(() => ThemeThemesDetailsSchema).exactOptional(),
  themeId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type ThemeLineMapDetails = z.infer<typeof ThemeLineMapDetailsSchema>

type ThemeThemesDetailsType = {
  backgroundFills?: z.infer<typeof ThemeBackgroundFillsDetailsSchema>[] | null
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  colors?: z.infer<typeof ThemeColorsDetailsSchema>
  customColors?: z.infer<typeof ThemeCustomColorsDetailsSchema>[] | null
  dateCreated?: string
  dateModified?: string
  effectMaps?: z.infer<typeof ThemeEffectMapDetailsSchema>[] | null
  fills?: z.infer<typeof ThemeFillsDetailsSchema>[] | null
  fonts?: z.infer<typeof ThemeFontsDetailsSchema>
  id?: string
  lineMaps?: z.infer<typeof ThemeLineMapDetailsSchema>[] | null
  name?: string | null
  packageUri?: string | null
  slide?: z.infer<typeof SlideSlidesDetailsSchema>
  slideId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeThemesDetailsSchema: z.ZodType<ThemeThemesDetailsType> = z.object({
  backgroundFills: z
    .array(z.lazy(() => ThemeBackgroundFillsDetailsSchema))
    .nullable()
    .exactOptional(),
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  colors: z.lazy(() => ThemeColorsDetailsSchema).exactOptional(),
  customColors: z
    .array(z.lazy(() => ThemeCustomColorsDetailsSchema))
    .nullable()
    .exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  effectMaps: z
    .array(z.lazy(() => ThemeEffectMapDetailsSchema))
    .nullable()
    .exactOptional(),
  fills: z
    .array(z.lazy(() => ThemeFillsDetailsSchema))
    .nullable()
    .exactOptional(),
  fonts: z.lazy(() => ThemeFontsDetailsSchema).exactOptional(),
  id: z.uuid().exactOptional(),
  lineMaps: z
    .array(z.lazy(() => ThemeLineMapDetailsSchema))
    .nullable()
    .exactOptional(),
  name: z.string().nullable().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  slide: z.lazy(() => SlideSlidesDetailsSchema).exactOptional(),
  slideId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type ThemeThemesDetails = z.infer<typeof ThemeThemesDetailsSchema>

type ThemeBackgroundFillsDetailsType = {
  dateCreated?: string
  dateModified?: string
  fillMap?: z.infer<typeof SharedFillMapDetailsSchema>
  id?: string
  intensityId?: number
  theme?: z.infer<typeof ThemeThemesDetailsSchema>
  themeId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeBackgroundFillsDetailsSchema: z.ZodType<ThemeBackgroundFillsDetailsType> =
  z.object({
    dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
    dateModified: z.iso.datetime({ offset: true }).exactOptional(),
    fillMap: z.lazy(() => SharedFillMapDetailsSchema).exactOptional(),
    id: z.uuid().exactOptional(),
    intensityId: z.int32().exactOptional(),
    theme: z.lazy(() => ThemeThemesDetailsSchema).exactOptional(),
    themeId: z.uuid().nullable().exactOptional(),
    userCreated: z.uuid().exactOptional(),
    userModified: z.uuid().exactOptional(),
  })

export type ThemeBackgroundFillsDetails = z.infer<typeof ThemeBackgroundFillsDetailsSchema>

type ThemeColorsDetailsType = {
  accent1?: string | null
  accent2?: string | null
  accent3?: string | null
  accent4?: string | null
  accent5?: string | null
  accent6?: string | null
  dark1?: string | null
  dark2?: string | null
  dateCreated?: string
  dateModified?: string
  followedHyperlink?: string | null
  hyperlink?: string | null
  id?: string
  light1?: string | null
  light2?: string | null
  name?: string | null
  theme?: z.infer<typeof ThemeThemesDetailsSchema>
  themeId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeColorsDetailsSchema: z.ZodType<ThemeColorsDetailsType> = z.object({
  accent1: z.string().nullable().exactOptional(),
  accent2: z.string().nullable().exactOptional(),
  accent3: z.string().nullable().exactOptional(),
  accent4: z.string().nullable().exactOptional(),
  accent5: z.string().nullable().exactOptional(),
  accent6: z.string().nullable().exactOptional(),
  dark1: z.string().nullable().exactOptional(),
  dark2: z.string().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  followedHyperlink: z.string().nullable().exactOptional(),
  hyperlink: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  light1: z.string().nullable().exactOptional(),
  light2: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  theme: z.lazy(() => ThemeThemesDetailsSchema).exactOptional(),
  themeId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type ThemeColorsDetails = z.infer<typeof ThemeColorsDetailsSchema>

type ThemeCustomColorsDetailsType = {
  dateCreated?: string
  dateModified?: string
  hexValue?: string | null
  id?: string
  name?: string | null
  theme?: z.infer<typeof ThemeThemesDetailsSchema>
  themeId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeCustomColorsDetailsSchema: z.ZodType<ThemeCustomColorsDetailsType> = z.object({
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  hexValue: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  theme: z.lazy(() => ThemeThemesDetailsSchema).exactOptional(),
  themeId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type ThemeCustomColorsDetails = z.infer<typeof ThemeCustomColorsDetailsSchema>

type ThemeEffectMapDetailsType = {
  dateCreated?: string
  dateModified?: string
  effect?: z.infer<typeof SharedEffectsDetailsSchema>
  id?: string
  intensityId?: number
  theme?: z.infer<typeof ThemeThemesDetailsSchema>
  themeId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeEffectMapDetailsSchema: z.ZodType<ThemeEffectMapDetailsType> = z.object({
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  effect: z.lazy(() => SharedEffectsDetailsSchema).exactOptional(),
  id: z.uuid().exactOptional(),
  intensityId: z.int32().exactOptional(),
  theme: z.lazy(() => ThemeThemesDetailsSchema).exactOptional(),
  themeId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type ThemeEffectMapDetails = z.infer<typeof ThemeEffectMapDetailsSchema>

type ThemeFillsDetailsType = {
  dateCreated?: string
  dateModified?: string
  fillMap?: z.infer<typeof SharedFillMapDetailsSchema>
  id?: string
  intensityId?: number
  theme?: z.infer<typeof ThemeThemesDetailsSchema>
  themeId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeFillsDetailsSchema: z.ZodType<ThemeFillsDetailsType> = z.object({
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  fillMap: z.lazy(() => SharedFillMapDetailsSchema).exactOptional(),
  id: z.uuid().exactOptional(),
  intensityId: z.int32().exactOptional(),
  theme: z.lazy(() => ThemeThemesDetailsSchema).exactOptional(),
  themeId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type ThemeFillsDetails = z.infer<typeof ThemeFillsDetailsSchema>

type ThemeFontsDetailsType = {
  bodyFont?: string | null
  dateCreated?: string
  dateModified?: string
  headingFont?: string | null
  id?: string
  theme?: z.infer<typeof ThemeThemesDetailsSchema>
  themeId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeFontsDetailsSchema: z.ZodType<ThemeFontsDetailsType> = z.object({
  bodyFont: z.string().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  headingFont: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  theme: z.lazy(() => ThemeThemesDetailsSchema).exactOptional(),
  themeId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type ThemeFontsDetails = z.infer<typeof ThemeFontsDetailsSchema>

type SlideSlidesDetailsType = {
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  document?: z.infer<typeof DocumentDetailsSchema>
  documentId?: string | null
  id?: string
  name?: string | null
  number?: number
  ooxmlId?: number
  packageUri?: string | null
  shapeTree?: z.infer<typeof SlideShapeTreesDetailsSchema>
  slideDocumentUrl?: string | null
  slideMaster?: z.infer<typeof SlideSlideMastersDetailsSchema>
  svgBlobUrl?: string | null
  theme?: z.infer<typeof ThemeThemesDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const SlideSlidesDetailsSchema: z.ZodType<SlideSlidesDetailsType> = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  document: z.lazy(() => DocumentDetailsSchema).exactOptional(),
  documentId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  number: z.int32().exactOptional(),
  ooxmlId: z.int32().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  shapeTree: z.lazy(() => SlideShapeTreesDetailsSchema).exactOptional(),
  slideDocumentUrl: z.string().nullable().exactOptional(),
  slideMaster: z.lazy(() => SlideSlideMastersDetailsSchema).exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
  theme: z.lazy(() => ThemeThemesDetailsSchema).exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SlideSlidesDetails = z.infer<typeof SlideSlidesDetailsSchema>

type DocumentDetailsType = {
  baseElementBlobUrl?: string | null
  blobLocation?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  documentTypeId?: number
  filename?: string | null
  id?: string
  name?: string | null
  ownerGuid?: string
  packageUri?: string | null
  slides?: z.infer<typeof SlideSlidesDetailsSchema>[] | null
  storyId?: string
  tableStylesXmlBlobUrl?: string | null
  title?: string | null
  userCreated?: string
  userModified?: string
}

export const DocumentDetailsSchema: z.ZodType<DocumentDetailsType> = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  blobLocation: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  documentTypeId: z.int32().exactOptional(),
  filename: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  ownerGuid: z.uuid().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  slides: z
    .array(z.lazy(() => SlideSlidesDetailsSchema))
    .nullable()
    .exactOptional(),
  storyId: z.uuid().exactOptional(),
  tableStylesXmlBlobUrl: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type DocumentDetails = z.infer<typeof DocumentDetailsSchema>

type SlideShapeTreesDetailsType = {
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  groupElement?: z.infer<typeof SlideGroupElementsDetailsSchema>
  groupElementId?: string | null
  groupElements?: z.infer<typeof SlideGroupElementsDetailsSchema>[] | null
  hidden?: boolean
  id?: string
  name?: string | null
  ooxmlId?: number
  packageUri?: string | null
  slide?: z.infer<typeof SlideSlidesDetailsSchema>
  slideId?: string | null
  svgBlobUrl?: string | null
  title?: string | null
  userCreated?: string
  userModified?: string
}

export const SlideShapeTreesDetailsSchema: z.ZodType<SlideShapeTreesDetailsType> = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  groupElement: z.lazy(() => SlideGroupElementsDetailsSchema).exactOptional(),
  groupElementId: z.uuid().nullable().exactOptional(),
  groupElements: z
    .array(z.lazy(() => SlideGroupElementsDetailsSchema))
    .nullable()
    .exactOptional(),
  hidden: z.boolean().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  ooxmlId: z.int32().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  slide: z.lazy(() => SlideSlidesDetailsSchema).exactOptional(),
  slideId: z.uuid().nullable().exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SlideShapeTreesDetails = z.infer<typeof SlideShapeTreesDetailsSchema>

type SlideSlideMastersDetailsType = {
  colorMap?: z.infer<typeof SlideColorMapsDetailsSchema>
  dateCreated?: string
  dateModified?: string
  id?: string
  parentSlide?: z.infer<typeof SlideSlidesDetailsSchema>
  slideId?: string | null
  userCreated?: string
  userModified?: string
}

export const SlideSlideMastersDetailsSchema: z.ZodType<SlideSlideMastersDetailsType> = z.object({
  colorMap: z.lazy(() => SlideColorMapsDetailsSchema).exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.uuid().exactOptional(),
  parentSlide: z.lazy(() => SlideSlidesDetailsSchema).exactOptional(),
  slideId: z.uuid().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SlideSlideMastersDetails = z.infer<typeof SlideSlideMastersDetailsSchema>

type SlideColorMapsDetailsType = {
  accent1?: number
  accent2?: number
  accent3?: number
  accent4?: number
  accent5?: number
  accent6?: number
  background1?: number
  background2?: number
  dateCreated?: string
  dateModified?: string
  followedHyperlink?: number
  hyperlink?: number
  id?: string
  slideMaster?: z.infer<typeof SlideSlideMastersDetailsSchema>
  slideMasterId?: string | null
  text1?: number
  text2?: number
  userCreated?: string
  userModified?: string
}

export const SlideColorMapsDetailsSchema: z.ZodType<SlideColorMapsDetailsType> = z.object({
  accent1: z.int32().exactOptional(),
  accent2: z.int32().exactOptional(),
  accent3: z.int32().exactOptional(),
  accent4: z.int32().exactOptional(),
  accent5: z.int32().exactOptional(),
  accent6: z.int32().exactOptional(),
  background1: z.int32().exactOptional(),
  background2: z.int32().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  followedHyperlink: z.int32().exactOptional(),
  hyperlink: z.int32().exactOptional(),
  id: z.uuid().exactOptional(),
  slideMaster: z.lazy(() => SlideSlideMastersDetailsSchema).exactOptional(),
  slideMasterId: z.uuid().nullable().exactOptional(),
  text1: z.int32().exactOptional(),
  text2: z.int32().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SlideColorMapsDetails = z.infer<typeof SlideColorMapsDetailsSchema>

type SharedImageFillsDetailsType = {
  compressionState?: string | null
  dateCreated?: string
  dateModified?: string
  dpi?: number | null
  effectsJson?: string | null
  fillMap?: z.infer<typeof SharedFillMapDetailsSchema>
  fillMapId?: string | null
  id?: string
  picture?: z.infer<typeof SharedPicturesDetailsSchema>
  rotateWithShape?: boolean
  sourceRectangle?: string | null
  stretch?: boolean
  tile?: string | null
  userCreated?: string
  userModified?: string
}

export const SharedImageFillsDetailsSchema: z.ZodType<SharedImageFillsDetailsType> = z.object({
  compressionState: z.string().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  dpi: z.int32().nullable().exactOptional(),
  effectsJson: z.string().nullable().exactOptional(),
  fillMap: z.lazy(() => SharedFillMapDetailsSchema).exactOptional(),
  fillMapId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  picture: z.lazy(() => SharedPicturesDetailsSchema).exactOptional(),
  rotateWithShape: z.boolean().exactOptional(),
  sourceRectangle: z.string().nullable().exactOptional(),
  stretch: z.boolean().exactOptional(),
  tile: z.string().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SharedImageFillsDetails = z.infer<typeof SharedImageFillsDetailsSchema>

type SharedPicturesDetailsType = {
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  fileExtension?: string | null
  graphicsId?: string | null
  id?: string
  imageFileBlobUrl?: string | null
  imageFill?: z.infer<typeof SharedImageFillsDetailsSchema>
  imageFillsId?: string | null
  name?: string | null
  packageUri?: string | null
  parentGraphic?: z.infer<typeof SlideGraphicsDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const SharedPicturesDetailsSchema: z.ZodType<SharedPicturesDetailsType> = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  fileExtension: z.string().nullable().exactOptional(),
  graphicsId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  imageFileBlobUrl: z.string().nullable().exactOptional(),
  imageFill: z.lazy(() => SharedImageFillsDetailsSchema).exactOptional(),
  imageFillsId: z.uuid().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  parentGraphic: z.lazy(() => SlideGraphicsDetailsSchema).exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SharedPicturesDetails = z.infer<typeof SharedPicturesDetailsSchema>

type SlideGroupsDetailsType = {
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  groupElement?: z.infer<typeof SlideGroupElementsDetailsSchema>
  groupElementId?: string | null
  hidden?: boolean
  id?: string
  name?: string | null
  ooxmlId?: number
  packageUri?: string | null
  svgBlobUrl?: string | null
  title?: string | null
  userCreated?: string
  userModified?: string
}

export const SlideGroupsDetailsSchema: z.ZodType<SlideGroupsDetailsType> = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  groupElement: z.lazy(() => SlideGroupElementsDetailsSchema).exactOptional(),
  groupElementId: z.uuid().nullable().exactOptional(),
  hidden: z.boolean().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  ooxmlId: z.int32().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SlideGroupsDetails = z.infer<typeof SlideGroupsDetailsSchema>

type SlideSmartArtsDetailsType = {
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  graphicsId?: string | null
  id?: string
  name?: string | null
  packageUri?: string | null
  parentGraphic?: z.infer<typeof SlideGraphicsDetailsSchema>
  svgBlobUrl?: string | null
  userCreated?: string
  userModified?: string
}

export const SlideSmartArtsDetailsSchema: z.ZodType<SlideSmartArtsDetailsType> = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  graphicsId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  parentGraphic: z.lazy(() => SlideGraphicsDetailsSchema).exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
  userCreated: z.uuid().exactOptional(),
  userModified: z.uuid().exactOptional(),
})

export type SlideSmartArtsDetails = z.infer<typeof SlideSmartArtsDetailsSchema>

export const ChartAxisDataTypesSchema = z.object({
  description: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  ooxmlName: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type ChartAxisDataTypes = z.infer<typeof ChartAxisDataTypesSchema>

export const ChartChartDataSchema = z.object({
  chartId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
})

export type ChartChartData = z.infer<typeof ChartChartDataSchema>

export const ChartChartDataDTOSchema = z.object({
  categoryNames: z.array(z.string()).nullable().exactOptional(),
  chartId: z.uuid().exactOptional(),
  dataPoints: z.array(z.array(z.number())).nullable().exactOptional(),
  seriesNames: z.array(z.string()).nullable().exactOptional(),
})

export type ChartChartDataDTO = z.infer<typeof ChartChartDataDTOSchema>

export const ChartChartsSchema = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  parentGraphicId: z.uuid().nullable().exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
})

export type ChartCharts = z.infer<typeof ChartChartsSchema>

export const ChartColumnCollectionsSchema = z.object({
  chartDataId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
})

export type ChartColumnCollections = z.infer<typeof ChartColumnCollectionsSchema>

export const ChartColumnsSchema = z.object({
  axisId: z.uuid().nullable().exactOptional(),
  columnCollectionId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  index: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type ChartColumns = z.infer<typeof ChartColumnsSchema>

export const ChartDataPointsSchema = z.object({
  chartDataId: z.uuid().nullable().exactOptional(),
  columnId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  rowId: z.uuid().nullable().exactOptional(),
  value: z.number().exactOptional(),
})

export type ChartDataPoints = z.infer<typeof ChartDataPointsSchema>

export const ChartPlotTypeSchema = z.object({
  id: z.uuid().exactOptional(),
  plotQualifedAssy: z.string().nullable().exactOptional(),
  plotTypeName: z.string().nullable().exactOptional(),
  rowColTypeId: z.int32().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type ChartPlotType = z.infer<typeof ChartPlotTypeSchema>

export const ChartRowColSchema = z.object({
  colName: z.string().nullable().exactOptional(),
  colQualifiedAssy: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  rowName: z.string().nullable().exactOptional(),
  rowQualifedAssy: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type ChartRowCol = z.infer<typeof ChartRowColSchema>

export const ChartRowCollectionsSchema = z.object({
  axisId: z.uuid().nullable().exactOptional(),
  chartDataId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  nameFormatType: z.int32().exactOptional(),
})

export type ChartRowCollections = z.infer<typeof ChartRowCollectionsSchema>

export const ChartRowNameFormatTypesSchema = z.object({
  formatCode: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  powerToolsId: z.int32().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type ChartRowNameFormatTypes = z.infer<typeof ChartRowNameFormatTypesSchema>

export const ChartRowsSchema = z.object({
  id: z.uuid().exactOptional(),
  index: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  rowNameCollectionId: z.uuid().nullable().exactOptional(),
})

export type ChartRows = z.infer<typeof ChartRowsSchema>

export const ChildObjectsSchema = z.object({
  entityId: z.uuid().nullable().exactOptional(),
  entityName: z.string().nullable().exactOptional(),
  objectType: z.string().nullable().exactOptional(),
  parentEntityId: z.uuid().nullable().exactOptional(),
  parentObjectType: z.string().nullable().exactOptional(),
})

export type ChildObjects = z.infer<typeof ChildObjectsSchema>

export const DocumentSchema = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  blobLocation: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  documentTypeId: z.int32().exactOptional(),
  filename: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  ownerGuid: z.uuid().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  storyId: z.uuid().exactOptional(),
  tableStylesXmlBlobUrl: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type Document = z.infer<typeof DocumentSchema>

export const DocumentCloneDTOSchema = z.object({
  id: z.uuid().exactOptional(),
  storyId: z.uuid().exactOptional(),
})

export type DocumentCloneDTO = z.infer<typeof DocumentCloneDTOSchema>

export const DocumentTypeSchema = z.object({
  description: z.string().nullable().exactOptional(),
  fileExtension: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  mimeType: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  ooxmlPackageType: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type DocumentType = z.infer<typeof DocumentTypeSchema>

export const OoxmlDTOSchema = z.object({
  id: z.uuid().nullable().exactOptional(),
  openOfficeXml: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type OoxmlDTO = z.infer<typeof OoxmlDTOSchema>

export const ProblemDetailsSchema = z
  .looseObject({
    detail: z.string().nullable().exactOptional(),
    instance: z.string().nullable().exactOptional(),
    status: z.int32().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    type: z.string().nullable().exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        z.object({}).safeParse(value).success,
    ),
  )

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const SharedColorTransformationAttributesSchema = z.object({
  colorTransformationsId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type SharedColorTransformationAttributes = z.infer<
  typeof SharedColorTransformationAttributesSchema
>

export const SharedColorTransformationsSchema = z.object({
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  solidFillsId: z.uuid().nullable().exactOptional(),
})

export type SharedColorTransformations = z.infer<typeof SharedColorTransformationsSchema>

export const SharedColorTypesSchema = z.object({
  colorSchemeIndexValueEnum: z.int32().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type SharedColorTypes = z.infer<typeof SharedColorTypesSchema>

export const SharedDashTypesSchema = z.object({
  description: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  serializedAs: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type SharedDashTypes = z.infer<typeof SharedDashTypesSchema>

export const SharedEffectAttributesSchema = z.object({
  attributesJson: z.string().nullable().exactOptional(),
  effectId: z.uuid().nullable().exactOptional(),
  effectTypeId: z.int32().exactOptional(),
  id: z.uuid().exactOptional(),
})

export type SharedEffectAttributes = z.infer<typeof SharedEffectAttributesSchema>

export const SharedEffectTypesSchema = z.object({
  description: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type SharedEffectTypes = z.infer<typeof SharedEffectTypesSchema>

export const SharedEffectsSchema = z.object({
  connectorId: z.uuid().nullable().exactOptional(),
  effectMapId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  shapeId: z.uuid().nullable().exactOptional(),
})

export type SharedEffects = z.infer<typeof SharedEffectsSchema>

export const SharedFillMapSchema = z.object({
  connectorId: z.uuid().nullable().exactOptional(),
  effectAttributeId: z.uuid().nullable().exactOptional(),
  fillTypeId: z.int32().exactOptional(),
  id: z.uuid().exactOptional(),
  shapeId: z.uuid().nullable().exactOptional(),
  tableCellId: z.uuid().nullable().exactOptional(),
  themeBackgroundFillId: z.uuid().nullable().exactOptional(),
  themeFillId: z.uuid().nullable().exactOptional(),
})

export type SharedFillMap = z.infer<typeof SharedFillMapSchema>

export const SharedFillTypesSchema = z.object({
  description: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type SharedFillTypes = z.infer<typeof SharedFillTypesSchema>

export const SharedGradientFillsSchema = z.object({
  angle: z.int32().nullable().exactOptional(),
  fillMapId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  isPath: z.boolean().exactOptional(),
  pathType: z.string().nullable().exactOptional(),
  rotateWithShape: z.boolean().exactOptional(),
})

export type SharedGradientFills = z.infer<typeof SharedGradientFillsSchema>

export const SharedGradientStopsSchema = z.object({
  gradientFillsId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  position: z.int32().exactOptional(),
})

export type SharedGradientStops = z.infer<typeof SharedGradientStopsSchema>

export const SharedImageFillsSchema = z.object({
  compressionState: z.string().nullable().exactOptional(),
  dpi: z.int32().nullable().exactOptional(),
  effectsJson: z.string().nullable().exactOptional(),
  fillMapId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  rotateWithShape: z.boolean().exactOptional(),
  sourceRectangle: z.string().nullable().exactOptional(),
  stretch: z.boolean().exactOptional(),
  tile: z.string().nullable().exactOptional(),
})

export type SharedImageFills = z.infer<typeof SharedImageFillsSchema>

export const SharedLineEndSizesSchema = z.object({
  description: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  serializedAs: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type SharedLineEndSizes = z.infer<typeof SharedLineEndSizesSchema>

export const SharedLineEndTypesSchema = z.object({
  description: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  serializedAs: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type SharedLineEndTypes = z.infer<typeof SharedLineEndTypesSchema>

export const SharedLinesSchema = z.object({
  bLtoTRBorderId: z.uuid().nullable().exactOptional(),
  bottomBorderId: z.uuid().nullable().exactOptional(),
  connectorId: z.uuid().nullable().exactOptional(),
  dashTypeId: z.int32().exactOptional(),
  headEndHeightId: z.int32().exactOptional(),
  headEndTypeId: z.int32().exactOptional(),
  headEndWidthId: z.int32().exactOptional(),
  id: z.uuid().exactOptional(),
  leftBorderId: z.uuid().nullable().exactOptional(),
  lineMapId: z.uuid().nullable().exactOptional(),
  rightBorderId: z.uuid().nullable().exactOptional(),
  shapeId: z.uuid().nullable().exactOptional(),
  tLtoBRBorderId: z.uuid().nullable().exactOptional(),
  tailEndHeightId: z.int32().exactOptional(),
  tailEndTypeId: z.int32().exactOptional(),
  tailEndWidthId: z.int32().exactOptional(),
  topBorderId: z.uuid().nullable().exactOptional(),
  weight: z.int32().exactOptional(),
})

export type SharedLines = z.infer<typeof SharedLinesSchema>

export const SharedParagraphSchema = z.object({
  id: z.uuid().exactOptional(),
  number: z.int32().exactOptional(),
  textContainerId: z.uuid().nullable().exactOptional(),
})

export type SharedParagraph = z.infer<typeof SharedParagraphSchema>

export const SharedPicturesSchema = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  fileExtension: z.string().nullable().exactOptional(),
  graphicsId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  imageFileBlobUrl: z.string().nullable().exactOptional(),
  imageFillsId: z.uuid().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
})

export type SharedPictures = z.infer<typeof SharedPicturesSchema>

export const SharedSolidFillsSchema = z.object({
  colorTypeId: z.int32().nullable().exactOptional(),
  fillMapId: z.uuid().nullable().exactOptional(),
  hexValue: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  isUserColor: z.boolean().exactOptional(),
  parentGradientStopId: z.uuid().nullable().exactOptional(),
  parentLineId: z.uuid().nullable().exactOptional(),
  parentTextId: z.uuid().nullable().exactOptional(),
})

export type SharedSolidFills = z.infer<typeof SharedSolidFillsSchema>

export const SharedTextSchema = z.object({
  colorSolidFillsId: z.uuid().nullable().exactOptional(),
  font: z.string().nullable().exactOptional(),
  fontSize: z.int32().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  isBold: z.boolean().exactOptional(),
  isItalic: z.boolean().exactOptional(),
  isThemeFont: z.boolean().exactOptional(),
  isUnderline: z.boolean().exactOptional(),
  paragraphId: z.uuid().nullable().exactOptional(),
  rawText: z.string().nullable().exactOptional(),
  sequence: z.int32().exactOptional(),
})

export type SharedText = z.infer<typeof SharedTextSchema>

export const SharedTextContainerSchema = z.object({
  axisId: z.uuid().nullable().exactOptional(),
  chartId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  outerXml: z.string().nullable().exactOptional(),
  shapeId: z.uuid().nullable().exactOptional(),
  tableCellId: z.uuid().nullable().exactOptional(),
})

export type SharedTextContainer = z.infer<typeof SharedTextContainerSchema>

export const SlideColorMapsSchema = z.object({
  accent1: z.int32().exactOptional(),
  accent2: z.int32().exactOptional(),
  accent3: z.int32().exactOptional(),
  accent4: z.int32().exactOptional(),
  accent5: z.int32().exactOptional(),
  accent6: z.int32().exactOptional(),
  background1: z.int32().exactOptional(),
  background2: z.int32().exactOptional(),
  followedHyperlink: z.int32().exactOptional(),
  hyperlink: z.int32().exactOptional(),
  id: z.uuid().exactOptional(),
  slideMasterId: z.uuid().nullable().exactOptional(),
  text1: z.int32().exactOptional(),
  text2: z.int32().exactOptional(),
})

export type SlideColorMaps = z.infer<typeof SlideColorMapsSchema>

export const SlideConnectorSchema = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  endConnectionIdx: z.int32().exactOptional(),
  endConnectionShapeId: z.uuid().nullable().exactOptional(),
  flipHorizontal: z.boolean().exactOptional(),
  flipVertical: z.boolean().exactOptional(),
  freeFormPathXml: z.string().nullable().exactOptional(),
  groupElementsId: z.uuid().nullable().exactOptional(),
  hidden: z.boolean().exactOptional(),
  id: z.uuid().exactOptional(),
  isThemeEffect: z.boolean().exactOptional(),
  isThemeFill: z.boolean().exactOptional(),
  isThemeLine: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
  ooxmlId: z.int32().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  presetTypeId: z.string().nullable().exactOptional(),
  rotation: z.int32().exactOptional(),
  startConnectionIdx: z.int32().exactOptional(),
  startConnectionShapeId: z.uuid().nullable().exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
})

export type SlideConnector = z.infer<typeof SlideConnectorSchema>

export const SlideGraphicTypesSchema = z.object({
  description: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type SlideGraphicTypes = z.infer<typeof SlideGraphicTypesSchema>

export const SlideGraphicsSchema = z.object({
  graphicTypeId: z.int32().exactOptional(),
  groupElementsId: z.uuid().nullable().exactOptional(),
  height: z.int32().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  ooxmlId: z.int32().exactOptional(),
  width: z.int32().exactOptional(),
  xOffset: z.int32().exactOptional(),
  yOffset: z.int32().exactOptional(),
})

export type SlideGraphics = z.infer<typeof SlideGraphicsSchema>

export const SlideGroupElementTypesSchema = z.object({
  description: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type SlideGroupElementTypes = z.infer<typeof SlideGroupElementTypesSchema>

export const SlideGroupElementsSchema = z.object({
  groupElementTypeId: z.int32().exactOptional(),
  groupElementTypePk: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  parentGroupElementId: z.uuid().nullable().exactOptional(),
  shapeTreeId: z.uuid().nullable().exactOptional(),
  ultimateParentShapeTreeId: z.uuid().nullable().exactOptional(),
})

export type SlideGroupElements = z.infer<typeof SlideGroupElementsSchema>

export const SlideGroupsSchema = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  groupElementId: z.uuid().nullable().exactOptional(),
  hidden: z.boolean().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  ooxmlId: z.int32().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type SlideGroups = z.infer<typeof SlideGroupsSchema>

export const SlideShapeTreesSchema = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  groupElementId: z.uuid().nullable().exactOptional(),
  hidden: z.boolean().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  ooxmlId: z.int32().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  slideId: z.uuid().nullable().exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type SlideShapeTrees = z.infer<typeof SlideShapeTreesSchema>

export const SlideShapesSchema = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  flipHorizontal: z.boolean().exactOptional(),
  flipVertical: z.boolean().exactOptional(),
  freeFormPathXml: z.string().nullable().exactOptional(),
  groupElementsId: z.uuid().nullable().exactOptional(),
  height: z.int32().exactOptional(),
  hidden: z.boolean().exactOptional(),
  id: z.uuid().exactOptional(),
  isThemeEffect: z.boolean().exactOptional(),
  isThemeFill: z.boolean().exactOptional(),
  isThemeLine: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
  ooxmlId: z.int32().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  presetTypeId: z.string().nullable().exactOptional(),
  rotation: z.int32().exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
  width: z.int32().exactOptional(),
  xOffset: z.int32().exactOptional(),
  yOffset: z.int32().exactOptional(),
})

export type SlideShapes = z.infer<typeof SlideShapesSchema>

export const SlideSlideMastersSchema = z.object({
  id: z.uuid().exactOptional(),
  slideId: z.uuid().nullable().exactOptional(),
})

export type SlideSlideMasters = z.infer<typeof SlideSlideMastersSchema>

export const SlideSlidesSchema = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  documentId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  number: z.int32().exactOptional(),
  ooxmlId: z.int32().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  slideDocumentUrl: z.string().nullable().exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
})

export type SlideSlides = z.infer<typeof SlideSlidesSchema>

export const SlideSmartArtsSchema = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  graphicsId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
})

export type SlideSmartArts = z.infer<typeof SlideSmartArtsSchema>

export const TableBordersSchema = z.object({
  cellId: z.uuid().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
})

export type TableBorders = z.infer<typeof TableBordersSchema>

export const TableCellsSchema = z.object({
  columnId: z.uuid().nullable().exactOptional(),
  columnSpan: z.int32().exactOptional(),
  id: z.uuid().exactOptional(),
  isMergedHorozontal: z.boolean().exactOptional(),
  isMergedVertical: z.boolean().exactOptional(),
  rowId: z.uuid().nullable().exactOptional(),
  rowSpan: z.int32().exactOptional(),
})

export type TableCells = z.infer<typeof TableCellsSchema>

export const TableColumnsSchema = z.object({
  id: z.uuid().exactOptional(),
  index: z.int32().exactOptional(),
  tableId: z.uuid().nullable().exactOptional(),
  width: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type TableColumns = z.infer<typeof TableColumnsSchema>

export const TableRowsSchema = z.object({
  height: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z.uuid().exactOptional(),
  index: z.int32().exactOptional(),
  tableId: z.uuid().nullable().exactOptional(),
})

export type TableRows = z.infer<typeof TableRowsSchema>

export const TableTableDataDTOSchema = z.object({
  tableData: z.array(z.array(z.string())).nullable().exactOptional(),
  tableId: z.uuid().exactOptional(),
})

export type TableTableDataDTO = z.infer<typeof TableTableDataDTOSchema>

export const TableTablesSchema = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  hasStylePart: z.boolean().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  parentGraphicId: z.uuid().nullable().exactOptional(),
  stylePartOuterXml: z.string().nullable().exactOptional(),
  svgBlobUrl: z.string().nullable().exactOptional(),
})

export type TableTables = z.infer<typeof TableTablesSchema>

export const ThemeBackgroundFillsSchema = z.object({
  id: z.uuid().exactOptional(),
  intensityId: z.int32().exactOptional(),
  themeId: z.uuid().nullable().exactOptional(),
})

export type ThemeBackgroundFills = z.infer<typeof ThemeBackgroundFillsSchema>

export const ThemeColorsSchema = z.object({
  accent1: z.string().nullable().exactOptional(),
  accent2: z.string().nullable().exactOptional(),
  accent3: z.string().nullable().exactOptional(),
  accent4: z.string().nullable().exactOptional(),
  accent5: z.string().nullable().exactOptional(),
  accent6: z.string().nullable().exactOptional(),
  dark1: z.string().nullable().exactOptional(),
  dark2: z.string().nullable().exactOptional(),
  followedHyperlink: z.string().nullable().exactOptional(),
  hyperlink: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  light1: z.string().nullable().exactOptional(),
  light2: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  themeId: z.uuid().nullable().exactOptional(),
})

export type ThemeColors = z.infer<typeof ThemeColorsSchema>

export const ThemeCustomColorsSchema = z.object({
  hexValue: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  themeId: z.uuid().nullable().exactOptional(),
})

export type ThemeCustomColors = z.infer<typeof ThemeCustomColorsSchema>

export const ThemeEffectMapSchema = z.object({
  id: z.uuid().exactOptional(),
  intensityId: z.int32().exactOptional(),
  themeId: z.uuid().nullable().exactOptional(),
})

export type ThemeEffectMap = z.infer<typeof ThemeEffectMapSchema>

export const ThemeFillsSchema = z.object({
  id: z.uuid().exactOptional(),
  intensityId: z.int32().exactOptional(),
  themeId: z.uuid().nullable().exactOptional(),
})

export type ThemeFills = z.infer<typeof ThemeFillsSchema>

export const ThemeFontsSchema = z.object({
  bodyFont: z.string().nullable().exactOptional(),
  headingFont: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  themeId: z.uuid().nullable().exactOptional(),
})

export type ThemeFonts = z.infer<typeof ThemeFontsSchema>

export const ThemeIntensitySchema = z.object({
  description: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type ThemeIntensity = z.infer<typeof ThemeIntensitySchema>

export const ThemeLineMapSchema = z.object({
  id: z.uuid().exactOptional(),
  intensityId: z.int32().exactOptional(),
  themeId: z.uuid().nullable().exactOptional(),
})

export type ThemeLineMap = z.infer<typeof ThemeLineMapSchema>

export const ThemeThemesSchema = z.object({
  baseElementBlobUrl: z.string().nullable().exactOptional(),
  changedBaseElementBlobUrl: z.string().nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  packageUri: z.string().nullable().exactOptional(),
  slideId: z.uuid().nullable().exactOptional(),
})

export type ThemeThemes = z.infer<typeof ThemeThemesSchema>

export const getChartsAxesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ChartAxesSchema,
})

export const getChartsAxisDataTypesHandler = defineHandler({
  response: z.array(ChartAxisDataTypesSchema),
})

export const getChartsAxisDataTypesTypeIdTypeIdHandler = defineHandler({
  param: z.object({
    type_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ChartAxisDataTypesSchema,
})

export const getChartsAxisDataTypesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: ChartAxisDataTypesSchema,
})

export const getChartsChartDataIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ChartChartDataSchema,
})

export const getChartsChartUpdateIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: ChartChartDataDTOSchema,
})

export const putChartsChartUpdateIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'The Chart Id' }) }),
  json: ChartChartDataDTOSchema,
})

export const getChartsChildObjectsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.array(ChildObjectsSchema),
})

export const getChartsColumnCollectionsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ChartColumnCollectionsSchema,
})

export const getChartsColumnsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ChartColumnsSchema,
})

export const getChartsDataPointsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ChartDataPointsSchema,
})

export const getChartsDetailsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ChartChartsDetailsSchema,
})

export const getChartsOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ updated: z.stringbool().default(true).exactOptional() }),
  response: OoxmlDTOSchema,
})

export const putChartsOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: OoxmlDTOSchema,
})

export const getChartsPlotTypeHandler = defineHandler({ response: z.array(ChartPlotTypeSchema) })

export const getChartsPlotTypeTypeIdTypeIdHandler = defineHandler({
  param: z.object({
    type_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ChartPlotTypeSchema,
})

export const getChartsPlotTypeIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: ChartPlotTypeSchema,
})

export const getChartsRowColHandler = defineHandler({ response: z.array(ChartRowColSchema) })

export const getChartsRowColTypeIdTypeIdHandler = defineHandler({
  param: z.object({
    type_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ChartRowColSchema,
})

export const getChartsRowColIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: ChartRowColSchema,
})

export const getChartsRowCollectionsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ChartRowCollectionsSchema,
})

export const getChartsRowNameFormatTypesHandler = defineHandler({
  response: z.array(ChartRowNameFormatTypesSchema),
})

export const getChartsRowNameFormatTypesTypeIdTypeIdHandler = defineHandler({
  param: z.object({
    type_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ChartRowNameFormatTypesSchema,
})

export const getChartsRowNameFormatTypesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: ChartRowNameFormatTypesSchema,
})

export const getChartsRowsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ChartRowsSchema,
})

export const getChartsSvgIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ use_cache: z.stringbool().default(false).exactOptional() }),
})

export const getChartsIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
  response: ChartChartsSchema,
})

export const getConnectionShapesChildObjectsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.array(ChildObjectsSchema),
})

export const getConnectionShapesDetailsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SlideConnectorDetailsSchema,
})

export const getConnectionShapesOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ updated: z.stringbool().default(true).exactOptional() }),
  response: OoxmlDTOSchema,
})

export const putConnectionShapesOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: OoxmlDTOSchema,
})

export const getConnectionShapesSvgIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ use_cache: z.stringbool().default(false).exactOptional() }),
})

export const getConnectionShapesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
  response: SlideConnectorSchema,
})

export const postDocumentsHandler = defineHandler({
  form: z.object({
    file: z.file().meta({ description: 'The file to upload.  Must be of type .pptx, ppt' }),
    storyId: z.uuid().meta({ description: 'The story_id of the document being uploaded.' }),
  }),
  response: z.array(DocumentSchema),
})

export const getDocumentsChildObjectsIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: z.array(ChildObjectsSchema),
})

export const postDocumentsCloneIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'the Source document Id' }) }),
  json: DocumentCloneDTOSchema,
  response: DocumentSchema,
})

export const getDocumentsDocumentTypeHandler = defineHandler({
  response: z.array(DocumentTypeSchema),
})

export const getDocumentsDocumentTypeTypeIdTypeIdHandler = defineHandler({
  param: z.object({
    type_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: DocumentTypeSchema,
})

export const getDocumentsDocumentTypeIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: DocumentTypeSchema,
})

export const getDocumentsDownloadIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ orginal: z.stringbool().default(false).exactOptional() }),
})

export const getDocumentsIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: DocumentSchema,
})

export const deleteDocumentsIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
})

export const getGroupsChildObjectsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.array(ChildObjectsSchema),
})

export const getGroupsDetailsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SlideGroupsDetailsSchema,
})

export const getGroupsOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ updated: z.stringbool().default(true).exactOptional() }),
  response: OoxmlDTOSchema,
})

export const putGroupsOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: OoxmlDTOSchema,
})

export const getGroupsSvgIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ use_cache: z.stringbool().default(false).exactOptional() }),
})

export const getGroupsIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
  response: SlideGroupsSchema,
})

export const getImagesChildObjectsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.array(ChildObjectsSchema),
})

export const getImagesDetailsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SharedPicturesDetailsSchema,
})

export const putImagesGetImageIdHandler = defineHandler({
  param: z.object({ Id: z.uuid().meta({ description: 'The Image Id' }) }),
})

export const getImagesOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ updated: z.stringbool().default(true).exactOptional() }),
  response: OoxmlDTOSchema,
})

export const putImagesOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: OoxmlDTOSchema,
})

export const getImagesSvgIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ use_cache: z.stringbool().default(false).exactOptional() }),
})

export const getImagesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
  response: SharedPicturesSchema,
})

export const getShapeTreesChildObjectsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.array(ChildObjectsSchema),
})

export const getShapeTreesDetailsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SlideShapeTreesDetailsSchema,
})

export const getShapeTreesOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ updated: z.stringbool().default(true).exactOptional() }),
  response: OoxmlDTOSchema,
})

export const putShapeTreesOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: OoxmlDTOSchema,
})

export const getShapeTreesSvgIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ use_cache: z.stringbool().default(false).exactOptional() }),
})

export const getShapeTreesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
  response: SlideShapeTreesSchema,
})

export const getShapesChildObjectsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.array(ChildObjectsSchema),
})

export const getShapesDetailsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SlideShapesDetailsSchema,
})

export const getShapesOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ updated: z.stringbool().default(true).exactOptional() }),
  response: OoxmlDTOSchema,
})

export const putShapesOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: OoxmlDTOSchema,
})

export const getShapesSvgIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ use_cache: z.stringbool().default(false).exactOptional() }),
})

export const getShapesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
  response: SlideShapesSchema,
})

export const getSharedColorTransformationAttributesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SharedColorTransformationAttributesSchema,
})

export const getSharedColorTransformationsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SharedColorTransformationsSchema,
})

export const getSharedColorTypesHandler = defineHandler({
  response: z.array(SharedColorTypesSchema),
})

export const getSharedColorTypesTypeIdTypeIdHandler = defineHandler({
  param: z.object({
    type_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SharedColorTypesSchema,
})

export const getSharedColorTypesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: SharedColorTypesSchema,
})

export const getSharedDashTypesHandler = defineHandler({ response: z.array(SharedDashTypesSchema) })

export const getSharedDashTypesTypeIdTypeIdHandler = defineHandler({
  param: z.object({
    type_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SharedDashTypesSchema,
})

export const getSharedDashTypesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: SharedDashTypesSchema,
})

export const getSharedEffectAttributesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SharedEffectAttributesSchema,
})

export const getSharedEffectTypesHandler = defineHandler({
  response: z.array(SharedEffectTypesSchema),
})

export const getSharedEffectTypesTypeIdTypeIdHandler = defineHandler({
  param: z.object({
    type_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SharedEffectTypesSchema,
})

export const getSharedEffectTypesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: SharedEffectTypesSchema,
})

export const getSharedEffectsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SharedEffectsSchema,
})

export const getSharedFillMapIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SharedFillMapSchema,
})

export const getSharedFillTypesHandler = defineHandler({ response: z.array(SharedFillTypesSchema) })

export const getSharedFillTypesTypeIdTypeIdHandler = defineHandler({
  param: z.object({
    type_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SharedFillTypesSchema,
})

export const getSharedFillTypesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: SharedFillTypesSchema,
})

export const getSharedGradientFillsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SharedGradientFillsSchema,
})

export const getSharedGradientStopsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SharedGradientStopsSchema,
})

export const getSharedImageFillsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SharedImageFillsSchema,
})

export const getSharedLineEndSizesHandler = defineHandler({
  response: z.array(SharedLineEndSizesSchema),
})

export const getSharedLineEndSizesTypeIdTypeIdHandler = defineHandler({
  param: z.object({
    type_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SharedLineEndSizesSchema,
})

export const getSharedLineEndSizesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: SharedLineEndSizesSchema,
})

export const getSharedLineEndTypesHandler = defineHandler({
  response: z.array(SharedLineEndTypesSchema),
})

export const getSharedLineEndTypesTypeIdTypeIdHandler = defineHandler({
  param: z.object({
    type_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SharedLineEndTypesSchema,
})

export const getSharedLineEndTypesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: SharedLineEndTypesSchema,
})

export const getSharedLinesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SharedLinesSchema,
})

export const getSharedParagraphIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SharedParagraphSchema,
})

export const getSharedSolidFillsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SharedSolidFillsSchema,
})

export const getSharedTextIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SharedTextSchema,
})

export const getSharedTextContainerIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SharedTextContainerSchema,
})

export const getSlidesChildObjectsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.array(ChildObjectsSchema),
})

export const getSlidesColorMapsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SlideColorMapsSchema,
})

export const getSlidesDetailsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SlideSlidesDetailsSchema,
})

export const getSlidesGraphicTypesHandler = defineHandler({
  response: z.array(SlideGraphicTypesSchema),
})

export const getSlidesGraphicTypesTypeIdTypeIdHandler = defineHandler({
  param: z.object({
    type_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SlideGraphicTypesSchema,
})

export const getSlidesGraphicTypesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: SlideGraphicTypesSchema,
})

export const getSlidesGraphicsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SlideGraphicsSchema,
})

export const getSlidesGroupElementTypesHandler = defineHandler({
  response: z.array(SlideGroupElementTypesSchema),
})

export const getSlidesGroupElementTypesTypeIdTypeIdHandler = defineHandler({
  param: z.object({
    type_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SlideGroupElementTypesSchema,
})

export const getSlidesGroupElementTypesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: SlideGroupElementTypesSchema,
})

export const getSlidesGroupElementsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SlideGroupElementsSchema,
})

export const getSlidesOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ updated: z.stringbool().default(true).exactOptional() }),
  response: OoxmlDTOSchema,
})

export const putSlidesOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: OoxmlDTOSchema,
})

export const getSlidesSlideMastersIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SlideSlideMastersSchema,
})

export const getSlidesSvgIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ use_cache: z.stringbool().default(false).exactOptional() }),
})

export const getSlidesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
  response: SlideSlidesSchema,
})

export const getSmartArtsChildObjectsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.array(ChildObjectsSchema),
})

export const getSmartArtsDetailsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SlideSmartArtsDetailsSchema,
})

export const getSmartArtsOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ updated: z.stringbool().default(true).exactOptional() }),
  response: OoxmlDTOSchema,
})

export const putSmartArtsOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: OoxmlDTOSchema,
})

export const getSmartArtsSvgIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ use_cache: z.stringbool().default(false).exactOptional() }),
})

export const getSmartArtsIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
  response: SlideSmartArtsSchema,
})

export const getTablesBordersIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: TableBordersSchema,
})

export const getTablesCellsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: TableCellsSchema,
})

export const getTablesChildObjectsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.array(ChildObjectsSchema),
})

export const getTablesColumnsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: TableColumnsSchema,
})

export const getTablesDetailsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: TableTablesDetailsSchema,
})

export const getTablesOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ updated: z.stringbool().default(true).exactOptional() }),
  response: OoxmlDTOSchema,
})

export const putTablesOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: OoxmlDTOSchema,
})

export const getTablesRowsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: TableRowsSchema,
})

export const getTablesSvgIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ use_cache: z.stringbool().default(false).exactOptional() }),
})

export const getTablesTableUpdateIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: TableTableDataDTOSchema,
})

export const putTablesTableUpdateIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: TableTableDataDTOSchema,
})

export const getTablesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
  response: TableTablesSchema,
})

export const getThemesBackgroundFillsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ThemeBackgroundFillsSchema,
})

export const getThemesChildObjectsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.array(ChildObjectsSchema),
})

export const getThemesColorsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ThemeColorsSchema,
})

export const getThemesCustomColorsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ThemeCustomColorsSchema,
})

export const getThemesDetailsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ThemeThemesDetailsSchema,
})

export const getThemesEffectMapIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ThemeEffectMapSchema,
})

export const getThemesFillsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ThemeFillsSchema,
})

export const getThemesFontsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ThemeFontsSchema,
})

export const getThemesIntensityHandler = defineHandler({ response: z.array(ThemeIntensitySchema) })

export const getThemesIntensityTypeIdTypeIdHandler = defineHandler({
  param: z.object({
    type_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ThemeIntensitySchema,
})

export const getThemesIntensityIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: '' }) }),
  response: ThemeIntensitySchema,
})

export const getThemesLineMapIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ThemeLineMapSchema,
})

export const getThemesOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ updated: z.stringbool().default(true).exactOptional() }),
  response: OoxmlDTOSchema,
})

export const putThemesOpenOfficeXmlIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: OoxmlDTOSchema,
})

export const getThemesSvgIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ use_cache: z.stringbool().default(false).exactOptional() }),
})

export const getThemesIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
  response: ThemeThemesSchema,
})
