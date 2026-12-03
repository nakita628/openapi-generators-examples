import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ChartAxesSchema = Schema.Struct({
  axisDataTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  chartsId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  ooxmlId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ChartAxes = Schema.Schema.Type<typeof ChartAxesSchema>

export const SlideGroupElementTypesDetailsSchema = Schema.Struct({
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type SlideGroupElementTypesDetails = Schema.Schema.Type<
  typeof SlideGroupElementTypesDetailsSchema
>

type ChartAxesDetailsType = {
  axisDataTypeId?: number
  chart?: Schema.Schema.Type<typeof ChartChartsDetailsSchema>
  chartsId?: string
  dateCreated?: string
  dateModified?: string
  id?: string
  ooxmlId?: number
  titleTextContainer?: Schema.Schema.Type<typeof SharedTextContainerDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const ChartAxesDetailsSchema: Schema.Codec<ChartAxesDetailsType, unknown> = Schema.Struct({
  axisDataTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  chart: Schema.optionalKey(Schema.suspend(() => ChartChartsDetailsSchema)),
  chartsId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  ooxmlId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  titleTextContainer: Schema.optionalKey(Schema.suspend(() => SharedTextContainerDetailsSchema)),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type ChartAxesDetails = Schema.Schema.Type<typeof ChartAxesDetailsSchema>

type ChartChartsDetailsType = {
  axes?: readonly Schema.Schema.Type<typeof ChartAxesDetailsSchema>[] | null
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  chartData?: Schema.Schema.Type<typeof ChartChartDataDetailsSchema>
  dateCreated?: string
  dateModified?: string
  id?: string
  name?: string | null
  packageUri?: string | null
  parentGraphic?: Schema.Schema.Type<typeof SlideGraphicsDetailsSchema>
  parentGraphicId?: string | null
  svgBlobUrl?: string | null
  titleTextContainer?: Schema.Schema.Type<typeof SharedTextContainerDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const ChartChartsDetailsSchema: Schema.Codec<ChartChartsDetailsType, unknown> =
  Schema.Struct({
    axes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => ChartAxesDetailsSchema))),
    ),
    baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    chartData: Schema.optionalKey(Schema.suspend(() => ChartChartDataDetailsSchema)),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parentGraphic: Schema.optionalKey(Schema.suspend(() => SlideGraphicsDetailsSchema)),
    parentGraphicId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    titleTextContainer: Schema.optionalKey(Schema.suspend(() => SharedTextContainerDetailsSchema)),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type ChartChartsDetails = Schema.Schema.Type<typeof ChartChartsDetailsSchema>

type ChartChartDataDetailsType = {
  chart?: Schema.Schema.Type<typeof ChartChartsDetailsSchema>
  chartId?: string | null
  columnCollection?: Schema.Schema.Type<typeof ChartColumnCollectionsDetailsSchema>
  dataPoints?: readonly Schema.Schema.Type<typeof ChartDataPointsDetailsSchema>[] | null
  dateCreated?: string
  dateModified?: string
  id?: string
  rowCollection?: Schema.Schema.Type<typeof ChartRowCollectionsDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const ChartChartDataDetailsSchema: Schema.Codec<ChartChartDataDetailsType, unknown> =
  Schema.Struct({
    chart: Schema.optionalKey(Schema.suspend(() => ChartChartsDetailsSchema)),
    chartId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    columnCollection: Schema.optionalKey(Schema.suspend(() => ChartColumnCollectionsDetailsSchema)),
    dataPoints: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => ChartDataPointsDetailsSchema))),
    ),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    rowCollection: Schema.optionalKey(Schema.suspend(() => ChartRowCollectionsDetailsSchema)),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type ChartChartDataDetails = Schema.Schema.Type<typeof ChartChartDataDetailsSchema>

type ChartColumnCollectionsDetailsType = {
  chartData?: Schema.Schema.Type<typeof ChartChartDataDetailsSchema>
  chartDataId?: string | null
  columns?: readonly Schema.Schema.Type<typeof ChartColumnsDetailsSchema>[] | null
  dateCreated?: string
  dateModified?: string
  id?: string
  userCreated?: string
  userModified?: string
}

export const ChartColumnCollectionsDetailsSchema: Schema.Codec<
  ChartColumnCollectionsDetailsType,
  unknown
> = Schema.Struct({
  chartData: Schema.optionalKey(Schema.suspend(() => ChartChartDataDetailsSchema)),
  chartDataId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  columns: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.suspend(() => ChartColumnsDetailsSchema))),
  ),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type ChartColumnCollectionsDetails = Schema.Schema.Type<
  typeof ChartColumnCollectionsDetailsSchema
>

type ChartColumnsDetailsType = {
  axis?: Schema.Schema.Type<typeof ChartAxesDetailsSchema>
  axisId?: string | null
  columnCollection?: Schema.Schema.Type<typeof ChartColumnCollectionsDetailsSchema>
  columnCollectionId?: string | null
  dateCreated?: string
  dateModified?: string
  id?: string
  index?: number
  name?: string | null
  userCreated?: string
  userModified?: string
}

export const ChartColumnsDetailsSchema: Schema.Codec<ChartColumnsDetailsType, unknown> =
  Schema.Struct({
    axis: Schema.optionalKey(Schema.suspend(() => ChartAxesDetailsSchema)),
    axisId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    columnCollection: Schema.optionalKey(Schema.suspend(() => ChartColumnCollectionsDetailsSchema)),
    columnCollectionId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type ChartColumnsDetails = Schema.Schema.Type<typeof ChartColumnsDetailsSchema>

type ChartDataPointsDetailsType = {
  chartData?: Schema.Schema.Type<typeof ChartChartDataDetailsSchema>
  chartDataId?: string | null
  column?: Schema.Schema.Type<typeof ChartColumnsDetailsSchema>
  columnId?: string | null
  dateCreated?: string
  dateModified?: string
  id?: string
  row?: Schema.Schema.Type<typeof ChartRowsDetailsSchema>
  rowId?: string | null
  userCreated?: string
  userModified?: string
  value?: number
}

export const ChartDataPointsDetailsSchema: Schema.Codec<ChartDataPointsDetailsType, unknown> =
  Schema.Struct({
    chartData: Schema.optionalKey(Schema.suspend(() => ChartChartDataDetailsSchema)),
    chartDataId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    column: Schema.optionalKey(Schema.suspend(() => ChartColumnsDetailsSchema)),
    columnId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    row: Schema.optionalKey(Schema.suspend(() => ChartRowsDetailsSchema)),
    rowId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    value: Schema.optionalKey(Schema.Number),
  })

export type ChartDataPointsDetails = Schema.Schema.Type<typeof ChartDataPointsDetailsSchema>

type ChartRowsDetailsType = {
  dateCreated?: string
  dateModified?: string
  id?: string
  index?: number
  name?: string | null
  rowNameCollection?: Schema.Schema.Type<typeof ChartRowCollectionsDetailsSchema>
  rowNameCollectionId?: string | null
  userCreated?: string
  userModified?: string
}

export const ChartRowsDetailsSchema: Schema.Codec<ChartRowsDetailsType, unknown> = Schema.Struct({
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  rowNameCollection: Schema.optionalKey(Schema.suspend(() => ChartRowCollectionsDetailsSchema)),
  rowNameCollectionId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type ChartRowsDetails = Schema.Schema.Type<typeof ChartRowsDetailsSchema>

type ChartRowCollectionsDetailsType = {
  axis?: Schema.Schema.Type<typeof ChartAxesDetailsSchema>
  axisId?: string | null
  chartData?: Schema.Schema.Type<typeof ChartChartDataDetailsSchema>
  chartDataId?: string | null
  dateCreated?: string
  dateModified?: string
  id?: string
  nameFormatType?: number
  rows?: readonly Schema.Schema.Type<typeof ChartRowsDetailsSchema>[] | null
  userCreated?: string
  userModified?: string
}

export const ChartRowCollectionsDetailsSchema: Schema.Codec<
  ChartRowCollectionsDetailsType,
  unknown
> = Schema.Struct({
  axis: Schema.optionalKey(Schema.suspend(() => ChartAxesDetailsSchema)),
  axisId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  chartData: Schema.optionalKey(Schema.suspend(() => ChartChartDataDetailsSchema)),
  chartDataId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  nameFormatType: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  rows: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.suspend(() => ChartRowsDetailsSchema))),
  ),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type ChartRowCollectionsDetails = Schema.Schema.Type<typeof ChartRowCollectionsDetailsSchema>

type SlideGraphicsDetailsType = {
  chart?: Schema.Schema.Type<typeof ChartChartsDetailsSchema>
  dateCreated?: string
  dateModified?: string
  graphicTypeId?: number
  groupElement?: Schema.Schema.Type<typeof SlideGroupElementsDetailsSchema>
  groupElementsId?: string | null
  height?: number
  id?: string
  name?: string | null
  ooxmlId?: number
  picture?: Schema.Schema.Type<typeof SharedPicturesDetailsSchema>
  smartArt?: Schema.Schema.Type<typeof SlideSmartArtsDetailsSchema>
  table?: Schema.Schema.Type<typeof TableTablesDetailsSchema>
  userCreated?: string
  userModified?: string
  width?: number
  xOffset?: number
  yOffset?: number
}

export const SlideGraphicsDetailsSchema: Schema.Codec<SlideGraphicsDetailsType, unknown> =
  Schema.Struct({
    chart: Schema.optionalKey(Schema.suspend(() => ChartChartsDetailsSchema)),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    graphicTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    groupElement: Schema.optionalKey(Schema.suspend(() => SlideGroupElementsDetailsSchema)),
    groupElementsId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Foreign key to the GroupElements object',
      }),
    ),
    height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ooxmlId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    picture: Schema.optionalKey(Schema.suspend(() => SharedPicturesDetailsSchema)),
    smartArt: Schema.optionalKey(Schema.suspend(() => SlideSmartArtsDetailsSchema)),
    table: Schema.optionalKey(Schema.suspend(() => TableTablesDetailsSchema)),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    xOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    yOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }).annotate({
    description:
      'The graphics class provides a bridge between the Slides and \r\nlower level models including Charts, Tables, Pictures, and SmartArts',
  })

export type SlideGraphicsDetails = Schema.Schema.Type<typeof SlideGraphicsDetailsSchema>

type SlideGroupElementsDetailsType = {
  childGroupElements?: readonly SlideGroupElementsDetailsType[] | null
  connector?: Schema.Schema.Type<typeof SlideConnectorDetailsSchema>
  dateCreated?: string
  dateModified?: string
  graphic?: Schema.Schema.Type<typeof SlideGraphicsDetailsSchema>
  group?: Schema.Schema.Type<typeof SlideGroupsDetailsSchema>
  groupElementTypeId?: number
  groupElementTypePk?: string | null
  id?: string
  parentGroupElement?: SlideGroupElementsDetailsType
  parentGroupElementId?: string | null
  shape?: Schema.Schema.Type<typeof SlideShapesDetailsSchema>
  shapeTree?: Schema.Schema.Type<typeof SlideShapeTreesDetailsSchema>
  shapeTreeId?: string | null
  typeInfo?: Schema.Schema.Type<typeof SlideGroupElementTypesDetailsSchema>
  ultimateParentShapeTreeId?: string | null
  userCreated?: string
  userModified?: string
}

export const SlideGroupElementsDetailsSchema: Schema.Codec<SlideGroupElementsDetailsType, unknown> =
  Schema.Struct({
    childGroupElements: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => SlideGroupElementsDetailsSchema))),
    ),
    connector: Schema.optionalKey(Schema.suspend(() => SlideConnectorDetailsSchema)),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    graphic: Schema.optionalKey(Schema.suspend(() => SlideGraphicsDetailsSchema)),
    group: Schema.optionalKey(Schema.suspend(() => SlideGroupsDetailsSchema)),
    groupElementTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    groupElementTypePk: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    parentGroupElement: Schema.optionalKey(Schema.suspend(() => SlideGroupElementsDetailsSchema)),
    parentGroupElementId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    shape: Schema.optionalKey(Schema.suspend(() => SlideShapesDetailsSchema)),
    shapeTree: Schema.optionalKey(Schema.suspend(() => SlideShapeTreesDetailsSchema)),
    shapeTreeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    typeInfo: Schema.optionalKey(SlideGroupElementTypesDetailsSchema),
    ultimateParentShapeTreeId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())),
    ),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type SlideGroupElementsDetails = Schema.Schema.Type<typeof SlideGroupElementsDetailsSchema>

