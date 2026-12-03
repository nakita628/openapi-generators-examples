import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ColorSchema = Type.Object(
  {
    alpha: Type.Optional(
      Type.Number({
        description:
          'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
      }),
    ),
    blue: Type.Optional(
      Type.Number({
        description: 'The amount of blue in the color as a value in the interval [0, 1].',
      }),
    ),
    green: Type.Optional(
      Type.Number({
        description: 'The amount of green in the color as a value in the interval [0, 1].',
      }),
    ),
    red: Type.Optional(
      Type.Number({
        description: 'The amount of red in the color as a value in the interval [0, 1].',
      }),
    ),
  },
  {
    ref: 'Color',
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  },
)

export type Color = Static<typeof ColorSchema>

export const ColorStyleSchema = Type.Object(
  {
    rgbColor: Type.Optional(ColorSchema),
    themeColor: Type.Optional(
      Type.Union(
        [
          Type.Literal('THEME_COLOR_TYPE_UNSPECIFIED'),
          Type.Literal('TEXT'),
          Type.Literal('BACKGROUND'),
          Type.Literal('ACCENT1'),
          Type.Literal('ACCENT2'),
          Type.Literal('ACCENT3'),
          Type.Literal('ACCENT4'),
          Type.Literal('ACCENT5'),
          Type.Literal('ACCENT6'),
          Type.Literal('LINK'),
        ],
        { description: 'Theme color.' },
      ),
    ),
  },
  { ref: 'ColorStyle', description: 'A color value.' },
)

export type ColorStyle = Static<typeof ColorStyleSchema>

export const BandingPropertiesSchema = Type.Object(
  {
    firstBandColor: Type.Optional(ColorSchema),
    firstBandColorStyle: Type.Optional(ColorStyleSchema),
    footerColor: Type.Optional(ColorSchema),
    footerColorStyle: Type.Optional(ColorStyleSchema),
    headerColor: Type.Optional(ColorSchema),
    headerColorStyle: Type.Optional(ColorStyleSchema),
    secondBandColor: Type.Optional(ColorSchema),
    secondBandColorStyle: Type.Optional(ColorStyleSchema),
  },
  {
    ref: 'BandingProperties',
    description:
      'Properties referring a single dimension (either row or column). If both BandedRange.row_properties and BandedRange.column_properties are set, the fill colors are applied to cells according to the following rules: * header_color and footer_color take priority over band colors. * first_band_color takes priority over second_band_color. * row_properties takes priority over column_properties. For example, the first row color takes priority over the first column color, but the first column color takes priority over the second row color. Similarly, the row header takes priority over the column header in the top left cell, but the column header takes priority over the first row color if the row header is not set.',
  },
)

export type BandingProperties = Static<typeof BandingPropertiesSchema>

export const GridRangeSchema = Type.Object(
  {
    endColumnIndex: Type.Optional(
      Type.Integer({
        description: 'The end column (exclusive) of the range, or not set if unbounded.',
      }),
    ),
    endRowIndex: Type.Optional(
      Type.Integer({
        description: 'The end row (exclusive) of the range, or not set if unbounded.',
      }),
    ),
    sheetId: Type.Optional(Type.Integer({ description: 'The sheet this range is on.' })),
    startColumnIndex: Type.Optional(
      Type.Integer({
        description: 'The start column (inclusive) of the range, or not set if unbounded.',
      }),
    ),
    startRowIndex: Type.Optional(
      Type.Integer({
        description: 'The start row (inclusive) of the range, or not set if unbounded.',
      }),
    ),
  },
  {
    ref: 'GridRange',
    description:
      'A range on a sheet. All indexes are zero-based. Indexes are half open, i.e. the start index is inclusive and the end index is exclusive -- [start_index, end_index). Missing indexes indicate the range is unbounded on that side. For example, if `"Sheet1"` is sheet ID 123456, then: `Sheet1!A1:A1 == sheet_id: 123456, start_row_index: 0, end_row_index: 1, start_column_index: 0, end_column_index: 1` `Sheet1!A3:B4 == sheet_id: 123456, start_row_index: 2, end_row_index: 4, start_column_index: 0, end_column_index: 2` `Sheet1!A:B == sheet_id: 123456, start_column_index: 0, end_column_index: 2` `Sheet1!A5:B == sheet_id: 123456, start_row_index: 4, start_column_index: 0, end_column_index: 2` `Sheet1 == sheet_id: 123456` The start index must always be less than or equal to the end index. If the start index equals the end index, then the range is empty. Empty ranges are typically not meaningful and are usually rendered in the UI as `#REF!`.',
  },
)

export type GridRange = Static<typeof GridRangeSchema>

export const BandedRangeSchema = Type.Object(
  {
    bandedRangeId: Type.Optional(Type.Integer({ description: 'The ID of the banded range.' })),
    columnProperties: Type.Optional(BandingPropertiesSchema),
    range: Type.Optional(GridRangeSchema),
    rowProperties: Type.Optional(BandingPropertiesSchema),
  },
  { ref: 'BandedRange', description: 'A banded (alternating colors) range in a sheet.' },
)

export type BandedRange = Static<typeof BandedRangeSchema>

export const AddBandingRequestSchema = Type.Object(
  { bandedRange: Type.Optional(BandedRangeSchema) },
  { ref: 'AddBandingRequest', description: 'Adds a new banded range to the spreadsheet.' },
)

export type AddBandingRequest = Static<typeof AddBandingRequestSchema>

export const AddBandingResponseSchema = Type.Object(
  { bandedRange: Type.Optional(BandedRangeSchema) },
  { ref: 'AddBandingResponse', description: 'The result of adding a banded range.' },
)

export type AddBandingResponse = Static<typeof AddBandingResponseSchema>

export const EmbeddedObjectBorderSchema = Type.Object(
  { color: Type.Optional(ColorSchema), colorStyle: Type.Optional(ColorStyleSchema) },
  { ref: 'EmbeddedObjectBorder', description: 'A border along an embedded object.' },
)

export type EmbeddedObjectBorder = Static<typeof EmbeddedObjectBorderSchema>

export const GridCoordinateSchema = Type.Object(
  {
    columnIndex: Type.Optional(
      Type.Integer({ description: 'The column index of the coordinate.' }),
    ),
    rowIndex: Type.Optional(Type.Integer({ description: 'The row index of the coordinate.' })),
    sheetId: Type.Optional(Type.Integer({ description: 'The sheet this coordinate is on.' })),
  },
  { ref: 'GridCoordinate', description: 'A coordinate in a sheet. All indexes are zero-based.' },
)

export type GridCoordinate = Static<typeof GridCoordinateSchema>

export const OverlayPositionSchema = Type.Object(
  {
    anchorCell: Type.Optional(GridCoordinateSchema),
    heightPixels: Type.Optional(
      Type.Integer({ description: 'The height of the object, in pixels. Defaults to 371.' }),
    ),
    offsetXPixels: Type.Optional(
      Type.Integer({
        description:
          'The horizontal offset, in pixels, that the object is offset from the anchor cell.',
      }),
    ),
    offsetYPixels: Type.Optional(
      Type.Integer({
        description:
          'The vertical offset, in pixels, that the object is offset from the anchor cell.',
      }),
    ),
    widthPixels: Type.Optional(
      Type.Integer({ description: 'The width of the object, in pixels. Defaults to 600.' }),
    ),
  },
  { ref: 'OverlayPosition', description: 'The location an object is overlaid on top of a grid.' },
)

export type OverlayPosition = Static<typeof OverlayPositionSchema>

export const EmbeddedObjectPositionSchema = Type.Object(
  {
    newSheet: Type.Optional(
      Type.Boolean({
        description:
          'If true, the embedded object is put on a new sheet whose ID is chosen for you. Used only when writing.',
      }),
    ),
    overlayPosition: Type.Optional(OverlayPositionSchema),
    sheetId: Type.Optional(
      Type.Integer({
        description:
          'The sheet this is on. Set only if the embedded object is on its own sheet. Must be non-negative.',
      }),
    ),
  },
  {
    ref: 'EmbeddedObjectPosition',
    description: 'The position of an embedded object such as a chart.',
  },
)

export type EmbeddedObjectPosition = Static<typeof EmbeddedObjectPositionSchema>

export const LinkSchema = Type.Object(
  { uri: Type.Optional(Type.String({ description: 'The link identifier.' })) },
  { ref: 'Link', description: 'An external or local reference.' },
)

export type Link = Static<typeof LinkSchema>

export const TextFormatSchema = Type.Object(
  {
    bold: Type.Optional(Type.Boolean({ description: 'True if the text is bold.' })),
    fontFamily: Type.Optional(Type.String({ description: 'The font family.' })),
    fontSize: Type.Optional(Type.Integer({ description: 'The size of the font.' })),
    foregroundColor: Type.Optional(ColorSchema),
    foregroundColorStyle: Type.Optional(ColorStyleSchema),
    italic: Type.Optional(Type.Boolean({ description: 'True if the text is italicized.' })),
    link: Type.Optional(LinkSchema),
    strikethrough: Type.Optional(
      Type.Boolean({ description: 'True if the text has a strikethrough.' }),
    ),
    underline: Type.Optional(Type.Boolean({ description: 'True if the text is underlined.' })),
  },
  {
    ref: 'TextFormat',
    description:
      "The format of a run of text in a cell. Absent values indicate that the field isn't specified.",
  },
)

export type TextFormat = Static<typeof TextFormatSchema>

export const TextPositionSchema = Type.Object(
  {
    horizontalAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('HORIZONTAL_ALIGN_UNSPECIFIED'),
          Type.Literal('LEFT'),
          Type.Literal('CENTER'),
          Type.Literal('RIGHT'),
        ],
        { description: 'Horizontal alignment setting for the piece of text.' },
      ),
    ),
  },
  { ref: 'TextPosition', description: 'Position settings for text.' },
)

export type TextPosition = Static<typeof TextPositionSchema>

export const ChartAxisViewWindowOptionsSchema = Type.Object(
  {
    viewWindowMax: Type.Optional(
      Type.Number({
        description:
          'The maximum numeric value to be shown in this view window. If unset, will automatically determine a maximum value that looks good for the data.',
      }),
    ),
    viewWindowMin: Type.Optional(
      Type.Number({
        description:
          'The minimum numeric value to be shown in this view window. If unset, will automatically determine a minimum value that looks good for the data.',
      }),
    ),
    viewWindowMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEFAULT_VIEW_WINDOW_MODE'),
          Type.Literal('VIEW_WINDOW_MODE_UNSUPPORTED'),
          Type.Literal('EXPLICIT'),
          Type.Literal('PRETTY'),
        ],
        { description: "The view window's mode." },
      ),
    ),
  },
  {
    ref: 'ChartAxisViewWindowOptions',
    description:
      'The options that define a "view window" for a chart (such as the visible values in an axis).',
  },
)

export type ChartAxisViewWindowOptions = Static<typeof ChartAxisViewWindowOptionsSchema>

export const BasicChartAxisSchema = Type.Object(
  {
    format: Type.Optional(TextFormatSchema),
    position: Type.Optional(
      Type.Union(
        [
          Type.Literal('BASIC_CHART_AXIS_POSITION_UNSPECIFIED'),
          Type.Literal('BOTTOM_AXIS'),
          Type.Literal('LEFT_AXIS'),
          Type.Literal('RIGHT_AXIS'),
        ],
        { description: 'The position of this axis.' },
      ),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'The title of this axis. If set, this overrides any title inferred from headers of the data.',
      }),
    ),
    titleTextPosition: Type.Optional(TextPositionSchema),
    viewWindowOptions: Type.Optional(ChartAxisViewWindowOptionsSchema),
  },
  {
    ref: 'BasicChartAxis',
    description: 'An axis of the chart. A chart may not have more than one axis per axis position.',
  },
)

export type BasicChartAxis = Static<typeof BasicChartAxisSchema>

export const DataSourceColumnReferenceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The display name of the column. It should be unique within a data source.',
      }),
    ),
  },
  {
    ref: 'DataSourceColumnReference',
    description: 'An unique identifier that references a data source column.',
  },
)

export type DataSourceColumnReference = Static<typeof DataSourceColumnReferenceSchema>

export const ChartDateTimeRuleSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHART_DATE_TIME_RULE_TYPE_UNSPECIFIED'),
          Type.Literal('SECOND'),
          Type.Literal('MINUTE'),
          Type.Literal('HOUR'),
          Type.Literal('HOUR_MINUTE'),
          Type.Literal('HOUR_MINUTE_AMPM'),
          Type.Literal('DAY_OF_WEEK'),
          Type.Literal('DAY_OF_YEAR'),
          Type.Literal('DAY_OF_MONTH'),
          Type.Literal('DAY_MONTH'),
          Type.Literal('MONTH'),
          Type.Literal('QUARTER'),
          Type.Literal('YEAR'),
          Type.Literal('YEAR_MONTH'),
          Type.Literal('YEAR_QUARTER'),
          Type.Literal('YEAR_MONTH_DAY'),
        ],
        { description: 'The type of date-time grouping to apply.' },
      ),
    ),
  },
  {
    ref: 'ChartDateTimeRule',
    description:
      'Allows you to organize the date-time values in a source data column into buckets based on selected parts of their date or time values.',
  },
)

export type ChartDateTimeRule = Static<typeof ChartDateTimeRuleSchema>

export const ChartHistogramRuleSchema = Type.Object(
  {
    intervalSize: Type.Optional(
      Type.Number({ description: 'The size of the buckets that are created. Must be positive.' }),
    ),
    maxValue: Type.Optional(
      Type.Number({
        description:
          'The maximum value at which items are placed into buckets. Values greater than the maximum are grouped into a single bucket. If omitted, it is determined by the maximum item value.',
      }),
    ),
    minValue: Type.Optional(
      Type.Number({
        description:
          'The minimum value at which items are placed into buckets. Values that are less than the minimum are grouped into a single bucket. If omitted, it is determined by the minimum item value.',
      }),
    ),
  },
  {
    ref: 'ChartHistogramRule',
    description:
      'Allows you to organize numeric values in a source data column into buckets of constant size.',
  },
)

export type ChartHistogramRule = Static<typeof ChartHistogramRuleSchema>

export const ChartGroupRuleSchema = Type.Object(
  {
    dateTimeRule: Type.Optional(ChartDateTimeRuleSchema),
    histogramRule: Type.Optional(ChartHistogramRuleSchema),
  },
  {
    ref: 'ChartGroupRule',
    description:
      'An optional setting on the ChartData of the domain of a data source chart that defines buckets for the values in the domain rather than breaking out each individual value. For example, when plotting a data source chart, you can specify a histogram rule on the domain (it should only contain numeric values), grouping its values into buckets. Any values of a chart series that fall into the same bucket are aggregated based on the aggregate_type.',
  },
)

export type ChartGroupRule = Static<typeof ChartGroupRuleSchema>

export const ChartSourceRangeSchema = Type.Object(
  {
    sources: Type.Optional(
      Type.Array(GridRangeSchema, {
        description:
          'The ranges of data for a series or domain. Exactly one dimension must have a length of 1, and all sources in the list must have the same dimension with length 1. The domain (if it exists) & all series must have the same number of source ranges. If using more than one source range, then the source range at a given offset must be in order and contiguous across the domain and series. For example, these are valid configurations: domain sources: A1:A5 series1 sources: B1:B5 series2 sources: D6:D10 domain sources: A1:A5, C10:C12 series1 sources: B1:B5, D10:D12 series2 sources: C1:C5, E10:E12',
      }),
    ),
  },
  { ref: 'ChartSourceRange', description: 'Source ranges for a chart.' },
)

export type ChartSourceRange = Static<typeof ChartSourceRangeSchema>

export const ChartDataSchema = Type.Object(
  {
    aggregateType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHART_AGGREGATE_TYPE_UNSPECIFIED'),
          Type.Literal('AVERAGE'),
          Type.Literal('COUNT'),
          Type.Literal('MAX'),
          Type.Literal('MEDIAN'),
          Type.Literal('MIN'),
          Type.Literal('SUM'),
        ],
        {
          description:
            'The aggregation type for the series of a data source chart. Only supported for data source charts.',
        },
      ),
    ),
    columnReference: Type.Optional(DataSourceColumnReferenceSchema),
    groupRule: Type.Optional(ChartGroupRuleSchema),
    sourceRange: Type.Optional(ChartSourceRangeSchema),
  },
  { ref: 'ChartData', description: 'The data included in a domain or series.' },
)

export type ChartData = Static<typeof ChartDataSchema>

export const BasicChartDomainSchema = Type.Object(
  {
    domain: Type.Optional(ChartDataSchema),
    reversed: Type.Optional(
      Type.Boolean({
        description: 'True to reverse the order of the domain values (horizontal axis).',
      }),
    ),
  },
  {
    ref: 'BasicChartDomain',
    description:
      'The domain of a chart. For example, if charting stock prices over time, this would be the date.',
  },
)

export type BasicChartDomain = Static<typeof BasicChartDomainSchema>

export const DataLabelSchema = Type.Object(
  {
    customLabelData: Type.Optional(ChartDataSchema),
    placement: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_LABEL_PLACEMENT_UNSPECIFIED'),
          Type.Literal('CENTER'),
          Type.Literal('LEFT'),
          Type.Literal('RIGHT'),
          Type.Literal('ABOVE'),
          Type.Literal('BELOW'),
          Type.Literal('INSIDE_END'),
          Type.Literal('INSIDE_BASE'),
          Type.Literal('OUTSIDE_END'),
        ],
        { description: 'The placement of the data label relative to the labeled data.' },
      ),
    ),
    textFormat: Type.Optional(TextFormatSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_LABEL_TYPE_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('DATA'),
          Type.Literal('CUSTOM'),
        ],
        { description: 'The type of the data label.' },
      ),
    ),
  },
  {
    ref: 'DataLabel',
    description:
      'Settings for one set of data labels. Data labels are annotations that appear next to a set of data, such as the points on a line chart, and provide additional information about what the data represents, such as a text representation of the value behind that point on the graph.',
  },
)

export type DataLabel = Static<typeof DataLabelSchema>

export const LineStyleSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('LINE_DASH_TYPE_UNSPECIFIED'),
          Type.Literal('INVISIBLE'),
          Type.Literal('CUSTOM'),
          Type.Literal('SOLID'),
          Type.Literal('DOTTED'),
          Type.Literal('MEDIUM_DASHED'),
          Type.Literal('MEDIUM_DASHED_DOTTED'),
          Type.Literal('LONG_DASHED'),
          Type.Literal('LONG_DASHED_DOTTED'),
        ],
        { description: 'The dash type of the line.' },
      ),
    ),
    width: Type.Optional(Type.Integer({ description: 'The thickness of the line, in px.' })),
  },
  { ref: 'LineStyle', description: 'Properties that describe the style of a line.' },
)

export type LineStyle = Static<typeof LineStyleSchema>

export const PointStyleSchema = Type.Object(
  {
    shape: Type.Optional(
      Type.Union(
        [
          Type.Literal('POINT_SHAPE_UNSPECIFIED'),
          Type.Literal('CIRCLE'),
          Type.Literal('DIAMOND'),
          Type.Literal('HEXAGON'),
          Type.Literal('PENTAGON'),
          Type.Literal('SQUARE'),
          Type.Literal('STAR'),
          Type.Literal('TRIANGLE'),
          Type.Literal('X_MARK'),
        ],
        { description: 'The point shape. If empty or unspecified, a default shape is used.' },
      ),
    ),
    size: Type.Optional(
      Type.Number({ description: 'The point size. If empty, a default size is used.' }),
    ),
  },
  { ref: 'PointStyle', description: 'The style of a point on the chart.' },
)

export type PointStyle = Static<typeof PointStyleSchema>

export const BasicSeriesDataPointStyleOverrideSchema = Type.Object(
  {
    color: Type.Optional(ColorSchema),
    colorStyle: Type.Optional(ColorStyleSchema),
    index: Type.Optional(
      Type.Integer({ description: 'The zero-based index of the series data point.' }),
    ),
    pointStyle: Type.Optional(PointStyleSchema),
  },
  {
    ref: 'BasicSeriesDataPointStyleOverride',
    description: 'Style override settings for a single series data point.',
  },
)

export type BasicSeriesDataPointStyleOverride = Static<
  typeof BasicSeriesDataPointStyleOverrideSchema
>

export const BasicChartSeriesSchema = Type.Object(
  {
    color: Type.Optional(ColorSchema),
    colorStyle: Type.Optional(ColorStyleSchema),
    dataLabel: Type.Optional(DataLabelSchema),
    lineStyle: Type.Optional(LineStyleSchema),
    pointStyle: Type.Optional(PointStyleSchema),
    series: Type.Optional(ChartDataSchema),
    styleOverrides: Type.Optional(
      Type.Array(BasicSeriesDataPointStyleOverrideSchema, {
        description: 'Style override settings for series data points.',
      }),
    ),
    targetAxis: Type.Optional(
      Type.Union(
        [
          Type.Literal('BASIC_CHART_AXIS_POSITION_UNSPECIFIED'),
          Type.Literal('BOTTOM_AXIS'),
          Type.Literal('LEFT_AXIS'),
          Type.Literal('RIGHT_AXIS'),
        ],
        {
          description:
            'The minor axis that will specify the range of values for this series. For example, if charting stocks over time, the "Volume" series may want to be pinned to the right with the prices pinned to the left, because the scale of trading volume is different than the scale of prices. It is an error to specify an axis that isn\'t a valid minor axis for the chart\'s type.',
        },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BASIC_CHART_TYPE_UNSPECIFIED'),
          Type.Literal('BAR'),
          Type.Literal('LINE'),
          Type.Literal('AREA'),
          Type.Literal('COLUMN'),
          Type.Literal('SCATTER'),
          Type.Literal('COMBO'),
          Type.Literal('STEPPED_AREA'),
        ],
        {
          description:
            'The type of this series. Valid only if the chartType is COMBO. Different types will change the way the series is visualized. Only LINE, AREA, and COLUMN are supported.',
        },
      ),
    ),
  },
  {
    ref: 'BasicChartSeries',
    description:
      'A single series of data in a chart. For example, if charting stock prices over time, multiple series may exist, one for the "Open Price", "High Price", "Low Price" and "Close Price".',
  },
)

export type BasicChartSeries = Static<typeof BasicChartSeriesSchema>

export const BasicChartSpecSchema = Type.Object(
  {
    axis: Type.Optional(
      Type.Array(BasicChartAxisSchema, { description: 'The axis on the chart.' }),
    ),
    chartType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BASIC_CHART_TYPE_UNSPECIFIED'),
          Type.Literal('BAR'),
          Type.Literal('LINE'),
          Type.Literal('AREA'),
          Type.Literal('COLUMN'),
          Type.Literal('SCATTER'),
          Type.Literal('COMBO'),
          Type.Literal('STEPPED_AREA'),
        ],
        { description: 'The type of the chart.' },
      ),
    ),
    compareMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('BASIC_CHART_COMPARE_MODE_UNSPECIFIED'),
          Type.Literal('DATUM'),
          Type.Literal('CATEGORY'),
        ],
        {
          description:
            'The behavior of tooltips and data highlighting when hovering on data and chart area.',
        },
      ),
    ),
    domains: Type.Optional(
      Type.Array(BasicChartDomainSchema, {
        description: 'The domain of data this is charting. Only a single domain is supported.',
      }),
    ),
    headerCount: Type.Optional(
      Type.Integer({
        description:
          'The number of rows or columns in the data that are "headers". If not set, Google Sheets will guess how many rows are headers based on the data. (Note that BasicChartAxis.title may override the axis title inferred from the header values.)',
      }),
    ),
    interpolateNulls: Type.Optional(
      Type.Boolean({
        description:
          'If some values in a series are missing, gaps may appear in the chart (e.g, segments of lines in a line chart will be missing). To eliminate these gaps set this to true. Applies to Line, Area, and Combo charts.',
      }),
    ),
    legendPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('BASIC_CHART_LEGEND_POSITION_UNSPECIFIED'),
          Type.Literal('BOTTOM_LEGEND'),
          Type.Literal('LEFT_LEGEND'),
          Type.Literal('RIGHT_LEGEND'),
          Type.Literal('TOP_LEGEND'),
          Type.Literal('NO_LEGEND'),
        ],
        { description: 'The position of the chart legend.' },
      ),
    ),
    lineSmoothing: Type.Optional(
      Type.Boolean({
        description:
          'Gets whether all lines should be rendered smooth or straight by default. Applies to Line charts.',
      }),
    ),
    series: Type.Optional(
      Type.Array(BasicChartSeriesSchema, { description: 'The data this chart is visualizing.' }),
    ),
    stackedType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BASIC_CHART_STACKED_TYPE_UNSPECIFIED'),
          Type.Literal('NOT_STACKED'),
          Type.Literal('STACKED'),
          Type.Literal('PERCENT_STACKED'),
        ],
        {
          description:
            'The stacked type for charts that support vertical stacking. Applies to Area, Bar, Column, Combo, and Stepped Area charts.',
        },
      ),
    ),
    threeDimensional: Type.Optional(
      Type.Boolean({ description: 'True to make the chart 3D. Applies to Bar and Column charts.' }),
    ),
    totalDataLabel: Type.Optional(DataLabelSchema),
  },
  {
    ref: 'BasicChartSpec',
    description:
      'The specification for a basic chart. See BasicChartType for the list of charts this supports.',
  },
)