type SlideConnectorDetailsType = {
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  effect?: Schema.Schema.Type<typeof SharedEffectsDetailsSchema>
  endConnectionIdx?: number
  endConnectionShape?: Schema.Schema.Type<typeof SlideShapesDetailsSchema>
  endConnectionShapeId?: string | null
  fillMap?: Schema.Schema.Type<typeof SharedFillMapDetailsSchema>
  flipHorizontal?: boolean
  flipVertical?: boolean
  freeFormPathXml?: string | null
  groupElement?: Schema.Schema.Type<typeof SlideGroupElementsDetailsSchema>
  groupElementsId?: string | null
  hidden?: boolean
  id?: string
  isThemeEffect?: boolean
  isThemeFill?: boolean
  isThemeLine?: boolean
  line?: Schema.Schema.Type<typeof SharedLinesDetailsSchema>
  name?: string | null
  ooxmlId?: number
  packageUri?: string | null
  presetTypeId?: string | null
  rotation?: number
  startConnectionIdx?: number
  startConnectionShape?: Schema.Schema.Type<typeof SlideShapesDetailsSchema>
  startConnectionShapeId?: string | null
  svgBlobUrl?: string | null
  userCreated?: string
  userModified?: string
}

export const SlideConnectorDetailsSchema: Schema.Codec<SlideConnectorDetailsType, unknown> =
  Schema.Struct({
    baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    effect: Schema.optionalKey(Schema.suspend(() => SharedEffectsDetailsSchema)),
    endConnectionIdx: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    endConnectionShape: Schema.optionalKey(Schema.suspend(() => SlideShapesDetailsSchema)),
    endConnectionShapeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    fillMap: Schema.optionalKey(Schema.suspend(() => SharedFillMapDetailsSchema)),
    flipHorizontal: Schema.optionalKey(Schema.Boolean),
    flipVertical: Schema.optionalKey(Schema.Boolean),
    freeFormPathXml: Schema.optionalKey(Schema.NullOr(Schema.String)),
    groupElement: Schema.optionalKey(Schema.suspend(() => SlideGroupElementsDetailsSchema)),
    groupElementsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    hidden: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    isThemeEffect: Schema.optionalKey(Schema.Boolean),
    isThemeFill: Schema.optionalKey(Schema.Boolean),
    isThemeLine: Schema.optionalKey(Schema.Boolean),
    line: Schema.optionalKey(Schema.suspend(() => SharedLinesDetailsSchema)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ooxmlId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    presetTypeId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rotation: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startConnectionIdx: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startConnectionShape: Schema.optionalKey(Schema.suspend(() => SlideShapesDetailsSchema)),
    startConnectionShapeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type SlideConnectorDetails = Schema.Schema.Type<typeof SlideConnectorDetailsSchema>

type SharedEffectsDetailsType = {
  connectorId?: string | null
  dateCreated?: string
  dateModified?: string
  effectAttributes?:
    | readonly Schema.Schema.Type<typeof SharedEffectAttributesDetailsSchema>[]
    | null
  effectMap?: Schema.Schema.Type<typeof ThemeEffectMapDetailsSchema>
  effectMapId?: string | null
  id?: string
  name?: string | null
  parentConnector?: Schema.Schema.Type<typeof SlideConnectorDetailsSchema>
  parentShape?: Schema.Schema.Type<typeof SlideShapesDetailsSchema>
  shapeId?: string | null
  userCreated?: string
  userModified?: string
}

export const SharedEffectsDetailsSchema: Schema.Codec<SharedEffectsDetailsType, unknown> =
  Schema.Struct({
    connectorId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    effectAttributes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => SharedEffectAttributesDetailsSchema))),
    ),
    effectMap: Schema.optionalKey(Schema.suspend(() => ThemeEffectMapDetailsSchema)),
    effectMapId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parentConnector: Schema.optionalKey(Schema.suspend(() => SlideConnectorDetailsSchema)),
    parentShape: Schema.optionalKey(Schema.suspend(() => SlideShapesDetailsSchema)),
    shapeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type SharedEffectsDetails = Schema.Schema.Type<typeof SharedEffectsDetailsSchema>

type SharedEffectAttributesDetailsType = {
  attributesJson?: string | null
  dateCreated?: string
  dateModified?: string
  effect?: Schema.Schema.Type<typeof SharedEffectsDetailsSchema>
  effectId?: string | null
  effectTypeId?: number
  fillMap?: Schema.Schema.Type<typeof SharedFillMapDetailsSchema>
  id?: string
  userCreated?: string
  userModified?: string
}

export const SharedEffectAttributesDetailsSchema: Schema.Codec<
  SharedEffectAttributesDetailsType,
  unknown
> = Schema.Struct({
  attributesJson: Schema.optionalKey(Schema.NullOr(Schema.String)),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  effect: Schema.optionalKey(Schema.suspend(() => SharedEffectsDetailsSchema)),
  effectId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  effectTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  fillMap: Schema.optionalKey(Schema.suspend(() => SharedFillMapDetailsSchema)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type SharedEffectAttributesDetails = Schema.Schema.Type<
  typeof SharedEffectAttributesDetailsSchema
>

type SharedFillMapDetailsType = {
  connector?: Schema.Schema.Type<typeof SlideConnectorDetailsSchema>
  connectorId?: string | null
  dateCreated?: string
  dateModified?: string
  effectAttribute?: Schema.Schema.Type<typeof SharedEffectAttributesDetailsSchema>
  effectAttributeId?: string | null
  fillTypeId?: number
  gradientFill?: Schema.Schema.Type<typeof SharedGradientFillsDetailsSchema>
  id?: string
  imageFill?: Schema.Schema.Type<typeof SharedImageFillsDetailsSchema>
  shape?: Schema.Schema.Type<typeof SlideShapesDetailsSchema>
  shapeId?: string | null
  solidFill?: Schema.Schema.Type<typeof SharedSolidFillsDetailsSchema>
  tableCell?: Schema.Schema.Type<typeof TableCellsDetailsSchema>
  tableCellId?: string | null
  themeBackgroundFill?: Schema.Schema.Type<typeof ThemeBackgroundFillsDetailsSchema>
  themeBackgroundFillId?: string | null
  themeFill?: Schema.Schema.Type<typeof ThemeFillsDetailsSchema>
  themeFillId?: string | null
  userCreated?: string
  userModified?: string
}

export const SharedFillMapDetailsSchema: Schema.Codec<SharedFillMapDetailsType, unknown> =
  Schema.Struct({
    connector: Schema.optionalKey(Schema.suspend(() => SlideConnectorDetailsSchema)),
    connectorId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    effectAttribute: Schema.optionalKey(Schema.suspend(() => SharedEffectAttributesDetailsSchema)),
    effectAttributeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    fillTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    gradientFill: Schema.optionalKey(Schema.suspend(() => SharedGradientFillsDetailsSchema)),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    imageFill: Schema.optionalKey(Schema.suspend(() => SharedImageFillsDetailsSchema)),
    shape: Schema.optionalKey(Schema.suspend(() => SlideShapesDetailsSchema)),
    shapeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    solidFill: Schema.optionalKey(Schema.suspend(() => SharedSolidFillsDetailsSchema)),
    tableCell: Schema.optionalKey(Schema.suspend(() => TableCellsDetailsSchema)),
    tableCellId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    themeBackgroundFill: Schema.optionalKey(
      Schema.suspend(() => ThemeBackgroundFillsDetailsSchema),
    ),
    themeBackgroundFillId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    themeFill: Schema.optionalKey(Schema.suspend(() => ThemeFillsDetailsSchema)),
    themeFillId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type SharedFillMapDetails = Schema.Schema.Type<typeof SharedFillMapDetailsSchema>

type SharedGradientFillsDetailsType = {
  angle?: number | null
  dateCreated?: string
  dateModified?: string
  fillMap?: Schema.Schema.Type<typeof SharedFillMapDetailsSchema>
  fillMapId?: string | null
  gradientStops?: readonly Schema.Schema.Type<typeof SharedGradientStopsDetailsSchema>[] | null
  id?: string
  isPath?: boolean
  pathType?: string | null
  rotateWithShape?: boolean
  userCreated?: string
  userModified?: string
}

export const SharedGradientFillsDetailsSchema: Schema.Codec<
  SharedGradientFillsDetailsType,
  unknown
> = Schema.Struct({
  angle: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fillMap: Schema.optionalKey(Schema.suspend(() => SharedFillMapDetailsSchema)),
  fillMapId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  gradientStops: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.suspend(() => SharedGradientStopsDetailsSchema))),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  isPath: Schema.optionalKey(Schema.Boolean),
  pathType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  rotateWithShape: Schema.optionalKey(Schema.Boolean),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type SharedGradientFillsDetails = Schema.Schema.Type<typeof SharedGradientFillsDetailsSchema>

type SharedGradientStopsDetailsType = {
  dateCreated?: string
  dateModified?: string
  gradientFill?: Schema.Schema.Type<typeof SharedGradientFillsDetailsSchema>
  gradientFillsId?: string | null
  id?: string
  position?: number
  solidFill?: Schema.Schema.Type<typeof SharedSolidFillsDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const SharedGradientStopsDetailsSchema: Schema.Codec<
  SharedGradientStopsDetailsType,
  unknown
> = Schema.Struct({
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  gradientFill: Schema.optionalKey(Schema.suspend(() => SharedGradientFillsDetailsSchema)),
  gradientFillsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  solidFill: Schema.optionalKey(Schema.suspend(() => SharedSolidFillsDetailsSchema)),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type SharedGradientStopsDetails = Schema.Schema.Type<typeof SharedGradientStopsDetailsSchema>

type SharedSolidFillsDetailsType = {
  colorTransformations?: Schema.Schema.Type<typeof SharedColorTransformationsDetailsSchema>
  colorTypeId?: number | null
  dateCreated?: string
  dateModified?: string
  fillMapId?: string | null
  hexValue?: string | null
  id?: string
  isUserColor?: boolean
  parentFillMap?: Schema.Schema.Type<typeof SharedFillMapDetailsSchema>
  parentGradientStop?: Schema.Schema.Type<typeof SharedGradientStopsDetailsSchema>
  parentGradientStopId?: string | null
  parentLine?: Schema.Schema.Type<typeof SharedLinesDetailsSchema>
  parentLineId?: string | null
  parentText?: Schema.Schema.Type<typeof SharedTextDetailsSchema>
  parentTextId?: string | null
  userCreated?: string
  userModified?: string
}

export const SharedSolidFillsDetailsSchema: Schema.Codec<SharedSolidFillsDetailsType, unknown> =
  Schema.Struct({
    colorTransformations: Schema.optionalKey(
      Schema.suspend(() => SharedColorTransformationsDetailsSchema),
    ),
    colorTypeId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    fillMapId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    hexValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    isUserColor: Schema.optionalKey(Schema.Boolean),
    parentFillMap: Schema.optionalKey(Schema.suspend(() => SharedFillMapDetailsSchema)),
    parentGradientStop: Schema.optionalKey(Schema.suspend(() => SharedGradientStopsDetailsSchema)),
    parentGradientStopId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    parentLine: Schema.optionalKey(Schema.suspend(() => SharedLinesDetailsSchema)),
    parentLineId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    parentText: Schema.optionalKey(Schema.suspend(() => SharedTextDetailsSchema)),
    parentTextId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type SharedSolidFillsDetails = Schema.Schema.Type<typeof SharedSolidFillsDetailsSchema>

type SharedColorTransformationsDetailsType = {
  colorTransformationAttributes?:
    | readonly Schema.Schema.Type<typeof SharedColorTransformationAttributesDetailsSchema>[]
    | null
  dateCreated?: string
  dateModified?: string
  id?: string
  name?: string | null
  parentSolidFill?: Schema.Schema.Type<typeof SharedSolidFillsDetailsSchema>
  solidFillsId?: string | null
  userCreated?: string
  userModified?: string
}

export const SharedColorTransformationsDetailsSchema: Schema.Codec<
  SharedColorTransformationsDetailsType,
  unknown
> = Schema.Struct({
  colorTransformationAttributes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(Schema.suspend(() => SharedColorTransformationAttributesDetailsSchema)),
    ),
  ),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  parentSolidFill: Schema.optionalKey(Schema.suspend(() => SharedSolidFillsDetailsSchema)),
  solidFillsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type SharedColorTransformationsDetails = Schema.Schema.Type<
  typeof SharedColorTransformationsDetailsSchema
>

type SharedColorTransformationAttributesDetailsType = {
  colorTransformation?: Schema.Schema.Type<typeof SharedColorTransformationsDetailsSchema>
  colorTransformationsId?: string | null
  dateCreated?: string
  dateModified?: string
  id?: string
  name?: string | null
  userCreated?: string
  userModified?: string
  value?: string | null
}

export const SharedColorTransformationAttributesDetailsSchema: Schema.Codec<
  SharedColorTransformationAttributesDetailsType,
  unknown
> = Schema.Struct({
  colorTransformation: Schema.optionalKey(
    Schema.suspend(() => SharedColorTransformationsDetailsSchema),
  ),
  colorTransformationsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  value: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type SharedColorTransformationAttributesDetails = Schema.Schema.Type<
  typeof SharedColorTransformationAttributesDetailsSchema
>

type SharedLinesDetailsType = {
  bLtoTRBorder?: Schema.Schema.Type<typeof TableBordersDetailsSchema>
  bLtoTRBorderId?: string | null
  bottomBorder?: Schema.Schema.Type<typeof TableBordersDetailsSchema>
  bottomBorderId?: string | null
  connectorId?: string | null
  dashTypeId?: number
  dateCreated?: string
  dateModified?: string
  headEndHeightId?: number
  headEndTypeId?: number
  headEndWidthId?: number
  id?: string
  leftBorder?: Schema.Schema.Type<typeof TableBordersDetailsSchema>
  leftBorderId?: string | null
  lineColorSolidFill?: Schema.Schema.Type<typeof SharedSolidFillsDetailsSchema>
  lineMap?: Schema.Schema.Type<typeof ThemeLineMapDetailsSchema>
  lineMapId?: string | null
  parentConnector?: Schema.Schema.Type<typeof SlideConnectorDetailsSchema>
  parentShape?: Schema.Schema.Type<typeof SlideShapesDetailsSchema>
  rightBorder?: Schema.Schema.Type<typeof TableBordersDetailsSchema>
  rightBorderId?: string | null
  shapeId?: string | null
  tLtoBRBorder?: Schema.Schema.Type<typeof TableBordersDetailsSchema>
  tLtoBRBorderId?: string | null
  tailEndHeightId?: number
  tailEndTypeId?: number
  tailEndWidthId?: number
  topBorder?: Schema.Schema.Type<typeof TableBordersDetailsSchema>
  topBorderId?: string | null
  userCreated?: string
  userModified?: string
  weight?: number
}

export const SharedLinesDetailsSchema: Schema.Codec<SharedLinesDetailsType, unknown> =
  Schema.Struct({
    bLtoTRBorder: Schema.optionalKey(Schema.suspend(() => TableBordersDetailsSchema)),
    bLtoTRBorderId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    bottomBorder: Schema.optionalKey(Schema.suspend(() => TableBordersDetailsSchema)),
    bottomBorderId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    connectorId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    dashTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    headEndHeightId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    headEndTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    headEndWidthId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    leftBorder: Schema.optionalKey(Schema.suspend(() => TableBordersDetailsSchema)),
    leftBorderId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    lineColorSolidFill: Schema.optionalKey(Schema.suspend(() => SharedSolidFillsDetailsSchema)),
    lineMap: Schema.optionalKey(Schema.suspend(() => ThemeLineMapDetailsSchema)),
    lineMapId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    parentConnector: Schema.optionalKey(Schema.suspend(() => SlideConnectorDetailsSchema)),
    parentShape: Schema.optionalKey(Schema.suspend(() => SlideShapesDetailsSchema)),
    rightBorder: Schema.optionalKey(Schema.suspend(() => TableBordersDetailsSchema)),
    rightBorderId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    shapeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    tLtoBRBorder: Schema.optionalKey(Schema.suspend(() => TableBordersDetailsSchema)),
    tLtoBRBorderId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    tailEndHeightId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tailEndTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tailEndWidthId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    topBorder: Schema.optionalKey(Schema.suspend(() => TableBordersDetailsSchema)),
    topBorderId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    weight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  })

export type SharedLinesDetails = Schema.Schema.Type<typeof SharedLinesDetailsSchema>

type TableBordersDetailsType = {
  bLtoTR?: Schema.Schema.Type<typeof SharedLinesDetailsSchema>
  bottom?: Schema.Schema.Type<typeof SharedLinesDetailsSchema>
  cell?: Schema.Schema.Type<typeof TableCellsDetailsSchema>
  cellId?: string | null
  dateCreated?: string
  dateModified?: string
  id?: string
  left?: Schema.Schema.Type<typeof SharedLinesDetailsSchema>
  right?: Schema.Schema.Type<typeof SharedLinesDetailsSchema>
  tLtoBR?: Schema.Schema.Type<typeof SharedLinesDetailsSchema>
  top?: Schema.Schema.Type<typeof SharedLinesDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const TableBordersDetailsSchema: Schema.Codec<TableBordersDetailsType, unknown> =
  Schema.Struct({
    bLtoTR: Schema.optionalKey(Schema.suspend(() => SharedLinesDetailsSchema)),
    bottom: Schema.optionalKey(Schema.suspend(() => SharedLinesDetailsSchema)),
    cell: Schema.optionalKey(Schema.suspend(() => TableCellsDetailsSchema)),
    cellId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    left: Schema.optionalKey(Schema.suspend(() => SharedLinesDetailsSchema)),
    right: Schema.optionalKey(Schema.suspend(() => SharedLinesDetailsSchema)),
    tLtoBR: Schema.optionalKey(Schema.suspend(() => SharedLinesDetailsSchema)),
    top: Schema.optionalKey(Schema.suspend(() => SharedLinesDetailsSchema)),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type TableBordersDetails = Schema.Schema.Type<typeof TableBordersDetailsSchema>

type TableCellsDetailsType = {
  border?: Schema.Schema.Type<typeof TableBordersDetailsSchema>
  column?: Schema.Schema.Type<typeof TableColumnsDetailsSchema>
  columnId?: string | null
  columnSpan?: number
  dateCreated?: string
  dateModified?: string
  fillMap?: Schema.Schema.Type<typeof SharedFillMapDetailsSchema>
  id?: string
  isMergedHorozontal?: boolean
  isMergedVertical?: boolean
  row?: Schema.Schema.Type<typeof TableRowsDetailsSchema>
  rowId?: string | null
  rowSpan?: number
  textContainer?: Schema.Schema.Type<typeof SharedTextContainerDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const TableCellsDetailsSchema: Schema.Codec<TableCellsDetailsType, unknown> = Schema.Struct({
  border: Schema.optionalKey(Schema.suspend(() => TableBordersDetailsSchema)),
  column: Schema.optionalKey(Schema.suspend(() => TableColumnsDetailsSchema)),
  columnId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  columnSpan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fillMap: Schema.optionalKey(Schema.suspend(() => SharedFillMapDetailsSchema)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  isMergedHorozontal: Schema.optionalKey(Schema.Boolean),
  isMergedVertical: Schema.optionalKey(Schema.Boolean),
  row: Schema.optionalKey(Schema.suspend(() => TableRowsDetailsSchema)),
  rowId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  rowSpan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  textContainer: Schema.optionalKey(Schema.suspend(() => SharedTextContainerDetailsSchema)),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type TableCellsDetails = Schema.Schema.Type<typeof TableCellsDetailsSchema>

type TableColumnsDetailsType = {
  cells?: readonly Schema.Schema.Type<typeof TableCellsDetailsSchema>[] | null
  dateCreated?: string
  dateModified?: string
  id?: string
  index?: number
  table?: Schema.Schema.Type<typeof TableTablesDetailsSchema>
  tableId?: string | null
  userCreated?: string
  userModified?: string
  width?: number
}

export const TableColumnsDetailsSchema: Schema.Codec<TableColumnsDetailsType, unknown> =
  Schema.Struct({
    cells: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => TableCellsDetailsSchema))),
    ),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    table: Schema.optionalKey(Schema.suspend(() => TableTablesDetailsSchema)),
    tableId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    width: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  })

export type TableColumnsDetails = Schema.Schema.Type<typeof TableColumnsDetailsSchema>

type TableTablesDetailsType = {
  baseElementBlobUrl?: string | null
  cells?: readonly Schema.Schema.Type<typeof TableCellsDetailsSchema>[] | null
  changedBaseElementBlobUrl?: string | null
  columns?: readonly Schema.Schema.Type<typeof TableColumnsDetailsSchema>[] | null
  dateCreated?: string
  dateModified?: string
  hasStylePart?: boolean
  id?: string
  name?: string | null
  packageUri?: string | null
  parentGraphic?: Schema.Schema.Type<typeof SlideGraphicsDetailsSchema>
  parentGraphicId?: string | null
  rows?: readonly Schema.Schema.Type<typeof TableRowsDetailsSchema>[] | null
  stylePartOuterXml?: string | null
  svgBlobUrl?: string | null
  userCreated?: string
  userModified?: string
}

export const TableTablesDetailsSchema: Schema.Codec<TableTablesDetailsType, unknown> =
  Schema.Struct({
    baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cells: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => TableCellsDetailsSchema))),
    ),
    changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    columns: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => TableColumnsDetailsSchema))),
    ),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hasStylePart: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parentGraphic: Schema.optionalKey(Schema.suspend(() => SlideGraphicsDetailsSchema)),
    parentGraphicId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    rows: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => TableRowsDetailsSchema))),
    ),
    stylePartOuterXml: Schema.optionalKey(Schema.NullOr(Schema.String)),
    svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type TableTablesDetails = Schema.Schema.Type<typeof TableTablesDetailsSchema>

type TableRowsDetailsType = {
  cells?: readonly Schema.Schema.Type<typeof TableCellsDetailsSchema>[] | null
  dateCreated?: string
  dateModified?: string
  height?: number
  id?: string
  index?: number
  table?: Schema.Schema.Type<typeof TableTablesDetailsSchema>
  tableId?: string | null
  userCreated?: string
  userModified?: string
}

export const TableRowsDetailsSchema: Schema.Codec<TableRowsDetailsType, unknown> = Schema.Struct({
  cells: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.suspend(() => TableCellsDetailsSchema))),
  ),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  height: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  table: Schema.optionalKey(Schema.suspend(() => TableTablesDetailsSchema)),
  tableId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type TableRowsDetails = Schema.Schema.Type<typeof TableRowsDetailsSchema>

type SharedTextContainerDetailsType = {
  axis?: Schema.Schema.Type<typeof ChartAxesDetailsSchema>
  axisId?: string | null
  chart?: Schema.Schema.Type<typeof ChartChartsDetailsSchema>
  chartId?: string | null
  dateCreated?: string
  dateModified?: string
  id?: string
  outerXml?: string | null
  paragraphs?: readonly Schema.Schema.Type<typeof SharedParagraphDetailsSchema>[] | null
  parentShape?: Schema.Schema.Type<typeof SlideShapesDetailsSchema>
  shapeId?: string | null
  tableCell?: Schema.Schema.Type<typeof TableCellsDetailsSchema>
  tableCellId?: string | null
  userCreated?: string
  userModified?: string
}

export const SharedTextContainerDetailsSchema: Schema.Codec<
  SharedTextContainerDetailsType,
  unknown
> = Schema.Struct({
  axis: Schema.optionalKey(Schema.suspend(() => ChartAxesDetailsSchema)),
  axisId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  chart: Schema.optionalKey(Schema.suspend(() => ChartChartsDetailsSchema)),
  chartId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  outerXml: Schema.optionalKey(Schema.NullOr(Schema.String)),
  paragraphs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.suspend(() => SharedParagraphDetailsSchema))),
  ),
  parentShape: Schema.optionalKey(Schema.suspend(() => SlideShapesDetailsSchema)),
  shapeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  tableCell: Schema.optionalKey(Schema.suspend(() => TableCellsDetailsSchema)),
  tableCellId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type SharedTextContainerDetails = Schema.Schema.Type<typeof SharedTextContainerDetailsSchema>

type SharedParagraphDetailsType = {
  dateCreated?: string
  dateModified?: string
  id?: string
  number?: number
  text?: readonly Schema.Schema.Type<typeof SharedTextDetailsSchema>[] | null
  textContainer?: Schema.Schema.Type<typeof SharedTextContainerDetailsSchema>
  textContainerId?: string | null
  userCreated?: string
  userModified?: string
}

export const SharedParagraphDetailsSchema: Schema.Codec<SharedParagraphDetailsType, unknown> =
  Schema.Struct({
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    text: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => SharedTextDetailsSchema))),
    ),
    textContainer: Schema.optionalKey(Schema.suspend(() => SharedTextContainerDetailsSchema)),
    textContainerId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type SharedParagraphDetails = Schema.Schema.Type<typeof SharedParagraphDetailsSchema>

type SharedTextDetailsType = {
  colorSolidFill?: Schema.Schema.Type<typeof SharedSolidFillsDetailsSchema>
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
  paragraph?: Schema.Schema.Type<typeof SharedParagraphDetailsSchema>
  paragraphId?: string | null
  rawText?: string | null
  sequence?: number
  userCreated?: string
  userModified?: string
}

export const SharedTextDetailsSchema: Schema.Codec<SharedTextDetailsType, unknown> = Schema.Struct({
  colorSolidFill: Schema.optionalKey(Schema.suspend(() => SharedSolidFillsDetailsSchema)),
  colorSolidFillsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  font: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fontSize: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  isBold: Schema.optionalKey(Schema.Boolean),
  isItalic: Schema.optionalKey(Schema.Boolean),
  isThemeFont: Schema.optionalKey(Schema.Boolean),
  isUnderline: Schema.optionalKey(Schema.Boolean),
  paragraph: Schema.optionalKey(Schema.suspend(() => SharedParagraphDetailsSchema)),
  paragraphId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  rawText: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type SharedTextDetails = Schema.Schema.Type<typeof SharedTextDetailsSchema>

type SlideShapesDetailsType = {
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  effect?: Schema.Schema.Type<typeof SharedEffectsDetailsSchema>
  fillMap?: Schema.Schema.Type<typeof SharedFillMapDetailsSchema>
  flipHorizontal?: boolean
  flipVertical?: boolean
  freeFormPathXml?: string | null
  groupElement?: Schema.Schema.Type<typeof SlideGroupElementsDetailsSchema>
  groupElementsId?: string | null
  height?: number
  hidden?: boolean
  id?: string
  isThemeEffect?: boolean
  isThemeFill?: boolean
  isThemeLine?: boolean
  line?: Schema.Schema.Type<typeof SharedLinesDetailsSchema>
  name?: string | null
  ooxmlId?: number
  packageUri?: string | null
  presetTypeId?: string | null
  rotation?: number
  svgBlobUrl?: string | null
  textContainer?: Schema.Schema.Type<typeof SharedTextContainerDetailsSchema>
  userCreated?: string
  userModified?: string
  width?: number
  xOffset?: number
  yOffset?: number
}

export const SlideShapesDetailsSchema: Schema.Codec<SlideShapesDetailsType, unknown> =
  Schema.Struct({
    baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    effect: Schema.optionalKey(Schema.suspend(() => SharedEffectsDetailsSchema)),
    fillMap: Schema.optionalKey(Schema.suspend(() => SharedFillMapDetailsSchema)),
    flipHorizontal: Schema.optionalKey(Schema.Boolean),
    flipVertical: Schema.optionalKey(Schema.Boolean),
    freeFormPathXml: Schema.optionalKey(Schema.NullOr(Schema.String)),
    groupElement: Schema.optionalKey(Schema.suspend(() => SlideGroupElementsDetailsSchema)),
    groupElementsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hidden: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    isThemeEffect: Schema.optionalKey(Schema.Boolean),
    isThemeFill: Schema.optionalKey(Schema.Boolean),
    isThemeLine: Schema.optionalKey(Schema.Boolean),
    line: Schema.optionalKey(Schema.suspend(() => SharedLinesDetailsSchema)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ooxmlId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    presetTypeId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rotation: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    textContainer: Schema.optionalKey(Schema.suspend(() => SharedTextContainerDetailsSchema)),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    xOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    yOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  })

export type SlideShapesDetails = Schema.Schema.Type<typeof SlideShapesDetailsSchema>

type ThemeLineMapDetailsType = {
  dateCreated?: string
  dateModified?: string
  id?: string
  intensityId?: number
  line?: Schema.Schema.Type<typeof SharedLinesDetailsSchema>
  theme?: Schema.Schema.Type<typeof ThemeThemesDetailsSchema>
  themeId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeLineMapDetailsSchema: Schema.Codec<ThemeLineMapDetailsType, unknown> =
  Schema.Struct({
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    intensityId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    line: Schema.optionalKey(Schema.suspend(() => SharedLinesDetailsSchema)),
    theme: Schema.optionalKey(Schema.suspend(() => ThemeThemesDetailsSchema)),
    themeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type ThemeLineMapDetails = Schema.Schema.Type<typeof ThemeLineMapDetailsSchema>

type ThemeThemesDetailsType = {
  backgroundFills?: readonly Schema.Schema.Type<typeof ThemeBackgroundFillsDetailsSchema>[] | null
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  colors?: Schema.Schema.Type<typeof ThemeColorsDetailsSchema>
  customColors?: readonly Schema.Schema.Type<typeof ThemeCustomColorsDetailsSchema>[] | null
  dateCreated?: string
  dateModified?: string
  effectMaps?: readonly Schema.Schema.Type<typeof ThemeEffectMapDetailsSchema>[] | null
  fills?: readonly Schema.Schema.Type<typeof ThemeFillsDetailsSchema>[] | null
  fonts?: Schema.Schema.Type<typeof ThemeFontsDetailsSchema>
  id?: string
  lineMaps?: readonly Schema.Schema.Type<typeof ThemeLineMapDetailsSchema>[] | null
  name?: string | null
  packageUri?: string | null
  slide?: Schema.Schema.Type<typeof SlideSlidesDetailsSchema>
  slideId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeThemesDetailsSchema: Schema.Codec<ThemeThemesDetailsType, unknown> =
  Schema.Struct({
    backgroundFills: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => ThemeBackgroundFillsDetailsSchema))),
    ),
    baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    colors: Schema.optionalKey(Schema.suspend(() => ThemeColorsDetailsSchema)),
    customColors: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => ThemeCustomColorsDetailsSchema))),
    ),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    effectMaps: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => ThemeEffectMapDetailsSchema))),
    ),
    fills: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => ThemeFillsDetailsSchema))),
    ),
    fonts: Schema.optionalKey(Schema.suspend(() => ThemeFontsDetailsSchema)),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    lineMaps: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => ThemeLineMapDetailsSchema))),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    slide: Schema.optionalKey(Schema.suspend(() => SlideSlidesDetailsSchema)),
    slideId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type ThemeThemesDetails = Schema.Schema.Type<typeof ThemeThemesDetailsSchema>