export type BasicChartSpec = Static<typeof BasicChartSpecSchema>

export const BubbleChartSpecSchema = Type.Object(
  {
    bubbleBorderColor: Type.Optional(ColorSchema),
    bubbleBorderColorStyle: Type.Optional(ColorStyleSchema),
    bubbleLabels: Type.Optional(ChartDataSchema),
    bubbleMaxRadiusSize: Type.Optional(
      Type.Integer({
        description:
          'The max radius size of the bubbles, in pixels. If specified, the field must be a positive value.',
      }),
    ),
    bubbleMinRadiusSize: Type.Optional(
      Type.Integer({
        description:
          'The minimum radius size of the bubbles, in pixels. If specific, the field must be a positive value.',
      }),
    ),
    bubbleOpacity: Type.Optional(
      Type.Number({
        description:
          'The opacity of the bubbles between 0 and 1.0. 0 is fully transparent and 1 is fully opaque.',
      }),
    ),
    bubbleSizes: Type.Optional(ChartDataSchema),
    bubbleTextStyle: Type.Optional(TextFormatSchema),
    domain: Type.Optional(ChartDataSchema),
    groupIds: Type.Optional(ChartDataSchema),
    legendPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUBBLE_CHART_LEGEND_POSITION_UNSPECIFIED'),
          Type.Literal('BOTTOM_LEGEND'),
          Type.Literal('LEFT_LEGEND'),
          Type.Literal('RIGHT_LEGEND'),
          Type.Literal('TOP_LEGEND'),
          Type.Literal('NO_LEGEND'),
          Type.Literal('INSIDE_LEGEND'),
        ],
        { description: 'Where the legend of the chart should be drawn.' },
      ),
    ),
    series: Type.Optional(ChartDataSchema),
  },
  { ref: 'BubbleChartSpec', description: 'A bubble chart.' },
)

export type BubbleChartSpec = Static<typeof BubbleChartSpecSchema>

export const CandlestickSeriesSchema = Type.Object(
  { data: Type.Optional(ChartDataSchema) },
  { ref: 'CandlestickSeries', description: 'The series of a CandlestickData.' },
)

export type CandlestickSeries = Static<typeof CandlestickSeriesSchema>

export const CandlestickDataSchema = Type.Object(
  {
    closeSeries: Type.Optional(CandlestickSeriesSchema),
    highSeries: Type.Optional(CandlestickSeriesSchema),
    lowSeries: Type.Optional(CandlestickSeriesSchema),
    openSeries: Type.Optional(CandlestickSeriesSchema),
  },
  {
    ref: 'CandlestickData',
    description:
      'The Candlestick chart data, each containing the low, open, close, and high values for a series.',
  },
)

export type CandlestickData = Static<typeof CandlestickDataSchema>

export const CandlestickDomainSchema = Type.Object(
  {
    data: Type.Optional(ChartDataSchema),
    reversed: Type.Optional(
      Type.Boolean({
        description: 'True to reverse the order of the domain values (horizontal axis).',
      }),
    ),
  },
  { ref: 'CandlestickDomain', description: 'The domain of a CandlestickChart.' },
)

export type CandlestickDomain = Static<typeof CandlestickDomainSchema>

export const CandlestickChartSpecSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(CandlestickDataSchema, {
        description: 'The Candlestick chart data. Only one CandlestickData is supported.',
      }),
    ),
    domain: Type.Optional(CandlestickDomainSchema),
  },
  { ref: 'CandlestickChartSpec', description: 'A candlestick chart.' },
)

export type CandlestickChartSpec = Static<typeof CandlestickChartSpecSchema>

export const DataExecutionStatusSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_EXECUTION_ERROR_CODE_UNSPECIFIED'),
          Type.Literal('TIMED_OUT'),
          Type.Literal('TOO_MANY_ROWS'),
          Type.Literal('TOO_MANY_COLUMNS'),
          Type.Literal('TOO_MANY_CELLS'),
          Type.Literal('ENGINE'),
          Type.Literal('PARAMETER_INVALID'),
          Type.Literal('UNSUPPORTED_DATA_TYPE'),
          Type.Literal('DUPLICATE_COLUMN_NAMES'),
          Type.Literal('INTERRUPTED'),
          Type.Literal('CONCURRENT_QUERY'),
          Type.Literal('OTHER'),
          Type.Literal('TOO_MANY_CHARS_PER_CELL'),
          Type.Literal('DATA_NOT_FOUND'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('MISSING_COLUMN_ALIAS'),
          Type.Literal('OBJECT_NOT_FOUND'),
          Type.Literal('OBJECT_IN_ERROR_STATE'),
          Type.Literal('OBJECT_SPEC_INVALID'),
        ],
        { description: 'The error code.' },
      ),
    ),
    errorMessage: Type.Optional(
      Type.String({ description: 'The error message, which may be empty.' }),
    ),
    lastRefreshTime: Type.Optional(
      Type.String({ description: 'Gets the time the data last successfully refreshed.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_EXECUTION_STATE_UNSPECIFIED'),
          Type.Literal('NOT_STARTED'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
        ],
        { description: 'The state of the data execution.' },
      ),
    ),
  },
  {
    ref: 'DataExecutionStatus',
    description:
      'The data execution status. A data execution is created to sync a data source object with the latest data from a DataSource. It is usually scheduled to run at background, you can check its state to tell if an execution completes There are several scenarios where a data execution is triggered to run: * Adding a data source creates an associated data source sheet as well as a data execution to sync the data from the data source to the sheet. * Updating a data source creates a data execution to refresh the associated data source sheet similarly. * You can send refresh request to explicitly refresh one or multiple data source objects.',
  },
)

export type DataExecutionStatus = Static<typeof DataExecutionStatusSchema>

export const DataSourceChartPropertiesSchema = Type.Object(
  {
    dataExecutionStatus: Type.Optional(DataExecutionStatusSchema),
    dataSourceId: Type.Optional(
      Type.String({ description: 'ID of the data source that the chart is associated with.' }),
    ),
  },
  { ref: 'DataSourceChartProperties', description: 'Properties of a data source chart.' },
)

export type DataSourceChartProperties = Static<typeof DataSourceChartPropertiesSchema>

export const ConditionValueSchema = Type.Object(
  {
    relativeDate: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELATIVE_DATE_UNSPECIFIED'),
          Type.Literal('PAST_YEAR'),
          Type.Literal('PAST_MONTH'),
          Type.Literal('PAST_WEEK'),
          Type.Literal('YESTERDAY'),
          Type.Literal('TODAY'),
          Type.Literal('TOMORROW'),
        ],
        {
          description:
            'A relative date (based on the current date). Valid only if the type is DATE_BEFORE, DATE_AFTER, DATE_ON_OR_BEFORE or DATE_ON_OR_AFTER. Relative dates are not supported in data validation. They are supported only in conditional formatting and conditional filters.',
        },
      ),
    ),
    userEnteredValue: Type.Optional(
      Type.String({
        description:
          "A value the condition is based on. The value is parsed as if the user typed into a cell. Formulas are supported (and must begin with an `=` or a '+').",
      }),
    ),
  },
  { ref: 'ConditionValue', description: 'The value of the condition.' },
)

export type ConditionValue = Static<typeof ConditionValueSchema>

export const BooleanConditionSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONDITION_TYPE_UNSPECIFIED'),
          Type.Literal('NUMBER_GREATER'),
          Type.Literal('NUMBER_GREATER_THAN_EQ'),
          Type.Literal('NUMBER_LESS'),
          Type.Literal('NUMBER_LESS_THAN_EQ'),
          Type.Literal('NUMBER_EQ'),
          Type.Literal('NUMBER_NOT_EQ'),
          Type.Literal('NUMBER_BETWEEN'),
          Type.Literal('NUMBER_NOT_BETWEEN'),
          Type.Literal('TEXT_CONTAINS'),
          Type.Literal('TEXT_NOT_CONTAINS'),
          Type.Literal('TEXT_STARTS_WITH'),
          Type.Literal('TEXT_ENDS_WITH'),
          Type.Literal('TEXT_EQ'),
          Type.Literal('TEXT_IS_EMAIL'),
          Type.Literal('TEXT_IS_URL'),
          Type.Literal('DATE_EQ'),
          Type.Literal('DATE_BEFORE'),
          Type.Literal('DATE_AFTER'),
          Type.Literal('DATE_ON_OR_BEFORE'),
          Type.Literal('DATE_ON_OR_AFTER'),
          Type.Literal('DATE_BETWEEN'),
          Type.Literal('DATE_NOT_BETWEEN'),
          Type.Literal('DATE_IS_VALID'),
          Type.Literal('ONE_OF_RANGE'),
          Type.Literal('ONE_OF_LIST'),
          Type.Literal('BLANK'),
          Type.Literal('NOT_BLANK'),
          Type.Literal('CUSTOM_FORMULA'),
          Type.Literal('BOOLEAN'),
          Type.Literal('TEXT_NOT_EQ'),
          Type.Literal('DATE_NOT_EQ'),
          Type.Literal('FILTER_EXPRESSION'),
        ],
        { description: 'The type of condition.' },
      ),
    ),
    values: Type.Optional(
      Type.Array(ConditionValueSchema, {
        description:
          'The values of the condition. The number of supported values depends on the condition type. Some support zero values, others one or two values, and ConditionType.ONE_OF_LIST supports an arbitrary number of values.',
      }),
    ),
  },
  {
    ref: 'BooleanCondition',
    description:
      'A condition that can evaluate to true or false. BooleanConditions are used by conditional formatting, data validation, and the criteria in filters.',
  },
)

export type BooleanCondition = Static<typeof BooleanConditionSchema>

export const FilterCriteriaSchema = Type.Object(
  {
    condition: Type.Optional(BooleanConditionSchema),
    hiddenValues: Type.Optional(
      Type.Array(Type.String(), { description: 'Values that should be hidden.' }),
    ),
    visibleBackgroundColor: Type.Optional(ColorSchema),
    visibleBackgroundColorStyle: Type.Optional(ColorStyleSchema),
    visibleForegroundColor: Type.Optional(ColorSchema),
    visibleForegroundColorStyle: Type.Optional(ColorStyleSchema),
  },
  {
    ref: 'FilterCriteria',
    description: 'Criteria for showing/hiding rows in a filter or filter view.',
  },
)

export type FilterCriteria = Static<typeof FilterCriteriaSchema>

export const FilterSpecSchema = Type.Object(
  {
    columnIndex: Type.Optional(Type.Integer({ description: 'The zero-based column index.' })),
    dataSourceColumnReference: Type.Optional(DataSourceColumnReferenceSchema),
    filterCriteria: Type.Optional(FilterCriteriaSchema),
  },
  { ref: 'FilterSpec', description: 'The filter criteria associated with a specific column.' },
)

export type FilterSpec = Static<typeof FilterSpecSchema>

export const HistogramSeriesSchema = Type.Object(
  {
    barColor: Type.Optional(ColorSchema),
    barColorStyle: Type.Optional(ColorStyleSchema),
    data: Type.Optional(ChartDataSchema),
  },
  {
    ref: 'HistogramSeries',
    description: 'A histogram series containing the series color and data.',
  },
)

export type HistogramSeries = Static<typeof HistogramSeriesSchema>

export const HistogramChartSpecSchema = Type.Object(
  {
    bucketSize: Type.Optional(
      Type.Number({
        description:
          'By default the bucket size (the range of values stacked in a single column) is chosen automatically, but it may be overridden here. E.g., A bucket size of 1.5 results in buckets from 0 - 1.5, 1.5 - 3.0, etc. Cannot be negative. This field is optional.',
      }),
    ),
    legendPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('HISTOGRAM_CHART_LEGEND_POSITION_UNSPECIFIED'),
          Type.Literal('BOTTOM_LEGEND'),
          Type.Literal('LEFT_LEGEND'),
          Type.Literal('RIGHT_LEGEND'),
          Type.Literal('TOP_LEGEND'),
          Type.Literal('NO_LEGEND'),
          Type.Literal('INSIDE_LEGEND'),
        ],
        { description: 'The position of the chart legend.' },
      ),
    ),
    outlierPercentile: Type.Optional(
      Type.Number({
        description:
          'The outlier percentile is used to ensure that outliers do not adversely affect the calculation of bucket sizes. For example, setting an outlier percentile of 0.05 indicates that the top and bottom 5% of values when calculating buckets. The values are still included in the chart, they will be added to the first or last buckets instead of their own buckets. Must be between 0.0 and 0.5.',
      }),
    ),
    series: Type.Optional(
      Type.Array(HistogramSeriesSchema, {
        description:
          'The series for a histogram may be either a single series of values to be bucketed or multiple series, each of the same length, containing the name of the series followed by the values to be bucketed for that series.',
      }),
    ),
    showItemDividers: Type.Optional(
      Type.Boolean({
        description:
          'Whether horizontal divider lines should be displayed between items in each column.',
      }),
    ),
  },
  {
    ref: 'HistogramChartSpec',
    description:
      'A histogram chart. A histogram chart groups data items into bins, displaying each bin as a column of stacked items. Histograms are used to display the distribution of a dataset. Each column of items represents a range into which those items fall. The number of bins can be chosen automatically or specified explicitly.',
  },
)

export type HistogramChartSpec = Static<typeof HistogramChartSpecSchema>

export const OrgChartSpecSchema = Type.Object(
  {
    labels: Type.Optional(ChartDataSchema),
    nodeColor: Type.Optional(ColorSchema),
    nodeColorStyle: Type.Optional(ColorStyleSchema),
    nodeSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('ORG_CHART_LABEL_SIZE_UNSPECIFIED'),
          Type.Literal('SMALL'),
          Type.Literal('MEDIUM'),
          Type.Literal('LARGE'),
        ],
        { description: 'The size of the org chart nodes.' },
      ),
    ),
    parentLabels: Type.Optional(ChartDataSchema),
    selectedNodeColor: Type.Optional(ColorSchema),
    selectedNodeColorStyle: Type.Optional(ColorStyleSchema),
    tooltips: Type.Optional(ChartDataSchema),
  },
  {
    ref: 'OrgChartSpec',
    description:
      'An org chart. Org charts require a unique set of labels in labels and may optionally include parent_labels and tooltips. parent_labels contain, for each node, the label identifying the parent node. tooltips contain, for each node, an optional tooltip. For example, to describe an OrgChart with Alice as the CEO, Bob as the President (reporting to Alice) and Cathy as VP of Sales (also reporting to Alice), have labels contain "Alice", "Bob", "Cathy", parent_labels contain "", "Alice", "Alice" and tooltips contain "CEO", "President", "VP Sales".',
  },
)

export type OrgChartSpec = Static<typeof OrgChartSpecSchema>

export const PieChartSpecSchema = Type.Object(
  {
    domain: Type.Optional(ChartDataSchema),
    legendPosition: Type.Optional(
      Type.Union(
        [
          Type.Literal('PIE_CHART_LEGEND_POSITION_UNSPECIFIED'),
          Type.Literal('BOTTOM_LEGEND'),
          Type.Literal('LEFT_LEGEND'),
          Type.Literal('RIGHT_LEGEND'),
          Type.Literal('TOP_LEGEND'),
          Type.Literal('NO_LEGEND'),
          Type.Literal('LABELED_LEGEND'),
        ],
        { description: 'Where the legend of the pie chart should be drawn.' },
      ),
    ),
    pieHole: Type.Optional(Type.Number({ description: 'The size of the hole in the pie chart.' })),
    series: Type.Optional(ChartDataSchema),
    threeDimensional: Type.Optional(
      Type.Boolean({ description: 'True if the pie is three dimensional.' }),
    ),
  },
  { ref: 'PieChartSpec', description: 'A pie chart.' },
)

export type PieChartSpec = Static<typeof PieChartSpecSchema>

export const BaselineValueFormatSchema = Type.Object(
  {
    comparisonType: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPARISON_TYPE_UNDEFINED'),
          Type.Literal('ABSOLUTE_DIFFERENCE'),
          Type.Literal('PERCENTAGE_DIFFERENCE'),
        ],
        { description: 'The comparison type of key value with baseline value.' },
      ),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Description which is appended after the baseline value. This field is optional.',
      }),
    ),
    negativeColor: Type.Optional(ColorSchema),
    negativeColorStyle: Type.Optional(ColorStyleSchema),
    position: Type.Optional(TextPositionSchema),
    positiveColor: Type.Optional(ColorSchema),
    positiveColorStyle: Type.Optional(ColorStyleSchema),
    textFormat: Type.Optional(TextFormatSchema),
  },
  { ref: 'BaselineValueFormat', description: 'Formatting options for baseline value.' },
)

export type BaselineValueFormat = Static<typeof BaselineValueFormatSchema>

export const ChartCustomNumberFormatOptionsSchema = Type.Object(
  {
    prefix: Type.Optional(
      Type.String({
        description:
          'Custom prefix to be prepended to the chart attribute. This field is optional.',
      }),
    ),
    suffix: Type.Optional(
      Type.String({
        description: 'Custom suffix to be appended to the chart attribute. This field is optional.',
      }),
    ),
  },
  {
    ref: 'ChartCustomNumberFormatOptions',
    description: 'Custom number formatting options for chart attributes.',
  },
)

export type ChartCustomNumberFormatOptions = Static<typeof ChartCustomNumberFormatOptionsSchema>

export const KeyValueFormatSchema = Type.Object(
  { position: Type.Optional(TextPositionSchema), textFormat: Type.Optional(TextFormatSchema) },
  { ref: 'KeyValueFormat', description: 'Formatting options for key value.' },
)

export type KeyValueFormat = Static<typeof KeyValueFormatSchema>

export const ScorecardChartSpecSchema = Type.Object(
  {
    aggregateType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHART_AGGREGATE_TYPE_UNSPECIFIED'),
          Type.Literal('AVERAGE'),
          Type.Literal('COUNT'),
          Type.Literal('MAX'),
          Type.Literal('MEDIAN'),
          Type.Literal('MIN'),
          Type.Literal('SUM'),
        ],
        {
          description:
            'The aggregation type for key and baseline chart data in scorecard chart. This field is not supported for data source charts. Use the ChartData.aggregateType field of the key_value_data or baseline_value_data instead for data source charts. This field is optional.',
        },
      ),
    ),
    baselineValueData: Type.Optional(ChartDataSchema),
    baselineValueFormat: Type.Optional(BaselineValueFormatSchema),
    customFormatOptions: Type.Optional(ChartCustomNumberFormatOptionsSchema),
    keyValueData: Type.Optional(ChartDataSchema),
    keyValueFormat: Type.Optional(KeyValueFormatSchema),
    numberFormatSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHART_NUMBER_FORMAT_SOURCE_UNDEFINED'),
          Type.Literal('FROM_DATA'),
          Type.Literal('CUSTOM'),
        ],
        {
          description:
            'The number format source used in the scorecard chart. This field is optional.',
        },
      ),
    ),
    scaleFactor: Type.Optional(
      Type.Number({
        description:
          'Value to scale scorecard key and baseline value. For example, a factor of 10 can be used to divide all values in the chart by 10. This field is optional.',
      }),
    ),
  },
  {
    ref: 'ScorecardChartSpec',
    description:
      'A scorecard chart. Scorecard charts are used to highlight key performance indicators, known as KPIs, on the spreadsheet. A scorecard chart can represent things like total sales, average cost, or a top selling item. You can specify a single data value, or aggregate over a range of data. Percentage or absolute difference from a baseline value can be highlighted, like changes over time.',
  },
)

export type ScorecardChartSpec = Static<typeof ScorecardChartSpecSchema>

export const SortSpecSchema = Type.Object(
  {
    backgroundColor: Type.Optional(ColorSchema),
    backgroundColorStyle: Type.Optional(ColorStyleSchema),
    dataSourceColumnReference: Type.Optional(DataSourceColumnReferenceSchema),
    dimensionIndex: Type.Optional(
      Type.Integer({ description: 'The dimension the sort should be applied to.' }),
    ),
    foregroundColor: Type.Optional(ColorSchema),
    foregroundColorStyle: Type.Optional(ColorStyleSchema),
    sortOrder: Type.Optional(
      Type.Union(
        [
          Type.Literal('SORT_ORDER_UNSPECIFIED'),
          Type.Literal('ASCENDING'),
          Type.Literal('DESCENDING'),
        ],
        { description: 'The order data should be sorted.' },
      ),
    ),
  },
  { ref: 'SortSpec', description: 'A sort order associated with a specific column or row.' },
)

export type SortSpec = Static<typeof SortSpecSchema>

export const TreemapChartColorScaleSchema = Type.Object(
  {
    maxValueColor: Type.Optional(ColorSchema),
    maxValueColorStyle: Type.Optional(ColorStyleSchema),
    midValueColor: Type.Optional(ColorSchema),
    midValueColorStyle: Type.Optional(ColorStyleSchema),
    minValueColor: Type.Optional(ColorSchema),
    minValueColorStyle: Type.Optional(ColorStyleSchema),
    noDataColor: Type.Optional(ColorSchema),
    noDataColorStyle: Type.Optional(ColorStyleSchema),
  },
  { ref: 'TreemapChartColorScale', description: 'A color scale for a treemap chart.' },
)

export type TreemapChartColorScale = Static<typeof TreemapChartColorScaleSchema>

export const TreemapChartSpecSchema = Type.Object(
  {
    colorData: Type.Optional(ChartDataSchema),
    colorScale: Type.Optional(TreemapChartColorScaleSchema),
    headerColor: Type.Optional(ColorSchema),
    headerColorStyle: Type.Optional(ColorStyleSchema),
    hideTooltips: Type.Optional(Type.Boolean({ description: 'True to hide tooltips.' })),
    hintedLevels: Type.Optional(
      Type.Integer({
        description:
          'The number of additional data levels beyond the labeled levels to be shown on the treemap chart. These levels are not interactive and are shown without their labels. Defaults to 0 if not specified.',
      }),
    ),
    labels: Type.Optional(ChartDataSchema),
    levels: Type.Optional(
      Type.Integer({
        description:
          'The number of data levels to show on the treemap chart. These levels are interactive and are shown with their labels. Defaults to 2 if not specified.',
      }),
    ),
    maxValue: Type.Optional(
      Type.Number({
        description:
          'The maximum possible data value. Cells with values greater than this will have the same color as cells with this value. If not specified, defaults to the actual maximum value from color_data, or the maximum value from size_data if color_data is not specified.',
      }),
    ),
    minValue: Type.Optional(
      Type.Number({
        description:
          'The minimum possible data value. Cells with values less than this will have the same color as cells with this value. If not specified, defaults to the actual minimum value from color_data, or the minimum value from size_data if color_data is not specified.',
      }),
    ),
    parentLabels: Type.Optional(ChartDataSchema),
    sizeData: Type.Optional(ChartDataSchema),
    textFormat: Type.Optional(TextFormatSchema),
  },
  { ref: 'TreemapChartSpec', description: 'A Treemap chart.' },
)

export type TreemapChartSpec = Static<typeof TreemapChartSpecSchema>

export const WaterfallChartDomainSchema = Type.Object(
  {
    data: Type.Optional(ChartDataSchema),
    reversed: Type.Optional(
      Type.Boolean({
        description: 'True to reverse the order of the domain values (horizontal axis).',
      }),
    ),
  },
  { ref: 'WaterfallChartDomain', description: 'The domain of a waterfall chart.' },
)

export type WaterfallChartDomain = Static<typeof WaterfallChartDomainSchema>

export const WaterfallChartCustomSubtotalSchema = Type.Object(
  {
    dataIsSubtotal: Type.Optional(
      Type.Boolean({
        description:
          'True if the data point at subtotal_index is the subtotal. If false, the subtotal will be computed and appear after the data point.',
      }),
    ),
    label: Type.Optional(Type.String({ description: 'A label for the subtotal column.' })),
    subtotalIndex: Type.Optional(
      Type.Integer({
        description:
          'The zero-based index of a data point within the series. If data_is_subtotal is true, the data point at this index is the subtotal. Otherwise, the subtotal appears after the data point with this index. A series can have multiple subtotals at arbitrary indices, but subtotals do not affect the indices of the data points. For example, if a series has three data points, their indices will always be 0, 1, and 2, regardless of how many subtotals exist on the series or what data points they are associated with.',
      }),
    ),
  },
  {
    ref: 'WaterfallChartCustomSubtotal',
    description: 'A custom subtotal column for a waterfall chart series.',
  },
)

export type WaterfallChartCustomSubtotal = Static<typeof WaterfallChartCustomSubtotalSchema>

export const WaterfallChartColumnStyleSchema = Type.Object(
  {
    color: Type.Optional(ColorSchema),
    colorStyle: Type.Optional(ColorStyleSchema),
    label: Type.Optional(Type.String({ description: "The label of the column's legend." })),
  },
  { ref: 'WaterfallChartColumnStyle', description: 'Styles for a waterfall chart column.' },
)

export type WaterfallChartColumnStyle = Static<typeof WaterfallChartColumnStyleSchema>

export const WaterfallChartSeriesSchema = Type.Object(
  {
    customSubtotals: Type.Optional(
      Type.Array(WaterfallChartCustomSubtotalSchema, {
        description:
          'Custom subtotal columns appearing in this series. The order in which subtotals are defined is not significant. Only one subtotal may be defined for each data point.',
      }),
    ),
    data: Type.Optional(ChartDataSchema),
    dataLabel: Type.Optional(DataLabelSchema),
    hideTrailingSubtotal: Type.Optional(
      Type.Boolean({
        description:
          'True to hide the subtotal column from the end of the series. By default, a subtotal column will appear at the end of each series. Setting this field to true will hide that subtotal column for this series.',
      }),
    ),
    negativeColumnsStyle: Type.Optional(WaterfallChartColumnStyleSchema),
    positiveColumnsStyle: Type.Optional(WaterfallChartColumnStyleSchema),
    subtotalColumnsStyle: Type.Optional(WaterfallChartColumnStyleSchema),
  },
  { ref: 'WaterfallChartSeries', description: 'A single series of data for a waterfall chart.' },
)

export type WaterfallChartSeries = Static<typeof WaterfallChartSeriesSchema>

export const WaterfallChartSpecSchema = Type.Object(
  {
    connectorLineStyle: Type.Optional(LineStyleSchema),
    domain: Type.Optional(WaterfallChartDomainSchema),
    firstValueIsTotal: Type.Optional(
      Type.Boolean({ description: 'True to interpret the first value as a total.' }),
    ),
    hideConnectorLines: Type.Optional(
      Type.Boolean({ description: 'True to hide connector lines between columns.' }),
    ),
    series: Type.Optional(
      Type.Array(WaterfallChartSeriesSchema, {
        description: 'The data this waterfall chart is visualizing.',
      }),
    ),
    stackedType: Type.Optional(
      Type.Union(
        [
          Type.Literal('WATERFALL_STACKED_TYPE_UNSPECIFIED'),
          Type.Literal('STACKED'),
          Type.Literal('SEQUENTIAL'),
        ],
        { description: 'The stacked type.' },
      ),
    ),
    totalDataLabel: Type.Optional(DataLabelSchema),
  },
  { ref: 'WaterfallChartSpec', description: 'A waterfall chart.' },
)

export type WaterfallChartSpec = Static<typeof WaterfallChartSpecSchema>

export const ChartSpecSchema = Type.Object(
  {
    altText: Type.Optional(
      Type.String({
        description:
          'The alternative text that describes the chart. This is often used for accessibility.',
      }),
    ),
    backgroundColor: Type.Optional(ColorSchema),
    backgroundColorStyle: Type.Optional(ColorStyleSchema),
    basicChart: Type.Optional(BasicChartSpecSchema),
    bubbleChart: Type.Optional(BubbleChartSpecSchema),
    candlestickChart: Type.Optional(CandlestickChartSpecSchema),
    dataSourceChartProperties: Type.Optional(DataSourceChartPropertiesSchema),
    filterSpecs: Type.Optional(
      Type.Array(FilterSpecSchema, {
        description:
          'The filters applied to the source data of the chart. Only supported for data source charts.',
      }),
    ),
    fontName: Type.Optional(
      Type.String({
        description:
          'The name of the font to use by default for all chart text (e.g. title, axis labels, legend). If a font is specified for a specific part of the chart it will override this font name.',
      }),
    ),
    hiddenDimensionStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHART_HIDDEN_DIMENSION_STRATEGY_UNSPECIFIED'),
          Type.Literal('SKIP_HIDDEN_ROWS_AND_COLUMNS'),
          Type.Literal('SKIP_HIDDEN_ROWS'),
          Type.Literal('SKIP_HIDDEN_COLUMNS'),
          Type.Literal('SHOW_ALL'),
        ],
        { description: 'Determines how the charts will use hidden rows or columns.' },
      ),
    ),
    histogramChart: Type.Optional(HistogramChartSpecSchema),
    maximized: Type.Optional(
      Type.Boolean({
        description:
          "True to make a chart fill the entire space in which it's rendered with minimum padding. False to use the default padding. (Not applicable to Geo and Org charts.)",
      }),
    ),
    orgChart: Type.Optional(OrgChartSpecSchema),
    pieChart: Type.Optional(PieChartSpecSchema),
    scorecardChart: Type.Optional(ScorecardChartSpecSchema),
    sortSpecs: Type.Optional(
      Type.Array(SortSpecSchema, {
        description:
          'The order to sort the chart data by. Only a single sort spec is supported. Only supported for data source charts.',
      }),
    ),
    subtitle: Type.Optional(Type.String({ description: 'The subtitle of the chart.' })),
    subtitleTextFormat: Type.Optional(TextFormatSchema),
    subtitleTextPosition: Type.Optional(TextPositionSchema),
    title: Type.Optional(Type.String({ description: 'The title of the chart.' })),
    titleTextFormat: Type.Optional(TextFormatSchema),
    titleTextPosition: Type.Optional(TextPositionSchema),
    treemapChart: Type.Optional(TreemapChartSpecSchema),
    waterfallChart: Type.Optional(WaterfallChartSpecSchema),
  },
  { ref: 'ChartSpec', description: 'The specifications of a chart.' },
)

export type ChartSpec = Static<typeof ChartSpecSchema>

export const EmbeddedChartSchema = Type.Object(
  {
    border: Type.Optional(EmbeddedObjectBorderSchema),
    chartId: Type.Optional(Type.Integer({ description: 'The ID of the chart.' })),
    position: Type.Optional(EmbeddedObjectPositionSchema),
    spec: Type.Optional(ChartSpecSchema),
  },
  { ref: 'EmbeddedChart', description: 'A chart embedded in a sheet.' },
)

export type EmbeddedChart = Static<typeof EmbeddedChartSchema>

export const AddChartRequestSchema = Type.Object(
  { chart: Type.Optional(EmbeddedChartSchema) },
  { ref: 'AddChartRequest', description: 'Adds a chart to a sheet in the spreadsheet.' },
)

export type AddChartRequest = Static<typeof AddChartRequestSchema>

export const AddChartResponseSchema = Type.Object(
  { chart: Type.Optional(EmbeddedChartSchema) },
  { ref: 'AddChartResponse', description: 'The result of adding a chart to a spreadsheet.' },
)

export type AddChartResponse = Static<typeof AddChartResponseSchema>

export const BorderSchema = Type.Object(
  {
    color: Type.Optional(ColorSchema),
    colorStyle: Type.Optional(ColorStyleSchema),
    style: Type.Optional(
      Type.Union(
        [
          Type.Literal('STYLE_UNSPECIFIED'),
          Type.Literal('DOTTED'),
          Type.Literal('DASHED'),
          Type.Literal('SOLID'),
          Type.Literal('SOLID_MEDIUM'),
          Type.Literal('SOLID_THICK'),
          Type.Literal('NONE'),
          Type.Literal('DOUBLE'),
        ],
        { description: 'The style of the border.' },
      ),
    ),
    width: Type.Optional(
      Type.Integer({
        description:
          'The width of the border, in pixels. Deprecated; the width is determined by the "style" field.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'Border', description: 'A border along a cell.' },
)

export type Border = Static<typeof BorderSchema>

export const BordersSchema = Type.Object(
  {
    bottom: Type.Optional(BorderSchema),
    left: Type.Optional(BorderSchema),
    right: Type.Optional(BorderSchema),
    top: Type.Optional(BorderSchema),
  },
  { ref: 'Borders', description: 'The borders of the cell.' },
)

export type Borders = Static<typeof BordersSchema>

export const NumberFormatSchema = Type.Object(
  {
    pattern: Type.Optional(
      Type.String({
        description:
          "Pattern string used for formatting. If not set, a default pattern based on the user's locale will be used if necessary for the given type. See the [Date and Number Formats guide](/sheets/api/guides/formats) for more information about the supported patterns.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('NUMBER_FORMAT_TYPE_UNSPECIFIED'),
          Type.Literal('TEXT'),
          Type.Literal('NUMBER'),
          Type.Literal('PERCENT'),
          Type.Literal('CURRENCY'),
          Type.Literal('DATE'),
          Type.Literal('TIME'),
          Type.Literal('DATE_TIME'),
          Type.Literal('SCIENTIFIC'),
        ],
        { description: 'The type of the number format. When writing, this field must be set.' },
      ),
    ),
  },
  { ref: 'NumberFormat', description: 'The number format of a cell.' },
)

export type NumberFormat = Static<typeof NumberFormatSchema>

export const PaddingSchema = Type.Object(
  {
    bottom: Type.Optional(Type.Integer({ description: 'The bottom padding of the cell.' })),
    left: Type.Optional(Type.Integer({ description: 'The left padding of the cell.' })),
    right: Type.Optional(Type.Integer({ description: 'The right padding of the cell.' })),
    top: Type.Optional(Type.Integer({ description: 'The top padding of the cell.' })),
  },
  {
    ref: 'Padding',
    description:
      'The amount of padding around the cell, in pixels. When updating padding, every field must be specified.',
  },
)

export type Padding = Static<typeof PaddingSchema>

export const TextRotationSchema = Type.Object(
  {
    angle: Type.Optional(
      Type.Integer({
        description:
          'The angle between the standard orientation and the desired orientation. Measured in degrees. Valid values are between -90 and 90. Positive angles are angled upwards, negative are angled downwards. Note: For LTR text direction positive angles are in the counterclockwise direction, whereas for RTL they are in the clockwise direction',
      }),
    ),
    vertical: Type.Optional(
      Type.Boolean({
        description:
          'If true, text reads top to bottom, but the orientation of individual characters is unchanged. For example: | V | | e | | r | | t | | i | | c | | a | | l |',
      }),
    ),
  },
  { ref: 'TextRotation', description: 'The rotation applied to text in a cell.' },
)

export type TextRotation = Static<typeof TextRotationSchema>

export const CellFormatSchema = Type.Object(
  {
    backgroundColor: Type.Optional(ColorSchema),
    backgroundColorStyle: Type.Optional(ColorStyleSchema),
    borders: Type.Optional(BordersSchema),
    horizontalAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('HORIZONTAL_ALIGN_UNSPECIFIED'),
          Type.Literal('LEFT'),
          Type.Literal('CENTER'),
          Type.Literal('RIGHT'),
        ],
        { description: 'The horizontal alignment of the value in the cell.' },
      ),
    ),
    hyperlinkDisplayType: Type.Optional(
      Type.Union(
        [
          Type.Literal('HYPERLINK_DISPLAY_TYPE_UNSPECIFIED'),
          Type.Literal('LINKED'),
          Type.Literal('PLAIN_TEXT'),
        ],
        { description: 'If one exists, how a hyperlink should be displayed in the cell.' },
      ),
    ),
    numberFormat: Type.Optional(NumberFormatSchema),
    padding: Type.Optional(PaddingSchema),
    textDirection: Type.Optional(
      Type.Union(
        [
          Type.Literal('TEXT_DIRECTION_UNSPECIFIED'),
          Type.Literal('LEFT_TO_RIGHT'),
          Type.Literal('RIGHT_TO_LEFT'),
        ],
        { description: 'The direction of the text in the cell.' },
      ),
    ),
    textFormat: Type.Optional(TextFormatSchema),
    textRotation: Type.Optional(TextRotationSchema),
    verticalAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERTICAL_ALIGN_UNSPECIFIED'),
          Type.Literal('TOP'),
          Type.Literal('MIDDLE'),
          Type.Literal('BOTTOM'),
        ],
        { description: 'The vertical alignment of the value in the cell.' },
      ),
    ),
    wrapStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('WRAP_STRATEGY_UNSPECIFIED'),
          Type.Literal('OVERFLOW_CELL'),
          Type.Literal('LEGACY_WRAP'),
          Type.Literal('CLIP'),
          Type.Literal('WRAP'),
        ],
        { description: 'The wrap strategy for the value in the cell.' },
      ),
    ),
  },
  { ref: 'CellFormat', description: 'The format of a cell.' },
)

export type CellFormat = Static<typeof CellFormatSchema>

export const BooleanRuleSchema = Type.Object(
  { condition: Type.Optional(BooleanConditionSchema), format: Type.Optional(CellFormatSchema) },
  {
    ref: 'BooleanRule',
    description: 'A rule that may or may not match, depending on the condition.',
  },
)

export type BooleanRule = Static<typeof BooleanRuleSchema>

export const InterpolationPointSchema = Type.Object(
  {
    color: Type.Optional(ColorSchema),
    colorStyle: Type.Optional(ColorStyleSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTERPOLATION_POINT_TYPE_UNSPECIFIED'),
          Type.Literal('MIN'),
          Type.Literal('MAX'),
          Type.Literal('NUMBER'),
          Type.Literal('PERCENT'),
          Type.Literal('PERCENTILE'),
        ],
        { description: 'How the value should be interpreted.' },
      ),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value this interpolation point uses. May be a formula. Unused if type is MIN or MAX.',
      }),
    ),
  },
  {
    ref: 'InterpolationPoint',
    description:
      'A single interpolation point on a gradient conditional format. These pin the gradient color scale according to the color, type and value chosen.',
  },
)

export type InterpolationPoint = Static<typeof InterpolationPointSchema>

export const GradientRuleSchema = Type.Object(
  {
    maxpoint: Type.Optional(InterpolationPointSchema),
    midpoint: Type.Optional(InterpolationPointSchema),
    minpoint: Type.Optional(InterpolationPointSchema),
  },
  {
    ref: 'GradientRule',
    description:
      'A rule that applies a gradient color scale format, based on the interpolation points listed. The format of a cell will vary based on its contents as compared to the values of the interpolation points.',
  },
)

export type GradientRule = Static<typeof GradientRuleSchema>

export const ConditionalFormatRuleSchema = Type.Object(
  {
    booleanRule: Type.Optional(BooleanRuleSchema),
    gradientRule: Type.Optional(GradientRuleSchema),
    ranges: Type.Optional(
      Type.Array(GridRangeSchema, {
        description:
          'The ranges that are formatted if the condition is true. All the ranges must be on the same grid.',
      }),
    ),
  },
  { ref: 'ConditionalFormatRule', description: 'A rule describing a conditional format.' },
)

export type ConditionalFormatRule = Static<typeof ConditionalFormatRuleSchema>

export const AddConditionalFormatRuleRequestSchema = Type.Object(
  {
    index: Type.Optional(
      Type.Integer({ description: 'The zero-based index where the rule should be inserted.' }),
    ),
    rule: Type.Optional(ConditionalFormatRuleSchema),
  },
  {
    ref: 'AddConditionalFormatRuleRequest',
    description:
      "Adds a new conditional format rule at the given index. All subsequent rules' indexes are incremented.",
  },
)

export type AddConditionalFormatRuleRequest = Static<typeof AddConditionalFormatRuleRequestSchema>

export const DataSourceColumnSchema = Type.Object(
  {
    formula: Type.Optional(Type.String({ description: 'The formula of the calculated column.' })),
    reference: Type.Optional(DataSourceColumnReferenceSchema),
  },
  { ref: 'DataSourceColumn', description: 'A column in a data source.' },
)

export type DataSourceColumn = Static<typeof DataSourceColumnSchema>

export const BigQueryQuerySpecSchema = Type.Object(
  { rawQuery: Type.Optional(Type.String({ description: 'The raw query string.' })) },
  { ref: 'BigQueryQuerySpec', description: 'Specifies a custom BigQuery query.' },
)

export type BigQueryQuerySpec = Static<typeof BigQueryQuerySpecSchema>

export const BigQueryTableSpecSchema = Type.Object(
  {
    datasetId: Type.Optional(Type.String({ description: 'The BigQuery dataset id.' })),
    tableId: Type.Optional(Type.String({ description: 'The BigQuery table id.' })),
    tableProjectId: Type.Optional(
      Type.String({
        description:
          'The ID of a BigQuery project the table belongs to. If not specified, the project_id is assumed.',
      }),
    ),
  },
  {
    ref: 'BigQueryTableSpec',
    description:
      'Specifies a BigQuery table definition. Only [native tables](https://cloud.google.com/bigquery/docs/tables-intro) are allowed.',
  },
)

export type BigQueryTableSpec = Static<typeof BigQueryTableSpecSchema>

export const BigQueryDataSourceSpecSchema = Type.Object(
  {
    projectId: Type.Optional(
      Type.String({
        description:
          'The ID of a BigQuery enabled Google Cloud project with a billing account attached. For any queries executed against the data source, the project is charged.',
      }),
    ),
    querySpec: Type.Optional(BigQueryQuerySpecSchema),
    tableSpec: Type.Optional(BigQueryTableSpecSchema),
  },
  {
    ref: 'BigQueryDataSourceSpec',
    description: "The specification of a BigQuery data source that's connected to a sheet.",
  },
)

export type BigQueryDataSourceSpec = Static<typeof BigQueryDataSourceSpecSchema>

export const DataSourceParameterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Named parameter. Must be a legitimate identifier for the DataSource that supports it. For example, [BigQuery identifier](https://cloud.google.com/bigquery/docs/reference/standard-sql/lexical#identifiers).',
      }),
    ),
    namedRangeId: Type.Optional(
      Type.String({ description: 'ID of a NamedRange. Its size must be 1x1.' }),
    ),
    range: Type.Optional(GridRangeSchema),
  },
  {
    ref: 'DataSourceParameter',
    description:
      "A parameter in a data source's query. The parameter allows the user to pass in values from the spreadsheet into a query.",
  },
)

export type DataSourceParameter = Static<typeof DataSourceParameterSchema>

export const DataSourceSpecSchema = Type.Object(
  {
    bigQuery: Type.Optional(BigQueryDataSourceSpecSchema),
    parameters: Type.Optional(
      Type.Array(DataSourceParameterSchema, {
        description: 'The parameters of the data source, used when querying the data source.',
      }),
    ),
  },
  {
    ref: 'DataSourceSpec',
    description:
      'This specifies the details of the data source. For example, for BigQuery, this specifies information about the BigQuery source.',
  },
)

export type DataSourceSpec = Static<typeof DataSourceSpecSchema>

export const DataSourceSchema = Type.Object(
  {
    calculatedColumns: Type.Optional(
      Type.Array(DataSourceColumnSchema, {
        description: 'All calculated columns in the data source.',
      }),
    ),
    dataSourceId: Type.Optional(
      Type.String({
        description:
          'The spreadsheet-scoped unique ID that identifies the data source. Example: 1080547365.',
      }),
    ),
    sheetId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the Sheet connected with the data source. The field cannot be changed once set. When creating a data source, an associated DATA_SOURCE sheet is also created, if the field is not specified, the ID of the created sheet will be randomly generated.',
      }),
    ),
    spec: Type.Optional(DataSourceSpecSchema),
  },
  {
    ref: 'DataSource',
    description: 'Information about an external data source in the spreadsheet.',
  },
)

export type DataSource = Static<typeof DataSourceSchema>

export const AddDataSourceRequestSchema = Type.Object(
  { dataSource: Type.Optional(DataSourceSchema) },
  {
    ref: 'AddDataSourceRequest',
    description:
      'Adds a data source. After the data source is added successfully, an associated DATA_SOURCE sheet is created and an execution is triggered to refresh the sheet to read data from the data source. The request requires an additional `bigquery.readonly` OAuth scope.',
  },
)

export type AddDataSourceRequest = Static<typeof AddDataSourceRequestSchema>

export const AddDataSourceResponseSchema = Type.Object(
  {
    dataExecutionStatus: Type.Optional(DataExecutionStatusSchema),
    dataSource: Type.Optional(DataSourceSchema),
  },
  { ref: 'AddDataSourceResponse', description: 'The result of adding a data source.' },
)

export type AddDataSourceResponse = Static<typeof AddDataSourceResponseSchema>

export const DimensionRangeSchema = Type.Object(
  {
    dimension: Type.Optional(
      Type.Union(
        [Type.Literal('DIMENSION_UNSPECIFIED'), Type.Literal('ROWS'), Type.Literal('COLUMNS')],
        { description: 'The dimension of the span.' },
      ),
    ),
    endIndex: Type.Optional(
      Type.Integer({ description: 'The end (exclusive) of the span, or not set if unbounded.' }),
    ),
    sheetId: Type.Optional(Type.Integer({ description: 'The sheet this span is on.' })),
    startIndex: Type.Optional(
      Type.Integer({ description: 'The start (inclusive) of the span, or not set if unbounded.' }),
    ),
  },
  {
    ref: 'DimensionRange',
    description:
      'A range along a single dimension on a sheet. All indexes are zero-based. Indexes are half open: the start index is inclusive and the end index is exclusive. Missing indexes indicate the range is unbounded on that side.',
  },
)

export type DimensionRange = Static<typeof DimensionRangeSchema>

export const AddDimensionGroupRequestSchema = Type.Object(
  { range: Type.Optional(DimensionRangeSchema) },
  {
    ref: 'AddDimensionGroupRequest',
    description:
      "Creates a group over the specified range. If the requested range is a superset of the range of an existing group G, then the depth of G is incremented and this new group G' has the depth of that group. For example, a group [C:D, depth 1] + [B:E] results in groups [B:E, depth 1] and [C:D, depth 2]. If the requested range is a subset of the range of an existing group G, then the depth of the new group G' becomes one greater than the depth of G. For example, a group [B:E, depth 1] + [C:D] results in groups [B:E, depth 1] and [C:D, depth 2]. If the requested range starts before and ends within, or starts within and ends after, the range of an existing group G, then the range of the existing group G becomes the union of the ranges, and the new group G' has depth one greater than the depth of G and range as the intersection of the ranges. For example, a group [B:D, depth 1] + [C:E] results in groups [B:E, depth 1] and [C:D, depth 2].",
  },
)

export type AddDimensionGroupRequest = Static<typeof AddDimensionGroupRequestSchema>

export const DimensionGroupSchema = Type.Object(
  {
    collapsed: Type.Optional(
      Type.Boolean({
        description:
          "This field is true if this group is collapsed. A collapsed group remains collapsed if an overlapping group at a shallower depth is expanded. A true value does not imply that all dimensions within the group are hidden, since a dimension's visibility can change independently from this group property. However, when this property is updated, all dimensions within it are set to hidden if this field is true, or set to visible if this field is false.",
      }),
    ),
    depth: Type.Optional(
      Type.Integer({
        description:
          'The depth of the group, representing how many groups have a range that wholly contains the range of this group.',
      }),
    ),
    range: Type.Optional(DimensionRangeSchema),
  },
  {
    ref: 'DimensionGroup',
    description:
      'A group over an interval of rows or columns on a sheet, which can contain or be contained within other groups. A group can be collapsed or expanded as a unit on the sheet.',
  },
)

export type DimensionGroup = Static<typeof DimensionGroupSchema>

export const AddDimensionGroupResponseSchema = Type.Object(
  {
    dimensionGroups: Type.Optional(
      Type.Array(DimensionGroupSchema, {
        description: 'All groups of a dimension after adding a group to that dimension.',
      }),
    ),
  },
  { ref: 'AddDimensionGroupResponse', description: 'The result of adding a group.' },
)

export type AddDimensionGroupResponse = Static<typeof AddDimensionGroupResponseSchema>

export const FilterViewSchema = Type.Object(
  {
    criteria: Type.Optional(
      Type.Record(Type.String(), FilterCriteriaSchema, {
        description:
          "The criteria for showing/hiding values per column. The map's key is the column index, and the value is the criteria for that column. This field is deprecated in favor of filter_specs.",
        deprecated: true,
      }),
    ),
    filterSpecs: Type.Optional(
      Type.Array(FilterSpecSchema, {
        description:
          'The filter criteria for showing/hiding values per column. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
      }),
    ),
    filterViewId: Type.Optional(Type.Integer({ description: 'The ID of the filter view.' })),
    namedRangeId: Type.Optional(
      Type.String({
        description:
          'The named range this filter view is backed by, if any. When writing, only one of range or named_range_id may be set.',
      }),
    ),
    range: Type.Optional(GridRangeSchema),
    sortSpecs: Type.Optional(
      Type.Array(SortSpecSchema, {
        description:
          'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The name of the filter view.' })),
  },
  { ref: 'FilterView', description: 'A filter view.' },
)

export type FilterView = Static<typeof FilterViewSchema>

export const AddFilterViewRequestSchema = Type.Object(
  { filter: Type.Optional(FilterViewSchema) },
  { ref: 'AddFilterViewRequest', description: 'Adds a filter view.' },
)