type ThemeBackgroundFillsDetailsType = {
  dateCreated?: string
  dateModified?: string
  fillMap?: Schema.Schema.Type<typeof SharedFillMapDetailsSchema>
  id?: string
  intensityId?: number
  theme?: Schema.Schema.Type<typeof ThemeThemesDetailsSchema>
  themeId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeBackgroundFillsDetailsSchema: Schema.Codec<
  ThemeBackgroundFillsDetailsType,
  unknown
> = Schema.Struct({
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fillMap: Schema.optionalKey(Schema.suspend(() => SharedFillMapDetailsSchema)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  intensityId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  theme: Schema.optionalKey(Schema.suspend(() => ThemeThemesDetailsSchema)),
  themeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type ThemeBackgroundFillsDetails = Schema.Schema.Type<
  typeof ThemeBackgroundFillsDetailsSchema
>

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
  theme?: Schema.Schema.Type<typeof ThemeThemesDetailsSchema>
  themeId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeColorsDetailsSchema: Schema.Codec<ThemeColorsDetailsType, unknown> =
  Schema.Struct({
    accent1: Schema.optionalKey(Schema.NullOr(Schema.String)),
    accent2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    accent3: Schema.optionalKey(Schema.NullOr(Schema.String)),
    accent4: Schema.optionalKey(Schema.NullOr(Schema.String)),
    accent5: Schema.optionalKey(Schema.NullOr(Schema.String)),
    accent6: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dark1: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dark2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    followedHyperlink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hyperlink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    light1: Schema.optionalKey(Schema.NullOr(Schema.String)),
    light2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    theme: Schema.optionalKey(Schema.suspend(() => ThemeThemesDetailsSchema)),
    themeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type ThemeColorsDetails = Schema.Schema.Type<typeof ThemeColorsDetailsSchema>

type ThemeCustomColorsDetailsType = {
  dateCreated?: string
  dateModified?: string
  hexValue?: string | null
  id?: string
  name?: string | null
  theme?: Schema.Schema.Type<typeof ThemeThemesDetailsSchema>
  themeId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeCustomColorsDetailsSchema: Schema.Codec<ThemeCustomColorsDetailsType, unknown> =
  Schema.Struct({
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hexValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    theme: Schema.optionalKey(Schema.suspend(() => ThemeThemesDetailsSchema)),
    themeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type ThemeCustomColorsDetails = Schema.Schema.Type<typeof ThemeCustomColorsDetailsSchema>

type ThemeEffectMapDetailsType = {
  dateCreated?: string
  dateModified?: string
  effect?: Schema.Schema.Type<typeof SharedEffectsDetailsSchema>
  id?: string
  intensityId?: number
  theme?: Schema.Schema.Type<typeof ThemeThemesDetailsSchema>
  themeId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeEffectMapDetailsSchema: Schema.Codec<ThemeEffectMapDetailsType, unknown> =
  Schema.Struct({
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    effect: Schema.optionalKey(Schema.suspend(() => SharedEffectsDetailsSchema)),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    intensityId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    theme: Schema.optionalKey(Schema.suspend(() => ThemeThemesDetailsSchema)),
    themeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type ThemeEffectMapDetails = Schema.Schema.Type<typeof ThemeEffectMapDetailsSchema>

type ThemeFillsDetailsType = {
  dateCreated?: string
  dateModified?: string
  fillMap?: Schema.Schema.Type<typeof SharedFillMapDetailsSchema>
  id?: string
  intensityId?: number
  theme?: Schema.Schema.Type<typeof ThemeThemesDetailsSchema>
  themeId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeFillsDetailsSchema: Schema.Codec<ThemeFillsDetailsType, unknown> = Schema.Struct({
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fillMap: Schema.optionalKey(Schema.suspend(() => SharedFillMapDetailsSchema)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  intensityId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  theme: Schema.optionalKey(Schema.suspend(() => ThemeThemesDetailsSchema)),
  themeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type ThemeFillsDetails = Schema.Schema.Type<typeof ThemeFillsDetailsSchema>

type ThemeFontsDetailsType = {
  bodyFont?: string | null
  dateCreated?: string
  dateModified?: string
  headingFont?: string | null
  id?: string
  theme?: Schema.Schema.Type<typeof ThemeThemesDetailsSchema>
  themeId?: string | null
  userCreated?: string
  userModified?: string
}

export const ThemeFontsDetailsSchema: Schema.Codec<ThemeFontsDetailsType, unknown> = Schema.Struct({
  bodyFont: Schema.optionalKey(Schema.NullOr(Schema.String)),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  headingFont: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  theme: Schema.optionalKey(Schema.suspend(() => ThemeThemesDetailsSchema)),
  themeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type ThemeFontsDetails = Schema.Schema.Type<typeof ThemeFontsDetailsSchema>

type SlideSlidesDetailsType = {
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  document?: Schema.Schema.Type<typeof DocumentDetailsSchema>
  documentId?: string | null
  id?: string
  name?: string | null
  number?: number
  ooxmlId?: number
  packageUri?: string | null
  shapeTree?: Schema.Schema.Type<typeof SlideShapeTreesDetailsSchema>
  slideDocumentUrl?: string | null
  slideMaster?: Schema.Schema.Type<typeof SlideSlideMastersDetailsSchema>
  svgBlobUrl?: string | null
  theme?: Schema.Schema.Type<typeof ThemeThemesDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const SlideSlidesDetailsSchema: Schema.Codec<SlideSlidesDetailsType, unknown> =
  Schema.Struct({
    baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    document: Schema.optionalKey(Schema.suspend(() => DocumentDetailsSchema)),
    documentId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    ooxmlId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    shapeTree: Schema.optionalKey(Schema.suspend(() => SlideShapeTreesDetailsSchema)),
    slideDocumentUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    slideMaster: Schema.optionalKey(Schema.suspend(() => SlideSlideMastersDetailsSchema)),
    svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    theme: Schema.optionalKey(Schema.suspend(() => ThemeThemesDetailsSchema)),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type SlideSlidesDetails = Schema.Schema.Type<typeof SlideSlidesDetailsSchema>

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
  slides?: readonly Schema.Schema.Type<typeof SlideSlidesDetailsSchema>[] | null
  storyId?: string
  tableStylesXmlBlobUrl?: string | null
  title?: string | null
  userCreated?: string
  userModified?: string
}

export const DocumentDetailsSchema: Schema.Codec<DocumentDetailsType, unknown> = Schema.Struct({
  baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  blobLocation: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  documentTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  filename: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ownerGuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  slides: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.suspend(() => SlideSlidesDetailsSchema))),
  ),
  storyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  tableStylesXmlBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type DocumentDetails = Schema.Schema.Type<typeof DocumentDetailsSchema>

type SlideShapeTreesDetailsType = {
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  groupElement?: Schema.Schema.Type<typeof SlideGroupElementsDetailsSchema>
  groupElementId?: string | null
  groupElements?: readonly Schema.Schema.Type<typeof SlideGroupElementsDetailsSchema>[] | null
  hidden?: boolean
  id?: string
  name?: string | null
  ooxmlId?: number
  packageUri?: string | null
  slide?: Schema.Schema.Type<typeof SlideSlidesDetailsSchema>
  slideId?: string | null
  svgBlobUrl?: string | null
  title?: string | null
  userCreated?: string
  userModified?: string
}

export const SlideShapeTreesDetailsSchema: Schema.Codec<SlideShapeTreesDetailsType, unknown> =
  Schema.Struct({
    baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    groupElement: Schema.optionalKey(Schema.suspend(() => SlideGroupElementsDetailsSchema)),
    groupElementId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    groupElements: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => SlideGroupElementsDetailsSchema))),
    ),
    hidden: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ooxmlId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    slide: Schema.optionalKey(Schema.suspend(() => SlideSlidesDetailsSchema)),
    slideId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type SlideShapeTreesDetails = Schema.Schema.Type<typeof SlideShapeTreesDetailsSchema>

type SlideSlideMastersDetailsType = {
  colorMap?: Schema.Schema.Type<typeof SlideColorMapsDetailsSchema>
  dateCreated?: string
  dateModified?: string
  id?: string
  parentSlide?: Schema.Schema.Type<typeof SlideSlidesDetailsSchema>
  slideId?: string | null
  userCreated?: string
  userModified?: string
}

export const SlideSlideMastersDetailsSchema: Schema.Codec<SlideSlideMastersDetailsType, unknown> =
  Schema.Struct({
    colorMap: Schema.optionalKey(Schema.suspend(() => SlideColorMapsDetailsSchema)),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    parentSlide: Schema.optionalKey(Schema.suspend(() => SlideSlidesDetailsSchema)),
    slideId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type SlideSlideMastersDetails = Schema.Schema.Type<typeof SlideSlideMastersDetailsSchema>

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
  slideMaster?: Schema.Schema.Type<typeof SlideSlideMastersDetailsSchema>
  slideMasterId?: string | null
  text1?: number
  text2?: number
  userCreated?: string
  userModified?: string
}

export const SlideColorMapsDetailsSchema: Schema.Codec<SlideColorMapsDetailsType, unknown> =
  Schema.Struct({
    accent1: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    accent2: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    accent3: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    accent4: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    accent5: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    accent6: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    background1: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    background2: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    followedHyperlink: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hyperlink: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    slideMaster: Schema.optionalKey(Schema.suspend(() => SlideSlideMastersDetailsSchema)),
    slideMasterId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    text1: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    text2: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type SlideColorMapsDetails = Schema.Schema.Type<typeof SlideColorMapsDetailsSchema>

type SharedImageFillsDetailsType = {
  compressionState?: string | null
  dateCreated?: string
  dateModified?: string
  dpi?: number | null
  effectsJson?: string | null
  fillMap?: Schema.Schema.Type<typeof SharedFillMapDetailsSchema>
  fillMapId?: string | null
  id?: string
  picture?: Schema.Schema.Type<typeof SharedPicturesDetailsSchema>
  rotateWithShape?: boolean
  sourceRectangle?: string | null
  stretch?: boolean
  tile?: string | null
  userCreated?: string
  userModified?: string
}

export const SharedImageFillsDetailsSchema: Schema.Codec<SharedImageFillsDetailsType, unknown> =
  Schema.Struct({
    compressionState: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dpi: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    effectsJson: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fillMap: Schema.optionalKey(Schema.suspend(() => SharedFillMapDetailsSchema)),
    fillMapId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    picture: Schema.optionalKey(Schema.suspend(() => SharedPicturesDetailsSchema)),
    rotateWithShape: Schema.optionalKey(Schema.Boolean),
    sourceRectangle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    stretch: Schema.optionalKey(Schema.Boolean),
    tile: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type SharedImageFillsDetails = Schema.Schema.Type<typeof SharedImageFillsDetailsSchema>

type SharedPicturesDetailsType = {
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  fileExtension?: string | null
  graphicsId?: string | null
  id?: string
  imageFileBlobUrl?: string | null
  imageFill?: Schema.Schema.Type<typeof SharedImageFillsDetailsSchema>
  imageFillsId?: string | null
  name?: string | null
  packageUri?: string | null
  parentGraphic?: Schema.Schema.Type<typeof SlideGraphicsDetailsSchema>
  userCreated?: string
  userModified?: string
}

export const SharedPicturesDetailsSchema: Schema.Codec<SharedPicturesDetailsType, unknown> =
  Schema.Struct({
    baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    fileExtension: Schema.optionalKey(Schema.NullOr(Schema.String)),
    graphicsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    imageFileBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    imageFill: Schema.optionalKey(Schema.suspend(() => SharedImageFillsDetailsSchema)),
    imageFillsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parentGraphic: Schema.optionalKey(Schema.suspend(() => SlideGraphicsDetailsSchema)),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type SharedPicturesDetails = Schema.Schema.Type<typeof SharedPicturesDetailsSchema>

type SlideGroupsDetailsType = {
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  groupElement?: Schema.Schema.Type<typeof SlideGroupElementsDetailsSchema>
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

export const SlideGroupsDetailsSchema: Schema.Codec<SlideGroupsDetailsType, unknown> =
  Schema.Struct({
    baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    groupElement: Schema.optionalKey(Schema.suspend(() => SlideGroupElementsDetailsSchema)),
    groupElementId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    hidden: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ooxmlId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type SlideGroupsDetails = Schema.Schema.Type<typeof SlideGroupsDetailsSchema>

type SlideSmartArtsDetailsType = {
  baseElementBlobUrl?: string | null
  changedBaseElementBlobUrl?: string | null
  dateCreated?: string
  dateModified?: string
  graphicsId?: string | null
  id?: string
  name?: string | null
  packageUri?: string | null
  parentGraphic?: Schema.Schema.Type<typeof SlideGraphicsDetailsSchema>
  svgBlobUrl?: string | null
  userCreated?: string
  userModified?: string
}

export const SlideSmartArtsDetailsSchema: Schema.Codec<SlideSmartArtsDetailsType, unknown> =
  Schema.Struct({
    baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    graphicsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parentGraphic: Schema.optionalKey(Schema.suspend(() => SlideGraphicsDetailsSchema)),
    svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userCreated: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userModified: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  })

export type SlideSmartArtsDetails = Schema.Schema.Type<typeof SlideSmartArtsDetailsSchema>

export const ChartAxisDataTypesSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ooxmlName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ChartAxisDataTypes = Schema.Schema.Type<typeof ChartAxisDataTypesSchema>

export const ChartChartDataSchema = Schema.Struct({
  chartId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type ChartChartData = Schema.Schema.Type<typeof ChartChartDataSchema>

export const ChartChartDataDTOSchema = Schema.Struct({
  categoryNames: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  chartId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dataPoints: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Array(Schema.Number)))),
  seriesNames: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
})

export type ChartChartDataDTO = Schema.Schema.Type<typeof ChartChartDataDTOSchema>

export const ChartChartsSchema = Schema.Struct({
  baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  parentGraphicId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type ChartCharts = Schema.Schema.Type<typeof ChartChartsSchema>

export const ChartColumnCollectionsSchema = Schema.Struct({
  chartDataId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type ChartColumnCollections = Schema.Schema.Type<typeof ChartColumnCollectionsSchema>

export const ChartColumnsSchema = Schema.Struct({
  axisId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  columnCollectionId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type ChartColumns = Schema.Schema.Type<typeof ChartColumnsSchema>

export const ChartDataPointsSchema = Schema.Struct({
  chartDataId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  columnId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  rowId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  value: Schema.optionalKey(Schema.Number),
})

export type ChartDataPoints = Schema.Schema.Type<typeof ChartDataPointsSchema>

export const ChartPlotTypeSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  plotQualifedAssy: Schema.optionalKey(Schema.NullOr(Schema.String)),
  plotTypeName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  rowColTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ChartPlotType = Schema.Schema.Type<typeof ChartPlotTypeSchema>

export const ChartRowColSchema = Schema.Struct({
  colName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  colQualifiedAssy: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  rowName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  rowQualifedAssy: Schema.optionalKey(Schema.NullOr(Schema.String)),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ChartRowCol = Schema.Schema.Type<typeof ChartRowColSchema>

export const ChartRowCollectionsSchema = Schema.Struct({
  axisId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  chartDataId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  nameFormatType: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ChartRowCollections = Schema.Schema.Type<typeof ChartRowCollectionsSchema>

export const ChartRowNameFormatTypesSchema = Schema.Struct({
  formatCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  powerToolsId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ChartRowNameFormatTypes = Schema.Schema.Type<typeof ChartRowNameFormatTypesSchema>

export const ChartRowsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  rowNameCollectionId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type ChartRows = Schema.Schema.Type<typeof ChartRowsSchema>

export const ChildObjectsSchema = Schema.Struct({
  entityId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  entityName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  objectType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  parentEntityId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  parentObjectType: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type ChildObjects = Schema.Schema.Type<typeof ChildObjectsSchema>

export const DocumentSchema = Schema.Struct({
  baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  blobLocation: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  documentTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  filename: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ownerGuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  storyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  tableStylesXmlBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  title: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentCloneDTOSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  storyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type DocumentCloneDTO = Schema.Schema.Type<typeof DocumentCloneDTOSchema>

export const DocumentTypeSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fileExtension: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  mimeType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ooxmlPackageType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type DocumentType = Schema.Schema.Type<typeof DocumentTypeSchema>

export const OoxmlDTOSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  openOfficeXml: Schema.optionalKey(Schema.NullOr(Schema.String)),
  type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type OoxmlDTO = Schema.Schema.Type<typeof OoxmlDTOSchema>

export const ProblemDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instance: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
    ),
  ),
)

export type ProblemDetails = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const SharedColorTransformationAttributesSchema = Schema.Struct({
  colorTransformationsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  value: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type SharedColorTransformationAttributes = Schema.Schema.Type<
  typeof SharedColorTransformationAttributesSchema
>

export const SharedColorTransformationsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  solidFillsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type SharedColorTransformations = Schema.Schema.Type<typeof SharedColorTransformationsSchema>

export const SharedColorTypesSchema = Schema.Struct({
  colorSchemeIndexValueEnum: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())),
  ),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SharedColorTypes = Schema.Schema.Type<typeof SharedColorTypesSchema>

export const SharedDashTypesSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  serializedAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SharedDashTypes = Schema.Schema.Type<typeof SharedDashTypesSchema>

export const SharedEffectAttributesSchema = Schema.Struct({
  attributesJson: Schema.optionalKey(Schema.NullOr(Schema.String)),
  effectId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  effectTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type SharedEffectAttributes = Schema.Schema.Type<typeof SharedEffectAttributesSchema>

export const SharedEffectTypesSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SharedEffectTypes = Schema.Schema.Type<typeof SharedEffectTypesSchema>

export const SharedEffectsSchema = Schema.Struct({
  connectorId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  effectMapId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  shapeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type SharedEffects = Schema.Schema.Type<typeof SharedEffectsSchema>

export const SharedFillMapSchema = Schema.Struct({
  connectorId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  effectAttributeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  fillTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  shapeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  tableCellId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  themeBackgroundFillId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  themeFillId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type SharedFillMap = Schema.Schema.Type<typeof SharedFillMapSchema>

export const SharedFillTypesSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SharedFillTypes = Schema.Schema.Type<typeof SharedFillTypesSchema>

export const SharedGradientFillsSchema = Schema.Struct({
  angle: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  fillMapId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  isPath: Schema.optionalKey(Schema.Boolean),
  pathType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  rotateWithShape: Schema.optionalKey(Schema.Boolean),
})

export type SharedGradientFills = Schema.Schema.Type<typeof SharedGradientFillsSchema>

export const SharedGradientStopsSchema = Schema.Struct({
  gradientFillsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SharedGradientStops = Schema.Schema.Type<typeof SharedGradientStopsSchema>

export const SharedImageFillsSchema = Schema.Struct({
  compressionState: Schema.optionalKey(Schema.NullOr(Schema.String)),
  dpi: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  effectsJson: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fillMapId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  rotateWithShape: Schema.optionalKey(Schema.Boolean),
  sourceRectangle: Schema.optionalKey(Schema.NullOr(Schema.String)),
  stretch: Schema.optionalKey(Schema.Boolean),
  tile: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type SharedImageFills = Schema.Schema.Type<typeof SharedImageFillsSchema>

export const SharedLineEndSizesSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  serializedAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SharedLineEndSizes = Schema.Schema.Type<typeof SharedLineEndSizesSchema>

export const SharedLineEndTypesSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  serializedAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SharedLineEndTypes = Schema.Schema.Type<typeof SharedLineEndTypesSchema>

export const SharedLinesSchema = Schema.Struct({
  bLtoTRBorderId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  bottomBorderId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  connectorId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  dashTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  headEndHeightId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  headEndTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  headEndWidthId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  leftBorderId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  lineMapId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  rightBorderId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  shapeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  tLtoBRBorderId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  tailEndHeightId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  tailEndTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  tailEndWidthId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  topBorderId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  weight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SharedLines = Schema.Schema.Type<typeof SharedLinesSchema>

export const SharedParagraphSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  textContainerId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type SharedParagraph = Schema.Schema.Type<typeof SharedParagraphSchema>

export const SharedPicturesSchema = Schema.Struct({
  baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fileExtension: Schema.optionalKey(Schema.NullOr(Schema.String)),
  graphicsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  imageFileBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  imageFillsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type SharedPictures = Schema.Schema.Type<typeof SharedPicturesSchema>

export const SharedSolidFillsSchema = Schema.Struct({
  colorTypeId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  fillMapId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  hexValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  isUserColor: Schema.optionalKey(Schema.Boolean),
  parentGradientStopId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  parentLineId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  parentTextId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type SharedSolidFills = Schema.Schema.Type<typeof SharedSolidFillsSchema>

export const SharedTextSchema = Schema.Struct({
  colorSolidFillsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  font: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fontSize: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  isBold: Schema.optionalKey(Schema.Boolean),
  isItalic: Schema.optionalKey(Schema.Boolean),
  isThemeFont: Schema.optionalKey(Schema.Boolean),
  isUnderline: Schema.optionalKey(Schema.Boolean),
  paragraphId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  rawText: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SharedText = Schema.Schema.Type<typeof SharedTextSchema>

export const SharedTextContainerSchema = Schema.Struct({
  axisId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  chartId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  outerXml: Schema.optionalKey(Schema.NullOr(Schema.String)),
  shapeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  tableCellId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type SharedTextContainer = Schema.Schema.Type<typeof SharedTextContainerSchema>

export const SlideColorMapsSchema = Schema.Struct({
  accent1: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accent2: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accent3: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accent4: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accent5: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  accent6: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  background1: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  background2: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  followedHyperlink: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  hyperlink: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  slideMasterId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  text1: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  text2: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SlideColorMaps = Schema.Schema.Type<typeof SlideColorMapsSchema>

export const SlideConnectorSchema = Schema.Struct({
  baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  endConnectionIdx: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  endConnectionShapeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  flipHorizontal: Schema.optionalKey(Schema.Boolean),
  flipVertical: Schema.optionalKey(Schema.Boolean),
  freeFormPathXml: Schema.optionalKey(Schema.NullOr(Schema.String)),
  groupElementsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  hidden: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  isThemeEffect: Schema.optionalKey(Schema.Boolean),
  isThemeFill: Schema.optionalKey(Schema.Boolean),
  isThemeLine: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ooxmlId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  presetTypeId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  rotation: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  startConnectionIdx: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  startConnectionShapeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type SlideConnector = Schema.Schema.Type<typeof SlideConnectorSchema>

export const SlideGraphicTypesSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SlideGraphicTypes = Schema.Schema.Type<typeof SlideGraphicTypesSchema>

export const SlideGraphicsSchema = Schema.Struct({
  graphicTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  groupElementsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ooxmlId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  xOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  yOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SlideGraphics = Schema.Schema.Type<typeof SlideGraphicsSchema>

export const SlideGroupElementTypesSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SlideGroupElementTypes = Schema.Schema.Type<typeof SlideGroupElementTypesSchema>

export const SlideGroupElementsSchema = Schema.Struct({
  groupElementTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  groupElementTypePk: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  parentGroupElementId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  shapeTreeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  ultimateParentShapeTreeId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())),
  ),
})

export type SlideGroupElements = Schema.Schema.Type<typeof SlideGroupElementsSchema>

export const SlideGroupsSchema = Schema.Struct({
  baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  groupElementId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  hidden: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ooxmlId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  title: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type SlideGroups = Schema.Schema.Type<typeof SlideGroupsSchema>

export const SlideShapeTreesSchema = Schema.Struct({
  baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  groupElementId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  hidden: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ooxmlId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  slideId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  title: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type SlideShapeTrees = Schema.Schema.Type<typeof SlideShapeTreesSchema>

export const SlideShapesSchema = Schema.Struct({
  baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  flipHorizontal: Schema.optionalKey(Schema.Boolean),
  flipVertical: Schema.optionalKey(Schema.Boolean),
  freeFormPathXml: Schema.optionalKey(Schema.NullOr(Schema.String)),
  groupElementsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  hidden: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  isThemeEffect: Schema.optionalKey(Schema.Boolean),
  isThemeFill: Schema.optionalKey(Schema.Boolean),
  isThemeLine: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ooxmlId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  presetTypeId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  rotation: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  xOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  yOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SlideShapes = Schema.Schema.Type<typeof SlideShapesSchema>

export const SlideSlideMastersSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  slideId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type SlideSlideMasters = Schema.Schema.Type<typeof SlideSlideMastersSchema>

export const SlideSlidesSchema = Schema.Struct({
  baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  documentId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ooxmlId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  slideDocumentUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type SlideSlides = Schema.Schema.Type<typeof SlideSlidesSchema>

export const SlideSmartArtsSchema = Schema.Struct({
  baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  graphicsId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type SlideSmartArts = Schema.Schema.Type<typeof SlideSmartArtsSchema>

export const TableBordersSchema = Schema.Struct({
  cellId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type TableBorders = Schema.Schema.Type<typeof TableBordersSchema>

export const TableCellsSchema = Schema.Struct({
  columnId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  columnSpan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  isMergedHorozontal: Schema.optionalKey(Schema.Boolean),
  isMergedVertical: Schema.optionalKey(Schema.Boolean),
  rowId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  rowSpan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type TableCells = Schema.Schema.Type<typeof TableCellsSchema>

export const TableColumnsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  tableId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  width: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type TableColumns = Schema.Schema.Type<typeof TableColumnsSchema>

export const TableRowsSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  tableId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type TableRows = Schema.Schema.Type<typeof TableRowsSchema>

export const TableTableDataDTOSchema = Schema.Struct({
  tableData: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Array(Schema.String)))),
  tableId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type TableTableDataDTO = Schema.Schema.Type<typeof TableTableDataDTOSchema>

export const TableTablesSchema = Schema.Struct({
  baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  hasStylePart: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  parentGraphicId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  stylePartOuterXml: Schema.optionalKey(Schema.NullOr(Schema.String)),
  svgBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type TableTables = Schema.Schema.Type<typeof TableTablesSchema>

export const ThemeBackgroundFillsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  intensityId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  themeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type ThemeBackgroundFills = Schema.Schema.Type<typeof ThemeBackgroundFillsSchema>

export const ThemeColorsSchema = Schema.Struct({
  accent1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  accent2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  accent3: Schema.optionalKey(Schema.NullOr(Schema.String)),
  accent4: Schema.optionalKey(Schema.NullOr(Schema.String)),
  accent5: Schema.optionalKey(Schema.NullOr(Schema.String)),
  accent6: Schema.optionalKey(Schema.NullOr(Schema.String)),
  dark1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  dark2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  followedHyperlink: Schema.optionalKey(Schema.NullOr(Schema.String)),
  hyperlink: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  light1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  light2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  themeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type ThemeColors = Schema.Schema.Type<typeof ThemeColorsSchema>

export const ThemeCustomColorsSchema = Schema.Struct({
  hexValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  themeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type ThemeCustomColors = Schema.Schema.Type<typeof ThemeCustomColorsSchema>

export const ThemeEffectMapSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  intensityId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  themeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type ThemeEffectMap = Schema.Schema.Type<typeof ThemeEffectMapSchema>

export const ThemeFillsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  intensityId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  themeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type ThemeFills = Schema.Schema.Type<typeof ThemeFillsSchema>

export const ThemeFontsSchema = Schema.Struct({
  bodyFont: Schema.optionalKey(Schema.NullOr(Schema.String)),
  headingFont: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  themeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type ThemeFonts = Schema.Schema.Type<typeof ThemeFontsSchema>

export const ThemeIntensitySchema = Schema.Struct({
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ThemeIntensity = Schema.Schema.Type<typeof ThemeIntensitySchema>

export const ThemeLineMapSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  intensityId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  themeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type ThemeLineMap = Schema.Schema.Type<typeof ThemeLineMapSchema>

export const ThemeThemesSchema = Schema.Struct({
  baseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  changedBaseElementBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  packageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  slideId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})

export type ThemeThemes = Schema.Schema.Type<typeof ThemeThemesSchema>

export const getChartsAxesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ChartAxesSchema),
})

export const getChartsAxisDataTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ChartAxisDataTypesSchema)),
})

export const getChartsAxisDataTypesTypeIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChartAxisDataTypesSchema),
})

export const getChartsAxisDataTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(ChartAxisDataTypesSchema),
})

export const getChartsChartDataIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ChartChartDataSchema),
})

export const getChartsChartUpdateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(ChartChartDataDTOSchema),
})

export const putChartsChartUpdateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The Chart Id' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChartChartDataDTOSchema),
})

export const getChartsChildObjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ChildObjectsSchema)),
})

export const getChartsColumnCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ChartColumnCollectionsSchema),
})

export const getChartsColumnsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ChartColumnsSchema),
})

export const getChartsDataPointsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ChartDataPointsSchema),
})

export const getChartsDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ChartChartsDetailsSchema),
})

export const getChartsOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const putChartsOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const getChartsPlotTypeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ChartPlotTypeSchema)),
})

export const getChartsPlotTypeTypeIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChartPlotTypeSchema),
})

export const getChartsPlotTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(ChartPlotTypeSchema),
})

export const getChartsRowColHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ChartRowColSchema)),
})

export const getChartsRowColTypeIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChartRowColSchema),
})

export const getChartsRowColIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(ChartRowColSchema),
})

export const getChartsRowCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ChartRowCollectionsSchema),
})

export const getChartsRowNameFormatTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ChartRowNameFormatTypesSchema)),
})

export const getChartsRowNameFormatTypesTypeIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChartRowNameFormatTypesSchema),
})

export const getChartsRowNameFormatTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(ChartRowNameFormatTypesSchema),
})

export const getChartsRowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ChartRowsSchema),
})

export const getChartsSvgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      use_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getChartsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'An Id of the respository DTO elemennt',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChartChartsSchema),
})

export const getConnectionShapesChildObjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ChildObjectsSchema)),
})

export const getConnectionShapesDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SlideConnectorDetailsSchema),
})

export const getConnectionShapesOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const putConnectionShapesOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const getConnectionShapesSvgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      use_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getConnectionShapesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'An Id of the respository DTO elemennt',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SlideConnectorSchema),
})

export const postDocumentsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({
        description: 'The file to upload.  Must be of type .pptx, ppt',
      }),
      storyId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The story_id of the document being uploaded.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DocumentSchema)),
})

export const getDocumentsChildObjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ChildObjectsSchema)),
})