export type AddFilterViewRequest = Static<typeof AddFilterViewRequestSchema>

export const AddFilterViewResponseSchema = Type.Object(
  { filter: Type.Optional(FilterViewSchema) },
  { ref: 'AddFilterViewResponse', description: 'The result of adding a filter view.' },
)

export type AddFilterViewResponse = Static<typeof AddFilterViewResponseSchema>

export const NamedRangeSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the named range.' })),
    namedRangeId: Type.Optional(Type.String({ description: 'The ID of the named range.' })),
    range: Type.Optional(GridRangeSchema),
  },
  { ref: 'NamedRange', description: 'A named range.' },
)

export type NamedRange = Static<typeof NamedRangeSchema>

export const AddNamedRangeRequestSchema = Type.Object(
  { namedRange: Type.Optional(NamedRangeSchema) },
  { ref: 'AddNamedRangeRequest', description: 'Adds a named range to the spreadsheet.' },
)

export type AddNamedRangeRequest = Static<typeof AddNamedRangeRequestSchema>

export const AddNamedRangeResponseSchema = Type.Object(
  { namedRange: Type.Optional(NamedRangeSchema) },
  { ref: 'AddNamedRangeResponse', description: 'The result of adding a named range.' },
)

export type AddNamedRangeResponse = Static<typeof AddNamedRangeResponseSchema>

export const EditorsSchema = Type.Object(
  {
    domainUsersCanEdit: Type.Optional(
      Type.Boolean({
        description:
          "True if anyone in the document's domain has edit access to the protected range. Domain protection is only supported on documents within a domain.",
      }),
    ),
    groups: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The email addresses of groups with edit access to the protected range.',
      }),
    ),
    users: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The email addresses of users with edit access to the protected range.',
      }),
    ),
  },
  { ref: 'Editors', description: 'The editors of a protected range.' },
)

export type Editors = Static<typeof EditorsSchema>

export const ProtectedRangeSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of this protected range.' }),
    ),
    editors: Type.Optional(EditorsSchema),
    namedRangeId: Type.Optional(
      Type.String({
        description:
          'The named range this protected range is backed by, if any. When writing, only one of range or named_range_id may be set.',
      }),
    ),
    protectedRangeId: Type.Optional(
      Type.Integer({ description: 'The ID of the protected range. This field is read-only.' }),
    ),
    range: Type.Optional(GridRangeSchema),
    requestingUserCanEdit: Type.Optional(
      Type.Boolean({
        description:
          'True if the user who requested this protected range can edit the protected area. This field is read-only.',
      }),
    ),
    unprotectedRanges: Type.Optional(
      Type.Array(GridRangeSchema, {
        description:
          'The list of unprotected ranges within a protected sheet. Unprotected ranges are only supported on protected sheets.',
      }),
    ),
    warningOnly: Type.Optional(
      Type.Boolean({
        description:
          'True if this protected range will show a warning when editing. Warning-based protection means that every user can edit data in the protected range, except editing will prompt a warning asking the user to confirm the edit. When writing: if this field is true, then editors are ignored. Additionally, if this field is changed from true to false and the `editors` field is not set (nor included in the field mask), then the editors will be set to all the editors in the document.',
      }),
    ),
  },
  { ref: 'ProtectedRange', description: 'A protected range.' },
)

export type ProtectedRange = Static<typeof ProtectedRangeSchema>

export const AddProtectedRangeRequestSchema = Type.Object(
  { protectedRange: Type.Optional(ProtectedRangeSchema) },
  { ref: 'AddProtectedRangeRequest', description: 'Adds a new protected range.' },
)

export type AddProtectedRangeRequest = Static<typeof AddProtectedRangeRequestSchema>

export const AddProtectedRangeResponseSchema = Type.Object(
  { protectedRange: Type.Optional(ProtectedRangeSchema) },
  { ref: 'AddProtectedRangeResponse', description: 'The result of adding a new protected range.' },
)

export type AddProtectedRangeResponse = Static<typeof AddProtectedRangeResponseSchema>

export const DataSourceSheetPropertiesSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(DataSourceColumnSchema, {
        description: 'The columns displayed on the sheet, corresponding to the values in RowData.',
      }),
    ),
    dataExecutionStatus: Type.Optional(DataExecutionStatusSchema),
    dataSourceId: Type.Optional(
      Type.String({ description: 'ID of the DataSource the sheet is connected to.' }),
    ),
  },
  {
    ref: 'DataSourceSheetProperties',
    description: 'Additional properties of a DATA_SOURCE sheet.',
  },
)

export type DataSourceSheetProperties = Static<typeof DataSourceSheetPropertiesSchema>

export const GridPropertiesSchema = Type.Object(
  {
    columnCount: Type.Optional(Type.Integer({ description: 'The number of columns in the grid.' })),
    columnGroupControlAfter: Type.Optional(
      Type.Boolean({
        description: 'True if the column grouping control toggle is shown after the group.',
      }),
    ),
    frozenColumnCount: Type.Optional(
      Type.Integer({ description: 'The number of columns that are frozen in the grid.' }),
    ),
    frozenRowCount: Type.Optional(
      Type.Integer({ description: 'The number of rows that are frozen in the grid.' }),
    ),
    hideGridlines: Type.Optional(
      Type.Boolean({ description: "True if the grid isn't showing gridlines in the UI." }),
    ),
    rowCount: Type.Optional(Type.Integer({ description: 'The number of rows in the grid.' })),
    rowGroupControlAfter: Type.Optional(
      Type.Boolean({
        description: 'True if the row grouping control toggle is shown after the group.',
      }),
    ),
  },
  { ref: 'GridProperties', description: 'Properties of a grid.' },
)

export type GridProperties = Static<typeof GridPropertiesSchema>

export const SheetPropertiesSchema = Type.Object(
  {
    dataSourceSheetProperties: Type.Optional(DataSourceSheetPropertiesSchema),
    gridProperties: Type.Optional(GridPropertiesSchema),
    hidden: Type.Optional(
      Type.Boolean({
        description: "True if the sheet is hidden in the UI, false if it's visible.",
      }),
    ),
    index: Type.Optional(
      Type.Integer({
        description:
          'The index of the sheet within the spreadsheet. When adding or updating sheet properties, if this field is excluded then the sheet is added or moved to the end of the sheet list. When updating sheet indices or inserting sheets, movement is considered in "before the move" indexes. For example, if there were three sheets (S1, S2, S3) in order to move S1 ahead of S2 the index would have to be set to 2. A sheet index update request is ignored if the requested index is identical to the sheets current index or if the requested new index is equal to the current sheet index + 1.',
      }),
    ),
    rightToLeft: Type.Optional(
      Type.Boolean({ description: 'True if the sheet is an RTL sheet instead of an LTR sheet.' }),
    ),
    sheetId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the sheet. Must be non-negative. This field cannot be changed once set.',
      }),
    ),
    sheetType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SHEET_TYPE_UNSPECIFIED'),
          Type.Literal('GRID'),
          Type.Literal('OBJECT'),
          Type.Literal('DATA_SOURCE'),
        ],
        {
          description:
            'The type of sheet. Defaults to GRID. This field cannot be changed once set.',
        },
      ),
    ),
    tabColor: Type.Optional(ColorSchema),
    tabColorStyle: Type.Optional(ColorStyleSchema),
    title: Type.Optional(Type.String({ description: 'The name of the sheet.' })),
  },
  { ref: 'SheetProperties', description: 'Properties of a sheet.' },
)

export type SheetProperties = Static<typeof SheetPropertiesSchema>

export const AddSheetRequestSchema = Type.Object(
  { properties: Type.Optional(SheetPropertiesSchema) },
  {
    ref: 'AddSheetRequest',
    description:
      "Adds a new sheet. When a sheet is added at a given index, all subsequent sheets' indexes are incremented. To add an object sheet, use AddChartRequest instead and specify EmbeddedObjectPosition.sheetId or EmbeddedObjectPosition.newSheet.",
  },
)

export type AddSheetRequest = Static<typeof AddSheetRequestSchema>

export const AddSheetResponseSchema = Type.Object(
  { properties: Type.Optional(SheetPropertiesSchema) },
  { ref: 'AddSheetResponse', description: 'The result of adding a sheet.' },
)

export type AddSheetResponse = Static<typeof AddSheetResponseSchema>

export const SlicerSpecSchema = Type.Object(
  {
    applyToPivotTables: Type.Optional(
      Type.Boolean({
        description:
          'True if the filter should apply to pivot tables. If not set, default to `True`.',
      }),
    ),
    backgroundColor: Type.Optional(ColorSchema),
    backgroundColorStyle: Type.Optional(ColorStyleSchema),
    columnIndex: Type.Optional(
      Type.Integer({
        description:
          'The zero-based column index in the data table on which the filter is applied to.',
      }),
    ),
    dataRange: Type.Optional(GridRangeSchema),
    filterCriteria: Type.Optional(FilterCriteriaSchema),
    horizontalAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('HORIZONTAL_ALIGN_UNSPECIFIED'),
          Type.Literal('LEFT'),
          Type.Literal('CENTER'),
          Type.Literal('RIGHT'),
        ],
        {
          description:
            'The horizontal alignment of title in the slicer. If unspecified, defaults to `LEFT`',
        },
      ),
    ),
    textFormat: Type.Optional(TextFormatSchema),
    title: Type.Optional(Type.String({ description: 'The title of the slicer.' })),
  },
  { ref: 'SlicerSpec', description: 'The specifications of a slicer.' },
)

export type SlicerSpec = Static<typeof SlicerSpecSchema>

export const SlicerSchema = Type.Object(
  {
    position: Type.Optional(EmbeddedObjectPositionSchema),
    slicerId: Type.Optional(Type.Integer({ description: 'The ID of the slicer.' })),
    spec: Type.Optional(SlicerSpecSchema),
  },
  { ref: 'Slicer', description: 'A slicer in a sheet.' },
)

export type Slicer = Static<typeof SlicerSchema>

export const AddSlicerRequestSchema = Type.Object(
  { slicer: Type.Optional(SlicerSchema) },
  { ref: 'AddSlicerRequest', description: 'Adds a slicer to a sheet in the spreadsheet.' },
)

export type AddSlicerRequest = Static<typeof AddSlicerRequestSchema>

export const AddSlicerResponseSchema = Type.Object(
  { slicer: Type.Optional(SlicerSchema) },
  { ref: 'AddSlicerResponse', description: 'The result of adding a slicer to a spreadsheet.' },
)

export type AddSlicerResponse = Static<typeof AddSlicerResponseSchema>

export const DataSourceFormulaSchema = Type.Object(
  {
    dataExecutionStatus: Type.Optional(DataExecutionStatusSchema),
    dataSourceId: Type.Optional(
      Type.String({ description: 'The ID of the data source the formula is associated with.' }),
    ),
  },
  { ref: 'DataSourceFormula', description: 'A data source formula.' },
)

export type DataSourceFormula = Static<typeof DataSourceFormulaSchema>

export const DataSourceTableSchema = Type.Object(
  {
    columnSelectionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_SOURCE_TABLE_COLUMN_SELECTION_TYPE_UNSPECIFIED'),
          Type.Literal('SELECTED'),
          Type.Literal('SYNC_ALL'),
        ],
        {
          description:
            'The type to select columns for the data source table. Defaults to SELECTED.',
        },
      ),
    ),
    columns: Type.Optional(
      Type.Array(DataSourceColumnReferenceSchema, {
        description:
          'Columns selected for the data source table. The column_selection_type must be SELECTED.',
      }),
    ),
    dataExecutionStatus: Type.Optional(DataExecutionStatusSchema),
    dataSourceId: Type.Optional(
      Type.String({
        description: 'The ID of the data source the data source table is associated with.',
      }),
    ),
    filterSpecs: Type.Optional(
      Type.Array(FilterSpecSchema, {
        description: 'Filter specifications in the data source table.',
      }),
    ),
    rowLimit: Type.Optional(
      Type.Integer({
        description:
          'The limit of rows to return. If not set, a default limit is applied. Please refer to the Sheets editor for the default and max limit.',
      }),
    ),
    sortSpecs: Type.Optional(
      Type.Array(SortSpecSchema, {
        description:
          'Sort specifications in the data source table. The result of the data source table is sorted based on the sort specifications in order.',
      }),
    ),
  },
  {
    ref: 'DataSourceTable',
    description:
      'A data source table, which allows the user to import a static table of data from the DataSource into Sheets. This is also known as "Extract" in the Sheets editor.',
  },
)

export type DataSourceTable = Static<typeof DataSourceTableSchema>

export const DataValidationRuleSchema = Type.Object(
  {
    condition: Type.Optional(BooleanConditionSchema),
    inputMessage: Type.Optional(
      Type.String({ description: 'A message to show the user when adding data to the cell.' }),
    ),
    showCustomUi: Type.Optional(
      Type.Boolean({
        description:
          'True if the UI should be customized based on the kind of condition. If true, "List" conditions will show a dropdown.',
      }),
    ),
    strict: Type.Optional(
      Type.Boolean({ description: 'True if invalid data should be rejected.' }),
    ),
  },
  { ref: 'DataValidationRule', description: 'A data validation rule.' },
)

export type DataValidationRule = Static<typeof DataValidationRuleSchema>

export const ErrorValueSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description:
          "A message with more information about the error (in the spreadsheet's locale).",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ERROR_TYPE_UNSPECIFIED'),
          Type.Literal('ERROR'),
          Type.Literal('NULL_VALUE'),
          Type.Literal('DIVIDE_BY_ZERO'),
          Type.Literal('VALUE'),
          Type.Literal('REF'),
          Type.Literal('NAME'),
          Type.Literal('NUM'),
          Type.Literal('N_A'),
          Type.Literal('LOADING'),
        ],
        { description: 'The type of error.' },
      ),
    ),
  },
  { ref: 'ErrorValue', description: 'An error in a cell.' },
)

export type ErrorValue = Static<typeof ErrorValueSchema>

export const ExtendedValueSchema = Type.Object(
  {
    boolValue: Type.Optional(Type.Boolean({ description: 'Represents a boolean value.' })),
    errorValue: Type.Optional(ErrorValueSchema),
    formulaValue: Type.Optional(Type.String({ description: 'Represents a formula.' })),
    numberValue: Type.Optional(
      Type.Number({
        description:
          'Represents a double value. Note: Dates, Times and DateTimes are represented as doubles in SERIAL_NUMBER format.',
      }),
    ),
    stringValue: Type.Optional(
      Type.String({
        description:
          'Represents a string value. Leading single quotes are not included. For example, if the user typed `\'123` into the UI, this would be represented as a `stringValue` of `"123"`.',
      }),
    ),
  },
  {
    ref: 'ExtendedValue',
    description: 'The kinds of value that a cell in a spreadsheet can have.',
  },
)

export type ExtendedValue = Static<typeof ExtendedValueSchema>

export const PivotGroupLimitSchema = Type.Object(
  {
    applyOrder: Type.Optional(
      Type.Integer({
        description:
          'The order in which the group limit is applied to the pivot table. Pivot group limits are applied from lower to higher order number. Order numbers are normalized to consecutive integers from 0. For write request, to fully customize the applying orders, all pivot group limits should have this field set with an unique number. Otherwise, the order is determined by the index in the PivotTable.rows list and then the PivotTable.columns list.',
      }),
    ),
    countLimit: Type.Optional(Type.Integer({ description: 'The count limit.' })),
  },
  { ref: 'PivotGroupLimit', description: 'The count limit on rows or columns in the pivot group.' },
)

export type PivotGroupLimit = Static<typeof PivotGroupLimitSchema>

export const DateTimeRuleSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATE_TIME_RULE_TYPE_UNSPECIFIED'),
          Type.Literal('SECOND'),
          Type.Literal('MINUTE'),
          Type.Literal('HOUR'),
          Type.Literal('HOUR_MINUTE'),
          Type.Literal('HOUR_MINUTE_AMPM'),
          Type.Literal('DAY_OF_WEEK'),
          Type.Literal('DAY_OF_YEAR'),
          Type.Literal('DAY_OF_MONTH'),
          Type.Literal('DAY_MONTH'),
          Type.Literal('MONTH'),
          Type.Literal('QUARTER'),
          Type.Literal('YEAR'),
          Type.Literal('YEAR_MONTH'),
          Type.Literal('YEAR_QUARTER'),
          Type.Literal('YEAR_MONTH_DAY'),
        ],
        { description: 'The type of date-time grouping to apply.' },
      ),
    ),
  },
  {
    ref: 'DateTimeRule',
    description:
      'Allows you to organize the date-time values in a source data column into buckets based on selected parts of their date or time values. For example, consider a pivot table showing sales transactions by date: +----------+--------------+ | Date | SUM of Sales | +----------+--------------+ | 1/1/2017 | $621.14 | | 2/3/2017 | $708.84 | | 5/8/2017 | $326.84 | ... +----------+--------------+ Applying a date-time group rule with a DateTimeRuleType of YEAR_MONTH results in the following pivot table. +--------------+--------------+ | Grouped Date | SUM of Sales | +--------------+--------------+ | 2017-Jan | $53,731.78 | | 2017-Feb | $83,475.32 | | 2017-Mar | $94,385.05 | ... +--------------+--------------+',
  },
)

export type DateTimeRule = Static<typeof DateTimeRuleSchema>

export const HistogramRuleSchema = Type.Object(
  {
    end: Type.Optional(
      Type.Number({
        description:
          'The maximum value at which items are placed into buckets of constant size. Values above end are lumped into a single bucket. This field is optional.',
      }),
    ),
    interval: Type.Optional(
      Type.Number({ description: 'The size of the buckets that are created. Must be positive.' }),
    ),
    start: Type.Optional(
      Type.Number({
        description:
          'The minimum value at which items are placed into buckets of constant size. Values below start are lumped into a single bucket. This field is optional.',
      }),
    ),
  },
  {
    ref: 'HistogramRule',
    description:
      'Allows you to organize the numeric values in a source data column into buckets of a constant size. All values from HistogramRule.start to HistogramRule.end are placed into groups of size HistogramRule.interval. In addition, all values below HistogramRule.start are placed in one group, and all values above HistogramRule.end are placed in another. Only HistogramRule.interval is required, though if HistogramRule.start and HistogramRule.end are both provided, HistogramRule.start must be less than HistogramRule.end. For example, a pivot table showing average purchase amount by age that has 50+ rows: +-----+-------------------+ | Age | AVERAGE of Amount | +-----+-------------------+ | 16 | $27.13 | | 17 | $5.24 | | 18 | $20.15 | ... +-----+-------------------+ could be turned into a pivot table that looks like the one below by applying a histogram group rule with a HistogramRule.start of 25, an HistogramRule.interval of 20, and an HistogramRule.end of 65. +-------------+-------------------+ | Grouped Age | AVERAGE of Amount | +-------------+-------------------+ | < 25 | $19.34 | | 25-45 | $31.43 | | 45-65 | $35.87 | | > 65 | $27.55 | +-------------+-------------------+ | Grand Total | $29.12 | +-------------+-------------------+',
  },
)

export type HistogramRule = Static<typeof HistogramRuleSchema>

export const ManualRuleGroupSchema = Type.Object(
  {
    groupName: Type.Optional(ExtendedValueSchema),
    items: Type.Optional(
      Type.Array(ExtendedValueSchema, {
        description:
          'The items in the source data that should be placed into this group. Each item may be a string, number, or boolean. Items may appear in at most one group within a given ManualRule. Items that do not appear in any group will appear on their own.',
      }),
    ),
  },
  {
    ref: 'ManualRuleGroup',
    description:
      'A group name and a list of items from the source data that should be placed in the group with this name.',
  },
)

export type ManualRuleGroup = Static<typeof ManualRuleGroupSchema>

export const ManualRuleSchema = Type.Object(
  {
    groups: Type.Optional(
      Type.Array(ManualRuleGroupSchema, {
        description:
          'The list of group names and the corresponding items from the source data that map to each group name.',
      }),
    ),
  },
  {
    ref: 'ManualRule',
    description:
      "Allows you to manually organize the values in a source data column into buckets with names of your choosing. For example, a pivot table that aggregates population by state: +-------+-------------------+ | State | SUM of Population | +-------+-------------------+ | AK | 0.7 | | AL | 4.8 | | AR | 2.9 | ... +-------+-------------------+ could be turned into a pivot table that aggregates population by time zone by providing a list of groups (for example, groupName = 'Central', items = ['AL', 'AR', 'IA', ...]) to a manual group rule. Note that a similar effect could be achieved by adding a time zone column to the source data and adjusting the pivot table. +-----------+-------------------+ | Time Zone | SUM of Population | +-----------+-------------------+ | Central | 106.3 | | Eastern | 151.9 | | Mountain | 17.4 | ... +-----------+-------------------+",
  },
)

export type ManualRule = Static<typeof ManualRuleSchema>

export const PivotGroupRuleSchema = Type.Object(
  {
    dateTimeRule: Type.Optional(DateTimeRuleSchema),
    histogramRule: Type.Optional(HistogramRuleSchema),
    manualRule: Type.Optional(ManualRuleSchema),
  },
  {
    ref: 'PivotGroupRule',
    description:
      'An optional setting on a PivotGroup that defines buckets for the values in the source data column rather than breaking out each individual value. Only one PivotGroup with a group rule may be added for each column in the source data, though on any given column you may add both a PivotGroup that has a rule and a PivotGroup that does not.',
  },
)

export type PivotGroupRule = Static<typeof PivotGroupRuleSchema>

export const PivotGroupSortValueBucketSchema = Type.Object(
  {
    buckets: Type.Optional(
      Type.Array(ExtendedValueSchema, {
        description:
          'Determines the bucket from which values are chosen to sort. For example, in a pivot table with one row group & two column groups, the row group can list up to two values. The first value corresponds to a value within the first column group, and the second value corresponds to a value in the second column group. If no values are listed, this would indicate that the row should be sorted according to the "Grand Total" over the column groups. If a single value is listed, this would correspond to using the "Total" of that bucket.',
      }),
    ),
    valuesIndex: Type.Optional(
      Type.Integer({
        description:
          'The offset in the PivotTable.values list which the values in this grouping should be sorted by.',
      }),
    ),
  },
  {
    ref: 'PivotGroupSortValueBucket',
    description: 'Information about which values in a pivot group should be used for sorting.',
  },
)

export type PivotGroupSortValueBucket = Static<typeof PivotGroupSortValueBucketSchema>

export const PivotGroupValueMetadataSchema = Type.Object(
  {
    collapsed: Type.Optional(
      Type.Boolean({ description: 'True if the data corresponding to the value is collapsed.' }),
    ),
    value: Type.Optional(ExtendedValueSchema),
  },
  { ref: 'PivotGroupValueMetadata', description: 'Metadata about a value in a pivot grouping.' },
)

export type PivotGroupValueMetadata = Static<typeof PivotGroupValueMetadataSchema>

export const PivotGroupSchema = Type.Object(
  {
    dataSourceColumnReference: Type.Optional(DataSourceColumnReferenceSchema),
    groupLimit: Type.Optional(PivotGroupLimitSchema),
    groupRule: Type.Optional(PivotGroupRuleSchema),
    label: Type.Optional(
      Type.String({
        description:
          "The labels to use for the row/column groups which can be customized. For example, in the following pivot table, the row label is `Region` (which could be renamed to `State`) and the column label is `Product` (which could be renamed `Item`). Pivot tables created before December 2017 do not have header labels. If you'd like to add header labels to an existing pivot table, please delete the existing pivot table and then create a new pivot table with same parameters. +--------------+---------+-------+ | SUM of Units | Product | | | Region | Pen | Paper | +--------------+---------+-------+ | New York | 345 | 98 | | Oregon | 234 | 123 | | Tennessee | 531 | 415 | +--------------+---------+-------+ | Grand Total | 1110 | 636 | +--------------+---------+-------+",
      }),
    ),
    repeatHeadings: Type.Optional(
      Type.Boolean({
        description:
          'True if the headings in this pivot group should be repeated. This is only valid for row groupings and is ignored by columns. By default, we minimize repetition of headings by not showing higher level headings where they are the same. For example, even though the third row below corresponds to "Q1 Mar", "Q1" is not shown because it is redundant with previous rows. Setting repeat_headings to true would cause "Q1" to be repeated for "Feb" and "Mar". +--------------+ | Q1 | Jan | | | Feb | | | Mar | +--------+-----+ | Q1 Total | +--------------+',
      }),
    ),
    showTotals: Type.Optional(
      Type.Boolean({
        description: 'True if the pivot table should include the totals for this grouping.',
      }),
    ),
    sortOrder: Type.Optional(
      Type.Union(
        [
          Type.Literal('SORT_ORDER_UNSPECIFIED'),
          Type.Literal('ASCENDING'),
          Type.Literal('DESCENDING'),
        ],
        { description: 'The order the values in this group should be sorted.' },
      ),
    ),
    sourceColumnOffset: Type.Optional(
      Type.Integer({
        description:
          'The column offset of the source range that this grouping is based on. For example, if the source was `C10:E15`, a `sourceColumnOffset` of `0` means this group refers to column `C`, whereas the offset `1` would refer to column `D`.',
      }),
    ),
    valueBucket: Type.Optional(PivotGroupSortValueBucketSchema),
    valueMetadata: Type.Optional(
      Type.Array(PivotGroupValueMetadataSchema, {
        description: 'Metadata about values in the grouping.',
      }),
    ),
  },
  { ref: 'PivotGroup', description: 'A single grouping (either row or column) in a pivot table.' },
)

export type PivotGroup = Static<typeof PivotGroupSchema>

export const PivotFilterCriteriaSchema = Type.Object(
  {
    condition: Type.Optional(BooleanConditionSchema),
    visibleByDefault: Type.Optional(
      Type.Boolean({
        description:
          'Whether values are visible by default. If true, the visible_values are ignored, all values that meet condition (if specified) are shown. If false, values that are both in visible_values and meet condition are shown.',
      }),
    ),
    visibleValues: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Values that should be included. Values not listed here are excluded.',
      }),
    ),
  },
  { ref: 'PivotFilterCriteria', description: 'Criteria for showing/hiding rows in a pivot table.' },
)

export type PivotFilterCriteria = Static<typeof PivotFilterCriteriaSchema>

export const PivotFilterSpecSchema = Type.Object(
  {
    columnOffsetIndex: Type.Optional(
      Type.Integer({ description: 'The zero-based column offset of the source range.' }),
    ),
    dataSourceColumnReference: Type.Optional(DataSourceColumnReferenceSchema),
    filterCriteria: Type.Optional(PivotFilterCriteriaSchema),
  },
  {
    ref: 'PivotFilterSpec',
    description: 'The pivot table filter criteria associated with a specific source column offset.',
  },
)

export type PivotFilterSpec = Static<typeof PivotFilterSpecSchema>

export const PivotValueSchema = Type.Object(
  {
    calculatedDisplayType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PIVOT_VALUE_CALCULATED_DISPLAY_TYPE_UNSPECIFIED'),
          Type.Literal('PERCENT_OF_ROW_TOTAL'),
          Type.Literal('PERCENT_OF_COLUMN_TOTAL'),
          Type.Literal('PERCENT_OF_GRAND_TOTAL'),
        ],
        {
          description:
            'If specified, indicates that pivot values should be displayed as the result of a calculation with another pivot value. For example, if calculated_display_type is specified as PERCENT_OF_GRAND_TOTAL, all the pivot values are displayed as the percentage of the grand total. In the Sheets editor, this is referred to as "Show As" in the value section of a pivot table.',
        },
      ),
    ),
    dataSourceColumnReference: Type.Optional(DataSourceColumnReferenceSchema),
    formula: Type.Optional(
      Type.String({
        description:
          'A custom formula to calculate the value. The formula must start with an `=` character.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'A name to use for the value.' })),
    sourceColumnOffset: Type.Optional(
      Type.Integer({
        description:
          'The column offset of the source range that this value reads from. For example, if the source was `C10:E15`, a `sourceColumnOffset` of `0` means this value refers to column `C`, whereas the offset `1` would refer to column `D`.',
      }),
    ),
    summarizeFunction: Type.Optional(
      Type.Union(
        [
          Type.Literal('PIVOT_STANDARD_VALUE_FUNCTION_UNSPECIFIED'),
          Type.Literal('SUM'),
          Type.Literal('COUNTA'),
          Type.Literal('COUNT'),
          Type.Literal('COUNTUNIQUE'),
          Type.Literal('AVERAGE'),
          Type.Literal('MAX'),
          Type.Literal('MIN'),
          Type.Literal('MEDIAN'),
          Type.Literal('PRODUCT'),
          Type.Literal('STDEV'),
          Type.Literal('STDEVP'),
          Type.Literal('VAR'),
          Type.Literal('VARP'),
          Type.Literal('CUSTOM'),
        ],
        {
          description:
            'A function to summarize the value. If formula is set, the only supported values are SUM and CUSTOM. If sourceColumnOffset is set, then `CUSTOM` is not supported.',
        },
      ),
    ),
  },
  {
    ref: 'PivotValue',
    description: 'The definition of how a value in a pivot table should be calculated.',
  },
)

export type PivotValue = Static<typeof PivotValueSchema>

export const PivotTableSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(PivotGroupSchema, { description: 'Each column grouping in the pivot table.' }),
    ),
    criteria: Type.Optional(
      Type.Record(Type.String(), PivotFilterCriteriaSchema, {
        description:
          "An optional mapping of filters per source column offset. The filters are applied before aggregating data into the pivot table. The map's key is the column offset of the source range that you want to filter, and the value is the criteria for that column. For example, if the source was `C10:E15`, a key of `0` will have the filter for column `C`, whereas the key `1` is for column `D`. This field is deprecated in favor of filter_specs.",
        deprecated: true,
      }),
    ),
    dataExecutionStatus: Type.Optional(DataExecutionStatusSchema),
    dataSourceId: Type.Optional(
      Type.String({
        description: 'The ID of the data source the pivot table is reading data from.',
      }),
    ),
    filterSpecs: Type.Optional(
      Type.Array(PivotFilterSpecSchema, {
        description:
          'The filters applied to the source columns before aggregating data for the pivot table. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
      }),
    ),
    rows: Type.Optional(
      Type.Array(PivotGroupSchema, { description: 'Each row grouping in the pivot table.' }),
    ),
    source: Type.Optional(GridRangeSchema),
    valueLayout: Type.Optional(
      Type.Union([Type.Literal('HORIZONTAL'), Type.Literal('VERTICAL')], {
        description:
          'Whether values should be listed horizontally (as columns) or vertically (as rows).',
      }),
    ),
    values: Type.Optional(
      Type.Array(PivotValueSchema, {
        description: 'A list of values to include in the pivot table.',
      }),
    ),
  },
  { ref: 'PivotTable', description: 'A pivot table.' },
)

export type PivotTable = Static<typeof PivotTableSchema>

export const TextFormatRunSchema = Type.Object(
  {
    format: Type.Optional(TextFormatSchema),
    startIndex: Type.Optional(
      Type.Integer({
        description: 'The zero-based character index where this run starts, in UTF-16 code units.',
      }),
    ),
  },
  {
    ref: 'TextFormatRun',
    description:
      'A run of a text format. The format of this run continues until the start index of the next run. When updating, all fields must be set.',
  },
)

export type TextFormatRun = Static<typeof TextFormatRunSchema>

export const CellDataSchema = Type.Object(
  {
    dataSourceFormula: Type.Optional(DataSourceFormulaSchema),
    dataSourceTable: Type.Optional(DataSourceTableSchema),
    dataValidation: Type.Optional(DataValidationRuleSchema),
    effectiveFormat: Type.Optional(CellFormatSchema),
    effectiveValue: Type.Optional(ExtendedValueSchema),
    formattedValue: Type.Optional(
      Type.String({
        description:
          "The formatted value of the cell. This is the value as it's shown to the user. This field is read-only.",
      }),
    ),
    hyperlink: Type.Optional(
      Type.String({
        description:
          'A hyperlink this cell points to, if any. If the cell contains multiple hyperlinks, this field will be empty. This field is read-only. To set it, use a `=HYPERLINK` formula in the userEnteredValue.formulaValue field. A cell-level link can also be set from the userEnteredFormat.textFormat field. Alternatively, set a hyperlink in the textFormatRun.format.link field that spans the entire cell.',
      }),
    ),
    note: Type.Optional(Type.String({ description: 'Any note on the cell.' })),
    pivotTable: Type.Optional(PivotTableSchema),
    textFormatRuns: Type.Optional(
      Type.Array(TextFormatRunSchema, {
        description:
          'Runs of rich text applied to subsections of the cell. Runs are only valid on user entered strings, not formulas, bools, or numbers. Properties of a run start at a specific index in the text and continue until the next run. Runs will inherit the properties of the cell unless explicitly changed. When writing, the new runs will overwrite any prior runs. When writing a new user_entered_value, previous runs are erased.',
      }),
    ),
    userEnteredFormat: Type.Optional(CellFormatSchema),
    userEnteredValue: Type.Optional(ExtendedValueSchema),
  },
  { ref: 'CellData', description: 'Data about a specific cell.' },
)

export type CellData = Static<typeof CellDataSchema>

export const RowDataSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Array(CellDataSchema, { description: 'The values in the row, one per column.' }),
    ),
  },
  { ref: 'RowData', description: 'Data about each cell in a row.' },
)

export type RowData = Static<typeof RowDataSchema>

export const AppendCellsRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields of CellData that should be updated. At least one field must be specified. The root is the CellData; \'row.values.\' should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    rows: Type.Optional(Type.Array(RowDataSchema, { description: 'The data to append.' })),
    sheetId: Type.Optional(Type.Integer({ description: 'The sheet ID to append the data to.' })),
  },
  {
    ref: 'AppendCellsRequest',
    description:
      'Adds new cells after the last row with data in a sheet, inserting new rows into the sheet if necessary.',
  },
)

export type AppendCellsRequest = Static<typeof AppendCellsRequestSchema>

export const AppendDimensionRequestSchema = Type.Object(
  {
    dimension: Type.Optional(
      Type.Union(
        [Type.Literal('DIMENSION_UNSPECIFIED'), Type.Literal('ROWS'), Type.Literal('COLUMNS')],
        { description: 'Whether rows or columns should be appended.' },
      ),
    ),
    length: Type.Optional(
      Type.Integer({ description: 'The number of rows or columns to append.' }),
    ),
    sheetId: Type.Optional(
      Type.Integer({ description: 'The sheet to append rows or columns to.' }),
    ),
  },
  { ref: 'AppendDimensionRequest', description: 'Appends rows or columns to the end of a sheet.' },
)

export type AppendDimensionRequest = Static<typeof AppendDimensionRequestSchema>

export const ValueRangeSchema = Type.Object(
  {
    majorDimension: Type.Optional(
      Type.Union(
        [Type.Literal('DIMENSION_UNSPECIFIED'), Type.Literal('ROWS'), Type.Literal('COLUMNS')],
        {
          description:
            'The major dimension of the values. For output, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `range=A1:B2,majorDimension=ROWS` will return `[[1,2],[3,4]]`, whereas requesting `range=A1:B2,majorDimension=COLUMNS` will return `[[1,3],[2,4]]`. For input, with `range=A1:B2,majorDimension=ROWS` then `[[1,2],[3,4]]` will set `A1=1,B1=2,A2=3,B2=4`. With `range=A1:B2,majorDimension=COLUMNS` then `[[1,2],[3,4]]` will set `A1=1,B1=3,A2=2,B2=4`. When writing, if this field is not set, it defaults to ROWS.',
        },
      ),
    ),
    range: Type.Optional(
      Type.String({
        description:
          'The range the values cover, in [A1 notation](/sheets/api/guides/concepts#cell). For output, this range indicates the entire requested range, even though the values will exclude trailing rows and columns. When appending values, this field represents the range to search for a table, after which values will be appended.',
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.Array(Type.Any()), {
        description:
          'The data that was read or to be written. This is an array of arrays, the outer array representing all the data and each inner array representing a major dimension. Each item in the inner array corresponds with one cell. For output, empty trailing rows and columns will not be included. For input, supported value types are: bool, string, and double. Null values will be skipped. To set a cell to an empty value, set the string value to an empty string.',
      }),
    ),
  },
  { ref: 'ValueRange', description: 'Data within a range of the spreadsheet.' },
)

export type ValueRange = Static<typeof ValueRangeSchema>

export const UpdateValuesResponseSchema = Type.Object(
  {
    spreadsheetId: Type.Optional(
      Type.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
    updatedCells: Type.Optional(Type.Integer({ description: 'The number of cells updated.' })),
    updatedColumns: Type.Optional(
      Type.Integer({
        description: 'The number of columns where at least one cell in the column was updated.',
      }),
    ),
    updatedData: Type.Optional(ValueRangeSchema),
    updatedRange: Type.Optional(
      Type.String({ description: 'The range (in A1 notation) that updates were applied to.' }),
    ),
    updatedRows: Type.Optional(
      Type.Integer({
        description: 'The number of rows where at least one cell in the row was updated.',
      }),
    ),
  },
  {
    ref: 'UpdateValuesResponse',
    description: 'The response when updating a range of values in a spreadsheet.',
  },
)

export type UpdateValuesResponse = Static<typeof UpdateValuesResponseSchema>

export const AppendValuesResponseSchema = Type.Object(
  {
    spreadsheetId: Type.Optional(
      Type.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
    tableRange: Type.Optional(
      Type.String({
        description:
          'The range (in A1 notation) of the table that values are being appended to (before the values were appended). Empty if no table was found.',
      }),
    ),
    updates: Type.Optional(UpdateValuesResponseSchema),
  },
  {
    ref: 'AppendValuesResponse',
    description: 'The response when updating a range of values in a spreadsheet.',
  },
)

export type AppendValuesResponse = Static<typeof AppendValuesResponseSchema>

export const SourceAndDestinationSchema = Type.Object(
  {
    dimension: Type.Optional(
      Type.Union(
        [Type.Literal('DIMENSION_UNSPECIFIED'), Type.Literal('ROWS'), Type.Literal('COLUMNS')],
        { description: 'The dimension that data should be filled into.' },
      ),
    ),
    fillLength: Type.Optional(
      Type.Integer({
        description:
          'The number of rows or columns that data should be filled into. Positive numbers expand beyond the last row or last column of the source. Negative numbers expand before the first row or first column of the source.',
      }),
    ),
    source: Type.Optional(GridRangeSchema),
  },
  {
    ref: 'SourceAndDestination',
    description: 'A combination of a source range and how to extend that source.',
  },
)

export type SourceAndDestination = Static<typeof SourceAndDestinationSchema>

export const AutoFillRequestSchema = Type.Object(
  {
    range: Type.Optional(GridRangeSchema),
    sourceAndDestination: Type.Optional(SourceAndDestinationSchema),
    useAlternateSeries: Type.Optional(
      Type.Boolean({
        description:
          'True if we should generate data with the "alternate" series. This differs based on the type and amount of source data.',
      }),
    ),
  },
  { ref: 'AutoFillRequest', description: 'Fills in more data based on existing data.' },
)

export type AutoFillRequest = Static<typeof AutoFillRequestSchema>

export const DataSourceSheetDimensionRangeSchema = Type.Object(
  {
    columnReferences: Type.Optional(
      Type.Array(DataSourceColumnReferenceSchema, {
        description: 'The columns on the data source sheet.',
      }),
    ),
    sheetId: Type.Optional(
      Type.Integer({ description: 'The ID of the data source sheet the range is on.' }),
    ),
  },
  {
    ref: 'DataSourceSheetDimensionRange',
    description: 'A range along a single dimension on a DATA_SOURCE sheet.',
  },
)

export type DataSourceSheetDimensionRange = Static<typeof DataSourceSheetDimensionRangeSchema>

export const AutoResizeDimensionsRequestSchema = Type.Object(
  {
    dataSourceSheetDimensions: Type.Optional(DataSourceSheetDimensionRangeSchema),
    dimensions: Type.Optional(DimensionRangeSchema),
  },
  {
    ref: 'AutoResizeDimensionsRequest',
    description:
      'Automatically resizes one or more dimensions based on the contents of the cells in that dimension.',
  },
)

export type AutoResizeDimensionsRequest = Static<typeof AutoResizeDimensionsRequestSchema>

export const BasicFilterSchema = Type.Object(
  {
    criteria: Type.Optional(
      Type.Record(Type.String(), FilterCriteriaSchema, {
        description:
          "The criteria for showing/hiding values per column. The map's key is the column index, and the value is the criteria for that column. This field is deprecated in favor of filter_specs.",
        deprecated: true,
      }),
    ),
    filterSpecs: Type.Optional(
      Type.Array(FilterSpecSchema, {
        description:
          'The filter criteria per column. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
      }),
    ),
    range: Type.Optional(GridRangeSchema),
    sortSpecs: Type.Optional(
      Type.Array(SortSpecSchema, {
        description:
          'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
      }),
    ),
  },
  { ref: 'BasicFilter', description: 'The default filter associated with a sheet.' },
)

export type BasicFilter = Static<typeof BasicFilterSchema>

export const DeveloperMetadataLocationSchema = Type.Object(
  {
    dimensionRange: Type.Optional(DimensionRangeSchema),
    locationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED'),
          Type.Literal('ROW'),
          Type.Literal('COLUMN'),
          Type.Literal('SHEET'),
          Type.Literal('SPREADSHEET'),
        ],
        { description: 'The type of location this object represents. This field is read-only.' },
      ),
    ),
    sheetId: Type.Optional(
      Type.Integer({
        description: 'The ID of the sheet when metadata is associated with an entire sheet.',
      }),
    ),
    spreadsheet: Type.Optional(
      Type.Boolean({ description: 'True when metadata is associated with an entire spreadsheet.' }),
    ),
  },
  {
    ref: 'DeveloperMetadataLocation',
    description: 'A location where metadata may be associated in a spreadsheet.',
  },
)

export type DeveloperMetadataLocation = Static<typeof DeveloperMetadataLocationSchema>

export const DeveloperMetadataLookupSchema = Type.Object(
  {
    locationMatchingStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVELOPER_METADATA_LOCATION_MATCHING_STRATEGY_UNSPECIFIED'),
          Type.Literal('EXACT_LOCATION'),
          Type.Literal('INTERSECTING_LOCATION'),
        ],
        {
          description:
            'Determines how this lookup matches the location. If this field is specified as EXACT, only developer metadata associated on the exact location specified is matched. If this field is specified to INTERSECTING, developer metadata associated on intersecting locations is also matched. If left unspecified, this field assumes a default value of INTERSECTING. If this field is specified, a metadataLocation must also be specified.',
        },
      ),
    ),
    locationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED'),
          Type.Literal('ROW'),
          Type.Literal('COLUMN'),
          Type.Literal('SHEET'),
          Type.Literal('SPREADSHEET'),
        ],
        {
          description:
            'Limits the selected developer metadata to those entries which are associated with locations of the specified type. For example, when this field is specified as ROW this lookup only considers developer metadata associated on rows. If the field is left unspecified, all location types are considered. This field cannot be specified as SPREADSHEET when the locationMatchingStrategy is specified as INTERSECTING or when the metadataLocation is specified as a non-spreadsheet location: spreadsheet metadata cannot intersect any other developer metadata location. This field also must be left unspecified when the locationMatchingStrategy is specified as EXACT.',
        },
      ),
    ),
    metadataId: Type.Optional(
      Type.Integer({
        description:
          'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_id.',
      }),
    ),
    metadataKey: Type.Optional(
      Type.String({
        description:
          'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_key.',
      }),
    ),
    metadataLocation: Type.Optional(DeveloperMetadataLocationSchema),
    metadataValue: Type.Optional(
      Type.String({
        description:
          'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_value.',
      }),
    ),
    visibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED'),
          Type.Literal('DOCUMENT'),
          Type.Literal('PROJECT'),
        ],
        {
          description:
            'Limits the selected developer metadata to that which has a matching DeveloperMetadata.visibility. If left unspecified, all developer metadata visibile to the requesting project is considered.',
        },
      ),
    ),
  },
  {
    ref: 'DeveloperMetadataLookup',
    description:
      'Selects DeveloperMetadata that matches all of the specified fields. For example, if only a metadata ID is specified this considers the DeveloperMetadata with that particular unique ID. If a metadata key is specified, this considers all developer metadata with that key. If a key, visibility, and location type are all specified, this considers all developer metadata with that key and visibility that are associated with a location of that type. In general, this selects all DeveloperMetadata that matches the intersection of all the specified fields; any field or combination of fields may be specified.',
  },
)

export type DeveloperMetadataLookup = Static<typeof DeveloperMetadataLookupSchema>

export const DataFilterSchema = Type.Object(
  {
    a1Range: Type.Optional(
      Type.String({ description: 'Selects data that matches the specified A1 range.' }),
    ),
    developerMetadataLookup: Type.Optional(DeveloperMetadataLookupSchema),
    gridRange: Type.Optional(GridRangeSchema),
  },
  {
    ref: 'DataFilter',
    description: 'Filter that describes what data should be selected or returned from a request.',
  },
)

export type DataFilter = Static<typeof DataFilterSchema>

export const BatchClearValuesByDataFilterRequestSchema = Type.Object(
  {
    dataFilters: Type.Optional(
      Type.Array(DataFilterSchema, {
        description: 'The DataFilters used to determine which ranges to clear.',
      }),
    ),
  },
  {
    ref: 'BatchClearValuesByDataFilterRequest',
    description:
      'The request for clearing more than one range selected by a DataFilter in a spreadsheet.',
  },
)

export type BatchClearValuesByDataFilterRequest = Static<
  typeof BatchClearValuesByDataFilterRequestSchema
>

export const BatchClearValuesByDataFilterResponseSchema = Type.Object(
  {
    clearedRanges: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The ranges that were cleared, in [A1 notation](/sheets/api/guides/concepts#cell). If the requests are for an unbounded range or a ranger larger than the bounds of the sheet, this is the actual ranges that were cleared, bounded to the sheet's limits.",
      }),
    ),
    spreadsheetId: Type.Optional(
      Type.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
  },
  {
    ref: 'BatchClearValuesByDataFilterResponse',
    description:
      'The response when clearing a range of values selected with DataFilters in a spreadsheet.',
  },
)

export type BatchClearValuesByDataFilterResponse = Static<
  typeof BatchClearValuesByDataFilterResponseSchema
>

export const BatchClearValuesRequestSchema = Type.Object(
  {
    ranges: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The ranges to clear, in [A1 notation or R1C1 notation](/sheets/api/guides/concepts#cell).',
      }),
    ),
  },
  {
    ref: 'BatchClearValuesRequest',
    description: 'The request for clearing more than one range of values in a spreadsheet.',
  },
)

export type BatchClearValuesRequest = Static<typeof BatchClearValuesRequestSchema>

export const BatchClearValuesResponseSchema = Type.Object(
  {
    clearedRanges: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The ranges that were cleared, in A1 notation. If the requests are for an unbounded range or a ranger larger than the bounds of the sheet, this is the actual ranges that were cleared, bounded to the sheet's limits.",
      }),
    ),
    spreadsheetId: Type.Optional(
      Type.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
  },
  {
    ref: 'BatchClearValuesResponse',
    description: 'The response when clearing a range of values in a spreadsheet.',
  },
)

export type BatchClearValuesResponse = Static<typeof BatchClearValuesResponseSchema>

export const BatchGetValuesByDataFilterRequestSchema = Type.Object(
  {
    dataFilters: Type.Optional(
      Type.Array(DataFilterSchema, {
        description:
          'The data filters used to match the ranges of values to retrieve. Ranges that match any of the specified data filters are included in the response.',
      }),
    ),
    dateTimeRenderOption: Type.Optional(
      Type.Union([Type.Literal('SERIAL_NUMBER'), Type.Literal('FORMATTED_STRING')], {
        description:
          'How dates, times, and durations should be represented in the output. This is ignored if value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
      }),
    ),
    majorDimension: Type.Optional(
      Type.Union(
        [Type.Literal('DIMENSION_UNSPECIFIED'), Type.Literal('ROWS'), Type.Literal('COLUMNS')],
        {
          description:
            'The major dimension that results should use. For example, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then a request that selects that range and sets `majorDimension=ROWS` returns `[[1,2],[3,4]]`, whereas a request that sets `majorDimension=COLUMNS` returns `[[1,3],[2,4]]`.',
        },
      ),
    ),
    valueRenderOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('FORMATTED_VALUE'),
          Type.Literal('UNFORMATTED_VALUE'),
          Type.Literal('FORMULA'),
        ],
        {
          description:
            'How values should be represented in the output. The default render option is FORMATTED_VALUE.',
        },
      ),
    ),
  },
  {
    ref: 'BatchGetValuesByDataFilterRequest',
    description:
      'The request for retrieving a range of values in a spreadsheet selected by a set of DataFilters.',
  },
)

export type BatchGetValuesByDataFilterRequest = Static<
  typeof BatchGetValuesByDataFilterRequestSchema
>

export const MatchedValueRangeSchema = Type.Object(
  {
    dataFilters: Type.Optional(
      Type.Array(DataFilterSchema, {
        description: 'The DataFilters from the request that matched the range of values.',
      }),
    ),
    valueRange: Type.Optional(ValueRangeSchema),
  },
  {
    ref: 'MatchedValueRange',
    description: 'A value range that was matched by one or more data filers.',
  },
)

export type MatchedValueRange = Static<typeof MatchedValueRangeSchema>