export const postDocumentsCloneIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({ description: 'the Source document Id' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DocumentCloneDTOSchema),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const getDocumentsDocumentTypeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DocumentTypeSchema)),
})

export const getDocumentsDocumentTypeTypeIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentTypeSchema),
})

export const getDocumentsDocumentTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(DocumentTypeSchema),
})

export const getDocumentsDownloadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      orginal: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const deleteDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
})

export const getGroupsChildObjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ChildObjectsSchema)),
})

export const getGroupsDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SlideGroupsDetailsSchema),
})

export const getGroupsOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const putGroupsOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const getGroupsSvgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      use_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'An Id of the respository DTO elemennt',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SlideGroupsSchema),
})

export const getImagesChildObjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ChildObjectsSchema)),
})

export const getImagesDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SharedPicturesDetailsSchema),
})

export const putImagesGetImageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The Image Id' }),
    }),
  ),
})

export const getImagesOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const putImagesOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const getImagesSvgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      use_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getImagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'An Id of the respository DTO elemennt',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SharedPicturesSchema),
})

export const getShapeTreesChildObjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ChildObjectsSchema)),
})

export const getShapeTreesDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SlideShapeTreesDetailsSchema),
})

export const getShapeTreesOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const putShapeTreesOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const getShapeTreesSvgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      use_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getShapeTreesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'An Id of the respository DTO elemennt',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SlideShapeTreesSchema),
})

export const getShapesChildObjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ChildObjectsSchema)),
})

export const getShapesDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SlideShapesDetailsSchema),
})

export const getShapesOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const putShapesOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const getShapesSvgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      use_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getShapesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'An Id of the respository DTO elemennt',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SlideShapesSchema),
})

export const getSharedColorTransformationAttributesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SharedColorTransformationAttributesSchema),
})

export const getSharedColorTransformationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SharedColorTransformationsSchema),
})

export const getSharedColorTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SharedColorTypesSchema)),
})

export const getSharedColorTypesTypeIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SharedColorTypesSchema),
})

export const getSharedColorTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(SharedColorTypesSchema),
})

export const getSharedDashTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SharedDashTypesSchema)),
})

export const getSharedDashTypesTypeIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SharedDashTypesSchema),
})

export const getSharedDashTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(SharedDashTypesSchema),
})

export const getSharedEffectAttributesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SharedEffectAttributesSchema),
})

export const getSharedEffectTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SharedEffectTypesSchema)),
})

export const getSharedEffectTypesTypeIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SharedEffectTypesSchema),
})

export const getSharedEffectTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(SharedEffectTypesSchema),
})

export const getSharedEffectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SharedEffectsSchema),
})

export const getSharedFillMapIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SharedFillMapSchema),
})