export const BatchGetValuesByDataFilterResponseSchema = Type.Object(
  {
    spreadsheetId: Type.Optional(
      Type.String({ description: 'The ID of the spreadsheet the data was retrieved from.' }),
    ),
    valueRanges: Type.Optional(
      Type.Array(MatchedValueRangeSchema, {
        description: 'The requested values with the list of data filters that matched them.',
      }),
    ),
  },
  {
    ref: 'BatchGetValuesByDataFilterResponse',
    description:
      'The response when retrieving more than one range of values in a spreadsheet selected by DataFilters.',
  },
)

export type BatchGetValuesByDataFilterResponse = Static<
  typeof BatchGetValuesByDataFilterResponseSchema
>

export const BatchGetValuesResponseSchema = Type.Object(
  {
    spreadsheetId: Type.Optional(
      Type.String({ description: 'The ID of the spreadsheet the data was retrieved from.' }),
    ),
    valueRanges: Type.Optional(
      Type.Array(ValueRangeSchema, {
        description:
          'The requested values. The order of the ValueRanges is the same as the order of the requested ranges.',
      }),
    ),
  },
  {
    ref: 'BatchGetValuesResponse',
    description: 'The response when retrieving more than one range of values in a spreadsheet.',
  },
)

export type BatchGetValuesResponse = Static<typeof BatchGetValuesResponseSchema>

export const ClearBasicFilterRequestSchema = Type.Object(
  {
    sheetId: Type.Optional(
      Type.Integer({ description: 'The sheet ID on which the basic filter should be cleared.' }),
    ),
  },
  {
    ref: 'ClearBasicFilterRequest',
    description: 'Clears the basic filter, if any exists on the sheet.',
  },
)

export type ClearBasicFilterRequest = Static<typeof ClearBasicFilterRequestSchema>

export const CopyPasteRequestSchema = Type.Object(
  {
    destination: Type.Optional(GridRangeSchema),
    pasteOrientation: Type.Optional(
      Type.Union([Type.Literal('NORMAL'), Type.Literal('TRANSPOSE')], {
        description: 'How that data should be oriented when pasting.',
      }),
    ),
    pasteType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PASTE_NORMAL'),
          Type.Literal('PASTE_VALUES'),
          Type.Literal('PASTE_FORMAT'),
          Type.Literal('PASTE_NO_BORDERS'),
          Type.Literal('PASTE_FORMULA'),
          Type.Literal('PASTE_DATA_VALIDATION'),
          Type.Literal('PASTE_CONDITIONAL_FORMATTING'),
        ],
        { description: 'What kind of data to paste.' },
      ),
    ),
    source: Type.Optional(GridRangeSchema),
  },
  { ref: 'CopyPasteRequest', description: 'Copies data from the source to the destination.' },
)

export type CopyPasteRequest = Static<typeof CopyPasteRequestSchema>

export const DeveloperMetadataSchema = Type.Object(
  {
    location: Type.Optional(DeveloperMetadataLocationSchema),
    metadataId: Type.Optional(
      Type.Integer({
        description:
          'The spreadsheet-scoped unique ID that identifies the metadata. IDs may be specified when metadata is created, otherwise one will be randomly generated and assigned. Must be positive.',
      }),
    ),
    metadataKey: Type.Optional(
      Type.String({
        description:
          'The metadata key. There may be multiple metadata in a spreadsheet with the same key. Developer metadata must always have a key specified.',
      }),
    ),
    metadataValue: Type.Optional(
      Type.String({ description: "Data associated with the metadata's key." }),
    ),
    visibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED'),
          Type.Literal('DOCUMENT'),
          Type.Literal('PROJECT'),
        ],
        {
          description:
            'The metadata visibility. Developer metadata must always have a visibility specified.',
        },
      ),
    ),
  },
  {
    ref: 'DeveloperMetadata',
    description:
      'Developer metadata associated with a location or object in a spreadsheet. Developer metadata may be used to associate arbitrary data with various parts of a spreadsheet and will remain associated at those locations as they move around and the spreadsheet is edited. For example, if developer metadata is associated with row 5 and another row is then subsequently inserted above row 5, that original metadata will still be associated with the row it was first associated with (what is now row 6). If the associated object is deleted its metadata is deleted too.',
  },
)

export type DeveloperMetadata = Static<typeof DeveloperMetadataSchema>

export const CreateDeveloperMetadataRequestSchema = Type.Object(
  { developerMetadata: Type.Optional(DeveloperMetadataSchema) },
  { ref: 'CreateDeveloperMetadataRequest', description: 'A request to create developer metadata.' },
)

export type CreateDeveloperMetadataRequest = Static<typeof CreateDeveloperMetadataRequestSchema>

export const CutPasteRequestSchema = Type.Object(
  {
    destination: Type.Optional(GridCoordinateSchema),
    pasteType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PASTE_NORMAL'),
          Type.Literal('PASTE_VALUES'),
          Type.Literal('PASTE_FORMAT'),
          Type.Literal('PASTE_NO_BORDERS'),
          Type.Literal('PASTE_FORMULA'),
          Type.Literal('PASTE_DATA_VALIDATION'),
          Type.Literal('PASTE_CONDITIONAL_FORMATTING'),
        ],
        {
          description:
            'What kind of data to paste. All the source data will be cut, regardless of what is pasted.',
        },
      ),
    ),
    source: Type.Optional(GridRangeSchema),
  },
  { ref: 'CutPasteRequest', description: 'Moves data from the source to the destination.' },
)

export type CutPasteRequest = Static<typeof CutPasteRequestSchema>

export const DeleteBandingRequestSchema = Type.Object(
  {
    bandedRangeId: Type.Optional(
      Type.Integer({ description: 'The ID of the banded range to delete.' }),
    ),
  },
  {
    ref: 'DeleteBandingRequest',
    description: 'Removes the banded range with the given ID from the spreadsheet.',
  },
)

export type DeleteBandingRequest = Static<typeof DeleteBandingRequestSchema>

export const DeleteConditionalFormatRuleRequestSchema = Type.Object(
  {
    index: Type.Optional(
      Type.Integer({ description: 'The zero-based index of the rule to be deleted.' }),
    ),
    sheetId: Type.Optional(
      Type.Integer({ description: 'The sheet the rule is being deleted from.' }),
    ),
  },
  {
    ref: 'DeleteConditionalFormatRuleRequest',
    description:
      "Deletes a conditional format rule at the given index. All subsequent rules' indexes are decremented.",
  },
)

export type DeleteConditionalFormatRuleRequest = Static<
  typeof DeleteConditionalFormatRuleRequestSchema
>

export const DeleteDataSourceRequestSchema = Type.Object(
  {
    dataSourceId: Type.Optional(
      Type.String({ description: 'The ID of the data source to delete.' }),
    ),
  },
  {
    ref: 'DeleteDataSourceRequest',
    description:
      'Deletes a data source. The request also deletes the associated data source sheet, and unlinks all associated data source objects.',
  },
)

export type DeleteDataSourceRequest = Static<typeof DeleteDataSourceRequestSchema>

export const DeleteDeveloperMetadataRequestSchema = Type.Object(
  { dataFilter: Type.Optional(DataFilterSchema) },
  { ref: 'DeleteDeveloperMetadataRequest', description: 'A request to delete developer metadata.' },
)

export type DeleteDeveloperMetadataRequest = Static<typeof DeleteDeveloperMetadataRequestSchema>

export const DeleteDimensionRequestSchema = Type.Object(
  { range: Type.Optional(DimensionRangeSchema) },
  { ref: 'DeleteDimensionRequest', description: 'Deletes the dimensions from the sheet.' },
)

export type DeleteDimensionRequest = Static<typeof DeleteDimensionRequestSchema>

export const DeleteDimensionGroupRequestSchema = Type.Object(
  { range: Type.Optional(DimensionRangeSchema) },
  {
    ref: 'DeleteDimensionGroupRequest',
    description:
      'Deletes a group over the specified range by decrementing the depth of the dimensions in the range. For example, assume the sheet has a depth-1 group over B:E and a depth-2 group over C:D. Deleting a group over D:E leaves the sheet with a depth-1 group over B:D and a depth-2 group over C:C.',
  },
)

export type DeleteDimensionGroupRequest = Static<typeof DeleteDimensionGroupRequestSchema>

export const DeleteDuplicatesRequestSchema = Type.Object(
  {
    comparisonColumns: Type.Optional(
      Type.Array(DimensionRangeSchema, {
        description:
          'The columns in the range to analyze for duplicate values. If no columns are selected then all columns are analyzed for duplicates.',
      }),
    ),
    range: Type.Optional(GridRangeSchema),
  },
  {
    ref: 'DeleteDuplicatesRequest',
    description:
      "Removes rows within this range that contain values in the specified columns that are duplicates of values in any previous row. Rows with identical values but different letter cases, formatting, or formulas are considered to be duplicates. This request also removes duplicate rows hidden from view (for example, due to a filter). When removing duplicates, the first instance of each duplicate row scanning from the top downwards is kept in the resulting range. Content outside of the specified range isn't removed, and rows considered duplicates do not have to be adjacent to each other in the range.",
  },
)

export type DeleteDuplicatesRequest = Static<typeof DeleteDuplicatesRequestSchema>

export const DeleteEmbeddedObjectRequestSchema = Type.Object(
  {
    objectId: Type.Optional(
      Type.Integer({ description: 'The ID of the embedded object to delete.' }),
    ),
  },
  {
    ref: 'DeleteEmbeddedObjectRequest',
    description: 'Deletes the embedded object with the given ID.',
  },
)

export type DeleteEmbeddedObjectRequest = Static<typeof DeleteEmbeddedObjectRequestSchema>

export const DeleteFilterViewRequestSchema = Type.Object(
  { filterId: Type.Optional(Type.Integer({ description: 'The ID of the filter to delete.' })) },
  { ref: 'DeleteFilterViewRequest', description: 'Deletes a particular filter view.' },
)

export type DeleteFilterViewRequest = Static<typeof DeleteFilterViewRequestSchema>

export const DeleteNamedRangeRequestSchema = Type.Object(
  {
    namedRangeId: Type.Optional(
      Type.String({ description: 'The ID of the named range to delete.' }),
    ),
  },
  {
    ref: 'DeleteNamedRangeRequest',
    description: 'Removes the named range with the given ID from the spreadsheet.',
  },
)

export type DeleteNamedRangeRequest = Static<typeof DeleteNamedRangeRequestSchema>

export const DeleteProtectedRangeRequestSchema = Type.Object(
  {
    protectedRangeId: Type.Optional(
      Type.Integer({ description: 'The ID of the protected range to delete.' }),
    ),
  },
  {
    ref: 'DeleteProtectedRangeRequest',
    description: 'Deletes the protected range with the given ID.',
  },
)

export type DeleteProtectedRangeRequest = Static<typeof DeleteProtectedRangeRequestSchema>

export const DeleteRangeRequestSchema = Type.Object(
  {
    range: Type.Optional(GridRangeSchema),
    shiftDimension: Type.Optional(
      Type.Union(
        [Type.Literal('DIMENSION_UNSPECIFIED'), Type.Literal('ROWS'), Type.Literal('COLUMNS')],
        {
          description:
            'The dimension from which deleted cells will be replaced with. If ROWS, existing cells will be shifted upward to replace the deleted cells. If COLUMNS, existing cells will be shifted left to replace the deleted cells.',
        },
      ),
    ),
  },
  {
    ref: 'DeleteRangeRequest',
    description: 'Deletes a range of cells, shifting other cells into the deleted area.',
  },
)

export type DeleteRangeRequest = Static<typeof DeleteRangeRequestSchema>

export const DeleteSheetRequestSchema = Type.Object(
  {
    sheetId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the sheet to delete. If the sheet is of DATA_SOURCE type, the associated DataSource is also deleted.',
      }),
    ),
  },
  { ref: 'DeleteSheetRequest', description: 'Deletes the requested sheet.' },
)

export type DeleteSheetRequest = Static<typeof DeleteSheetRequestSchema>

export const DuplicateFilterViewRequestSchema = Type.Object(
  {
    filterId: Type.Optional(
      Type.Integer({ description: 'The ID of the filter being duplicated.' }),
    ),
  },
  { ref: 'DuplicateFilterViewRequest', description: 'Duplicates a particular filter view.' },
)

export type DuplicateFilterViewRequest = Static<typeof DuplicateFilterViewRequestSchema>

export const DuplicateSheetRequestSchema = Type.Object(
  {
    insertSheetIndex: Type.Optional(
      Type.Integer({
        description:
          'The zero-based index where the new sheet should be inserted. The index of all sheets after this are incremented.',
      }),
    ),
    newSheetId: Type.Optional(
      Type.Integer({
        description:
          'If set, the ID of the new sheet. If not set, an ID is chosen. If set, the ID must not conflict with any existing sheet ID. If set, it must be non-negative.',
      }),
    ),
    newSheetName: Type.Optional(
      Type.String({
        description: 'The name of the new sheet. If empty, a new name is chosen for you.',
      }),
    ),
    sourceSheetId: Type.Optional(
      Type.Integer({
        description:
          'The sheet to duplicate. If the source sheet is of DATA_SOURCE type, its backing DataSource is also duplicated and associated with the new copy of the sheet. No data execution is triggered, the grid data of this sheet is also copied over but only available after the batch request completes.',
      }),
    ),
  },
  { ref: 'DuplicateSheetRequest', description: 'Duplicates the contents of a sheet.' },
)

export type DuplicateSheetRequest = Static<typeof DuplicateSheetRequestSchema>

export const FindReplaceRequestSchema = Type.Object(
  {
    allSheets: Type.Optional(
      Type.Boolean({ description: 'True to find/replace over all sheets.' }),
    ),
    find: Type.Optional(Type.String({ description: 'The value to search.' })),
    includeFormulas: Type.Optional(
      Type.Boolean({
        description:
          'True if the search should include cells with formulas. False to skip cells with formulas.',
      }),
    ),
    matchCase: Type.Optional(
      Type.Boolean({ description: 'True if the search is case sensitive.' }),
    ),
    matchEntireCell: Type.Optional(
      Type.Boolean({ description: 'True if the find value should match the entire cell.' }),
    ),
    range: Type.Optional(GridRangeSchema),
    replacement: Type.Optional(
      Type.String({ description: 'The value to use as the replacement.' }),
    ),
    searchByRegex: Type.Optional(
      Type.Boolean({
        description:
          'True if the find value is a regex. The regular expression and replacement should follow Java regex rules at https://docs.oracle.com/javase/8/docs/api/java/util/regex/Pattern.html. The replacement string is allowed to refer to capturing groups. For example, if one cell has the contents `"Google Sheets"` and another has `"Google Docs"`, then searching for `"o.* (.*)"` with a replacement of `"$1 Rocks"` would change the contents of the cells to `"GSheets Rocks"` and `"GDocs Rocks"` respectively.',
      }),
    ),
    sheetId: Type.Optional(Type.Integer({ description: 'The sheet to find/replace over.' })),
  },
  {
    ref: 'FindReplaceRequest',
    description: 'Finds and replaces data in cells over a range, sheet, or all sheets.',
  },
)

export type FindReplaceRequest = Static<typeof FindReplaceRequestSchema>

export const InsertDimensionRequestSchema = Type.Object(
  {
    inheritFromBefore: Type.Optional(
      Type.Boolean({
        description:
          'Whether dimension properties should be extended from the dimensions before or after the newly inserted dimensions. True to inherit from the dimensions before (in which case the start index must be greater than 0), and false to inherit from the dimensions after. For example, if row index 0 has red background and row index 1 has a green background, then inserting 2 rows at index 1 can inherit either the green or red background. If `inheritFromBefore` is true, the two new rows will be red (because the row before the insertion point was red), whereas if `inheritFromBefore` is false, the two new rows will be green (because the row after the insertion point was green).',
      }),
    ),
    range: Type.Optional(DimensionRangeSchema),
  },
  {
    ref: 'InsertDimensionRequest',
    description: 'Inserts rows or columns in a sheet at a particular index.',
  },
)

export type InsertDimensionRequest = Static<typeof InsertDimensionRequestSchema>

export const InsertRangeRequestSchema = Type.Object(
  {
    range: Type.Optional(GridRangeSchema),
    shiftDimension: Type.Optional(
      Type.Union(
        [Type.Literal('DIMENSION_UNSPECIFIED'), Type.Literal('ROWS'), Type.Literal('COLUMNS')],
        {
          description:
            'The dimension which will be shifted when inserting cells. If ROWS, existing cells will be shifted down. If COLUMNS, existing cells will be shifted right.',
        },
      ),
    ),
  },
  {
    ref: 'InsertRangeRequest',
    description: 'Inserts cells into a range, shifting the existing cells over or down.',
  },
)

export type InsertRangeRequest = Static<typeof InsertRangeRequestSchema>

export const MergeCellsRequestSchema = Type.Object(
  {
    mergeType: Type.Optional(
      Type.Union(
        [Type.Literal('MERGE_ALL'), Type.Literal('MERGE_COLUMNS'), Type.Literal('MERGE_ROWS')],
        { description: 'How the cells should be merged.' },
      ),
    ),
    range: Type.Optional(GridRangeSchema),
  },
  { ref: 'MergeCellsRequest', description: 'Merges all cells in the range.' },
)

export type MergeCellsRequest = Static<typeof MergeCellsRequestSchema>

export const MoveDimensionRequestSchema = Type.Object(
  {
    destinationIndex: Type.Optional(
      Type.Integer({
        description:
          'The zero-based start index of where to move the source data to, based on the coordinates *before* the source data is removed from the grid. Existing data will be shifted down or right (depending on the dimension) to make room for the moved dimensions. The source dimensions are removed from the grid, so the the data may end up in a different index than specified. For example, given `A1..A5` of `0, 1, 2, 3, 4` and wanting to move `"1"` and `"2"` to between `"3"` and `"4"`, the source would be `ROWS [1..3)`,and the destination index would be `"4"` (the zero-based index of row 5). The end result would be `A1..A5` of `0, 3, 1, 2, 4`.',
      }),
    ),
    source: Type.Optional(DimensionRangeSchema),
  },
  { ref: 'MoveDimensionRequest', description: 'Moves one or more rows or columns.' },
)

export type MoveDimensionRequest = Static<typeof MoveDimensionRequestSchema>

export const PasteDataRequestSchema = Type.Object(
  {
    coordinate: Type.Optional(GridCoordinateSchema),
    data: Type.Optional(Type.String({ description: 'The data to insert.' })),
    delimiter: Type.Optional(Type.String({ description: 'The delimiter in the data.' })),
    html: Type.Optional(Type.Boolean({ description: 'True if the data is HTML.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('PASTE_NORMAL'),
          Type.Literal('PASTE_VALUES'),
          Type.Literal('PASTE_FORMAT'),
          Type.Literal('PASTE_NO_BORDERS'),
          Type.Literal('PASTE_FORMULA'),
          Type.Literal('PASTE_DATA_VALIDATION'),
          Type.Literal('PASTE_CONDITIONAL_FORMATTING'),
        ],
        { description: 'How the data should be pasted.' },
      ),
    ),
  },
  {
    ref: 'PasteDataRequest',
    description: 'Inserts data into the spreadsheet starting at the specified coordinate.',
  },
)

export type PasteDataRequest = Static<typeof PasteDataRequestSchema>

export const RandomizeRangeRequestSchema = Type.Object(
  { range: Type.Optional(GridRangeSchema) },
  { ref: 'RandomizeRangeRequest', description: 'Randomizes the order of the rows in a range.' },
)

export type RandomizeRangeRequest = Static<typeof RandomizeRangeRequestSchema>

export const DataSourceObjectReferenceSchema = Type.Object(
  {
    chartId: Type.Optional(Type.Integer({ description: 'References to a data source chart.' })),
    dataSourceFormulaCell: Type.Optional(GridCoordinateSchema),
    dataSourcePivotTableAnchorCell: Type.Optional(GridCoordinateSchema),
    dataSourceTableAnchorCell: Type.Optional(GridCoordinateSchema),
    sheetId: Type.Optional(Type.String({ description: 'References to a DATA_SOURCE sheet.' })),
  },
  { ref: 'DataSourceObjectReference', description: 'Reference to a data source object.' },
)

export type DataSourceObjectReference = Static<typeof DataSourceObjectReferenceSchema>

export const DataSourceObjectReferencesSchema = Type.Object(
  {
    references: Type.Optional(
      Type.Array(DataSourceObjectReferenceSchema, { description: 'The references.' }),
    ),
  },
  {
    ref: 'DataSourceObjectReferences',
    description: 'A list of references to data source objects.',
  },
)

export type DataSourceObjectReferences = Static<typeof DataSourceObjectReferencesSchema>

export const RefreshDataSourceRequestSchema = Type.Object(
  {
    dataSourceId: Type.Optional(
      Type.String({
        description:
          'Reference to a DataSource. If specified, refreshes all associated data source objects for the data source.',
      }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description:
          'Refreshes the data source objects regardless of the current state. If not set and a referenced data source object was in error state, the refresh will fail immediately.',
      }),
    ),
    isAll: Type.Optional(
      Type.Boolean({
        description: 'Refreshes all existing data source objects in the spreadsheet.',
      }),
    ),
    references: Type.Optional(DataSourceObjectReferencesSchema),
  },
  {
    ref: 'RefreshDataSourceRequest',
    description:
      'Refreshes one or multiple data source objects in the spreadsheet by the specified references. The request requires an additional `bigquery.readonly` OAuth scope. If there are multiple refresh requests referencing the same data source objects in one batch, only the last refresh request is processed, and all those requests will have the same response accordingly.',
  },
)

export type RefreshDataSourceRequest = Static<typeof RefreshDataSourceRequestSchema>

export const RepeatCellRequestSchema = Type.Object(
  {
    cell: Type.Optional(CellDataSchema),
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `cell` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    range: Type.Optional(GridRangeSchema),
  },
  {
    ref: 'RepeatCellRequest',
    description:
      "Updates all cells in the range to the values in the given Cell object. Only the fields listed in the fields field are updated; others are unchanged. If writing a cell with a formula, the formula's ranges will automatically increment for each field in the range. For example, if writing a cell with formula `=A1` into range B2:C4, B2 would be `=A1`, B3 would be `=A2`, B4 would be `=A3`, C2 would be `=B1`, C3 would be `=B2`, C4 would be `=B3`. To keep the formula's ranges static, use the `$` indicator. For example, use the formula `=$A$1` to prevent both the row and the column from incrementing.",
  },
)

export type RepeatCellRequest = Static<typeof RepeatCellRequestSchema>

export const SetBasicFilterRequestSchema = Type.Object(
  { filter: Type.Optional(BasicFilterSchema) },
  { ref: 'SetBasicFilterRequest', description: 'Sets the basic filter associated with a sheet.' },
)

export type SetBasicFilterRequest = Static<typeof SetBasicFilterRequestSchema>

export const SetDataValidationRequestSchema = Type.Object(
  { range: Type.Optional(GridRangeSchema), rule: Type.Optional(DataValidationRuleSchema) },
  {
    ref: 'SetDataValidationRequest',
    description:
      'Sets a data validation rule to every cell in the range. To clear validation in a range, call this with no rule specified.',
  },
)

export type SetDataValidationRequest = Static<typeof SetDataValidationRequestSchema>

export const SortRangeRequestSchema = Type.Object(
  {
    range: Type.Optional(GridRangeSchema),
    sortSpecs: Type.Optional(
      Type.Array(SortSpecSchema, {
        description:
          'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
      }),
    ),
  },
  { ref: 'SortRangeRequest', description: 'Sorts data in rows based on a sort order per column.' },
)

export type SortRangeRequest = Static<typeof SortRangeRequestSchema>

export const TextToColumnsRequestSchema = Type.Object(
  {
    delimiter: Type.Optional(
      Type.String({ description: 'The delimiter to use. Used only if delimiterType is CUSTOM.' }),
    ),
    delimiterType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DELIMITER_TYPE_UNSPECIFIED'),
          Type.Literal('COMMA'),
          Type.Literal('SEMICOLON'),
          Type.Literal('PERIOD'),
          Type.Literal('SPACE'),
          Type.Literal('CUSTOM'),
          Type.Literal('AUTODETECT'),
        ],
        { description: 'The delimiter type to use.' },
      ),
    ),
    source: Type.Optional(GridRangeSchema),
  },
  {
    ref: 'TextToColumnsRequest',
    description:
      'Splits a column of text into multiple columns, based on a delimiter in each cell.',
  },
)

export type TextToColumnsRequest = Static<typeof TextToColumnsRequestSchema>

export const TrimWhitespaceRequestSchema = Type.Object(
  { range: Type.Optional(GridRangeSchema) },
  {
    ref: 'TrimWhitespaceRequest',
    description:
      "Trims the whitespace (such as spaces, tabs, or new lines) in every cell in the specified range. This request removes all whitespace from the start and end of each cell's text, and reduces any subsequence of remaining whitespace characters to a single space. If the resulting trimmed text starts with a '+' or '=' character, the text remains as a string value and isn't interpreted as a formula.",
  },
)

export type TrimWhitespaceRequest = Static<typeof TrimWhitespaceRequestSchema>