export const getSharedFillTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SharedFillTypesSchema)),
})

export const getSharedFillTypesTypeIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SharedFillTypesSchema),
})

export const getSharedFillTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(SharedFillTypesSchema),
})

export const getSharedGradientFillsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SharedGradientFillsSchema),
})

export const getSharedGradientStopsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SharedGradientStopsSchema),
})

export const getSharedImageFillsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SharedImageFillsSchema),
})

export const getSharedLineEndSizesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SharedLineEndSizesSchema)),
})

export const getSharedLineEndSizesTypeIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SharedLineEndSizesSchema),
})

export const getSharedLineEndSizesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(SharedLineEndSizesSchema),
})

export const getSharedLineEndTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SharedLineEndTypesSchema)),
})

export const getSharedLineEndTypesTypeIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SharedLineEndTypesSchema),
})

export const getSharedLineEndTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(SharedLineEndTypesSchema),
})

export const getSharedLinesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SharedLinesSchema),
})

export const getSharedParagraphIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SharedParagraphSchema),
})

export const getSharedSolidFillsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SharedSolidFillsSchema),
})

export const getSharedTextIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SharedTextSchema),
})

export const getSharedTextContainerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SharedTextContainerSchema),
})

export const getSlidesChildObjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ChildObjectsSchema)),
})

export const getSlidesColorMapsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SlideColorMapsSchema),
})