export const UnmergeCellsRequestSchema = Type.Object(
  { range: Type.Optional(GridRangeSchema) },
  { ref: 'UnmergeCellsRequest', description: 'Unmerges cells in the given range.' },
)

export type UnmergeCellsRequest = Static<typeof UnmergeCellsRequestSchema>

export const UpdateBandingRequestSchema = Type.Object(
  {
    bandedRange: Type.Optional(BandedRangeSchema),
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `bandedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
  },
  { ref: 'UpdateBandingRequest', description: 'Updates properties of the supplied banded range.' },
)

export type UpdateBandingRequest = Static<typeof UpdateBandingRequestSchema>

export const UpdateBordersRequestSchema = Type.Object(
  {
    bottom: Type.Optional(BorderSchema),
    innerHorizontal: Type.Optional(BorderSchema),
    innerVertical: Type.Optional(BorderSchema),
    left: Type.Optional(BorderSchema),
    range: Type.Optional(GridRangeSchema),
    right: Type.Optional(BorderSchema),
    top: Type.Optional(BorderSchema),
  },
  {
    ref: 'UpdateBordersRequest',
    description:
      'Updates the borders of a range. If a field is not set in the request, that means the border remains as-is. For example, with two subsequent UpdateBordersRequest: 1. range: A1:A5 `{ top: RED, bottom: WHITE }` 2. range: A1:A5 `{ left: BLUE }` That would result in A1:A5 having a borders of `{ top: RED, bottom: WHITE, left: BLUE }`. If you want to clear a border, explicitly set the style to NONE.',
  },
)

export type UpdateBordersRequest = Static<typeof UpdateBordersRequestSchema>

export const UpdateCellsRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields of CellData that should be updated. At least one field must be specified. The root is the CellData; \'row.values.\' should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    range: Type.Optional(GridRangeSchema),
    rows: Type.Optional(Type.Array(RowDataSchema, { description: 'The data to write.' })),
    start: Type.Optional(GridCoordinateSchema),
  },
  { ref: 'UpdateCellsRequest', description: 'Updates all cells in a range with new data.' },
)

export type UpdateCellsRequest = Static<typeof UpdateCellsRequestSchema>

export const UpdateChartSpecRequestSchema = Type.Object(
  {
    chartId: Type.Optional(Type.Integer({ description: 'The ID of the chart to update.' })),
    spec: Type.Optional(ChartSpecSchema),
  },
  {
    ref: 'UpdateChartSpecRequest',
    description:
      "Updates a chart's specifications. (This does not move or resize a chart. To move or resize a chart, use UpdateEmbeddedObjectPositionRequest.)",
  },
)

export type UpdateChartSpecRequest = Static<typeof UpdateChartSpecRequestSchema>

export const UpdateConditionalFormatRuleRequestSchema = Type.Object(
  {
    index: Type.Optional(
      Type.Integer({
        description: 'The zero-based index of the rule that should be replaced or moved.',
      }),
    ),
    newIndex: Type.Optional(
      Type.Integer({ description: 'The zero-based new index the rule should end up at.' }),
    ),
    rule: Type.Optional(ConditionalFormatRuleSchema),
    sheetId: Type.Optional(
      Type.Integer({
        description:
          'The sheet of the rule to move. Required if new_index is set, unused otherwise.',
      }),
    ),
  },
  {
    ref: 'UpdateConditionalFormatRuleRequest',
    description:
      'Updates a conditional format rule at the given index, or moves a conditional format rule to another index.',
  },
)

export type UpdateConditionalFormatRuleRequest = Static<
  typeof UpdateConditionalFormatRuleRequestSchema
>

export const UpdateDataSourceRequestSchema = Type.Object(
  {
    dataSource: Type.Optional(DataSourceSchema),
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `dataSource` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
  },
  {
    ref: 'UpdateDataSourceRequest',
    description:
      'Updates a data source. After the data source is updated successfully, an execution is triggered to refresh the associated DATA_SOURCE sheet to read data from the updated data source. The request requires an additional `bigquery.readonly` OAuth scope.',
  },
)

export type UpdateDataSourceRequest = Static<typeof UpdateDataSourceRequestSchema>

export const UpdateDeveloperMetadataRequestSchema = Type.Object(
  {
    dataFilters: Type.Optional(
      Type.Array(DataFilterSchema, {
        description: 'The filters matching the developer metadata entries to update.',
      }),
    ),
    developerMetadata: Type.Optional(DeveloperMetadataSchema),
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `developerMetadata` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
  },
  {
    ref: 'UpdateDeveloperMetadataRequest',
    description:
      'A request to update properties of developer metadata. Updates the properties of the developer metadata selected by the filters to the values provided in the DeveloperMetadata resource. Callers must specify the properties they wish to update in the fields parameter, as well as specify at least one DataFilter matching the metadata they wish to update.',
  },
)

export type UpdateDeveloperMetadataRequest = Static<typeof UpdateDeveloperMetadataRequestSchema>

export const UpdateDimensionGroupRequestSchema = Type.Object(
  {
    dimensionGroup: Type.Optional(DimensionGroupSchema),
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `dimensionGroup` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
  },
  { ref: 'UpdateDimensionGroupRequest', description: 'Updates the state of the specified group.' },
)

export type UpdateDimensionGroupRequest = Static<typeof UpdateDimensionGroupRequestSchema>

export const DimensionPropertiesSchema = Type.Object(
  {
    dataSourceColumnReference: Type.Optional(DataSourceColumnReferenceSchema),
    developerMetadata: Type.Optional(
      Type.Array(DeveloperMetadataSchema, {
        description: 'The developer metadata associated with a single row or column.',
      }),
    ),
    hiddenByFilter: Type.Optional(
      Type.Boolean({
        description: 'True if this dimension is being filtered. This field is read-only.',
      }),
    ),
    hiddenByUser: Type.Optional(
      Type.Boolean({ description: 'True if this dimension is explicitly hidden.' }),
    ),
    pixelSize: Type.Optional(
      Type.Integer({
        description: 'The height (if a row) or width (if a column) of the dimension in pixels.',
      }),
    ),
  },
  { ref: 'DimensionProperties', description: 'Properties about a dimension.' },
)

export type DimensionProperties = Static<typeof DimensionPropertiesSchema>

export const UpdateDimensionPropertiesRequestSchema = Type.Object(
  {
    dataSourceSheetRange: Type.Optional(DataSourceSheetDimensionRangeSchema),
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    properties: Type.Optional(DimensionPropertiesSchema),
    range: Type.Optional(DimensionRangeSchema),
  },
  {
    ref: 'UpdateDimensionPropertiesRequest',
    description: 'Updates properties of dimensions within the specified range.',
  },
)

export type UpdateDimensionPropertiesRequest = Static<typeof UpdateDimensionPropertiesRequestSchema>

export const UpdateEmbeddedObjectBorderRequestSchema = Type.Object(
  {
    border: Type.Optional(EmbeddedObjectBorderSchema),
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `border` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    objectId: Type.Optional(
      Type.Integer({ description: 'The ID of the embedded object to update.' }),
    ),
  },
  {
    ref: 'UpdateEmbeddedObjectBorderRequest',
    description: "Updates an embedded object's border property.",
  },
)

export type UpdateEmbeddedObjectBorderRequest = Static<
  typeof UpdateEmbeddedObjectBorderRequestSchema
>

export const UpdateEmbeddedObjectPositionRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields of OverlayPosition that should be updated when setting a new position. Used only if newPosition.overlayPosition is set, in which case at least one field must be specified. The root `newPosition.overlayPosition` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    newPosition: Type.Optional(EmbeddedObjectPositionSchema),
    objectId: Type.Optional(Type.Integer({ description: 'The ID of the object to moved.' })),
  },
  {
    ref: 'UpdateEmbeddedObjectPositionRequest',
    description:
      "Update an embedded object's position (such as a moving or resizing a chart or image).",
  },
)

export type UpdateEmbeddedObjectPositionRequest = Static<
  typeof UpdateEmbeddedObjectPositionRequestSchema
>

export const UpdateFilterViewRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `filter` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    filter: Type.Optional(FilterViewSchema),
  },
  { ref: 'UpdateFilterViewRequest', description: 'Updates properties of the filter view.' },
)

export type UpdateFilterViewRequest = Static<typeof UpdateFilterViewRequestSchema>

export const UpdateNamedRangeRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `namedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    namedRange: Type.Optional(NamedRangeSchema),
  },
  {
    ref: 'UpdateNamedRangeRequest',
    description: 'Updates properties of the named range with the specified namedRangeId.',
  },
)

export type UpdateNamedRangeRequest = Static<typeof UpdateNamedRangeRequestSchema>

export const UpdateProtectedRangeRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `protectedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    protectedRange: Type.Optional(ProtectedRangeSchema),
  },
  {
    ref: 'UpdateProtectedRangeRequest',
    description: 'Updates an existing protected range with the specified protectedRangeId.',
  },
)

export type UpdateProtectedRangeRequest = Static<typeof UpdateProtectedRangeRequestSchema>

export const UpdateSheetPropertiesRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    properties: Type.Optional(SheetPropertiesSchema),
  },
  {
    ref: 'UpdateSheetPropertiesRequest',
    description: 'Updates properties of the sheet with the specified sheetId.',
  },
)

export type UpdateSheetPropertiesRequest = Static<typeof UpdateSheetPropertiesRequestSchema>

export const UpdateSlicerSpecRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `SlicerSpec` is implied and should not be specified. A single "*"` can be used as short-hand for listing every field.',
      }),
    ),
    slicerId: Type.Optional(Type.Integer({ description: 'The id of the slicer to update.' })),
    spec: Type.Optional(SlicerSpecSchema),
  },
  {
    ref: 'UpdateSlicerSpecRequest',
    description:
      "Updates a slicer's specifications. (This does not move or resize a slicer. To move or resize a slicer use UpdateEmbeddedObjectPositionRequest.",
  },
)

export type UpdateSlicerSpecRequest = Static<typeof UpdateSlicerSpecRequestSchema>

export const IterativeCalculationSettingsSchema = Type.Object(
  {
    convergenceThreshold: Type.Optional(
      Type.Number({
        description:
          'When iterative calculation is enabled and successive results differ by less than this threshold value, the calculation rounds stop.',
      }),
    ),
    maxIterations: Type.Optional(
      Type.Integer({
        description:
          'When iterative calculation is enabled, the maximum number of calculation rounds to perform.',
      }),
    ),
  },
  {
    ref: 'IterativeCalculationSettings',
    description:
      'Settings to control how circular dependencies are resolved with iterative calculation.',
  },
)

export type IterativeCalculationSettings = Static<typeof IterativeCalculationSettingsSchema>

export const ThemeColorPairSchema = Type.Object(
  {
    color: Type.Optional(ColorStyleSchema),
    colorType: Type.Optional(
      Type.Union(
        [
          Type.Literal('THEME_COLOR_TYPE_UNSPECIFIED'),
          Type.Literal('TEXT'),
          Type.Literal('BACKGROUND'),
          Type.Literal('ACCENT1'),
          Type.Literal('ACCENT2'),
          Type.Literal('ACCENT3'),
          Type.Literal('ACCENT4'),
          Type.Literal('ACCENT5'),
          Type.Literal('ACCENT6'),
          Type.Literal('LINK'),
        ],
        { description: 'The type of the spreadsheet theme color.' },
      ),
    ),
  },
  {
    ref: 'ThemeColorPair',
    description:
      'A pair mapping a spreadsheet theme color type to the concrete color it represents.',
  },
)

export type ThemeColorPair = Static<typeof ThemeColorPairSchema>

export const SpreadsheetThemeSchema = Type.Object(
  {
    primaryFontFamily: Type.Optional(
      Type.String({ description: 'Name of the primary font family.' }),
    ),
    themeColors: Type.Optional(
      Type.Array(ThemeColorPairSchema, {
        description:
          'The spreadsheet theme color pairs. To update you must provide all theme color pairs.',
      }),
    ),
  },
  { ref: 'SpreadsheetTheme', description: 'Represents spreadsheet theme' },
)

export type SpreadsheetTheme = Static<typeof SpreadsheetThemeSchema>

export const SpreadsheetPropertiesSchema = Type.Object(
  {
    autoRecalc: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECALCULATION_INTERVAL_UNSPECIFIED'),
          Type.Literal('ON_CHANGE'),
          Type.Literal('MINUTE'),
          Type.Literal('HOUR'),
        ],
        { description: 'The amount of time to wait before volatile functions are recalculated.' },
      ),
    ),
    defaultFormat: Type.Optional(CellFormatSchema),
    iterativeCalculationSettings: Type.Optional(IterativeCalculationSettingsSchema),
    locale: Type.Optional(
      Type.String({
        description:
          'The locale of the spreadsheet in one of the following formats: * an ISO 639-1 language code such as `en` * an ISO 639-2 language code such as `fil`, if no 639-1 code exists * a combination of the ISO language code and country code, such as `en_US` Note: when updating this field, not all locales/languages are supported.',
      }),
    ),
    spreadsheetTheme: Type.Optional(SpreadsheetThemeSchema),
    timeZone: Type.Optional(
      Type.String({
        description:
          "The time zone of the spreadsheet, in CLDR format such as `America/New_York`. If the time zone isn't recognized, this may be a custom time zone such as `GMT-07:00`.",
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the spreadsheet.' })),
  },
  { ref: 'SpreadsheetProperties', description: 'Properties of a spreadsheet.' },
)

export type SpreadsheetProperties = Static<typeof SpreadsheetPropertiesSchema>

export const UpdateSpreadsheetPropertiesRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root \'properties\' is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    properties: Type.Optional(SpreadsheetPropertiesSchema),
  },
  {
    ref: 'UpdateSpreadsheetPropertiesRequest',
    description: 'Updates properties of a spreadsheet.',
  },
)

export type UpdateSpreadsheetPropertiesRequest = Static<
  typeof UpdateSpreadsheetPropertiesRequestSchema
>

export const RequestSchema = Type.Object(
  {
    addBanding: Type.Optional(AddBandingRequestSchema),
    addChart: Type.Optional(AddChartRequestSchema),
    addConditionalFormatRule: Type.Optional(AddConditionalFormatRuleRequestSchema),
    addDataSource: Type.Optional(AddDataSourceRequestSchema),
    addDimensionGroup: Type.Optional(AddDimensionGroupRequestSchema),
    addFilterView: Type.Optional(AddFilterViewRequestSchema),
    addNamedRange: Type.Optional(AddNamedRangeRequestSchema),
    addProtectedRange: Type.Optional(AddProtectedRangeRequestSchema),
    addSheet: Type.Optional(AddSheetRequestSchema),
    addSlicer: Type.Optional(AddSlicerRequestSchema),
    appendCells: Type.Optional(AppendCellsRequestSchema),
    appendDimension: Type.Optional(AppendDimensionRequestSchema),
    autoFill: Type.Optional(AutoFillRequestSchema),
    autoResizeDimensions: Type.Optional(AutoResizeDimensionsRequestSchema),
    clearBasicFilter: Type.Optional(ClearBasicFilterRequestSchema),
    copyPaste: Type.Optional(CopyPasteRequestSchema),
    createDeveloperMetadata: Type.Optional(CreateDeveloperMetadataRequestSchema),
    cutPaste: Type.Optional(CutPasteRequestSchema),
    deleteBanding: Type.Optional(DeleteBandingRequestSchema),
    deleteConditionalFormatRule: Type.Optional(DeleteConditionalFormatRuleRequestSchema),
    deleteDataSource: Type.Optional(DeleteDataSourceRequestSchema),
    deleteDeveloperMetadata: Type.Optional(DeleteDeveloperMetadataRequestSchema),
    deleteDimension: Type.Optional(DeleteDimensionRequestSchema),
    deleteDimensionGroup: Type.Optional(DeleteDimensionGroupRequestSchema),
    deleteDuplicates: Type.Optional(DeleteDuplicatesRequestSchema),
    deleteEmbeddedObject: Type.Optional(DeleteEmbeddedObjectRequestSchema),
    deleteFilterView: Type.Optional(DeleteFilterViewRequestSchema),
    deleteNamedRange: Type.Optional(DeleteNamedRangeRequestSchema),
    deleteProtectedRange: Type.Optional(DeleteProtectedRangeRequestSchema),
    deleteRange: Type.Optional(DeleteRangeRequestSchema),
    deleteSheet: Type.Optional(DeleteSheetRequestSchema),
    duplicateFilterView: Type.Optional(DuplicateFilterViewRequestSchema),
    duplicateSheet: Type.Optional(DuplicateSheetRequestSchema),
    findReplace: Type.Optional(FindReplaceRequestSchema),
    insertDimension: Type.Optional(InsertDimensionRequestSchema),
    insertRange: Type.Optional(InsertRangeRequestSchema),
    mergeCells: Type.Optional(MergeCellsRequestSchema),
    moveDimension: Type.Optional(MoveDimensionRequestSchema),
    pasteData: Type.Optional(PasteDataRequestSchema),
    randomizeRange: Type.Optional(RandomizeRangeRequestSchema),
    refreshDataSource: Type.Optional(RefreshDataSourceRequestSchema),
    repeatCell: Type.Optional(RepeatCellRequestSchema),
    setBasicFilter: Type.Optional(SetBasicFilterRequestSchema),
    setDataValidation: Type.Optional(SetDataValidationRequestSchema),
    sortRange: Type.Optional(SortRangeRequestSchema),
    textToColumns: Type.Optional(TextToColumnsRequestSchema),
    trimWhitespace: Type.Optional(TrimWhitespaceRequestSchema),
    unmergeCells: Type.Optional(UnmergeCellsRequestSchema),
    updateBanding: Type.Optional(UpdateBandingRequestSchema),
    updateBorders: Type.Optional(UpdateBordersRequestSchema),
    updateCells: Type.Optional(UpdateCellsRequestSchema),
    updateChartSpec: Type.Optional(UpdateChartSpecRequestSchema),
    updateConditionalFormatRule: Type.Optional(UpdateConditionalFormatRuleRequestSchema),
    updateDataSource: Type.Optional(UpdateDataSourceRequestSchema),
    updateDeveloperMetadata: Type.Optional(UpdateDeveloperMetadataRequestSchema),
    updateDimensionGroup: Type.Optional(UpdateDimensionGroupRequestSchema),
    updateDimensionProperties: Type.Optional(UpdateDimensionPropertiesRequestSchema),
    updateEmbeddedObjectBorder: Type.Optional(UpdateEmbeddedObjectBorderRequestSchema),
    updateEmbeddedObjectPosition: Type.Optional(UpdateEmbeddedObjectPositionRequestSchema),
    updateFilterView: Type.Optional(UpdateFilterViewRequestSchema),
    updateNamedRange: Type.Optional(UpdateNamedRangeRequestSchema),
    updateProtectedRange: Type.Optional(UpdateProtectedRangeRequestSchema),
    updateSheetProperties: Type.Optional(UpdateSheetPropertiesRequestSchema),
    updateSlicerSpec: Type.Optional(UpdateSlicerSpecRequestSchema),
    updateSpreadsheetProperties: Type.Optional(UpdateSpreadsheetPropertiesRequestSchema),
  },
  { ref: 'Request', description: 'A single kind of update to apply to a spreadsheet.' },
)

export type Request = Static<typeof RequestSchema>

export const BatchUpdateSpreadsheetRequestSchema = Type.Object(
  {
    includeSpreadsheetInResponse: Type.Optional(
      Type.Boolean({
        description: 'Determines if the update response should include the spreadsheet resource.',
      }),
    ),
    requests: Type.Optional(
      Type.Array(RequestSchema, {
        description:
          'A list of updates to apply to the spreadsheet. Requests will be applied in the order they are specified. If any request is not valid, no requests will be applied.',
      }),
    ),
    responseIncludeGridData: Type.Optional(
      Type.Boolean({
        description:
          "True if grid data should be returned. Meaningful only if include_spreadsheet_in_response is 'true'. This parameter is ignored if a field mask was set in the request.",
      }),
    ),
    responseRanges: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Limits the ranges included in the response spreadsheet. Meaningful only if include_spreadsheet_in_response is 'true'.",
      }),
    ),
  },
  {
    ref: 'BatchUpdateSpreadsheetRequest',
    description: 'The request for updating any aspect of a spreadsheet.',
  },
)

export type BatchUpdateSpreadsheetRequest = Static<typeof BatchUpdateSpreadsheetRequestSchema>

export const CreateDeveloperMetadataResponseSchema = Type.Object(
  { developerMetadata: Type.Optional(DeveloperMetadataSchema) },
  {
    ref: 'CreateDeveloperMetadataResponse',
    description: 'The response from creating developer metadata.',
  },
)

export type CreateDeveloperMetadataResponse = Static<typeof CreateDeveloperMetadataResponseSchema>

export const DeleteConditionalFormatRuleResponseSchema = Type.Object(
  { rule: Type.Optional(ConditionalFormatRuleSchema) },
  {
    ref: 'DeleteConditionalFormatRuleResponse',
    description: 'The result of deleting a conditional format rule.',
  },
)

export type DeleteConditionalFormatRuleResponse = Static<
  typeof DeleteConditionalFormatRuleResponseSchema
>

export const DeleteDeveloperMetadataResponseSchema = Type.Object(
  {
    deletedDeveloperMetadata: Type.Optional(
      Type.Array(DeveloperMetadataSchema, { description: 'The metadata that was deleted.' }),
    ),
  },
  {
    ref: 'DeleteDeveloperMetadataResponse',
    description: 'The response from deleting developer metadata.',
  },
)

export type DeleteDeveloperMetadataResponse = Static<typeof DeleteDeveloperMetadataResponseSchema>

export const DeleteDimensionGroupResponseSchema = Type.Object(
  {
    dimensionGroups: Type.Optional(
      Type.Array(DimensionGroupSchema, {
        description: 'All groups of a dimension after deleting a group from that dimension.',
      }),
    ),
  },
  { ref: 'DeleteDimensionGroupResponse', description: 'The result of deleting a group.' },
)

export type DeleteDimensionGroupResponse = Static<typeof DeleteDimensionGroupResponseSchema>

export const DeleteDuplicatesResponseSchema = Type.Object(
  {
    duplicatesRemovedCount: Type.Optional(
      Type.Integer({ description: 'The number of duplicate rows removed.' }),
    ),
  },
  { ref: 'DeleteDuplicatesResponse', description: 'The result of removing duplicates in a range.' },
)

export type DeleteDuplicatesResponse = Static<typeof DeleteDuplicatesResponseSchema>

export const DuplicateFilterViewResponseSchema = Type.Object(
  { filter: Type.Optional(FilterViewSchema) },
  {
    ref: 'DuplicateFilterViewResponse',
    description: 'The result of a filter view being duplicated.',
  },
)

export type DuplicateFilterViewResponse = Static<typeof DuplicateFilterViewResponseSchema>

export const DuplicateSheetResponseSchema = Type.Object(
  { properties: Type.Optional(SheetPropertiesSchema) },
  { ref: 'DuplicateSheetResponse', description: 'The result of duplicating a sheet.' },
)

export type DuplicateSheetResponse = Static<typeof DuplicateSheetResponseSchema>

export const FindReplaceResponseSchema = Type.Object(
  {
    formulasChanged: Type.Optional(
      Type.Integer({ description: 'The number of formula cells changed.' }),
    ),
    occurrencesChanged: Type.Optional(
      Type.Integer({
        description:
          'The number of occurrences (possibly multiple within a cell) changed. For example, if replacing `"e"` with `"o"` in `"Google Sheets"`, this would be `"3"` because `"Google Sheets"` -> `"Googlo Shoots"`.',
      }),
    ),
    rowsChanged: Type.Optional(Type.Integer({ description: 'The number of rows changed.' })),
    sheetsChanged: Type.Optional(Type.Integer({ description: 'The number of sheets changed.' })),
    valuesChanged: Type.Optional(
      Type.Integer({ description: 'The number of non-formula cells changed.' }),
    ),
  },
  { ref: 'FindReplaceResponse', description: 'The result of the find/replace.' },
)

export type FindReplaceResponse = Static<typeof FindReplaceResponseSchema>

export const RefreshDataSourceObjectExecutionStatusSchema = Type.Object(
  {
    dataExecutionStatus: Type.Optional(DataExecutionStatusSchema),
    reference: Type.Optional(DataSourceObjectReferenceSchema),
  },
  {
    ref: 'RefreshDataSourceObjectExecutionStatus',
    description: 'The execution status of refreshing one data source object.',
  },
)

export type RefreshDataSourceObjectExecutionStatus = Static<
  typeof RefreshDataSourceObjectExecutionStatusSchema
>

export const RefreshDataSourceResponseSchema = Type.Object(
  {
    statuses: Type.Optional(
      Type.Array(RefreshDataSourceObjectExecutionStatusSchema, {
        description:
          'All the refresh status for the data source object references specified in the request. If is_all is specified, the field contains only those in failure status.',
      }),
    ),
  },
  {
    ref: 'RefreshDataSourceResponse',
    description: 'The response from refreshing one or multiple data source objects.',
  },
)