export const getSlidesDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SlideSlidesDetailsSchema),
})

export const getSlidesGraphicTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SlideGraphicTypesSchema)),
})

export const getSlidesGraphicTypesTypeIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SlideGraphicTypesSchema),
})

export const getSlidesGraphicTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(SlideGraphicTypesSchema),
})

export const getSlidesGraphicsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SlideGraphicsSchema),
})

export const getSlidesGroupElementTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SlideGroupElementTypesSchema)),
})

export const getSlidesGroupElementTypesTypeIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SlideGroupElementTypesSchema),
})

export const getSlidesGroupElementTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(SlideGroupElementTypesSchema),
})

export const getSlidesGroupElementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SlideGroupElementsSchema),
})

export const getSlidesOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const putSlidesOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const getSlidesSlideMastersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SlideSlideMastersSchema),
})

export const getSlidesSvgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      use_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getSlidesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'An Id of the respository DTO elemennt',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SlideSlidesSchema),
})

export const getSmartArtsChildObjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ChildObjectsSchema)),
})

export const getSmartArtsDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SlideSmartArtsDetailsSchema),
})

export const getSmartArtsOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const putSmartArtsOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const getSmartArtsSvgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      use_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getSmartArtsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'An Id of the respository DTO elemennt',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SlideSmartArtsSchema),
})