export type RefreshDataSourceResponse = Static<typeof RefreshDataSourceResponseSchema>

export const TrimWhitespaceResponseSchema = Type.Object(
  {
    cellsChangedCount: Type.Optional(
      Type.Integer({ description: 'The number of cells that were trimmed of whitespace.' }),
    ),
  },
  { ref: 'TrimWhitespaceResponse', description: 'The result of trimming whitespace in cells.' },
)

export type TrimWhitespaceResponse = Static<typeof TrimWhitespaceResponseSchema>

export const UpdateConditionalFormatRuleResponseSchema = Type.Object(
  {
    newIndex: Type.Optional(Type.Integer({ description: 'The index of the new rule.' })),
    newRule: Type.Optional(ConditionalFormatRuleSchema),
    oldIndex: Type.Optional(
      Type.Integer({
        description:
          'The old index of the rule. Not set if a rule was replaced (because it is the same as new_index).',
      }),
    ),
    oldRule: Type.Optional(ConditionalFormatRuleSchema),
  },
  {
    ref: 'UpdateConditionalFormatRuleResponse',
    description: 'The result of updating a conditional format rule.',
  },
)

export type UpdateConditionalFormatRuleResponse = Static<
  typeof UpdateConditionalFormatRuleResponseSchema
>

export const UpdateDataSourceResponseSchema = Type.Object(
  {
    dataExecutionStatus: Type.Optional(DataExecutionStatusSchema),
    dataSource: Type.Optional(DataSourceSchema),
  },
  { ref: 'UpdateDataSourceResponse', description: 'The response from updating data source.' },
)

export type UpdateDataSourceResponse = Static<typeof UpdateDataSourceResponseSchema>

export const UpdateDeveloperMetadataResponseSchema = Type.Object(
  {
    developerMetadata: Type.Optional(
      Type.Array(DeveloperMetadataSchema, { description: 'The updated developer metadata.' }),
    ),
  },
  {
    ref: 'UpdateDeveloperMetadataResponse',
    description: 'The response from updating developer metadata.',
  },
)

export type UpdateDeveloperMetadataResponse = Static<typeof UpdateDeveloperMetadataResponseSchema>

export const UpdateEmbeddedObjectPositionResponseSchema = Type.Object(
  { position: Type.Optional(EmbeddedObjectPositionSchema) },
  {
    ref: 'UpdateEmbeddedObjectPositionResponse',
    description: "The result of updating an embedded object's position.",
  },
)

export type UpdateEmbeddedObjectPositionResponse = Static<
  typeof UpdateEmbeddedObjectPositionResponseSchema
>

export const ResponseSchema = Type.Object(
  {
    addBanding: Type.Optional(AddBandingResponseSchema),
    addChart: Type.Optional(AddChartResponseSchema),
    addDataSource: Type.Optional(AddDataSourceResponseSchema),
    addDimensionGroup: Type.Optional(AddDimensionGroupResponseSchema),
    addFilterView: Type.Optional(AddFilterViewResponseSchema),
    addNamedRange: Type.Optional(AddNamedRangeResponseSchema),
    addProtectedRange: Type.Optional(AddProtectedRangeResponseSchema),
    addSheet: Type.Optional(AddSheetResponseSchema),
    addSlicer: Type.Optional(AddSlicerResponseSchema),
    createDeveloperMetadata: Type.Optional(CreateDeveloperMetadataResponseSchema),
    deleteConditionalFormatRule: Type.Optional(DeleteConditionalFormatRuleResponseSchema),
    deleteDeveloperMetadata: Type.Optional(DeleteDeveloperMetadataResponseSchema),
    deleteDimensionGroup: Type.Optional(DeleteDimensionGroupResponseSchema),
    deleteDuplicates: Type.Optional(DeleteDuplicatesResponseSchema),
    duplicateFilterView: Type.Optional(DuplicateFilterViewResponseSchema),
    duplicateSheet: Type.Optional(DuplicateSheetResponseSchema),
    findReplace: Type.Optional(FindReplaceResponseSchema),
    refreshDataSource: Type.Optional(RefreshDataSourceResponseSchema),
    trimWhitespace: Type.Optional(TrimWhitespaceResponseSchema),
    updateConditionalFormatRule: Type.Optional(UpdateConditionalFormatRuleResponseSchema),
    updateDataSource: Type.Optional(UpdateDataSourceResponseSchema),
    updateDeveloperMetadata: Type.Optional(UpdateDeveloperMetadataResponseSchema),
    updateEmbeddedObjectPosition: Type.Optional(UpdateEmbeddedObjectPositionResponseSchema),
  },
  { ref: 'Response', description: 'A single response from an update.' },
)

export type Response = Static<typeof ResponseSchema>

export const TimeOfDaySchema = Type.Object(
  {
    hours: Type.Optional(
      Type.Integer({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({ description: 'Minutes of hour of day. Must be from 0 to 59.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    ref: 'TimeOfDay',
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export type TimeOfDay = Static<typeof TimeOfDaySchema>

export const DataSourceRefreshDailyScheduleSchema = Type.Object(
  { startTime: Type.Optional(TimeOfDaySchema) },
  {
    ref: 'DataSourceRefreshDailySchedule',
    description: 'A schedule for data to refresh every day in a given time interval.',
  },
)

export type DataSourceRefreshDailySchedule = Static<typeof DataSourceRefreshDailyScheduleSchema>

export const DataSourceRefreshMonthlyScheduleSchema = Type.Object(
  {
    daysOfMonth: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Days of the month to refresh. Only 1-28 are supported, mapping to the 1st to the 28th day. At least one day must be specified.',
      }),
    ),
    startTime: Type.Optional(TimeOfDaySchema),
  },
  {
    ref: 'DataSourceRefreshMonthlySchedule',
    description:
      'A monthly schedule for data to refresh on specific days in the month in a given time interval.',
  },
)

export type DataSourceRefreshMonthlySchedule = Static<typeof DataSourceRefreshMonthlyScheduleSchema>

export const IntervalSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
      }),
    ),
  },
  {
    ref: 'Interval',
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  },
)

export type Interval = Static<typeof IntervalSchema>

export const DataSourceRefreshWeeklyScheduleSchema = Type.Object(
  {
    daysOfWeek: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ]),
        { description: 'Days of the week to refresh. At least one day must be specified.' },
      ),
    ),
    startTime: Type.Optional(TimeOfDaySchema),
  },
  {
    ref: 'DataSourceRefreshWeeklySchedule',
    description: 'A weekly schedule for data to refresh on specific days in a given time interval.',
  },
)

export type DataSourceRefreshWeeklySchedule = Static<typeof DataSourceRefreshWeeklyScheduleSchema>

export const DataSourceRefreshScheduleSchema = Type.Object(
  {
    dailySchedule: Type.Optional(DataSourceRefreshDailyScheduleSchema),
    enabled: Type.Optional(
      Type.Boolean({ description: 'True if the refresh schedule is enabled, or false otherwise.' }),
    ),
    monthlySchedule: Type.Optional(DataSourceRefreshMonthlyScheduleSchema),
    nextRun: Type.Optional(IntervalSchema),
    refreshScope: Type.Optional(
      Type.Union(
        [Type.Literal('DATA_SOURCE_REFRESH_SCOPE_UNSPECIFIED'), Type.Literal('ALL_DATA_SOURCES')],
        { description: 'The scope of the refresh. Must be ALL_DATA_SOURCES.' },
      ),
    ),
    weeklySchedule: Type.Optional(DataSourceRefreshWeeklyScheduleSchema),
  },
  {
    ref: 'DataSourceRefreshSchedule',
    description:
      'Schedule for refreshing the data source. Data sources in the spreadsheet are refreshed within a time interval. You can specify the start time by clicking the Scheduled Refresh button in the Sheets editor, but the interval is fixed at 4 hours. For example, if you specify a start time of 8 AM , the refresh will take place between 8 AM and 12 PM every day.',
  },
)

export type DataSourceRefreshSchedule = Static<typeof DataSourceRefreshScheduleSchema>

export const GridDataSchema = Type.Object(
  {
    columnMetadata: Type.Optional(
      Type.Array(DimensionPropertiesSchema, {
        description:
          'Metadata about the requested columns in the grid, starting with the column in start_column.',
      }),
    ),
    rowData: Type.Optional(
      Type.Array(RowDataSchema, {
        description:
          'The data in the grid, one entry per row, starting with the row in startRow. The values in RowData will correspond to columns starting at start_column.',
      }),
    ),
    rowMetadata: Type.Optional(
      Type.Array(DimensionPropertiesSchema, {
        description:
          'Metadata about the requested rows in the grid, starting with the row in start_row.',
      }),
    ),
    startColumn: Type.Optional(
      Type.Integer({ description: 'The first column this GridData refers to, zero-based.' }),
    ),
    startRow: Type.Optional(
      Type.Integer({ description: 'The first row this GridData refers to, zero-based.' }),
    ),
  },
  { ref: 'GridData', description: 'Data in the grid, as well as metadata about the dimensions.' },
)

export type GridData = Static<typeof GridDataSchema>

export const SheetSchema = Type.Object(
  {
    bandedRanges: Type.Optional(
      Type.Array(BandedRangeSchema, {
        description: 'The banded (alternating colors) ranges on this sheet.',
      }),
    ),
    basicFilter: Type.Optional(BasicFilterSchema),
    charts: Type.Optional(
      Type.Array(EmbeddedChartSchema, {
        description: 'The specifications of every chart on this sheet.',
      }),
    ),
    columnGroups: Type.Optional(
      Type.Array(DimensionGroupSchema, {
        description:
          'All column groups on this sheet, ordered by increasing range start index, then by group depth.',
      }),
    ),
    conditionalFormats: Type.Optional(
      Type.Array(ConditionalFormatRuleSchema, {
        description: 'The conditional format rules in this sheet.',
      }),
    ),
    data: Type.Optional(
      Type.Array(GridDataSchema, {
        description:
          'Data in the grid, if this is a grid sheet. The number of GridData objects returned is dependent on the number of ranges requested on this sheet. For example, if this is representing `Sheet1`, and the spreadsheet was requested with ranges `Sheet1!A1:C10` and `Sheet1!D15:E20`, then the first GridData will have a startRow/startColumn of `0`, while the second one will have `startRow 14` (zero-based row 15), and `startColumn 3` (zero-based column D). For a DATA_SOURCE sheet, you can not request a specific range, the GridData contains all the values.',
      }),
    ),
    developerMetadata: Type.Optional(
      Type.Array(DeveloperMetadataSchema, {
        description: 'The developer metadata associated with a sheet.',
      }),
    ),
    filterViews: Type.Optional(
      Type.Array(FilterViewSchema, { description: 'The filter views in this sheet.' }),
    ),
    merges: Type.Optional(
      Type.Array(GridRangeSchema, { description: 'The ranges that are merged together.' }),
    ),
    properties: Type.Optional(SheetPropertiesSchema),
    protectedRanges: Type.Optional(
      Type.Array(ProtectedRangeSchema, { description: 'The protected ranges in this sheet.' }),
    ),
    rowGroups: Type.Optional(
      Type.Array(DimensionGroupSchema, {
        description:
          'All row groups on this sheet, ordered by increasing range start index, then by group depth.',
      }),
    ),
    slicers: Type.Optional(Type.Array(SlicerSchema, { description: 'The slicers on this sheet.' })),
  },
  { ref: 'Sheet', description: 'A sheet in a spreadsheet.' },
)

export type Sheet = Static<typeof SheetSchema>

export const SpreadsheetSchema = Type.Object(
  {
    dataSourceSchedules: Type.Optional(
      Type.Array(DataSourceRefreshScheduleSchema, {
        description: 'Output only. A list of data source refresh schedules.',
        readOnly: true,
      }),
    ),
    dataSources: Type.Optional(
      Type.Array(DataSourceSchema, {
        description: 'A list of external data sources connected with the spreadsheet.',
      }),
    ),
    developerMetadata: Type.Optional(
      Type.Array(DeveloperMetadataSchema, {
        description: 'The developer metadata associated with a spreadsheet.',
      }),
    ),
    namedRanges: Type.Optional(
      Type.Array(NamedRangeSchema, { description: 'The named ranges defined in a spreadsheet.' }),
    ),
    properties: Type.Optional(SpreadsheetPropertiesSchema),
    sheets: Type.Optional(
      Type.Array(SheetSchema, { description: 'The sheets that are part of a spreadsheet.' }),
    ),
    spreadsheetId: Type.Optional(
      Type.String({ description: 'The ID of the spreadsheet. This field is read-only.' }),
    ),
    spreadsheetUrl: Type.Optional(
      Type.String({ description: 'The url of the spreadsheet. This field is read-only.' }),
    ),
  },
  { ref: 'Spreadsheet', description: 'Resource that represents a spreadsheet.' },
)

export type Spreadsheet = Static<typeof SpreadsheetSchema>

export const BatchUpdateSpreadsheetResponseSchema = Type.Object(
  {
    replies: Type.Optional(
      Type.Array(ResponseSchema, {
        description:
          'The reply of the updates. This maps 1:1 with the updates, although replies to some requests may be empty.',
      }),
    ),
    spreadsheetId: Type.Optional(
      Type.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
    updatedSpreadsheet: Type.Optional(SpreadsheetSchema),
  },
  {
    ref: 'BatchUpdateSpreadsheetResponse',
    description: 'The reply for batch updating a spreadsheet.',
  },
)

export type BatchUpdateSpreadsheetResponse = Static<typeof BatchUpdateSpreadsheetResponseSchema>

export const DataFilterValueRangeSchema = Type.Object(
  {
    dataFilter: Type.Optional(DataFilterSchema),
    majorDimension: Type.Optional(
      Type.Union(
        [Type.Literal('DIMENSION_UNSPECIFIED'), Type.Literal('ROWS'), Type.Literal('COLUMNS')],
        { description: 'The major dimension of the values.' },
      ),
    ),
    values: Type.Optional(
      Type.Array(Type.Array(Type.Any()), {
        description:
          'The data to be written. If the provided values exceed any of the ranges matched by the data filter then the request fails. If the provided values are less than the matched ranges only the specified values are written, existing values in the matched ranges remain unaffected.',
      }),
    ),
  },
  {
    ref: 'DataFilterValueRange',
    description: 'A range of values whose location is specified by a DataFilter.',
  },
)

export type DataFilterValueRange = Static<typeof DataFilterValueRangeSchema>

export const BatchUpdateValuesByDataFilterRequestSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(DataFilterValueRangeSchema, {
        description:
          'The new values to apply to the spreadsheet. If more than one range is matched by the specified DataFilter the specified values are applied to all of those ranges.',
      }),
    ),
    includeValuesInResponse: Type.Optional(
      Type.Boolean({
        description:
          'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
      }),
    ),
    responseDateTimeRenderOption: Type.Optional(
      Type.Union([Type.Literal('SERIAL_NUMBER'), Type.Literal('FORMATTED_STRING')], {
        description:
          'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
      }),
    ),
    responseValueRenderOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('FORMATTED_VALUE'),
          Type.Literal('UNFORMATTED_VALUE'),
          Type.Literal('FORMULA'),
        ],
        {
          description:
            'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
        },
      ),
    ),
    valueInputOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('INPUT_VALUE_OPTION_UNSPECIFIED'),
          Type.Literal('RAW'),
          Type.Literal('USER_ENTERED'),
        ],
        { description: 'How the input data should be interpreted.' },
      ),
    ),
  },
  {
    ref: 'BatchUpdateValuesByDataFilterRequest',
    description: 'The request for updating more than one range of values in a spreadsheet.',
  },
)

export type BatchUpdateValuesByDataFilterRequest = Static<
  typeof BatchUpdateValuesByDataFilterRequestSchema
>

export const UpdateValuesByDataFilterResponseSchema = Type.Object(
  {
    dataFilter: Type.Optional(DataFilterSchema),
    updatedCells: Type.Optional(Type.Integer({ description: 'The number of cells updated.' })),
    updatedColumns: Type.Optional(
      Type.Integer({
        description: 'The number of columns where at least one cell in the column was updated.',
      }),
    ),
    updatedData: Type.Optional(ValueRangeSchema),
    updatedRange: Type.Optional(
      Type.String({
        description:
          'The range (in [A1 notation](/sheets/api/guides/concepts#cell)) that updates were applied to.',
      }),
    ),
    updatedRows: Type.Optional(
      Type.Integer({
        description: 'The number of rows where at least one cell in the row was updated.',
      }),
    ),
  },
  {
    ref: 'UpdateValuesByDataFilterResponse',
    description: 'The response when updating a range of values by a data filter in a spreadsheet.',
  },
)

export type UpdateValuesByDataFilterResponse = Static<typeof UpdateValuesByDataFilterResponseSchema>

export const BatchUpdateValuesByDataFilterResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(UpdateValuesByDataFilterResponseSchema, {
        description: 'The response for each range updated.',
      }),
    ),
    spreadsheetId: Type.Optional(
      Type.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
    totalUpdatedCells: Type.Optional(
      Type.Integer({ description: 'The total number of cells updated.' }),
    ),
    totalUpdatedColumns: Type.Optional(
      Type.Integer({
        description:
          'The total number of columns where at least one cell in the column was updated.',
      }),
    ),
    totalUpdatedRows: Type.Optional(
      Type.Integer({
        description: 'The total number of rows where at least one cell in the row was updated.',
      }),
    ),
    totalUpdatedSheets: Type.Optional(
      Type.Integer({
        description: 'The total number of sheets where at least one cell in the sheet was updated.',
      }),
    ),
  },
  {
    ref: 'BatchUpdateValuesByDataFilterResponse',
    description: 'The response when updating a range of values in a spreadsheet.',
  },
)

export type BatchUpdateValuesByDataFilterResponse = Static<
  typeof BatchUpdateValuesByDataFilterResponseSchema
>

export const BatchUpdateValuesRequestSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(ValueRangeSchema, { description: 'The new values to apply to the spreadsheet.' }),
    ),
    includeValuesInResponse: Type.Optional(
      Type.Boolean({
        description:
          'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
      }),
    ),
    responseDateTimeRenderOption: Type.Optional(
      Type.Union([Type.Literal('SERIAL_NUMBER'), Type.Literal('FORMATTED_STRING')], {
        description:
          'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
      }),
    ),
    responseValueRenderOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('FORMATTED_VALUE'),
          Type.Literal('UNFORMATTED_VALUE'),
          Type.Literal('FORMULA'),
        ],
        {
          description:
            'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
        },
      ),
    ),
    valueInputOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('INPUT_VALUE_OPTION_UNSPECIFIED'),
          Type.Literal('RAW'),
          Type.Literal('USER_ENTERED'),
        ],
        { description: 'How the input data should be interpreted.' },
      ),
    ),
  },
  {
    ref: 'BatchUpdateValuesRequest',
    description: 'The request for updating more than one range of values in a spreadsheet.',
  },
)

export type BatchUpdateValuesRequest = Static<typeof BatchUpdateValuesRequestSchema>

export const BatchUpdateValuesResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(UpdateValuesResponseSchema, {
        description:
          'One UpdateValuesResponse per requested range, in the same order as the requests appeared.',
      }),
    ),
    spreadsheetId: Type.Optional(
      Type.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
    totalUpdatedCells: Type.Optional(
      Type.Integer({ description: 'The total number of cells updated.' }),
    ),
    totalUpdatedColumns: Type.Optional(
      Type.Integer({
        description:
          'The total number of columns where at least one cell in the column was updated.',
      }),
    ),
    totalUpdatedRows: Type.Optional(
      Type.Integer({
        description: 'The total number of rows where at least one cell in the row was updated.',
      }),
    ),
    totalUpdatedSheets: Type.Optional(
      Type.Integer({
        description: 'The total number of sheets where at least one cell in the sheet was updated.',
      }),
    ),
  },
  {
    ref: 'BatchUpdateValuesResponse',
    description: 'The response when updating a range of values in a spreadsheet.',
  },
)

export type BatchUpdateValuesResponse = Static<typeof BatchUpdateValuesResponseSchema>

export const ClearValuesRequestSchema = Type.Object(
  {},
  {
    ref: 'ClearValuesRequest',
    description: 'The request for clearing a range of values in a spreadsheet.',
  },
)

export type ClearValuesRequest = Static<typeof ClearValuesRequestSchema>

export const ClearValuesResponseSchema = Type.Object(
  {
    clearedRange: Type.Optional(
      Type.String({
        description:
          "The range (in A1 notation) that was cleared. (If the request was for an unbounded range or a ranger larger than the bounds of the sheet, this will be the actual range that was cleared, bounded to the sheet's limits.)",
      }),
    ),
    spreadsheetId: Type.Optional(
      Type.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
  },
  {
    ref: 'ClearValuesResponse',
    description: 'The response when clearing a range of values in a spreadsheet.',
  },
)

export type ClearValuesResponse = Static<typeof ClearValuesResponseSchema>

export const CopySheetToAnotherSpreadsheetRequestSchema = Type.Object(
  {
    destinationSpreadsheetId: Type.Optional(
      Type.String({ description: 'The ID of the spreadsheet to copy the sheet to.' }),
    ),
  },
  {
    ref: 'CopySheetToAnotherSpreadsheetRequest',
    description: 'The request to copy a sheet across spreadsheets.',
  },
)

export type CopySheetToAnotherSpreadsheetRequest = Static<
  typeof CopySheetToAnotherSpreadsheetRequestSchema
>

export const GetSpreadsheetByDataFilterRequestSchema = Type.Object(
  {
    dataFilters: Type.Optional(
      Type.Array(DataFilterSchema, {
        description:
          'The DataFilters used to select which ranges to retrieve from the spreadsheet.',
      }),
    ),
    includeGridData: Type.Optional(
      Type.Boolean({
        description:
          'True if grid data should be returned. This parameter is ignored if a field mask was set in the request.',
      }),
    ),
  },
  {
    ref: 'GetSpreadsheetByDataFilterRequest',
    description: 'The request for retrieving a Spreadsheet.',
  },
)

export type GetSpreadsheetByDataFilterRequest = Static<
  typeof GetSpreadsheetByDataFilterRequestSchema
>

export const MatchedDeveloperMetadataSchema = Type.Object(
  {
    dataFilters: Type.Optional(
      Type.Array(DataFilterSchema, {
        description: 'All filters matching the returned developer metadata.',
      }),
    ),
    developerMetadata: Type.Optional(DeveloperMetadataSchema),
  },
  {
    ref: 'MatchedDeveloperMetadata',
    description:
      'A developer metadata entry and the data filters specified in the original request that matched it.',
  },
)

export type MatchedDeveloperMetadata = Static<typeof MatchedDeveloperMetadataSchema>

export const SearchDeveloperMetadataRequestSchema = Type.Object(
  {
    dataFilters: Type.Optional(
      Type.Array(DataFilterSchema, {
        description:
          'The data filters describing the criteria used to determine which DeveloperMetadata entries to return. DeveloperMetadata matching any of the specified filters are included in the response.',
      }),
    ),
  },
  {
    ref: 'SearchDeveloperMetadataRequest',
    description:
      'A request to retrieve all developer metadata matching the set of specified criteria.',
  },
)

export type SearchDeveloperMetadataRequest = Static<typeof SearchDeveloperMetadataRequestSchema>

export const SearchDeveloperMetadataResponseSchema = Type.Object(
  {
    matchedDeveloperMetadata: Type.Optional(
      Type.Array(MatchedDeveloperMetadataSchema, {
        description: 'The metadata matching the criteria of the search request.',
      }),
    ),
  },
  {
    ref: 'SearchDeveloperMetadataResponse',
    description: 'A reply to a developer metadata search request.',
  },
)

export type SearchDeveloperMetadataResponse = Static<typeof SearchDeveloperMetadataResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/drive':
          'See, edit, create, and delete all of your Google Drive files',
        'https://www.googleapis.com/auth/drive.file':
          'See, edit, create, and delete only the specific Google Drive files you use with this app',
        'https://www.googleapis.com/auth/drive.readonly':
          'See and download all your Google Drive files',
        'https://www.googleapis.com/auth/spreadsheets':
          'See, edit, create, and delete all your Google Sheets spreadsheets',
        'https://www.googleapis.com/auth/spreadsheets.readonly':
          'See all your Google Sheets spreadsheets',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/drive':
          'See, edit, create, and delete all of your Google Drive files',
        'https://www.googleapis.com/auth/drive.file':
          'See, edit, create, and delete only the specific Google Drive files you use with this app',
        'https://www.googleapis.com/auth/drive.readonly':
          'See and download all your Google Drive files',
        'https://www.googleapis.com/auth/spreadsheets':
          'See, edit, create, and delete all your Google Sheets spreadsheets',
        'https://www.googleapis.com/auth/spreadsheets.readonly':
          'See all your Google Sheets spreadsheets',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