export const getTablesBordersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(TableBordersSchema),
})

export const getTablesCellsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(TableCellsSchema),
})

export const getTablesChildObjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ChildObjectsSchema)),
})

export const getTablesColumnsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(TableColumnsSchema),
})

export const getTablesDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(TableTablesDetailsSchema),
})

export const getTablesOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const putTablesOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const getTablesRowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(TableRowsSchema),
})

export const getTablesSvgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      use_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getTablesTableUpdateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(TableTableDataDTOSchema),
})

export const putTablesTableUpdateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(TableTableDataDTOSchema),
})

export const getTablesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'An Id of the respository DTO elemennt',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TableTablesSchema),
})

export const getThemesBackgroundFillsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ThemeBackgroundFillsSchema),
})

export const getThemesChildObjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ChildObjectsSchema)),
})

export const getThemesColorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ThemeColorsSchema),
})

export const getThemesCustomColorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ThemeCustomColorsSchema),
})

export const getThemesDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ThemeThemesDetailsSchema),
})

export const getThemesEffectMapIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ThemeEffectMapSchema),
})

export const getThemesFillsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ThemeFillsSchema),
})

export const getThemesFontsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ThemeFontsSchema),
})

export const getThemesIntensityHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ThemeIntensitySchema)),
})

export const getThemesIntensityTypeIdTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ThemeIntensitySchema),
})

export const getThemesIntensityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
  ),
  response: Schema.toStandardSchemaV1(ThemeIntensitySchema),
})

export const getThemesLineMapIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ThemeLineMapSchema),
})

export const getThemesOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const putThemesOpenOfficeXmlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(OoxmlDTOSchema),
})

export const getThemesSvgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      use_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getThemesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'An Id of the respository DTO elemennt',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ThemeThemesSchema),
})
