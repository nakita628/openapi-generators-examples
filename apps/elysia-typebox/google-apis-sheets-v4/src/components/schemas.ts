import { t } from 'elysia'

export const ColorSchema = t.Object(
  {
    alpha: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
      }),
    ),
    blue: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of blue in the color as a value in the interval [0, 1].',
      }),
    ),
    green: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of green in the color as a value in the interval [0, 1].',
      }),
    ),
    red: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of red in the color as a value in the interval [0, 1].',
      }),
    ),
  },
  {
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  },
)

export const ColorStyleSchema = t.Object(
  {
    rgbColor: t.Optional(ColorSchema),
    themeColor: t.Optional(
      t.UnionEnum(
        [
          'THEME_COLOR_TYPE_UNSPECIFIED',
          'TEXT',
          'BACKGROUND',
          'ACCENT1',
          'ACCENT2',
          'ACCENT3',
          'ACCENT4',
          'ACCENT5',
          'ACCENT6',
          'LINK',
        ],
        { description: 'Theme color.', default: undefined },
      ),
    ),
  },
  { description: 'A color value.' },
)

export const BandingPropertiesSchema = t.Object(
  {
    firstBandColor: t.Optional(ColorSchema),
    firstBandColorStyle: t.Optional(ColorStyleSchema),
    footerColor: t.Optional(ColorSchema),
    footerColorStyle: t.Optional(ColorStyleSchema),
    headerColor: t.Optional(ColorSchema),
    headerColorStyle: t.Optional(ColorStyleSchema),
    secondBandColor: t.Optional(ColorSchema),
    secondBandColorStyle: t.Optional(ColorStyleSchema),
  },
  {
    description:
      'Properties referring a single dimension (either row or column). If both BandedRange.row_properties and BandedRange.column_properties are set, the fill colors are applied to cells according to the following rules: * header_color and footer_color take priority over band colors. * first_band_color takes priority over second_band_color. * row_properties takes priority over column_properties. For example, the first row color takes priority over the first column color, but the first column color takes priority over the second row color. Similarly, the row header takes priority over the column header in the top left cell, but the column header takes priority over the first row color if the row header is not set.',
  },
)

export const GridRangeSchema = t.Object(
  {
    endColumnIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The end column (exclusive) of the range, or not set if unbounded.',
      }),
    ),
    endRowIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The end row (exclusive) of the range, or not set if unbounded.',
      }),
    ),
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The sheet this range is on.',
      }),
    ),
    startColumnIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The start column (inclusive) of the range, or not set if unbounded.',
      }),
    ),
    startRowIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The start row (inclusive) of the range, or not set if unbounded.',
      }),
    ),
  },
  {
    description:
      'A range on a sheet. All indexes are zero-based. Indexes are half open, i.e. the start index is inclusive and the end index is exclusive -- [start_index, end_index). Missing indexes indicate the range is unbounded on that side. For example, if `"Sheet1"` is sheet ID 123456, then: `Sheet1!A1:A1 == sheet_id: 123456, start_row_index: 0, end_row_index: 1, start_column_index: 0, end_column_index: 1` `Sheet1!A3:B4 == sheet_id: 123456, start_row_index: 2, end_row_index: 4, start_column_index: 0, end_column_index: 2` `Sheet1!A:B == sheet_id: 123456, start_column_index: 0, end_column_index: 2` `Sheet1!A5:B == sheet_id: 123456, start_row_index: 4, start_column_index: 0, end_column_index: 2` `Sheet1 == sheet_id: 123456` The start index must always be less than or equal to the end index. If the start index equals the end index, then the range is empty. Empty ranges are typically not meaningful and are usually rendered in the UI as `#REF!`.',
  },
)

export const BandedRangeSchema = t.Object(
  {
    bandedRangeId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the banded range.',
      }),
    ),
    columnProperties: t.Optional(BandingPropertiesSchema),
    range: t.Optional(GridRangeSchema),
    rowProperties: t.Optional(BandingPropertiesSchema),
  },
  { description: 'A banded (alternating colors) range in a sheet.' },
)

export const AddBandingRequestSchema = t.Object(
  { bandedRange: t.Optional(BandedRangeSchema) },
  { description: 'Adds a new banded range to the spreadsheet.' },
)

export const AddBandingResponseSchema = t.Object(
  { bandedRange: t.Optional(BandedRangeSchema) },
  { description: 'The result of adding a banded range.' },
)

export const EmbeddedObjectBorderSchema = t.Object(
  { color: t.Optional(ColorSchema), colorStyle: t.Optional(ColorStyleSchema) },
  { description: 'A border along an embedded object.' },
)

export const GridCoordinateSchema = t.Object(
  {
    columnIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The column index of the coordinate.',
      }),
    ),
    rowIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The row index of the coordinate.',
      }),
    ),
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The sheet this coordinate is on.',
      }),
    ),
  },
  { description: 'A coordinate in a sheet. All indexes are zero-based.' },
)

export const OverlayPositionSchema = t.Object(
  {
    anchorCell: t.Optional(GridCoordinateSchema),
    heightPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The height of the object, in pixels. Defaults to 371.',
      }),
    ),
    offsetXPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The horizontal offset, in pixels, that the object is offset from the anchor cell.',
      }),
    ),
    offsetYPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The vertical offset, in pixels, that the object is offset from the anchor cell.',
      }),
    ),
    widthPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The width of the object, in pixels. Defaults to 600.',
      }),
    ),
  },
  { description: 'The location an object is overlaid on top of a grid.' },
)

export const EmbeddedObjectPositionSchema = t.Object(
  {
    newSheet: t.Optional(
      t.Boolean({
        description:
          'If true, the embedded object is put on a new sheet whose ID is chosen for you. Used only when writing.',
      }),
    ),
    overlayPosition: t.Optional(OverlayPositionSchema),
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The sheet this is on. Set only if the embedded object is on its own sheet. Must be non-negative.',
      }),
    ),
  },
  { description: 'The position of an embedded object such as a chart.' },
)

export const LinkSchema = t.Object(
  { uri: t.Optional(t.String({ description: 'The link identifier.' })) },
  { description: 'An external or local reference.' },
)

export const TextFormatSchema = t.Object(
  {
    bold: t.Optional(t.Boolean({ description: 'True if the text is bold.' })),
    fontFamily: t.Optional(t.String({ description: 'The font family.' })),
    fontSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The size of the font.',
      }),
    ),
    foregroundColor: t.Optional(ColorSchema),
    foregroundColorStyle: t.Optional(ColorStyleSchema),
    italic: t.Optional(t.Boolean({ description: 'True if the text is italicized.' })),
    link: t.Optional(LinkSchema),
    strikethrough: t.Optional(t.Boolean({ description: 'True if the text has a strikethrough.' })),
    underline: t.Optional(t.Boolean({ description: 'True if the text is underlined.' })),
  },
  {
    description:
      "The format of a run of text in a cell. Absent values indicate that the field isn't specified.",
  },
)

export const TextPositionSchema = t.Object(
  {
    horizontalAlignment: t.Optional(
      t.UnionEnum(['HORIZONTAL_ALIGN_UNSPECIFIED', 'LEFT', 'CENTER', 'RIGHT'], {
        description: 'Horizontal alignment setting for the piece of text.',
        default: undefined,
      }),
    ),
  },
  { description: 'Position settings for text.' },
)

export const ChartAxisViewWindowOptionsSchema = t.Object(
  {
    viewWindowMax: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The maximum numeric value to be shown in this view window. If unset, will automatically determine a maximum value that looks good for the data.',
      }),
    ),
    viewWindowMin: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The minimum numeric value to be shown in this view window. If unset, will automatically determine a minimum value that looks good for the data.',
      }),
    ),
    viewWindowMode: t.Optional(
      t.UnionEnum(
        ['DEFAULT_VIEW_WINDOW_MODE', 'VIEW_WINDOW_MODE_UNSUPPORTED', 'EXPLICIT', 'PRETTY'],
        { description: "The view window's mode.", default: undefined },
      ),
    ),
  },
  {
    description:
      'The options that define a "view window" for a chart (such as the visible values in an axis).',
  },
)

export const BasicChartAxisSchema = t.Object(
  {
    format: t.Optional(TextFormatSchema),
    position: t.Optional(
      t.UnionEnum(
        ['BASIC_CHART_AXIS_POSITION_UNSPECIFIED', 'BOTTOM_AXIS', 'LEFT_AXIS', 'RIGHT_AXIS'],
        { description: 'The position of this axis.', default: undefined },
      ),
    ),
    title: t.Optional(
      t.String({
        description:
          'The title of this axis. If set, this overrides any title inferred from headers of the data.',
      }),
    ),
    titleTextPosition: t.Optional(TextPositionSchema),
    viewWindowOptions: t.Optional(ChartAxisViewWindowOptionsSchema),
  },
  {
    description: 'An axis of the chart. A chart may not have more than one axis per axis position.',
  },
)

export const DataSourceColumnReferenceSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description: 'The display name of the column. It should be unique within a data source.',
      }),
    ),
  },
  { description: 'An unique identifier that references a data source column.' },
)

export const ChartDateTimeRuleSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(
        [
          'CHART_DATE_TIME_RULE_TYPE_UNSPECIFIED',
          'SECOND',
          'MINUTE',
          'HOUR',
          'HOUR_MINUTE',
          'HOUR_MINUTE_AMPM',
          'DAY_OF_WEEK',
          'DAY_OF_YEAR',
          'DAY_OF_MONTH',
          'DAY_MONTH',
          'MONTH',
          'QUARTER',
          'YEAR',
          'YEAR_MONTH',
          'YEAR_QUARTER',
          'YEAR_MONTH_DAY',
        ],
        { description: 'The type of date-time grouping to apply.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Allows you to organize the date-time values in a source data column into buckets based on selected parts of their date or time values.',
  },
)

export const ChartHistogramRuleSchema = t.Object(
  {
    intervalSize: t.Optional(
      t.Number({
        format: 'double',
        description: 'The size of the buckets that are created. Must be positive.',
      }),
    ),
    maxValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The maximum value at which items are placed into buckets. Values greater than the maximum are grouped into a single bucket. If omitted, it is determined by the maximum item value.',
      }),
    ),
    minValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The minimum value at which items are placed into buckets. Values that are less than the minimum are grouped into a single bucket. If omitted, it is determined by the minimum item value.',
      }),
    ),
  },
  {
    description:
      'Allows you to organize numeric values in a source data column into buckets of constant size.',
  },
)

export const ChartGroupRuleSchema = t.Object(
  {
    dateTimeRule: t.Optional(ChartDateTimeRuleSchema),
    histogramRule: t.Optional(ChartHistogramRuleSchema),
  },
  {
    description:
      'An optional setting on the ChartData of the domain of a data source chart that defines buckets for the values in the domain rather than breaking out each individual value. For example, when plotting a data source chart, you can specify a histogram rule on the domain (it should only contain numeric values), grouping its values into buckets. Any values of a chart series that fall into the same bucket are aggregated based on the aggregate_type.',
  },
)

export const ChartSourceRangeSchema = t.Object(
  {
    sources: t.Optional(
      t.Array(GridRangeSchema, {
        description:
          'The ranges of data for a series or domain. Exactly one dimension must have a length of 1, and all sources in the list must have the same dimension with length 1. The domain (if it exists) & all series must have the same number of source ranges. If using more than one source range, then the source range at a given offset must be in order and contiguous across the domain and series. For example, these are valid configurations: domain sources: A1:A5 series1 sources: B1:B5 series2 sources: D6:D10 domain sources: A1:A5, C10:C12 series1 sources: B1:B5, D10:D12 series2 sources: C1:C5, E10:E12',
      }),
    ),
  },
  { description: 'Source ranges for a chart.' },
)

export const ChartDataSchema = t.Object(
  {
    aggregateType: t.Optional(
      t.UnionEnum(
        ['CHART_AGGREGATE_TYPE_UNSPECIFIED', 'AVERAGE', 'COUNT', 'MAX', 'MEDIAN', 'MIN', 'SUM'],
        {
          description:
            'The aggregation type for the series of a data source chart. Only supported for data source charts.',
          default: undefined,
        },
      ),
    ),
    columnReference: t.Optional(DataSourceColumnReferenceSchema),
    groupRule: t.Optional(ChartGroupRuleSchema),
    sourceRange: t.Optional(ChartSourceRangeSchema),
  },
  { description: 'The data included in a domain or series.' },
)

export const BasicChartDomainSchema = t.Object(
  {
    domain: t.Optional(ChartDataSchema),
    reversed: t.Optional(
      t.Boolean({
        description: 'True to reverse the order of the domain values (horizontal axis).',
      }),
    ),
  },
  {
    description:
      'The domain of a chart. For example, if charting stock prices over time, this would be the date.',
  },
)

export const DataLabelSchema = t.Object(
  {
    customLabelData: t.Optional(ChartDataSchema),
    placement: t.Optional(
      t.UnionEnum(
        [
          'DATA_LABEL_PLACEMENT_UNSPECIFIED',
          'CENTER',
          'LEFT',
          'RIGHT',
          'ABOVE',
          'BELOW',
          'INSIDE_END',
          'INSIDE_BASE',
          'OUTSIDE_END',
        ],
        {
          description: 'The placement of the data label relative to the labeled data.',
          default: undefined,
        },
      ),
    ),
    textFormat: t.Optional(TextFormatSchema),
    type: t.Optional(
      t.UnionEnum(['DATA_LABEL_TYPE_UNSPECIFIED', 'NONE', 'DATA', 'CUSTOM'], {
        description: 'The type of the data label.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Settings for one set of data labels. Data labels are annotations that appear next to a set of data, such as the points on a line chart, and provide additional information about what the data represents, such as a text representation of the value behind that point on the graph.',
  },
)

export const LineStyleSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(
        [
          'LINE_DASH_TYPE_UNSPECIFIED',
          'INVISIBLE',
          'CUSTOM',
          'SOLID',
          'DOTTED',
          'MEDIUM_DASHED',
          'MEDIUM_DASHED_DOTTED',
          'LONG_DASHED',
          'LONG_DASHED_DOTTED',
        ],
        { description: 'The dash type of the line.', default: undefined },
      ),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The thickness of the line, in px.',
      }),
    ),
  },
  { description: 'Properties that describe the style of a line.' },
)

export const PointStyleSchema = t.Object(
  {
    shape: t.Optional(
      t.UnionEnum(
        [
          'POINT_SHAPE_UNSPECIFIED',
          'CIRCLE',
          'DIAMOND',
          'HEXAGON',
          'PENTAGON',
          'SQUARE',
          'STAR',
          'TRIANGLE',
          'X_MARK',
        ],
        {
          description: 'The point shape. If empty or unspecified, a default shape is used.',
          default: undefined,
        },
      ),
    ),
    size: t.Optional(
      t.Number({
        format: 'double',
        description: 'The point size. If empty, a default size is used.',
      }),
    ),
  },
  { description: 'The style of a point on the chart.' },
)

export const BasicSeriesDataPointStyleOverrideSchema = t.Object(
  {
    color: t.Optional(ColorSchema),
    colorStyle: t.Optional(ColorStyleSchema),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The zero-based index of the series data point.',
      }),
    ),
    pointStyle: t.Optional(PointStyleSchema),
  },
  { description: 'Style override settings for a single series data point.' },
)

export const BasicChartSeriesSchema = t.Object(
  {
    color: t.Optional(ColorSchema),
    colorStyle: t.Optional(ColorStyleSchema),
    dataLabel: t.Optional(DataLabelSchema),
    lineStyle: t.Optional(LineStyleSchema),
    pointStyle: t.Optional(PointStyleSchema),
    series: t.Optional(ChartDataSchema),
    styleOverrides: t.Optional(
      t.Array(BasicSeriesDataPointStyleOverrideSchema, {
        description: 'Style override settings for series data points.',
      }),
    ),
    targetAxis: t.Optional(
      t.UnionEnum(
        ['BASIC_CHART_AXIS_POSITION_UNSPECIFIED', 'BOTTOM_AXIS', 'LEFT_AXIS', 'RIGHT_AXIS'],
        {
          description:
            'The minor axis that will specify the range of values for this series. For example, if charting stocks over time, the "Volume" series may want to be pinned to the right with the prices pinned to the left, because the scale of trading volume is different than the scale of prices. It is an error to specify an axis that isn\'t a valid minor axis for the chart\'s type.',
          default: undefined,
        },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'BASIC_CHART_TYPE_UNSPECIFIED',
          'BAR',
          'LINE',
          'AREA',
          'COLUMN',
          'SCATTER',
          'COMBO',
          'STEPPED_AREA',
        ],
        {
          description:
            'The type of this series. Valid only if the chartType is COMBO. Different types will change the way the series is visualized. Only LINE, AREA, and COLUMN are supported.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'A single series of data in a chart. For example, if charting stock prices over time, multiple series may exist, one for the "Open Price", "High Price", "Low Price" and "Close Price".',
  },
)

export const BasicChartSpecSchema = t.Object(
  {
    axis: t.Optional(t.Array(BasicChartAxisSchema, { description: 'The axis on the chart.' })),
    chartType: t.Optional(
      t.UnionEnum(
        [
          'BASIC_CHART_TYPE_UNSPECIFIED',
          'BAR',
          'LINE',
          'AREA',
          'COLUMN',
          'SCATTER',
          'COMBO',
          'STEPPED_AREA',
        ],
        { description: 'The type of the chart.', default: undefined },
      ),
    ),
    compareMode: t.Optional(
      t.UnionEnum(['BASIC_CHART_COMPARE_MODE_UNSPECIFIED', 'DATUM', 'CATEGORY'], {
        description:
          'The behavior of tooltips and data highlighting when hovering on data and chart area.',
        default: undefined,
      }),
    ),
    domains: t.Optional(
      t.Array(BasicChartDomainSchema, {
        description: 'The domain of data this is charting. Only a single domain is supported.',
      }),
    ),
    headerCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of rows or columns in the data that are "headers". If not set, Google Sheets will guess how many rows are headers based on the data. (Note that BasicChartAxis.title may override the axis title inferred from the header values.)',
      }),
    ),
    interpolateNulls: t.Optional(
      t.Boolean({
        description:
          'If some values in a series are missing, gaps may appear in the chart (e.g, segments of lines in a line chart will be missing). To eliminate these gaps set this to true. Applies to Line, Area, and Combo charts.',
      }),
    ),
    legendPosition: t.Optional(
      t.UnionEnum(
        [
          'BASIC_CHART_LEGEND_POSITION_UNSPECIFIED',
          'BOTTOM_LEGEND',
          'LEFT_LEGEND',
          'RIGHT_LEGEND',
          'TOP_LEGEND',
          'NO_LEGEND',
        ],
        { description: 'The position of the chart legend.', default: undefined },
      ),
    ),
    lineSmoothing: t.Optional(
      t.Boolean({
        description:
          'Gets whether all lines should be rendered smooth or straight by default. Applies to Line charts.',
      }),
    ),
    series: t.Optional(
      t.Array(BasicChartSeriesSchema, { description: 'The data this chart is visualizing.' }),
    ),
    stackedType: t.Optional(
      t.UnionEnum(
        ['BASIC_CHART_STACKED_TYPE_UNSPECIFIED', 'NOT_STACKED', 'STACKED', 'PERCENT_STACKED'],
        {
          description:
            'The stacked type for charts that support vertical stacking. Applies to Area, Bar, Column, Combo, and Stepped Area charts.',
          default: undefined,
        },
      ),
    ),
    threeDimensional: t.Optional(
      t.Boolean({ description: 'True to make the chart 3D. Applies to Bar and Column charts.' }),
    ),
    totalDataLabel: t.Optional(DataLabelSchema),
  },
  {
    description:
      'The specification for a basic chart. See BasicChartType for the list of charts this supports.',
  },
)

export const BubbleChartSpecSchema = t.Object(
  {
    bubbleBorderColor: t.Optional(ColorSchema),
    bubbleBorderColorStyle: t.Optional(ColorStyleSchema),
    bubbleLabels: t.Optional(ChartDataSchema),
    bubbleMaxRadiusSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The max radius size of the bubbles, in pixels. If specified, the field must be a positive value.',
      }),
    ),
    bubbleMinRadiusSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The minimum radius size of the bubbles, in pixels. If specific, the field must be a positive value.',
      }),
    ),
    bubbleOpacity: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The opacity of the bubbles between 0 and 1.0. 0 is fully transparent and 1 is fully opaque.',
      }),
    ),
    bubbleSizes: t.Optional(ChartDataSchema),
    bubbleTextStyle: t.Optional(TextFormatSchema),
    domain: t.Optional(ChartDataSchema),
    groupIds: t.Optional(ChartDataSchema),
    legendPosition: t.Optional(
      t.UnionEnum(
        [
          'BUBBLE_CHART_LEGEND_POSITION_UNSPECIFIED',
          'BOTTOM_LEGEND',
          'LEFT_LEGEND',
          'RIGHT_LEGEND',
          'TOP_LEGEND',
          'NO_LEGEND',
          'INSIDE_LEGEND',
        ],
        { description: 'Where the legend of the chart should be drawn.', default: undefined },
      ),
    ),
    series: t.Optional(ChartDataSchema),
  },
  { description: 'A bubble chart.' },
)

export const CandlestickSeriesSchema = t.Object(
  { data: t.Optional(ChartDataSchema) },
  { description: 'The series of a CandlestickData.' },
)

export const CandlestickDataSchema = t.Object(
  {
    closeSeries: t.Optional(CandlestickSeriesSchema),
    highSeries: t.Optional(CandlestickSeriesSchema),
    lowSeries: t.Optional(CandlestickSeriesSchema),
    openSeries: t.Optional(CandlestickSeriesSchema),
  },
  {
    description:
      'The Candlestick chart data, each containing the low, open, close, and high values for a series.',
  },
)

export const CandlestickDomainSchema = t.Object(
  {
    data: t.Optional(ChartDataSchema),
    reversed: t.Optional(
      t.Boolean({
        description: 'True to reverse the order of the domain values (horizontal axis).',
      }),
    ),
  },
  { description: 'The domain of a CandlestickChart.' },
)

export const CandlestickChartSpecSchema = t.Object(
  {
    data: t.Optional(
      t.Array(CandlestickDataSchema, {
        description: 'The Candlestick chart data. Only one CandlestickData is supported.',
      }),
    ),
    domain: t.Optional(CandlestickDomainSchema),
  },
  { description: 'A candlestick chart.' },
)

export const DataExecutionStatusSchema = t.Object(
  {
    errorCode: t.Optional(
      t.UnionEnum(
        [
          'DATA_EXECUTION_ERROR_CODE_UNSPECIFIED',
          'TIMED_OUT',
          'TOO_MANY_ROWS',
          'TOO_MANY_COLUMNS',
          'TOO_MANY_CELLS',
          'ENGINE',
          'PARAMETER_INVALID',
          'UNSUPPORTED_DATA_TYPE',
          'DUPLICATE_COLUMN_NAMES',
          'INTERRUPTED',
          'CONCURRENT_QUERY',
          'OTHER',
          'TOO_MANY_CHARS_PER_CELL',
          'DATA_NOT_FOUND',
          'PERMISSION_DENIED',
          'MISSING_COLUMN_ALIAS',
          'OBJECT_NOT_FOUND',
          'OBJECT_IN_ERROR_STATE',
          'OBJECT_SPEC_INVALID',
        ],
        { description: 'The error code.', default: undefined },
      ),
    ),
    errorMessage: t.Optional(t.String({ description: 'The error message, which may be empty.' })),
    lastRefreshTime: t.Optional(
      t.String({ description: 'Gets the time the data last successfully refreshed.' }),
    ),
    state: t.Optional(
      t.UnionEnum(
        ['DATA_EXECUTION_STATE_UNSPECIFIED', 'NOT_STARTED', 'RUNNING', 'SUCCEEDED', 'FAILED'],
        { description: 'The state of the data execution.', default: undefined },
      ),
    ),
  },
  {
    description:
      'The data execution status. A data execution is created to sync a data source object with the latest data from a DataSource. It is usually scheduled to run at background, you can check its state to tell if an execution completes There are several scenarios where a data execution is triggered to run: * Adding a data source creates an associated data source sheet as well as a data execution to sync the data from the data source to the sheet. * Updating a data source creates a data execution to refresh the associated data source sheet similarly. * You can send refresh request to explicitly refresh one or multiple data source objects.',
  },
)

export const DataSourceChartPropertiesSchema = t.Object(
  {
    dataExecutionStatus: t.ReadonlyOptional(DataExecutionStatusSchema),
    dataSourceId: t.Optional(
      t.String({ description: 'ID of the data source that the chart is associated with.' }),
    ),
  },
  { description: 'Properties of a data source chart.' },
)

export const ConditionValueSchema = t.Object(
  {
    relativeDate: t.Optional(
      t.UnionEnum(
        [
          'RELATIVE_DATE_UNSPECIFIED',
          'PAST_YEAR',
          'PAST_MONTH',
          'PAST_WEEK',
          'YESTERDAY',
          'TODAY',
          'TOMORROW',
        ],
        {
          description:
            'A relative date (based on the current date). Valid only if the type is DATE_BEFORE, DATE_AFTER, DATE_ON_OR_BEFORE or DATE_ON_OR_AFTER. Relative dates are not supported in data validation. They are supported only in conditional formatting and conditional filters.',
          default: undefined,
        },
      ),
    ),
    userEnteredValue: t.Optional(
      t.String({
        description:
          "A value the condition is based on. The value is parsed as if the user typed into a cell. Formulas are supported (and must begin with an `=` or a '+').",
      }),
    ),
  },
  { description: 'The value of the condition.' },
)

export const BooleanConditionSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(
        [
          'CONDITION_TYPE_UNSPECIFIED',
          'NUMBER_GREATER',
          'NUMBER_GREATER_THAN_EQ',
          'NUMBER_LESS',
          'NUMBER_LESS_THAN_EQ',
          'NUMBER_EQ',
          'NUMBER_NOT_EQ',
          'NUMBER_BETWEEN',
          'NUMBER_NOT_BETWEEN',
          'TEXT_CONTAINS',
          'TEXT_NOT_CONTAINS',
          'TEXT_STARTS_WITH',
          'TEXT_ENDS_WITH',
          'TEXT_EQ',
          'TEXT_IS_EMAIL',
          'TEXT_IS_URL',
          'DATE_EQ',
          'DATE_BEFORE',
          'DATE_AFTER',
          'DATE_ON_OR_BEFORE',
          'DATE_ON_OR_AFTER',
          'DATE_BETWEEN',
          'DATE_NOT_BETWEEN',
          'DATE_IS_VALID',
          'ONE_OF_RANGE',
          'ONE_OF_LIST',
          'BLANK',
          'NOT_BLANK',
          'CUSTOM_FORMULA',
          'BOOLEAN',
          'TEXT_NOT_EQ',
          'DATE_NOT_EQ',
          'FILTER_EXPRESSION',
        ],
        { description: 'The type of condition.', default: undefined },
      ),
    ),
    values: t.Optional(
      t.Array(ConditionValueSchema, {
        description:
          'The values of the condition. The number of supported values depends on the condition type. Some support zero values, others one or two values, and ConditionType.ONE_OF_LIST supports an arbitrary number of values.',
      }),
    ),
  },
  {
    description:
      'A condition that can evaluate to true or false. BooleanConditions are used by conditional formatting, data validation, and the criteria in filters.',
  },
)

export const FilterCriteriaSchema = t.Object(
  {
    condition: t.Optional(BooleanConditionSchema),
    hiddenValues: t.Optional(t.Array(t.String(), { description: 'Values that should be hidden.' })),
    visibleBackgroundColor: t.Optional(ColorSchema),
    visibleBackgroundColorStyle: t.Optional(ColorStyleSchema),
    visibleForegroundColor: t.Optional(ColorSchema),
    visibleForegroundColorStyle: t.Optional(ColorStyleSchema),
  },
  { description: 'Criteria for showing/hiding rows in a filter or filter view.' },
)

export const FilterSpecSchema = t.Object(
  {
    columnIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The zero-based column index.',
      }),
    ),
    dataSourceColumnReference: t.Optional(DataSourceColumnReferenceSchema),
    filterCriteria: t.Optional(FilterCriteriaSchema),
  },
  { description: 'The filter criteria associated with a specific column.' },
)

export const HistogramSeriesSchema = t.Object(
  {
    barColor: t.Optional(ColorSchema),
    barColorStyle: t.Optional(ColorStyleSchema),
    data: t.Optional(ChartDataSchema),
  },
  { description: 'A histogram series containing the series color and data.' },
)

export const HistogramChartSpecSchema = t.Object(
  {
    bucketSize: t.Optional(
      t.Number({
        format: 'double',
        description:
          'By default the bucket size (the range of values stacked in a single column) is chosen automatically, but it may be overridden here. E.g., A bucket size of 1.5 results in buckets from 0 - 1.5, 1.5 - 3.0, etc. Cannot be negative. This field is optional.',
      }),
    ),
    legendPosition: t.Optional(
      t.UnionEnum(
        [
          'HISTOGRAM_CHART_LEGEND_POSITION_UNSPECIFIED',
          'BOTTOM_LEGEND',
          'LEFT_LEGEND',
          'RIGHT_LEGEND',
          'TOP_LEGEND',
          'NO_LEGEND',
          'INSIDE_LEGEND',
        ],
        { description: 'The position of the chart legend.', default: undefined },
      ),
    ),
    outlierPercentile: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The outlier percentile is used to ensure that outliers do not adversely affect the calculation of bucket sizes. For example, setting an outlier percentile of 0.05 indicates that the top and bottom 5% of values when calculating buckets. The values are still included in the chart, they will be added to the first or last buckets instead of their own buckets. Must be between 0.0 and 0.5.',
      }),
    ),
    series: t.Optional(
      t.Array(HistogramSeriesSchema, {
        description:
          'The series for a histogram may be either a single series of values to be bucketed or multiple series, each of the same length, containing the name of the series followed by the values to be bucketed for that series.',
      }),
    ),
    showItemDividers: t.Optional(
      t.Boolean({
        description:
          'Whether horizontal divider lines should be displayed between items in each column.',
      }),
    ),
  },
  {
    description:
      'A histogram chart. A histogram chart groups data items into bins, displaying each bin as a column of stacked items. Histograms are used to display the distribution of a dataset. Each column of items represents a range into which those items fall. The number of bins can be chosen automatically or specified explicitly.',
  },
)

export const OrgChartSpecSchema = t.Object(
  {
    labels: t.Optional(ChartDataSchema),
    nodeColor: t.Optional(ColorSchema),
    nodeColorStyle: t.Optional(ColorStyleSchema),
    nodeSize: t.Optional(
      t.UnionEnum(['ORG_CHART_LABEL_SIZE_UNSPECIFIED', 'SMALL', 'MEDIUM', 'LARGE'], {
        description: 'The size of the org chart nodes.',
        default: undefined,
      }),
    ),
    parentLabels: t.Optional(ChartDataSchema),
    selectedNodeColor: t.Optional(ColorSchema),
    selectedNodeColorStyle: t.Optional(ColorStyleSchema),
    tooltips: t.Optional(ChartDataSchema),
  },
  {
    description:
      'An org chart. Org charts require a unique set of labels in labels and may optionally include parent_labels and tooltips. parent_labels contain, for each node, the label identifying the parent node. tooltips contain, for each node, an optional tooltip. For example, to describe an OrgChart with Alice as the CEO, Bob as the President (reporting to Alice) and Cathy as VP of Sales (also reporting to Alice), have labels contain "Alice", "Bob", "Cathy", parent_labels contain "", "Alice", "Alice" and tooltips contain "CEO", "President", "VP Sales".',
  },
)

export const PieChartSpecSchema = t.Object(
  {
    domain: t.Optional(ChartDataSchema),
    legendPosition: t.Optional(
      t.UnionEnum(
        [
          'PIE_CHART_LEGEND_POSITION_UNSPECIFIED',
          'BOTTOM_LEGEND',
          'LEFT_LEGEND',
          'RIGHT_LEGEND',
          'TOP_LEGEND',
          'NO_LEGEND',
          'LABELED_LEGEND',
        ],
        { description: 'Where the legend of the pie chart should be drawn.', default: undefined },
      ),
    ),
    pieHole: t.Optional(
      t.Number({ format: 'double', description: 'The size of the hole in the pie chart.' }),
    ),
    series: t.Optional(ChartDataSchema),
    threeDimensional: t.Optional(
      t.Boolean({ description: 'True if the pie is three dimensional.' }),
    ),
  },
  { description: 'A pie chart.' },
)

export const BaselineValueFormatSchema = t.Object(
  {
    comparisonType: t.Optional(
      t.UnionEnum(['COMPARISON_TYPE_UNDEFINED', 'ABSOLUTE_DIFFERENCE', 'PERCENTAGE_DIFFERENCE'], {
        description: 'The comparison type of key value with baseline value.',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Description which is appended after the baseline value. This field is optional.',
      }),
    ),
    negativeColor: t.Optional(ColorSchema),
    negativeColorStyle: t.Optional(ColorStyleSchema),
    position: t.Optional(TextPositionSchema),
    positiveColor: t.Optional(ColorSchema),
    positiveColorStyle: t.Optional(ColorStyleSchema),
    textFormat: t.Optional(TextFormatSchema),
  },
  { description: 'Formatting options for baseline value.' },
)

export const ChartCustomNumberFormatOptionsSchema = t.Object(
  {
    prefix: t.Optional(
      t.String({
        description:
          'Custom prefix to be prepended to the chart attribute. This field is optional.',
      }),
    ),
    suffix: t.Optional(
      t.String({
        description: 'Custom suffix to be appended to the chart attribute. This field is optional.',
      }),
    ),
  },
  { description: 'Custom number formatting options for chart attributes.' },
)

export const KeyValueFormatSchema = t.Object(
  { position: t.Optional(TextPositionSchema), textFormat: t.Optional(TextFormatSchema) },
  { description: 'Formatting options for key value.' },
)

export const ScorecardChartSpecSchema = t.Object(
  {
    aggregateType: t.Optional(
      t.UnionEnum(
        ['CHART_AGGREGATE_TYPE_UNSPECIFIED', 'AVERAGE', 'COUNT', 'MAX', 'MEDIAN', 'MIN', 'SUM'],
        {
          description:
            'The aggregation type for key and baseline chart data in scorecard chart. This field is not supported for data source charts. Use the ChartData.aggregateType field of the key_value_data or baseline_value_data instead for data source charts. This field is optional.',
          default: undefined,
        },
      ),
    ),
    baselineValueData: t.Optional(ChartDataSchema),
    baselineValueFormat: t.Optional(BaselineValueFormatSchema),
    customFormatOptions: t.Optional(ChartCustomNumberFormatOptionsSchema),
    keyValueData: t.Optional(ChartDataSchema),
    keyValueFormat: t.Optional(KeyValueFormatSchema),
    numberFormatSource: t.Optional(
      t.UnionEnum(['CHART_NUMBER_FORMAT_SOURCE_UNDEFINED', 'FROM_DATA', 'CUSTOM'], {
        description:
          'The number format source used in the scorecard chart. This field is optional.',
        default: undefined,
      }),
    ),
    scaleFactor: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Value to scale scorecard key and baseline value. For example, a factor of 10 can be used to divide all values in the chart by 10. This field is optional.',
      }),
    ),
  },
  {
    description:
      'A scorecard chart. Scorecard charts are used to highlight key performance indicators, known as KPIs, on the spreadsheet. A scorecard chart can represent things like total sales, average cost, or a top selling item. You can specify a single data value, or aggregate over a range of data. Percentage or absolute difference from a baseline value can be highlighted, like changes over time.',
  },
)

export const SortSpecSchema = t.Object(
  {
    backgroundColor: t.Optional(ColorSchema),
    backgroundColorStyle: t.Optional(ColorStyleSchema),
    dataSourceColumnReference: t.Optional(DataSourceColumnReferenceSchema),
    dimensionIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The dimension the sort should be applied to.',
      }),
    ),
    foregroundColor: t.Optional(ColorSchema),
    foregroundColorStyle: t.Optional(ColorStyleSchema),
    sortOrder: t.Optional(
      t.UnionEnum(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING'], {
        description: 'The order data should be sorted.',
        default: undefined,
      }),
    ),
  },
  { description: 'A sort order associated with a specific column or row.' },
)

export const TreemapChartColorScaleSchema = t.Object(
  {
    maxValueColor: t.Optional(ColorSchema),
    maxValueColorStyle: t.Optional(ColorStyleSchema),
    midValueColor: t.Optional(ColorSchema),
    midValueColorStyle: t.Optional(ColorStyleSchema),
    minValueColor: t.Optional(ColorSchema),
    minValueColorStyle: t.Optional(ColorStyleSchema),
    noDataColor: t.Optional(ColorSchema),
    noDataColorStyle: t.Optional(ColorStyleSchema),
  },
  { description: 'A color scale for a treemap chart.' },
)

export const TreemapChartSpecSchema = t.Object(
  {
    colorData: t.Optional(ChartDataSchema),
    colorScale: t.Optional(TreemapChartColorScaleSchema),
    headerColor: t.Optional(ColorSchema),
    headerColorStyle: t.Optional(ColorStyleSchema),
    hideTooltips: t.Optional(t.Boolean({ description: 'True to hide tooltips.' })),
    hintedLevels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of additional data levels beyond the labeled levels to be shown on the treemap chart. These levels are not interactive and are shown without their labels. Defaults to 0 if not specified.',
      }),
    ),
    labels: t.Optional(ChartDataSchema),
    levels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of data levels to show on the treemap chart. These levels are interactive and are shown with their labels. Defaults to 2 if not specified.',
      }),
    ),
    maxValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The maximum possible data value. Cells with values greater than this will have the same color as cells with this value. If not specified, defaults to the actual maximum value from color_data, or the maximum value from size_data if color_data is not specified.',
      }),
    ),
    minValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The minimum possible data value. Cells with values less than this will have the same color as cells with this value. If not specified, defaults to the actual minimum value from color_data, or the minimum value from size_data if color_data is not specified.',
      }),
    ),
    parentLabels: t.Optional(ChartDataSchema),
    sizeData: t.Optional(ChartDataSchema),
    textFormat: t.Optional(TextFormatSchema),
  },
  { description: 'A Treemap chart.' },
)

export const WaterfallChartDomainSchema = t.Object(
  {
    data: t.Optional(ChartDataSchema),
    reversed: t.Optional(
      t.Boolean({
        description: 'True to reverse the order of the domain values (horizontal axis).',
      }),
    ),
  },
  { description: 'The domain of a waterfall chart.' },
)

export const WaterfallChartCustomSubtotalSchema = t.Object(
  {
    dataIsSubtotal: t.Optional(
      t.Boolean({
        description:
          'True if the data point at subtotal_index is the subtotal. If false, the subtotal will be computed and appear after the data point.',
      }),
    ),
    label: t.Optional(t.String({ description: 'A label for the subtotal column.' })),
    subtotalIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The zero-based index of a data point within the series. If data_is_subtotal is true, the data point at this index is the subtotal. Otherwise, the subtotal appears after the data point with this index. A series can have multiple subtotals at arbitrary indices, but subtotals do not affect the indices of the data points. For example, if a series has three data points, their indices will always be 0, 1, and 2, regardless of how many subtotals exist on the series or what data points they are associated with.',
      }),
    ),
  },
  { description: 'A custom subtotal column for a waterfall chart series.' },
)

export const WaterfallChartColumnStyleSchema = t.Object(
  {
    color: t.Optional(ColorSchema),
    colorStyle: t.Optional(ColorStyleSchema),
    label: t.Optional(t.String({ description: "The label of the column's legend." })),
  },
  { description: 'Styles for a waterfall chart column.' },
)

export const WaterfallChartSeriesSchema = t.Object(
  {
    customSubtotals: t.Optional(
      t.Array(WaterfallChartCustomSubtotalSchema, {
        description:
          'Custom subtotal columns appearing in this series. The order in which subtotals are defined is not significant. Only one subtotal may be defined for each data point.',
      }),
    ),
    data: t.Optional(ChartDataSchema),
    dataLabel: t.Optional(DataLabelSchema),
    hideTrailingSubtotal: t.Optional(
      t.Boolean({
        description:
          'True to hide the subtotal column from the end of the series. By default, a subtotal column will appear at the end of each series. Setting this field to true will hide that subtotal column for this series.',
      }),
    ),
    negativeColumnsStyle: t.Optional(WaterfallChartColumnStyleSchema),
    positiveColumnsStyle: t.Optional(WaterfallChartColumnStyleSchema),
    subtotalColumnsStyle: t.Optional(WaterfallChartColumnStyleSchema),
  },
  { description: 'A single series of data for a waterfall chart.' },
)

export const WaterfallChartSpecSchema = t.Object(
  {
    connectorLineStyle: t.Optional(LineStyleSchema),
    domain: t.Optional(WaterfallChartDomainSchema),
    firstValueIsTotal: t.Optional(
      t.Boolean({ description: 'True to interpret the first value as a total.' }),
    ),
    hideConnectorLines: t.Optional(
      t.Boolean({ description: 'True to hide connector lines between columns.' }),
    ),
    series: t.Optional(
      t.Array(WaterfallChartSeriesSchema, {
        description: 'The data this waterfall chart is visualizing.',
      }),
    ),
    stackedType: t.Optional(
      t.UnionEnum(['WATERFALL_STACKED_TYPE_UNSPECIFIED', 'STACKED', 'SEQUENTIAL'], {
        description: 'The stacked type.',
        default: undefined,
      }),
    ),
    totalDataLabel: t.Optional(DataLabelSchema),
  },
  { description: 'A waterfall chart.' },
)

export const ChartSpecSchema = t.Object(
  {
    altText: t.Optional(
      t.String({
        description:
          'The alternative text that describes the chart. This is often used for accessibility.',
      }),
    ),
    backgroundColor: t.Optional(ColorSchema),
    backgroundColorStyle: t.Optional(ColorStyleSchema),
    basicChart: t.Optional(BasicChartSpecSchema),
    bubbleChart: t.Optional(BubbleChartSpecSchema),
    candlestickChart: t.Optional(CandlestickChartSpecSchema),
    dataSourceChartProperties: t.Optional(DataSourceChartPropertiesSchema),
    filterSpecs: t.Optional(
      t.Array(FilterSpecSchema, {
        description:
          'The filters applied to the source data of the chart. Only supported for data source charts.',
      }),
    ),
    fontName: t.Optional(
      t.String({
        description:
          'The name of the font to use by default for all chart text (e.g. title, axis labels, legend). If a font is specified for a specific part of the chart it will override this font name.',
      }),
    ),
    hiddenDimensionStrategy: t.Optional(
      t.UnionEnum(
        [
          'CHART_HIDDEN_DIMENSION_STRATEGY_UNSPECIFIED',
          'SKIP_HIDDEN_ROWS_AND_COLUMNS',
          'SKIP_HIDDEN_ROWS',
          'SKIP_HIDDEN_COLUMNS',
          'SHOW_ALL',
        ],
        {
          description: 'Determines how the charts will use hidden rows or columns.',
          default: undefined,
        },
      ),
    ),
    histogramChart: t.Optional(HistogramChartSpecSchema),
    maximized: t.Optional(
      t.Boolean({
        description:
          "True to make a chart fill the entire space in which it's rendered with minimum padding. False to use the default padding. (Not applicable to Geo and Org charts.)",
      }),
    ),
    orgChart: t.Optional(OrgChartSpecSchema),
    pieChart: t.Optional(PieChartSpecSchema),
    scorecardChart: t.Optional(ScorecardChartSpecSchema),
    sortSpecs: t.Optional(
      t.Array(SortSpecSchema, {
        description:
          'The order to sort the chart data by. Only a single sort spec is supported. Only supported for data source charts.',
      }),
    ),
    subtitle: t.Optional(t.String({ description: 'The subtitle of the chart.' })),
    subtitleTextFormat: t.Optional(TextFormatSchema),
    subtitleTextPosition: t.Optional(TextPositionSchema),
    title: t.Optional(t.String({ description: 'The title of the chart.' })),
    titleTextFormat: t.Optional(TextFormatSchema),
    titleTextPosition: t.Optional(TextPositionSchema),
    treemapChart: t.Optional(TreemapChartSpecSchema),
    waterfallChart: t.Optional(WaterfallChartSpecSchema),
  },
  { description: 'The specifications of a chart.' },
)

export const EmbeddedChartSchema = t.Object(
  {
    border: t.Optional(EmbeddedObjectBorderSchema),
    chartId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the chart.',
      }),
    ),
    position: t.Optional(EmbeddedObjectPositionSchema),
    spec: t.Optional(ChartSpecSchema),
  },
  { description: 'A chart embedded in a sheet.' },
)

export const AddChartRequestSchema = t.Object(
  { chart: t.Optional(EmbeddedChartSchema) },
  { description: 'Adds a chart to a sheet in the spreadsheet.' },
)

export const AddChartResponseSchema = t.Object(
  { chart: t.Optional(EmbeddedChartSchema) },
  { description: 'The result of adding a chart to a spreadsheet.' },
)

export const BorderSchema = t.Object(
  {
    color: t.Optional(ColorSchema),
    colorStyle: t.Optional(ColorStyleSchema),
    style: t.Optional(
      t.UnionEnum(
        [
          'STYLE_UNSPECIFIED',
          'DOTTED',
          'DASHED',
          'SOLID',
          'SOLID_MEDIUM',
          'SOLID_THICK',
          'NONE',
          'DOUBLE',
        ],
        { description: 'The style of the border.', default: undefined },
      ),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The width of the border, in pixels. Deprecated; the width is determined by the "style" field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'A border along a cell.' },
)

export const BordersSchema = t.Object(
  {
    bottom: t.Optional(BorderSchema),
    left: t.Optional(BorderSchema),
    right: t.Optional(BorderSchema),
    top: t.Optional(BorderSchema),
  },
  { description: 'The borders of the cell.' },
)

export const NumberFormatSchema = t.Object(
  {
    pattern: t.Optional(
      t.String({
        description:
          "Pattern string used for formatting. If not set, a default pattern based on the user's locale will be used if necessary for the given type. See the [Date and Number Formats guide](/sheets/api/guides/formats) for more information about the supported patterns.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'NUMBER_FORMAT_TYPE_UNSPECIFIED',
          'TEXT',
          'NUMBER',
          'PERCENT',
          'CURRENCY',
          'DATE',
          'TIME',
          'DATE_TIME',
          'SCIENTIFIC',
        ],
        {
          description: 'The type of the number format. When writing, this field must be set.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'The number format of a cell.' },
)

export const PaddingSchema = t.Object(
  {
    bottom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The bottom padding of the cell.',
      }),
    ),
    left: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The left padding of the cell.',
      }),
    ),
    right: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The right padding of the cell.',
      }),
    ),
    top: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The top padding of the cell.',
      }),
    ),
  },
  {
    description:
      'The amount of padding around the cell, in pixels. When updating padding, every field must be specified.',
  },
)

export const TextRotationSchema = t.Object(
  {
    angle: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The angle between the standard orientation and the desired orientation. Measured in degrees. Valid values are between -90 and 90. Positive angles are angled upwards, negative are angled downwards. Note: For LTR text direction positive angles are in the counterclockwise direction, whereas for RTL they are in the clockwise direction',
      }),
    ),
    vertical: t.Optional(
      t.Boolean({
        description:
          'If true, text reads top to bottom, but the orientation of individual characters is unchanged. For example: | V | | e | | r | | t | | i | | c | | a | | l |',
      }),
    ),
  },
  { description: 'The rotation applied to text in a cell.' },
)

export const CellFormatSchema = t.Object(
  {
    backgroundColor: t.Optional(ColorSchema),
    backgroundColorStyle: t.Optional(ColorStyleSchema),
    borders: t.Optional(BordersSchema),
    horizontalAlignment: t.Optional(
      t.UnionEnum(['HORIZONTAL_ALIGN_UNSPECIFIED', 'LEFT', 'CENTER', 'RIGHT'], {
        description: 'The horizontal alignment of the value in the cell.',
        default: undefined,
      }),
    ),
    hyperlinkDisplayType: t.Optional(
      t.UnionEnum(['HYPERLINK_DISPLAY_TYPE_UNSPECIFIED', 'LINKED', 'PLAIN_TEXT'], {
        description: 'If one exists, how a hyperlink should be displayed in the cell.',
        default: undefined,
      }),
    ),
    numberFormat: t.Optional(NumberFormatSchema),
    padding: t.Optional(PaddingSchema),
    textDirection: t.Optional(
      t.UnionEnum(['TEXT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT'], {
        description: 'The direction of the text in the cell.',
        default: undefined,
      }),
    ),
    textFormat: t.Optional(TextFormatSchema),
    textRotation: t.Optional(TextRotationSchema),
    verticalAlignment: t.Optional(
      t.UnionEnum(['VERTICAL_ALIGN_UNSPECIFIED', 'TOP', 'MIDDLE', 'BOTTOM'], {
        description: 'The vertical alignment of the value in the cell.',
        default: undefined,
      }),
    ),
    wrapStrategy: t.Optional(
      t.UnionEnum(['WRAP_STRATEGY_UNSPECIFIED', 'OVERFLOW_CELL', 'LEGACY_WRAP', 'CLIP', 'WRAP'], {
        description: 'The wrap strategy for the value in the cell.',
        default: undefined,
      }),
    ),
  },
  { description: 'The format of a cell.' },
)

export const BooleanRuleSchema = t.Object(
  { condition: t.Optional(BooleanConditionSchema), format: t.Optional(CellFormatSchema) },
  { description: 'A rule that may or may not match, depending on the condition.' },
)

export const InterpolationPointSchema = t.Object(
  {
    color: t.Optional(ColorSchema),
    colorStyle: t.Optional(ColorStyleSchema),
    type: t.Optional(
      t.UnionEnum(
        ['INTERPOLATION_POINT_TYPE_UNSPECIFIED', 'MIN', 'MAX', 'NUMBER', 'PERCENT', 'PERCENTILE'],
        { description: 'How the value should be interpreted.', default: undefined },
      ),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value this interpolation point uses. May be a formula. Unused if type is MIN or MAX.',
      }),
    ),
  },
  {
    description:
      'A single interpolation point on a gradient conditional format. These pin the gradient color scale according to the color, type and value chosen.',
  },
)

export const GradientRuleSchema = t.Object(
  {
    maxpoint: t.Optional(InterpolationPointSchema),
    midpoint: t.Optional(InterpolationPointSchema),
    minpoint: t.Optional(InterpolationPointSchema),
  },
  {
    description:
      'A rule that applies a gradient color scale format, based on the interpolation points listed. The format of a cell will vary based on its contents as compared to the values of the interpolation points.',
  },
)

export const ConditionalFormatRuleSchema = t.Object(
  {
    booleanRule: t.Optional(BooleanRuleSchema),
    gradientRule: t.Optional(GradientRuleSchema),
    ranges: t.Optional(
      t.Array(GridRangeSchema, {
        description:
          'The ranges that are formatted if the condition is true. All the ranges must be on the same grid.',
      }),
    ),
  },
  { description: 'A rule describing a conditional format.' },
)

export const AddConditionalFormatRuleRequestSchema = t.Object(
  {
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The zero-based index where the rule should be inserted.',
      }),
    ),
    rule: t.Optional(ConditionalFormatRuleSchema),
  },
  {
    description:
      "Adds a new conditional format rule at the given index. All subsequent rules' indexes are incremented.",
  },
)

export const DataSourceColumnSchema = t.Object(
  {
    formula: t.Optional(t.String({ description: 'The formula of the calculated column.' })),
    reference: t.Optional(DataSourceColumnReferenceSchema),
  },
  { description: 'A column in a data source.' },
)

export const BigQueryQuerySpecSchema = t.Object(
  { rawQuery: t.Optional(t.String({ description: 'The raw query string.' })) },
  { description: 'Specifies a custom BigQuery query.' },
)

export const BigQueryTableSpecSchema = t.Object(
  {
    datasetId: t.Optional(t.String({ description: 'The BigQuery dataset id.' })),
    tableId: t.Optional(t.String({ description: 'The BigQuery table id.' })),
    tableProjectId: t.Optional(
      t.String({
        description:
          'The ID of a BigQuery project the table belongs to. If not specified, the project_id is assumed.',
      }),
    ),
  },
  {
    description:
      'Specifies a BigQuery table definition. Only [native tables](https://cloud.google.com/bigquery/docs/tables-intro) are allowed.',
  },
)

export const BigQueryDataSourceSpecSchema = t.Object(
  {
    projectId: t.Optional(
      t.String({
        description:
          'The ID of a BigQuery enabled Google Cloud project with a billing account attached. For any queries executed against the data source, the project is charged.',
      }),
    ),
    querySpec: t.Optional(BigQueryQuerySpecSchema),
    tableSpec: t.Optional(BigQueryTableSpecSchema),
  },
  { description: "The specification of a BigQuery data source that's connected to a sheet." },
)

export const DataSourceParameterSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Named parameter. Must be a legitimate identifier for the DataSource that supports it. For example, [BigQuery identifier](https://cloud.google.com/bigquery/docs/reference/standard-sql/lexical#identifiers).',
      }),
    ),
    namedRangeId: t.Optional(
      t.String({ description: 'ID of a NamedRange. Its size must be 1x1.' }),
    ),
    range: t.Optional(GridRangeSchema),
  },
  {
    description:
      "A parameter in a data source's query. The parameter allows the user to pass in values from the spreadsheet into a query.",
  },
)

export const DataSourceSpecSchema = t.Object(
  {
    bigQuery: t.Optional(BigQueryDataSourceSpecSchema),
    parameters: t.Optional(
      t.Array(DataSourceParameterSchema, {
        description: 'The parameters of the data source, used when querying the data source.',
      }),
    ),
  },
  {
    description:
      'This specifies the details of the data source. For example, for BigQuery, this specifies information about the BigQuery source.',
  },
)

export const DataSourceSchema = t.Object(
  {
    calculatedColumns: t.Optional(
      t.Array(DataSourceColumnSchema, {
        description: 'All calculated columns in the data source.',
      }),
    ),
    dataSourceId: t.Optional(
      t.String({
        description:
          'The spreadsheet-scoped unique ID that identifies the data source. Example: 1080547365.',
      }),
    ),
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The ID of the Sheet connected with the data source. The field cannot be changed once set. When creating a data source, an associated DATA_SOURCE sheet is also created, if the field is not specified, the ID of the created sheet will be randomly generated.',
      }),
    ),
    spec: t.Optional(DataSourceSpecSchema),
  },
  { description: 'Information about an external data source in the spreadsheet.' },
)

export const AddDataSourceRequestSchema = t.Object(
  { dataSource: t.Optional(DataSourceSchema) },
  {
    description:
      'Adds a data source. After the data source is added successfully, an associated DATA_SOURCE sheet is created and an execution is triggered to refresh the sheet to read data from the data source. The request requires an additional `bigquery.readonly` OAuth scope.',
  },
)

export const AddDataSourceResponseSchema = t.Object(
  {
    dataExecutionStatus: t.Optional(DataExecutionStatusSchema),
    dataSource: t.Optional(DataSourceSchema),
  },
  { description: 'The result of adding a data source.' },
)

export const DimensionRangeSchema = t.Object(
  {
    dimension: t.Optional(
      t.UnionEnum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'], {
        description: 'The dimension of the span.',
        default: undefined,
      }),
    ),
    endIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The end (exclusive) of the span, or not set if unbounded.',
      }),
    ),
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The sheet this span is on.',
      }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The start (inclusive) of the span, or not set if unbounded.',
      }),
    ),
  },
  {
    description:
      'A range along a single dimension on a sheet. All indexes are zero-based. Indexes are half open: the start index is inclusive and the end index is exclusive. Missing indexes indicate the range is unbounded on that side.',
  },
)

export const AddDimensionGroupRequestSchema = t.Object(
  { range: t.Optional(DimensionRangeSchema) },
  {
    description:
      "Creates a group over the specified range. If the requested range is a superset of the range of an existing group G, then the depth of G is incremented and this new group G' has the depth of that group. For example, a group [C:D, depth 1] + [B:E] results in groups [B:E, depth 1] and [C:D, depth 2]. If the requested range is a subset of the range of an existing group G, then the depth of the new group G' becomes one greater than the depth of G. For example, a group [B:E, depth 1] + [C:D] results in groups [B:E, depth 1] and [C:D, depth 2]. If the requested range starts before and ends within, or starts within and ends after, the range of an existing group G, then the range of the existing group G becomes the union of the ranges, and the new group G' has depth one greater than the depth of G and range as the intersection of the ranges. For example, a group [B:D, depth 1] + [C:E] results in groups [B:E, depth 1] and [C:D, depth 2].",
  },
)

export const DimensionGroupSchema = t.Object(
  {
    collapsed: t.Optional(
      t.Boolean({
        description:
          "This field is true if this group is collapsed. A collapsed group remains collapsed if an overlapping group at a shallower depth is expanded. A true value does not imply that all dimensions within the group are hidden, since a dimension's visibility can change independently from this group property. However, when this property is updated, all dimensions within it are set to hidden if this field is true, or set to visible if this field is false.",
      }),
    ),
    depth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The depth of the group, representing how many groups have a range that wholly contains the range of this group.',
      }),
    ),
    range: t.Optional(DimensionRangeSchema),
  },
  {
    description:
      'A group over an interval of rows or columns on a sheet, which can contain or be contained within other groups. A group can be collapsed or expanded as a unit on the sheet.',
  },
)

export const AddDimensionGroupResponseSchema = t.Object(
  {
    dimensionGroups: t.Optional(
      t.Array(DimensionGroupSchema, {
        description: 'All groups of a dimension after adding a group to that dimension.',
      }),
    ),
  },
  { description: 'The result of adding a group.' },
)

export const FilterViewSchema = t.Object(
  {
    criteria: t.Optional(
      t.Record(t.String(), FilterCriteriaSchema, {
        description:
          "The criteria for showing/hiding values per column. The map's key is the column index, and the value is the criteria for that column. This field is deprecated in favor of filter_specs.",
        deprecated: true,
      }),
    ),
    filterSpecs: t.Optional(
      t.Array(FilterSpecSchema, {
        description:
          'The filter criteria for showing/hiding values per column. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
      }),
    ),
    filterViewId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the filter view.',
      }),
    ),
    namedRangeId: t.Optional(
      t.String({
        description:
          'The named range this filter view is backed by, if any. When writing, only one of range or named_range_id may be set.',
      }),
    ),
    range: t.Optional(GridRangeSchema),
    sortSpecs: t.Optional(
      t.Array(SortSpecSchema, {
        description:
          'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
      }),
    ),
    title: t.Optional(t.String({ description: 'The name of the filter view.' })),
  },
  { description: 'A filter view.' },
)

export const AddFilterViewRequestSchema = t.Object(
  { filter: t.Optional(FilterViewSchema) },
  { description: 'Adds a filter view.' },
)

export const AddFilterViewResponseSchema = t.Object(
  { filter: t.Optional(FilterViewSchema) },
  { description: 'The result of adding a filter view.' },
)

export const NamedRangeSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the named range.' })),
    namedRangeId: t.Optional(t.String({ description: 'The ID of the named range.' })),
    range: t.Optional(GridRangeSchema),
  },
  { description: 'A named range.' },
)

export const AddNamedRangeRequestSchema = t.Object(
  { namedRange: t.Optional(NamedRangeSchema) },
  { description: 'Adds a named range to the spreadsheet.' },
)

export const AddNamedRangeResponseSchema = t.Object(
  { namedRange: t.Optional(NamedRangeSchema) },
  { description: 'The result of adding a named range.' },
)

export const EditorsSchema = t.Object(
  {
    domainUsersCanEdit: t.Optional(
      t.Boolean({
        description:
          "True if anyone in the document's domain has edit access to the protected range. Domain protection is only supported on documents within a domain.",
      }),
    ),
    groups: t.Optional(
      t.Array(t.String(), {
        description: 'The email addresses of groups with edit access to the protected range.',
      }),
    ),
    users: t.Optional(
      t.Array(t.String(), {
        description: 'The email addresses of users with edit access to the protected range.',
      }),
    ),
  },
  { description: 'The editors of a protected range.' },
)

export const ProtectedRangeSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of this protected range.' })),
    editors: t.Optional(EditorsSchema),
    namedRangeId: t.Optional(
      t.String({
        description:
          'The named range this protected range is backed by, if any. When writing, only one of range or named_range_id may be set.',
      }),
    ),
    protectedRangeId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the protected range. This field is read-only.',
      }),
    ),
    range: t.Optional(GridRangeSchema),
    requestingUserCanEdit: t.Optional(
      t.Boolean({
        description:
          'True if the user who requested this protected range can edit the protected area. This field is read-only.',
      }),
    ),
    unprotectedRanges: t.Optional(
      t.Array(GridRangeSchema, {
        description:
          'The list of unprotected ranges within a protected sheet. Unprotected ranges are only supported on protected sheets.',
      }),
    ),
    warningOnly: t.Optional(
      t.Boolean({
        description:
          'True if this protected range will show a warning when editing. Warning-based protection means that every user can edit data in the protected range, except editing will prompt a warning asking the user to confirm the edit. When writing: if this field is true, then editors are ignored. Additionally, if this field is changed from true to false and the `editors` field is not set (nor included in the field mask), then the editors will be set to all the editors in the document.',
      }),
    ),
  },
  { description: 'A protected range.' },
)

export const AddProtectedRangeRequestSchema = t.Object(
  { protectedRange: t.Optional(ProtectedRangeSchema) },
  { description: 'Adds a new protected range.' },
)

export const AddProtectedRangeResponseSchema = t.Object(
  { protectedRange: t.Optional(ProtectedRangeSchema) },
  { description: 'The result of adding a new protected range.' },
)

export const DataSourceSheetPropertiesSchema = t.Object(
  {
    columns: t.Optional(
      t.Array(DataSourceColumnSchema, {
        description: 'The columns displayed on the sheet, corresponding to the values in RowData.',
      }),
    ),
    dataExecutionStatus: t.Optional(DataExecutionStatusSchema),
    dataSourceId: t.Optional(
      t.String({ description: 'ID of the DataSource the sheet is connected to.' }),
    ),
  },
  { description: 'Additional properties of a DATA_SOURCE sheet.' },
)

export const GridPropertiesSchema = t.Object(
  {
    columnCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of columns in the grid.',
      }),
    ),
    columnGroupControlAfter: t.Optional(
      t.Boolean({
        description: 'True if the column grouping control toggle is shown after the group.',
      }),
    ),
    frozenColumnCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of columns that are frozen in the grid.',
      }),
    ),
    frozenRowCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of rows that are frozen in the grid.',
      }),
    ),
    hideGridlines: t.Optional(
      t.Boolean({ description: "True if the grid isn't showing gridlines in the UI." }),
    ),
    rowCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of rows in the grid.',
      }),
    ),
    rowGroupControlAfter: t.Optional(
      t.Boolean({
        description: 'True if the row grouping control toggle is shown after the group.',
      }),
    ),
  },
  { description: 'Properties of a grid.' },
)

export const SheetPropertiesSchema = t.Object(
  {
    dataSourceSheetProperties: t.ReadonlyOptional(DataSourceSheetPropertiesSchema),
    gridProperties: t.Optional(GridPropertiesSchema),
    hidden: t.Optional(
      t.Boolean({ description: "True if the sheet is hidden in the UI, false if it's visible." }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index of the sheet within the spreadsheet. When adding or updating sheet properties, if this field is excluded then the sheet is added or moved to the end of the sheet list. When updating sheet indices or inserting sheets, movement is considered in "before the move" indexes. For example, if there were three sheets (S1, S2, S3) in order to move S1 ahead of S2 the index would have to be set to 2. A sheet index update request is ignored if the requested index is identical to the sheets current index or if the requested new index is equal to the current sheet index + 1.',
      }),
    ),
    rightToLeft: t.Optional(
      t.Boolean({ description: 'True if the sheet is an RTL sheet instead of an LTR sheet.' }),
    ),
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The ID of the sheet. Must be non-negative. This field cannot be changed once set.',
      }),
    ),
    sheetType: t.Optional(
      t.UnionEnum(['SHEET_TYPE_UNSPECIFIED', 'GRID', 'OBJECT', 'DATA_SOURCE'], {
        description: 'The type of sheet. Defaults to GRID. This field cannot be changed once set.',
        default: undefined,
      }),
    ),
    tabColor: t.Optional(ColorSchema),
    tabColorStyle: t.Optional(ColorStyleSchema),
    title: t.Optional(t.String({ description: 'The name of the sheet.' })),
  },
  { description: 'Properties of a sheet.' },
)

export const AddSheetRequestSchema = t.Object(
  { properties: t.Optional(SheetPropertiesSchema) },
  {
    description:
      "Adds a new sheet. When a sheet is added at a given index, all subsequent sheets' indexes are incremented. To add an object sheet, use AddChartRequest instead and specify EmbeddedObjectPosition.sheetId or EmbeddedObjectPosition.newSheet.",
  },
)

export const AddSheetResponseSchema = t.Object(
  { properties: t.Optional(SheetPropertiesSchema) },
  { description: 'The result of adding a sheet.' },
)

export const SlicerSpecSchema = t.Object(
  {
    applyToPivotTables: t.Optional(
      t.Boolean({
        description:
          'True if the filter should apply to pivot tables. If not set, default to `True`.',
      }),
    ),
    backgroundColor: t.Optional(ColorSchema),
    backgroundColorStyle: t.Optional(ColorStyleSchema),
    columnIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The zero-based column index in the data table on which the filter is applied to.',
      }),
    ),
    dataRange: t.Optional(GridRangeSchema),
    filterCriteria: t.Optional(FilterCriteriaSchema),
    horizontalAlignment: t.Optional(
      t.UnionEnum(['HORIZONTAL_ALIGN_UNSPECIFIED', 'LEFT', 'CENTER', 'RIGHT'], {
        description:
          'The horizontal alignment of title in the slicer. If unspecified, defaults to `LEFT`',
        default: undefined,
      }),
    ),
    textFormat: t.Optional(TextFormatSchema),
    title: t.Optional(t.String({ description: 'The title of the slicer.' })),
  },
  { description: 'The specifications of a slicer.' },
)

export const SlicerSchema = t.Object(
  {
    position: t.Optional(EmbeddedObjectPositionSchema),
    slicerId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the slicer.',
      }),
    ),
    spec: t.Optional(SlicerSpecSchema),
  },
  { description: 'A slicer in a sheet.' },
)

export const AddSlicerRequestSchema = t.Object(
  { slicer: t.Optional(SlicerSchema) },
  { description: 'Adds a slicer to a sheet in the spreadsheet.' },
)

export const AddSlicerResponseSchema = t.Object(
  { slicer: t.Optional(SlicerSchema) },
  { description: 'The result of adding a slicer to a spreadsheet.' },
)

export const DataSourceFormulaSchema = t.Object(
  {
    dataExecutionStatus: t.ReadonlyOptional(DataExecutionStatusSchema),
    dataSourceId: t.Optional(
      t.String({ description: 'The ID of the data source the formula is associated with.' }),
    ),
  },
  { description: 'A data source formula.' },
)

export const DataSourceTableSchema = t.Object(
  {
    columnSelectionType: t.Optional(
      t.UnionEnum(['DATA_SOURCE_TABLE_COLUMN_SELECTION_TYPE_UNSPECIFIED', 'SELECTED', 'SYNC_ALL'], {
        description: 'The type to select columns for the data source table. Defaults to SELECTED.',
        default: undefined,
      }),
    ),
    columns: t.Optional(
      t.Array(DataSourceColumnReferenceSchema, {
        description:
          'Columns selected for the data source table. The column_selection_type must be SELECTED.',
      }),
    ),
    dataExecutionStatus: t.ReadonlyOptional(DataExecutionStatusSchema),
    dataSourceId: t.Optional(
      t.String({
        description: 'The ID of the data source the data source table is associated with.',
      }),
    ),
    filterSpecs: t.Optional(
      t.Array(FilterSpecSchema, { description: 'Filter specifications in the data source table.' }),
    ),
    rowLimit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The limit of rows to return. If not set, a default limit is applied. Please refer to the Sheets editor for the default and max limit.',
      }),
    ),
    sortSpecs: t.Optional(
      t.Array(SortSpecSchema, {
        description:
          'Sort specifications in the data source table. The result of the data source table is sorted based on the sort specifications in order.',
      }),
    ),
  },
  {
    description:
      'A data source table, which allows the user to import a static table of data from the DataSource into Sheets. This is also known as "Extract" in the Sheets editor.',
  },
)

export const DataValidationRuleSchema = t.Object(
  {
    condition: t.Optional(BooleanConditionSchema),
    inputMessage: t.Optional(
      t.String({ description: 'A message to show the user when adding data to the cell.' }),
    ),
    showCustomUi: t.Optional(
      t.Boolean({
        description:
          'True if the UI should be customized based on the kind of condition. If true, "List" conditions will show a dropdown.',
      }),
    ),
    strict: t.Optional(t.Boolean({ description: 'True if invalid data should be rejected.' })),
  },
  { description: 'A data validation rule.' },
)

export const ErrorValueSchema = t.Object(
  {
    message: t.Optional(
      t.String({
        description:
          "A message with more information about the error (in the spreadsheet's locale).",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'ERROR_TYPE_UNSPECIFIED',
          'ERROR',
          'NULL_VALUE',
          'DIVIDE_BY_ZERO',
          'VALUE',
          'REF',
          'NAME',
          'NUM',
          'N_A',
          'LOADING',
        ],
        { description: 'The type of error.', default: undefined },
      ),
    ),
  },
  { description: 'An error in a cell.' },
)

export const ExtendedValueSchema = t.Object(
  {
    boolValue: t.Optional(t.Boolean({ description: 'Represents a boolean value.' })),
    errorValue: t.Optional(ErrorValueSchema),
    formulaValue: t.Optional(t.String({ description: 'Represents a formula.' })),
    numberValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Represents a double value. Note: Dates, Times and DateTimes are represented as doubles in SERIAL_NUMBER format.',
      }),
    ),
    stringValue: t.Optional(
      t.String({
        description:
          'Represents a string value. Leading single quotes are not included. For example, if the user typed `\'123` into the UI, this would be represented as a `stringValue` of `"123"`.',
      }),
    ),
  },
  { description: 'The kinds of value that a cell in a spreadsheet can have.' },
)

export const PivotGroupLimitSchema = t.Object(
  {
    applyOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The order in which the group limit is applied to the pivot table. Pivot group limits are applied from lower to higher order number. Order numbers are normalized to consecutive integers from 0. For write request, to fully customize the applying orders, all pivot group limits should have this field set with an unique number. Otherwise, the order is determined by the index in the PivotTable.rows list and then the PivotTable.columns list.',
      }),
    ),
    countLimit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The count limit.',
      }),
    ),
  },
  { description: 'The count limit on rows or columns in the pivot group.' },
)

export const DateTimeRuleSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(
        [
          'DATE_TIME_RULE_TYPE_UNSPECIFIED',
          'SECOND',
          'MINUTE',
          'HOUR',
          'HOUR_MINUTE',
          'HOUR_MINUTE_AMPM',
          'DAY_OF_WEEK',
          'DAY_OF_YEAR',
          'DAY_OF_MONTH',
          'DAY_MONTH',
          'MONTH',
          'QUARTER',
          'YEAR',
          'YEAR_MONTH',
          'YEAR_QUARTER',
          'YEAR_MONTH_DAY',
        ],
        { description: 'The type of date-time grouping to apply.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Allows you to organize the date-time values in a source data column into buckets based on selected parts of their date or time values. For example, consider a pivot table showing sales transactions by date: +----------+--------------+ | Date | SUM of Sales | +----------+--------------+ | 1/1/2017 | $621.14 | | 2/3/2017 | $708.84 | | 5/8/2017 | $326.84 | ... +----------+--------------+ Applying a date-time group rule with a DateTimeRuleType of YEAR_MONTH results in the following pivot table. +--------------+--------------+ | Grouped Date | SUM of Sales | +--------------+--------------+ | 2017-Jan | $53,731.78 | | 2017-Feb | $83,475.32 | | 2017-Mar | $94,385.05 | ... +--------------+--------------+',
  },
)

export const HistogramRuleSchema = t.Object(
  {
    end: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The maximum value at which items are placed into buckets of constant size. Values above end are lumped into a single bucket. This field is optional.',
      }),
    ),
    interval: t.Optional(
      t.Number({
        format: 'double',
        description: 'The size of the buckets that are created. Must be positive.',
      }),
    ),
    start: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The minimum value at which items are placed into buckets of constant size. Values below start are lumped into a single bucket. This field is optional.',
      }),
    ),
  },
  {
    description:
      'Allows you to organize the numeric values in a source data column into buckets of a constant size. All values from HistogramRule.start to HistogramRule.end are placed into groups of size HistogramRule.interval. In addition, all values below HistogramRule.start are placed in one group, and all values above HistogramRule.end are placed in another. Only HistogramRule.interval is required, though if HistogramRule.start and HistogramRule.end are both provided, HistogramRule.start must be less than HistogramRule.end. For example, a pivot table showing average purchase amount by age that has 50+ rows: +-----+-------------------+ | Age | AVERAGE of Amount | +-----+-------------------+ | 16 | $27.13 | | 17 | $5.24 | | 18 | $20.15 | ... +-----+-------------------+ could be turned into a pivot table that looks like the one below by applying a histogram group rule with a HistogramRule.start of 25, an HistogramRule.interval of 20, and an HistogramRule.end of 65. +-------------+-------------------+ | Grouped Age | AVERAGE of Amount | +-------------+-------------------+ | < 25 | $19.34 | | 25-45 | $31.43 | | 45-65 | $35.87 | | > 65 | $27.55 | +-------------+-------------------+ | Grand Total | $29.12 | +-------------+-------------------+',
  },
)

export const ManualRuleGroupSchema = t.Object(
  {
    groupName: t.Optional(ExtendedValueSchema),
    items: t.Optional(
      t.Array(ExtendedValueSchema, {
        description:
          'The items in the source data that should be placed into this group. Each item may be a string, number, or boolean. Items may appear in at most one group within a given ManualRule. Items that do not appear in any group will appear on their own.',
      }),
    ),
  },
  {
    description:
      'A group name and a list of items from the source data that should be placed in the group with this name.',
  },
)

export const ManualRuleSchema = t.Object(
  {
    groups: t.Optional(
      t.Array(ManualRuleGroupSchema, {
        description:
          'The list of group names and the corresponding items from the source data that map to each group name.',
      }),
    ),
  },
  {
    description:
      "Allows you to manually organize the values in a source data column into buckets with names of your choosing. For example, a pivot table that aggregates population by state: +-------+-------------------+ | State | SUM of Population | +-------+-------------------+ | AK | 0.7 | | AL | 4.8 | | AR | 2.9 | ... +-------+-------------------+ could be turned into a pivot table that aggregates population by time zone by providing a list of groups (for example, groupName = 'Central', items = ['AL', 'AR', 'IA', ...]) to a manual group rule. Note that a similar effect could be achieved by adding a time zone column to the source data and adjusting the pivot table. +-----------+-------------------+ | Time Zone | SUM of Population | +-----------+-------------------+ | Central | 106.3 | | Eastern | 151.9 | | Mountain | 17.4 | ... +-----------+-------------------+",
  },
)

export const PivotGroupRuleSchema = t.Object(
  {
    dateTimeRule: t.Optional(DateTimeRuleSchema),
    histogramRule: t.Optional(HistogramRuleSchema),
    manualRule: t.Optional(ManualRuleSchema),
  },
  {
    description:
      'An optional setting on a PivotGroup that defines buckets for the values in the source data column rather than breaking out each individual value. Only one PivotGroup with a group rule may be added for each column in the source data, though on any given column you may add both a PivotGroup that has a rule and a PivotGroup that does not.',
  },
)

export const PivotGroupSortValueBucketSchema = t.Object(
  {
    buckets: t.Optional(
      t.Array(ExtendedValueSchema, {
        description:
          'Determines the bucket from which values are chosen to sort. For example, in a pivot table with one row group & two column groups, the row group can list up to two values. The first value corresponds to a value within the first column group, and the second value corresponds to a value in the second column group. If no values are listed, this would indicate that the row should be sorted according to the "Grand Total" over the column groups. If a single value is listed, this would correspond to using the "Total" of that bucket.',
      }),
    ),
    valuesIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The offset in the PivotTable.values list which the values in this grouping should be sorted by.',
      }),
    ),
  },
  { description: 'Information about which values in a pivot group should be used for sorting.' },
)

export const PivotGroupValueMetadataSchema = t.Object(
  {
    collapsed: t.Optional(
      t.Boolean({ description: 'True if the data corresponding to the value is collapsed.' }),
    ),
    value: t.Optional(ExtendedValueSchema),
  },
  { description: 'Metadata about a value in a pivot grouping.' },
)

export const PivotGroupSchema = t.Object(
  {
    dataSourceColumnReference: t.Optional(DataSourceColumnReferenceSchema),
    groupLimit: t.Optional(PivotGroupLimitSchema),
    groupRule: t.Optional(PivotGroupRuleSchema),
    label: t.Optional(
      t.String({
        description:
          "The labels to use for the row/column groups which can be customized. For example, in the following pivot table, the row label is `Region` (which could be renamed to `State`) and the column label is `Product` (which could be renamed `Item`). Pivot tables created before December 2017 do not have header labels. If you'd like to add header labels to an existing pivot table, please delete the existing pivot table and then create a new pivot table with same parameters. +--------------+---------+-------+ | SUM of Units | Product | | | Region | Pen | Paper | +--------------+---------+-------+ | New York | 345 | 98 | | Oregon | 234 | 123 | | Tennessee | 531 | 415 | +--------------+---------+-------+ | Grand Total | 1110 | 636 | +--------------+---------+-------+",
      }),
    ),
    repeatHeadings: t.Optional(
      t.Boolean({
        description:
          'True if the headings in this pivot group should be repeated. This is only valid for row groupings and is ignored by columns. By default, we minimize repetition of headings by not showing higher level headings where they are the same. For example, even though the third row below corresponds to "Q1 Mar", "Q1" is not shown because it is redundant with previous rows. Setting repeat_headings to true would cause "Q1" to be repeated for "Feb" and "Mar". +--------------+ | Q1 | Jan | | | Feb | | | Mar | +--------+-----+ | Q1 Total | +--------------+',
      }),
    ),
    showTotals: t.Optional(
      t.Boolean({
        description: 'True if the pivot table should include the totals for this grouping.',
      }),
    ),
    sortOrder: t.Optional(
      t.UnionEnum(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING'], {
        description: 'The order the values in this group should be sorted.',
        default: undefined,
      }),
    ),
    sourceColumnOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The column offset of the source range that this grouping is based on. For example, if the source was `C10:E15`, a `sourceColumnOffset` of `0` means this group refers to column `C`, whereas the offset `1` would refer to column `D`.',
      }),
    ),
    valueBucket: t.Optional(PivotGroupSortValueBucketSchema),
    valueMetadata: t.Optional(
      t.Array(PivotGroupValueMetadataSchema, {
        description: 'Metadata about values in the grouping.',
      }),
    ),
  },
  { description: 'A single grouping (either row or column) in a pivot table.' },
)

export const PivotFilterCriteriaSchema = t.Object(
  {
    condition: t.Optional(BooleanConditionSchema),
    visibleByDefault: t.Optional(
      t.Boolean({
        description:
          'Whether values are visible by default. If true, the visible_values are ignored, all values that meet condition (if specified) are shown. If false, values that are both in visible_values and meet condition are shown.',
      }),
    ),
    visibleValues: t.Optional(
      t.Array(t.String(), {
        description: 'Values that should be included. Values not listed here are excluded.',
      }),
    ),
  },
  { description: 'Criteria for showing/hiding rows in a pivot table.' },
)

export const PivotFilterSpecSchema = t.Object(
  {
    columnOffsetIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The zero-based column offset of the source range.',
      }),
    ),
    dataSourceColumnReference: t.Optional(DataSourceColumnReferenceSchema),
    filterCriteria: t.Optional(PivotFilterCriteriaSchema),
  },
  {
    description: 'The pivot table filter criteria associated with a specific source column offset.',
  },
)

export const PivotValueSchema = t.Object(
  {
    calculatedDisplayType: t.Optional(
      t.UnionEnum(
        [
          'PIVOT_VALUE_CALCULATED_DISPLAY_TYPE_UNSPECIFIED',
          'PERCENT_OF_ROW_TOTAL',
          'PERCENT_OF_COLUMN_TOTAL',
          'PERCENT_OF_GRAND_TOTAL',
        ],
        {
          description:
            'If specified, indicates that pivot values should be displayed as the result of a calculation with another pivot value. For example, if calculated_display_type is specified as PERCENT_OF_GRAND_TOTAL, all the pivot values are displayed as the percentage of the grand total. In the Sheets editor, this is referred to as "Show As" in the value section of a pivot table.',
          default: undefined,
        },
      ),
    ),
    dataSourceColumnReference: t.Optional(DataSourceColumnReferenceSchema),
    formula: t.Optional(
      t.String({
        description:
          'A custom formula to calculate the value. The formula must start with an `=` character.',
      }),
    ),
    name: t.Optional(t.String({ description: 'A name to use for the value.' })),
    sourceColumnOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The column offset of the source range that this value reads from. For example, if the source was `C10:E15`, a `sourceColumnOffset` of `0` means this value refers to column `C`, whereas the offset `1` would refer to column `D`.',
      }),
    ),
    summarizeFunction: t.Optional(
      t.UnionEnum(
        [
          'PIVOT_STANDARD_VALUE_FUNCTION_UNSPECIFIED',
          'SUM',
          'COUNTA',
          'COUNT',
          'COUNTUNIQUE',
          'AVERAGE',
          'MAX',
          'MIN',
          'MEDIAN',
          'PRODUCT',
          'STDEV',
          'STDEVP',
          'VAR',
          'VARP',
          'CUSTOM',
        ],
        {
          description:
            'A function to summarize the value. If formula is set, the only supported values are SUM and CUSTOM. If sourceColumnOffset is set, then `CUSTOM` is not supported.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'The definition of how a value in a pivot table should be calculated.' },
)

export const PivotTableSchema = t.Object(
  {
    columns: t.Optional(
      t.Array(PivotGroupSchema, { description: 'Each column grouping in the pivot table.' }),
    ),
    criteria: t.Optional(
      t.Record(t.String(), PivotFilterCriteriaSchema, {
        description:
          "An optional mapping of filters per source column offset. The filters are applied before aggregating data into the pivot table. The map's key is the column offset of the source range that you want to filter, and the value is the criteria for that column. For example, if the source was `C10:E15`, a key of `0` will have the filter for column `C`, whereas the key `1` is for column `D`. This field is deprecated in favor of filter_specs.",
        deprecated: true,
      }),
    ),
    dataExecutionStatus: t.ReadonlyOptional(DataExecutionStatusSchema),
    dataSourceId: t.Optional(
      t.String({ description: 'The ID of the data source the pivot table is reading data from.' }),
    ),
    filterSpecs: t.Optional(
      t.Array(PivotFilterSpecSchema, {
        description:
          'The filters applied to the source columns before aggregating data for the pivot table. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
      }),
    ),
    rows: t.Optional(
      t.Array(PivotGroupSchema, { description: 'Each row grouping in the pivot table.' }),
    ),
    source: t.Optional(GridRangeSchema),
    valueLayout: t.Optional(
      t.UnionEnum(['HORIZONTAL', 'VERTICAL'], {
        description:
          'Whether values should be listed horizontally (as columns) or vertically (as rows).',
        default: undefined,
      }),
    ),
    values: t.Optional(
      t.Array(PivotValueSchema, { description: 'A list of values to include in the pivot table.' }),
    ),
  },
  { description: 'A pivot table.' },
)

export const TextFormatRunSchema = t.Object(
  {
    format: t.Optional(TextFormatSchema),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The zero-based character index where this run starts, in UTF-16 code units.',
      }),
    ),
  },
  {
    description:
      'A run of a text format. The format of this run continues until the start index of the next run. When updating, all fields must be set.',
  },
)

export const CellDataSchema = t.Object(
  {
    dataSourceFormula: t.ReadonlyOptional(DataSourceFormulaSchema),
    dataSourceTable: t.Optional(DataSourceTableSchema),
    dataValidation: t.Optional(DataValidationRuleSchema),
    effectiveFormat: t.Optional(CellFormatSchema),
    effectiveValue: t.Optional(ExtendedValueSchema),
    formattedValue: t.Optional(
      t.String({
        description:
          "The formatted value of the cell. This is the value as it's shown to the user. This field is read-only.",
      }),
    ),
    hyperlink: t.Optional(
      t.String({
        description:
          'A hyperlink this cell points to, if any. If the cell contains multiple hyperlinks, this field will be empty. This field is read-only. To set it, use a `=HYPERLINK` formula in the userEnteredValue.formulaValue field. A cell-level link can also be set from the userEnteredFormat.textFormat field. Alternatively, set a hyperlink in the textFormatRun.format.link field that spans the entire cell.',
      }),
    ),
    note: t.Optional(t.String({ description: 'Any note on the cell.' })),
    pivotTable: t.Optional(PivotTableSchema),
    textFormatRuns: t.Optional(
      t.Array(TextFormatRunSchema, {
        description:
          'Runs of rich text applied to subsections of the cell. Runs are only valid on user entered strings, not formulas, bools, or numbers. Properties of a run start at a specific index in the text and continue until the next run. Runs will inherit the properties of the cell unless explicitly changed. When writing, the new runs will overwrite any prior runs. When writing a new user_entered_value, previous runs are erased.',
      }),
    ),
    userEnteredFormat: t.Optional(CellFormatSchema),
    userEnteredValue: t.Optional(ExtendedValueSchema),
  },
  { description: 'Data about a specific cell.' },
)

export const RowDataSchema = t.Object(
  {
    values: t.Optional(
      t.Array(CellDataSchema, { description: 'The values in the row, one per column.' }),
    ),
  },
  { description: 'Data about each cell in a row.' },
)

export const AppendCellsRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields of CellData that should be updated. At least one field must be specified. The root is the CellData; \'row.values.\' should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    rows: t.Optional(t.Array(RowDataSchema, { description: 'The data to append.' })),
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The sheet ID to append the data to.',
      }),
    ),
  },
  {
    description:
      'Adds new cells after the last row with data in a sheet, inserting new rows into the sheet if necessary.',
  },
)

export const AppendDimensionRequestSchema = t.Object(
  {
    dimension: t.Optional(
      t.UnionEnum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'], {
        description: 'Whether rows or columns should be appended.',
        default: undefined,
      }),
    ),
    length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of rows or columns to append.',
      }),
    ),
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The sheet to append rows or columns to.',
      }),
    ),
  },
  { description: 'Appends rows or columns to the end of a sheet.' },
)

export const ValueRangeSchema = t.Object(
  {
    majorDimension: t.Optional(
      t.UnionEnum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'], {
        description:
          'The major dimension of the values. For output, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `range=A1:B2,majorDimension=ROWS` will return `[[1,2],[3,4]]`, whereas requesting `range=A1:B2,majorDimension=COLUMNS` will return `[[1,3],[2,4]]`. For input, with `range=A1:B2,majorDimension=ROWS` then `[[1,2],[3,4]]` will set `A1=1,B1=2,A2=3,B2=4`. With `range=A1:B2,majorDimension=COLUMNS` then `[[1,2],[3,4]]` will set `A1=1,B1=3,A2=2,B2=4`. When writing, if this field is not set, it defaults to ROWS.',
        default: undefined,
      }),
    ),
    range: t.Optional(
      t.String({
        description:
          'The range the values cover, in [A1 notation](/sheets/api/guides/concepts#cell). For output, this range indicates the entire requested range, even though the values will exclude trailing rows and columns. When appending values, this field represents the range to search for a table, after which values will be appended.',
      }),
    ),
    values: t.Optional(
      t.Array(t.Array(t.Unknown()), {
        description:
          'The data that was read or to be written. This is an array of arrays, the outer array representing all the data and each inner array representing a major dimension. Each item in the inner array corresponds with one cell. For output, empty trailing rows and columns will not be included. For input, supported value types are: bool, string, and double. Null values will be skipped. To set a cell to an empty value, set the string value to an empty string.',
      }),
    ),
  },
  { description: 'Data within a range of the spreadsheet.' },
)

export const UpdateValuesResponseSchema = t.Object(
  {
    spreadsheetId: t.Optional(
      t.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
    updatedCells: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of cells updated.',
      }),
    ),
    updatedColumns: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of columns where at least one cell in the column was updated.',
      }),
    ),
    updatedData: t.Optional(ValueRangeSchema),
    updatedRange: t.Optional(
      t.String({ description: 'The range (in A1 notation) that updates were applied to.' }),
    ),
    updatedRows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of rows where at least one cell in the row was updated.',
      }),
    ),
  },
  { description: 'The response when updating a range of values in a spreadsheet.' },
)

export const AppendValuesResponseSchema = t.Object(
  {
    spreadsheetId: t.Optional(
      t.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
    tableRange: t.Optional(
      t.String({
        description:
          'The range (in A1 notation) of the table that values are being appended to (before the values were appended). Empty if no table was found.',
      }),
    ),
    updates: t.Optional(UpdateValuesResponseSchema),
  },
  { description: 'The response when updating a range of values in a spreadsheet.' },
)

export const SourceAndDestinationSchema = t.Object(
  {
    dimension: t.Optional(
      t.UnionEnum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'], {
        description: 'The dimension that data should be filled into.',
        default: undefined,
      }),
    ),
    fillLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of rows or columns that data should be filled into. Positive numbers expand beyond the last row or last column of the source. Negative numbers expand before the first row or first column of the source.',
      }),
    ),
    source: t.Optional(GridRangeSchema),
  },
  { description: 'A combination of a source range and how to extend that source.' },
)

export const AutoFillRequestSchema = t.Object(
  {
    range: t.Optional(GridRangeSchema),
    sourceAndDestination: t.Optional(SourceAndDestinationSchema),
    useAlternateSeries: t.Optional(
      t.Boolean({
        description:
          'True if we should generate data with the "alternate" series. This differs based on the type and amount of source data.',
      }),
    ),
  },
  { description: 'Fills in more data based on existing data.' },
)

export const DataSourceSheetDimensionRangeSchema = t.Object(
  {
    columnReferences: t.Optional(
      t.Array(DataSourceColumnReferenceSchema, {
        description: 'The columns on the data source sheet.',
      }),
    ),
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the data source sheet the range is on.',
      }),
    ),
  },
  { description: 'A range along a single dimension on a DATA_SOURCE sheet.' },
)

export const AutoResizeDimensionsRequestSchema = t.Object(
  {
    dataSourceSheetDimensions: t.Optional(DataSourceSheetDimensionRangeSchema),
    dimensions: t.Optional(DimensionRangeSchema),
  },
  {
    description:
      'Automatically resizes one or more dimensions based on the contents of the cells in that dimension.',
  },
)

export const BasicFilterSchema = t.Object(
  {
    criteria: t.Optional(
      t.Record(t.String(), FilterCriteriaSchema, {
        description:
          "The criteria for showing/hiding values per column. The map's key is the column index, and the value is the criteria for that column. This field is deprecated in favor of filter_specs.",
        deprecated: true,
      }),
    ),
    filterSpecs: t.Optional(
      t.Array(FilterSpecSchema, {
        description:
          'The filter criteria per column. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
      }),
    ),
    range: t.Optional(GridRangeSchema),
    sortSpecs: t.Optional(
      t.Array(SortSpecSchema, {
        description:
          'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
      }),
    ),
  },
  { description: 'The default filter associated with a sheet.' },
)

export const DeveloperMetadataLocationSchema = t.Object(
  {
    dimensionRange: t.Optional(DimensionRangeSchema),
    locationType: t.Optional(
      t.UnionEnum(
        ['DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED', 'ROW', 'COLUMN', 'SHEET', 'SPREADSHEET'],
        {
          description: 'The type of location this object represents. This field is read-only.',
          default: undefined,
        },
      ),
    ),
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the sheet when metadata is associated with an entire sheet.',
      }),
    ),
    spreadsheet: t.Optional(
      t.Boolean({ description: 'True when metadata is associated with an entire spreadsheet.' }),
    ),
  },
  { description: 'A location where metadata may be associated in a spreadsheet.' },
)

export const DeveloperMetadataLookupSchema = t.Object(
  {
    locationMatchingStrategy: t.Optional(
      t.UnionEnum(
        [
          'DEVELOPER_METADATA_LOCATION_MATCHING_STRATEGY_UNSPECIFIED',
          'EXACT_LOCATION',
          'INTERSECTING_LOCATION',
        ],
        {
          description:
            'Determines how this lookup matches the location. If this field is specified as EXACT, only developer metadata associated on the exact location specified is matched. If this field is specified to INTERSECTING, developer metadata associated on intersecting locations is also matched. If left unspecified, this field assumes a default value of INTERSECTING. If this field is specified, a metadataLocation must also be specified.',
          default: undefined,
        },
      ),
    ),
    locationType: t.Optional(
      t.UnionEnum(
        ['DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED', 'ROW', 'COLUMN', 'SHEET', 'SPREADSHEET'],
        {
          description:
            'Limits the selected developer metadata to those entries which are associated with locations of the specified type. For example, when this field is specified as ROW this lookup only considers developer metadata associated on rows. If the field is left unspecified, all location types are considered. This field cannot be specified as SPREADSHEET when the locationMatchingStrategy is specified as INTERSECTING or when the metadataLocation is specified as a non-spreadsheet location: spreadsheet metadata cannot intersect any other developer metadata location. This field also must be left unspecified when the locationMatchingStrategy is specified as EXACT.',
          default: undefined,
        },
      ),
    ),
    metadataId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_id.',
      }),
    ),
    metadataKey: t.Optional(
      t.String({
        description:
          'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_key.',
      }),
    ),
    metadataLocation: t.Optional(DeveloperMetadataLocationSchema),
    metadataValue: t.Optional(
      t.String({
        description:
          'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_value.',
      }),
    ),
    visibility: t.Optional(
      t.UnionEnum(['DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED', 'DOCUMENT', 'PROJECT'], {
        description:
          'Limits the selected developer metadata to that which has a matching DeveloperMetadata.visibility. If left unspecified, all developer metadata visibile to the requesting project is considered.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Selects DeveloperMetadata that matches all of the specified fields. For example, if only a metadata ID is specified this considers the DeveloperMetadata with that particular unique ID. If a metadata key is specified, this considers all developer metadata with that key. If a key, visibility, and location type are all specified, this considers all developer metadata with that key and visibility that are associated with a location of that type. In general, this selects all DeveloperMetadata that matches the intersection of all the specified fields; any field or combination of fields may be specified.',
  },
)

export const DataFilterSchema = t.Object(
  {
    a1Range: t.Optional(
      t.String({ description: 'Selects data that matches the specified A1 range.' }),
    ),
    developerMetadataLookup: t.Optional(DeveloperMetadataLookupSchema),
    gridRange: t.Optional(GridRangeSchema),
  },
  { description: 'Filter that describes what data should be selected or returned from a request.' },
)

export const BatchClearValuesByDataFilterRequestSchema = t.Object(
  {
    dataFilters: t.Optional(
      t.Array(DataFilterSchema, {
        description: 'The DataFilters used to determine which ranges to clear.',
      }),
    ),
  },
  {
    description:
      'The request for clearing more than one range selected by a DataFilter in a spreadsheet.',
  },
)

export const BatchClearValuesByDataFilterResponseSchema = t.Object(
  {
    clearedRanges: t.Optional(
      t.Array(t.String(), {
        description:
          "The ranges that were cleared, in [A1 notation](/sheets/api/guides/concepts#cell). If the requests are for an unbounded range or a ranger larger than the bounds of the sheet, this is the actual ranges that were cleared, bounded to the sheet's limits.",
      }),
    ),
    spreadsheetId: t.Optional(
      t.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
  },
  {
    description:
      'The response when clearing a range of values selected with DataFilters in a spreadsheet.',
  },
)

export const BatchClearValuesRequestSchema = t.Object(
  {
    ranges: t.Optional(
      t.Array(t.String(), {
        description:
          'The ranges to clear, in [A1 notation or R1C1 notation](/sheets/api/guides/concepts#cell).',
      }),
    ),
  },
  { description: 'The request for clearing more than one range of values in a spreadsheet.' },
)

export const BatchClearValuesResponseSchema = t.Object(
  {
    clearedRanges: t.Optional(
      t.Array(t.String(), {
        description:
          "The ranges that were cleared, in A1 notation. If the requests are for an unbounded range or a ranger larger than the bounds of the sheet, this is the actual ranges that were cleared, bounded to the sheet's limits.",
      }),
    ),
    spreadsheetId: t.Optional(
      t.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
  },
  { description: 'The response when clearing a range of values in a spreadsheet.' },
)

export const BatchGetValuesByDataFilterRequestSchema = t.Object(
  {
    dataFilters: t.Optional(
      t.Array(DataFilterSchema, {
        description:
          'The data filters used to match the ranges of values to retrieve. Ranges that match any of the specified data filters are included in the response.',
      }),
    ),
    dateTimeRenderOption: t.Optional(
      t.UnionEnum(['SERIAL_NUMBER', 'FORMATTED_STRING'], {
        description:
          'How dates, times, and durations should be represented in the output. This is ignored if value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
        default: undefined,
      }),
    ),
    majorDimension: t.Optional(
      t.UnionEnum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'], {
        description:
          'The major dimension that results should use. For example, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then a request that selects that range and sets `majorDimension=ROWS` returns `[[1,2],[3,4]]`, whereas a request that sets `majorDimension=COLUMNS` returns `[[1,3],[2,4]]`.',
        default: undefined,
      }),
    ),
    valueRenderOption: t.Optional(
      t.UnionEnum(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA'], {
        description:
          'How values should be represented in the output. The default render option is FORMATTED_VALUE.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The request for retrieving a range of values in a spreadsheet selected by a set of DataFilters.',
  },
)

export const MatchedValueRangeSchema = t.Object(
  {
    dataFilters: t.Optional(
      t.Array(DataFilterSchema, {
        description: 'The DataFilters from the request that matched the range of values.',
      }),
    ),
    valueRange: t.Optional(ValueRangeSchema),
  },
  { description: 'A value range that was matched by one or more data filers.' },
)

export const BatchGetValuesByDataFilterResponseSchema = t.Object(
  {
    spreadsheetId: t.Optional(
      t.String({ description: 'The ID of the spreadsheet the data was retrieved from.' }),
    ),
    valueRanges: t.Optional(
      t.Array(MatchedValueRangeSchema, {
        description: 'The requested values with the list of data filters that matched them.',
      }),
    ),
  },
  {
    description:
      'The response when retrieving more than one range of values in a spreadsheet selected by DataFilters.',
  },
)

export const BatchGetValuesResponseSchema = t.Object(
  {
    spreadsheetId: t.Optional(
      t.String({ description: 'The ID of the spreadsheet the data was retrieved from.' }),
    ),
    valueRanges: t.Optional(
      t.Array(ValueRangeSchema, {
        description:
          'The requested values. The order of the ValueRanges is the same as the order of the requested ranges.',
      }),
    ),
  },
  { description: 'The response when retrieving more than one range of values in a spreadsheet.' },
)

export const ClearBasicFilterRequestSchema = t.Object(
  {
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The sheet ID on which the basic filter should be cleared.',
      }),
    ),
  },
  { description: 'Clears the basic filter, if any exists on the sheet.' },
)

export const CopyPasteRequestSchema = t.Object(
  {
    destination: t.Optional(GridRangeSchema),
    pasteOrientation: t.Optional(
      t.UnionEnum(['NORMAL', 'TRANSPOSE'], {
        description: 'How that data should be oriented when pasting.',
        default: undefined,
      }),
    ),
    pasteType: t.Optional(
      t.UnionEnum(
        [
          'PASTE_NORMAL',
          'PASTE_VALUES',
          'PASTE_FORMAT',
          'PASTE_NO_BORDERS',
          'PASTE_FORMULA',
          'PASTE_DATA_VALIDATION',
          'PASTE_CONDITIONAL_FORMATTING',
        ],
        { description: 'What kind of data to paste.', default: undefined },
      ),
    ),
    source: t.Optional(GridRangeSchema),
  },
  { description: 'Copies data from the source to the destination.' },
)

export const DeveloperMetadataSchema = t.Object(
  {
    location: t.Optional(DeveloperMetadataLocationSchema),
    metadataId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The spreadsheet-scoped unique ID that identifies the metadata. IDs may be specified when metadata is created, otherwise one will be randomly generated and assigned. Must be positive.',
      }),
    ),
    metadataKey: t.Optional(
      t.String({
        description:
          'The metadata key. There may be multiple metadata in a spreadsheet with the same key. Developer metadata must always have a key specified.',
      }),
    ),
    metadataValue: t.Optional(
      t.String({ description: "Data associated with the metadata's key." }),
    ),
    visibility: t.Optional(
      t.UnionEnum(['DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED', 'DOCUMENT', 'PROJECT'], {
        description:
          'The metadata visibility. Developer metadata must always have a visibility specified.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Developer metadata associated with a location or object in a spreadsheet. Developer metadata may be used to associate arbitrary data with various parts of a spreadsheet and will remain associated at those locations as they move around and the spreadsheet is edited. For example, if developer metadata is associated with row 5 and another row is then subsequently inserted above row 5, that original metadata will still be associated with the row it was first associated with (what is now row 6). If the associated object is deleted its metadata is deleted too.',
  },
)

export const CreateDeveloperMetadataRequestSchema = t.Object(
  { developerMetadata: t.Optional(DeveloperMetadataSchema) },
  { description: 'A request to create developer metadata.' },
)

export const CutPasteRequestSchema = t.Object(
  {
    destination: t.Optional(GridCoordinateSchema),
    pasteType: t.Optional(
      t.UnionEnum(
        [
          'PASTE_NORMAL',
          'PASTE_VALUES',
          'PASTE_FORMAT',
          'PASTE_NO_BORDERS',
          'PASTE_FORMULA',
          'PASTE_DATA_VALIDATION',
          'PASTE_CONDITIONAL_FORMATTING',
        ],
        {
          description:
            'What kind of data to paste. All the source data will be cut, regardless of what is pasted.',
          default: undefined,
        },
      ),
    ),
    source: t.Optional(GridRangeSchema),
  },
  { description: 'Moves data from the source to the destination.' },
)

export const DeleteBandingRequestSchema = t.Object(
  {
    bandedRangeId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the banded range to delete.',
      }),
    ),
  },
  { description: 'Removes the banded range with the given ID from the spreadsheet.' },
)

export const DeleteConditionalFormatRuleRequestSchema = t.Object(
  {
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The zero-based index of the rule to be deleted.',
      }),
    ),
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The sheet the rule is being deleted from.',
      }),
    ),
  },
  {
    description:
      "Deletes a conditional format rule at the given index. All subsequent rules' indexes are decremented.",
  },
)

export const DeleteDataSourceRequestSchema = t.Object(
  { dataSourceId: t.Optional(t.String({ description: 'The ID of the data source to delete.' })) },
  {
    description:
      'Deletes a data source. The request also deletes the associated data source sheet, and unlinks all associated data source objects.',
  },
)

export const DeleteDeveloperMetadataRequestSchema = t.Object(
  { dataFilter: t.Optional(DataFilterSchema) },
  { description: 'A request to delete developer metadata.' },
)

export const DeleteDimensionRequestSchema = t.Object(
  { range: t.Optional(DimensionRangeSchema) },
  { description: 'Deletes the dimensions from the sheet.' },
)

export const DeleteDimensionGroupRequestSchema = t.Object(
  { range: t.Optional(DimensionRangeSchema) },
  {
    description:
      'Deletes a group over the specified range by decrementing the depth of the dimensions in the range. For example, assume the sheet has a depth-1 group over B:E and a depth-2 group over C:D. Deleting a group over D:E leaves the sheet with a depth-1 group over B:D and a depth-2 group over C:C.',
  },
)

export const DeleteDuplicatesRequestSchema = t.Object(
  {
    comparisonColumns: t.Optional(
      t.Array(DimensionRangeSchema, {
        description:
          'The columns in the range to analyze for duplicate values. If no columns are selected then all columns are analyzed for duplicates.',
      }),
    ),
    range: t.Optional(GridRangeSchema),
  },
  {
    description:
      "Removes rows within this range that contain values in the specified columns that are duplicates of values in any previous row. Rows with identical values but different letter cases, formatting, or formulas are considered to be duplicates. This request also removes duplicate rows hidden from view (for example, due to a filter). When removing duplicates, the first instance of each duplicate row scanning from the top downwards is kept in the resulting range. Content outside of the specified range isn't removed, and rows considered duplicates do not have to be adjacent to each other in the range.",
  },
)

export const DeleteEmbeddedObjectRequestSchema = t.Object(
  {
    objectId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the embedded object to delete.',
      }),
    ),
  },
  { description: 'Deletes the embedded object with the given ID.' },
)

export const DeleteFilterViewRequestSchema = t.Object(
  {
    filterId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the filter to delete.',
      }),
    ),
  },
  { description: 'Deletes a particular filter view.' },
)

export const DeleteNamedRangeRequestSchema = t.Object(
  { namedRangeId: t.Optional(t.String({ description: 'The ID of the named range to delete.' })) },
  { description: 'Removes the named range with the given ID from the spreadsheet.' },
)

export const DeleteProtectedRangeRequestSchema = t.Object(
  {
    protectedRangeId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the protected range to delete.',
      }),
    ),
  },
  { description: 'Deletes the protected range with the given ID.' },
)

export const DeleteRangeRequestSchema = t.Object(
  {
    range: t.Optional(GridRangeSchema),
    shiftDimension: t.Optional(
      t.UnionEnum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'], {
        description:
          'The dimension from which deleted cells will be replaced with. If ROWS, existing cells will be shifted upward to replace the deleted cells. If COLUMNS, existing cells will be shifted left to replace the deleted cells.',
        default: undefined,
      }),
    ),
  },
  { description: 'Deletes a range of cells, shifting other cells into the deleted area.' },
)

export const DeleteSheetRequestSchema = t.Object(
  {
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The ID of the sheet to delete. If the sheet is of DATA_SOURCE type, the associated DataSource is also deleted.',
      }),
    ),
  },
  { description: 'Deletes the requested sheet.' },
)

export const DuplicateFilterViewRequestSchema = t.Object(
  {
    filterId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the filter being duplicated.',
      }),
    ),
  },
  { description: 'Duplicates a particular filter view.' },
)

export const DuplicateSheetRequestSchema = t.Object(
  {
    insertSheetIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The zero-based index where the new sheet should be inserted. The index of all sheets after this are incremented.',
      }),
    ),
    newSheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If set, the ID of the new sheet. If not set, an ID is chosen. If set, the ID must not conflict with any existing sheet ID. If set, it must be non-negative.',
      }),
    ),
    newSheetName: t.Optional(
      t.String({
        description: 'The name of the new sheet. If empty, a new name is chosen for you.',
      }),
    ),
    sourceSheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The sheet to duplicate. If the source sheet is of DATA_SOURCE type, its backing DataSource is also duplicated and associated with the new copy of the sheet. No data execution is triggered, the grid data of this sheet is also copied over but only available after the batch request completes.',
      }),
    ),
  },
  { description: 'Duplicates the contents of a sheet.' },
)

export const FindReplaceRequestSchema = t.Object(
  {
    allSheets: t.Optional(t.Boolean({ description: 'True to find/replace over all sheets.' })),
    find: t.Optional(t.String({ description: 'The value to search.' })),
    includeFormulas: t.Optional(
      t.Boolean({
        description:
          'True if the search should include cells with formulas. False to skip cells with formulas.',
      }),
    ),
    matchCase: t.Optional(t.Boolean({ description: 'True if the search is case sensitive.' })),
    matchEntireCell: t.Optional(
      t.Boolean({ description: 'True if the find value should match the entire cell.' }),
    ),
    range: t.Optional(GridRangeSchema),
    replacement: t.Optional(t.String({ description: 'The value to use as the replacement.' })),
    searchByRegex: t.Optional(
      t.Boolean({
        description:
          'True if the find value is a regex. The regular expression and replacement should follow Java regex rules at https://docs.oracle.com/javase/8/docs/api/java/util/regex/Pattern.html. The replacement string is allowed to refer to capturing groups. For example, if one cell has the contents `"Google Sheets"` and another has `"Google Docs"`, then searching for `"o.* (.*)"` with a replacement of `"$1 Rocks"` would change the contents of the cells to `"GSheets Rocks"` and `"GDocs Rocks"` respectively.',
      }),
    ),
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The sheet to find/replace over.',
      }),
    ),
  },
  { description: 'Finds and replaces data in cells over a range, sheet, or all sheets.' },
)

export const InsertDimensionRequestSchema = t.Object(
  {
    inheritFromBefore: t.Optional(
      t.Boolean({
        description:
          'Whether dimension properties should be extended from the dimensions before or after the newly inserted dimensions. True to inherit from the dimensions before (in which case the start index must be greater than 0), and false to inherit from the dimensions after. For example, if row index 0 has red background and row index 1 has a green background, then inserting 2 rows at index 1 can inherit either the green or red background. If `inheritFromBefore` is true, the two new rows will be red (because the row before the insertion point was red), whereas if `inheritFromBefore` is false, the two new rows will be green (because the row after the insertion point was green).',
      }),
    ),
    range: t.Optional(DimensionRangeSchema),
  },
  { description: 'Inserts rows or columns in a sheet at a particular index.' },
)

export const InsertRangeRequestSchema = t.Object(
  {
    range: t.Optional(GridRangeSchema),
    shiftDimension: t.Optional(
      t.UnionEnum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'], {
        description:
          'The dimension which will be shifted when inserting cells. If ROWS, existing cells will be shifted down. If COLUMNS, existing cells will be shifted right.',
        default: undefined,
      }),
    ),
  },
  { description: 'Inserts cells into a range, shifting the existing cells over or down.' },
)

export const MergeCellsRequestSchema = t.Object(
  {
    mergeType: t.Optional(
      t.UnionEnum(['MERGE_ALL', 'MERGE_COLUMNS', 'MERGE_ROWS'], {
        description: 'How the cells should be merged.',
        default: undefined,
      }),
    ),
    range: t.Optional(GridRangeSchema),
  },
  { description: 'Merges all cells in the range.' },
)

export const MoveDimensionRequestSchema = t.Object(
  {
    destinationIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The zero-based start index of where to move the source data to, based on the coordinates *before* the source data is removed from the grid. Existing data will be shifted down or right (depending on the dimension) to make room for the moved dimensions. The source dimensions are removed from the grid, so the the data may end up in a different index than specified. For example, given `A1..A5` of `0, 1, 2, 3, 4` and wanting to move `"1"` and `"2"` to between `"3"` and `"4"`, the source would be `ROWS [1..3)`,and the destination index would be `"4"` (the zero-based index of row 5). The end result would be `A1..A5` of `0, 3, 1, 2, 4`.',
      }),
    ),
    source: t.Optional(DimensionRangeSchema),
  },
  { description: 'Moves one or more rows or columns.' },
)

export const PasteDataRequestSchema = t.Object(
  {
    coordinate: t.Optional(GridCoordinateSchema),
    data: t.Optional(t.String({ description: 'The data to insert.' })),
    delimiter: t.Optional(t.String({ description: 'The delimiter in the data.' })),
    html: t.Optional(t.Boolean({ description: 'True if the data is HTML.' })),
    type: t.Optional(
      t.UnionEnum(
        [
          'PASTE_NORMAL',
          'PASTE_VALUES',
          'PASTE_FORMAT',
          'PASTE_NO_BORDERS',
          'PASTE_FORMULA',
          'PASTE_DATA_VALIDATION',
          'PASTE_CONDITIONAL_FORMATTING',
        ],
        { description: 'How the data should be pasted.', default: undefined },
      ),
    ),
  },
  { description: 'Inserts data into the spreadsheet starting at the specified coordinate.' },
)

export const RandomizeRangeRequestSchema = t.Object(
  { range: t.Optional(GridRangeSchema) },
  { description: 'Randomizes the order of the rows in a range.' },
)

export const DataSourceObjectReferenceSchema = t.Object(
  {
    chartId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'References to a data source chart.',
      }),
    ),
    dataSourceFormulaCell: t.Optional(GridCoordinateSchema),
    dataSourcePivotTableAnchorCell: t.Optional(GridCoordinateSchema),
    dataSourceTableAnchorCell: t.Optional(GridCoordinateSchema),
    sheetId: t.Optional(t.String({ description: 'References to a DATA_SOURCE sheet.' })),
  },
  { description: 'Reference to a data source object.' },
)

export const DataSourceObjectReferencesSchema = t.Object(
  {
    references: t.Optional(
      t.Array(DataSourceObjectReferenceSchema, { description: 'The references.' }),
    ),
  },
  { description: 'A list of references to data source objects.' },
)

export const RefreshDataSourceRequestSchema = t.Object(
  {
    dataSourceId: t.Optional(
      t.String({
        description:
          'Reference to a DataSource. If specified, refreshes all associated data source objects for the data source.',
      }),
    ),
    force: t.Optional(
      t.Boolean({
        description:
          'Refreshes the data source objects regardless of the current state. If not set and a referenced data source object was in error state, the refresh will fail immediately.',
      }),
    ),
    isAll: t.Optional(
      t.Boolean({ description: 'Refreshes all existing data source objects in the spreadsheet.' }),
    ),
    references: t.Optional(DataSourceObjectReferencesSchema),
  },
  {
    description:
      'Refreshes one or multiple data source objects in the spreadsheet by the specified references. The request requires an additional `bigquery.readonly` OAuth scope. If there are multiple refresh requests referencing the same data source objects in one batch, only the last refresh request is processed, and all those requests will have the same response accordingly.',
  },
)

export const RepeatCellRequestSchema = t.Object(
  {
    cell: t.Optional(CellDataSchema),
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `cell` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    range: t.Optional(GridRangeSchema),
  },
  {
    description:
      "Updates all cells in the range to the values in the given Cell object. Only the fields listed in the fields field are updated; others are unchanged. If writing a cell with a formula, the formula's ranges will automatically increment for each field in the range. For example, if writing a cell with formula `=A1` into range B2:C4, B2 would be `=A1`, B3 would be `=A2`, B4 would be `=A3`, C2 would be `=B1`, C3 would be `=B2`, C4 would be `=B3`. To keep the formula's ranges static, use the `$` indicator. For example, use the formula `=$A$1` to prevent both the row and the column from incrementing.",
  },
)

export const SetBasicFilterRequestSchema = t.Object(
  { filter: t.Optional(BasicFilterSchema) },
  { description: 'Sets the basic filter associated with a sheet.' },
)

export const SetDataValidationRequestSchema = t.Object(
  { range: t.Optional(GridRangeSchema), rule: t.Optional(DataValidationRuleSchema) },
  {
    description:
      'Sets a data validation rule to every cell in the range. To clear validation in a range, call this with no rule specified.',
  },
)

export const SortRangeRequestSchema = t.Object(
  {
    range: t.Optional(GridRangeSchema),
    sortSpecs: t.Optional(
      t.Array(SortSpecSchema, {
        description:
          'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
      }),
    ),
  },
  { description: 'Sorts data in rows based on a sort order per column.' },
)

export const TextToColumnsRequestSchema = t.Object(
  {
    delimiter: t.Optional(
      t.String({ description: 'The delimiter to use. Used only if delimiterType is CUSTOM.' }),
    ),
    delimiterType: t.Optional(
      t.UnionEnum(
        [
          'DELIMITER_TYPE_UNSPECIFIED',
          'COMMA',
          'SEMICOLON',
          'PERIOD',
          'SPACE',
          'CUSTOM',
          'AUTODETECT',
        ],
        { description: 'The delimiter type to use.', default: undefined },
      ),
    ),
    source: t.Optional(GridRangeSchema),
  },
  {
    description:
      'Splits a column of text into multiple columns, based on a delimiter in each cell.',
  },
)

export const TrimWhitespaceRequestSchema = t.Object(
  { range: t.Optional(GridRangeSchema) },
  {
    description:
      "Trims the whitespace (such as spaces, tabs, or new lines) in every cell in the specified range. This request removes all whitespace from the start and end of each cell's text, and reduces any subsequence of remaining whitespace characters to a single space. If the resulting trimmed text starts with a '+' or '=' character, the text remains as a string value and isn't interpreted as a formula.",
  },
)

export const UnmergeCellsRequestSchema = t.Object(
  { range: t.Optional(GridRangeSchema) },
  { description: 'Unmerges cells in the given range.' },
)

export const UpdateBandingRequestSchema = t.Object(
  {
    bandedRange: t.Optional(BandedRangeSchema),
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `bandedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
  },
  { description: 'Updates properties of the supplied banded range.' },
)

export const UpdateBordersRequestSchema = t.Object(
  {
    bottom: t.Optional(BorderSchema),
    innerHorizontal: t.Optional(BorderSchema),
    innerVertical: t.Optional(BorderSchema),
    left: t.Optional(BorderSchema),
    range: t.Optional(GridRangeSchema),
    right: t.Optional(BorderSchema),
    top: t.Optional(BorderSchema),
  },
  {
    description:
      'Updates the borders of a range. If a field is not set in the request, that means the border remains as-is. For example, with two subsequent UpdateBordersRequest: 1. range: A1:A5 `{ top: RED, bottom: WHITE }` 2. range: A1:A5 `{ left: BLUE }` That would result in A1:A5 having a borders of `{ top: RED, bottom: WHITE, left: BLUE }`. If you want to clear a border, explicitly set the style to NONE.',
  },
)

export const UpdateCellsRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields of CellData that should be updated. At least one field must be specified. The root is the CellData; \'row.values.\' should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    range: t.Optional(GridRangeSchema),
    rows: t.Optional(t.Array(RowDataSchema, { description: 'The data to write.' })),
    start: t.Optional(GridCoordinateSchema),
  },
  { description: 'Updates all cells in a range with new data.' },
)

export const UpdateChartSpecRequestSchema = t.Object(
  {
    chartId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the chart to update.',
      }),
    ),
    spec: t.Optional(ChartSpecSchema),
  },
  {
    description:
      "Updates a chart's specifications. (This does not move or resize a chart. To move or resize a chart, use UpdateEmbeddedObjectPositionRequest.)",
  },
)

export const UpdateConditionalFormatRuleRequestSchema = t.Object(
  {
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The zero-based index of the rule that should be replaced or moved.',
      }),
    ),
    newIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The zero-based new index the rule should end up at.',
      }),
    ),
    rule: t.Optional(ConditionalFormatRuleSchema),
    sheetId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The sheet of the rule to move. Required if new_index is set, unused otherwise.',
      }),
    ),
  },
  {
    description:
      'Updates a conditional format rule at the given index, or moves a conditional format rule to another index.',
  },
)

export const UpdateDataSourceRequestSchema = t.Object(
  {
    dataSource: t.Optional(DataSourceSchema),
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `dataSource` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
  },
  {
    description:
      'Updates a data source. After the data source is updated successfully, an execution is triggered to refresh the associated DATA_SOURCE sheet to read data from the updated data source. The request requires an additional `bigquery.readonly` OAuth scope.',
  },
)

export const UpdateDeveloperMetadataRequestSchema = t.Object(
  {
    dataFilters: t.Optional(
      t.Array(DataFilterSchema, {
        description: 'The filters matching the developer metadata entries to update.',
      }),
    ),
    developerMetadata: t.Optional(DeveloperMetadataSchema),
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `developerMetadata` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
  },
  {
    description:
      'A request to update properties of developer metadata. Updates the properties of the developer metadata selected by the filters to the values provided in the DeveloperMetadata resource. Callers must specify the properties they wish to update in the fields parameter, as well as specify at least one DataFilter matching the metadata they wish to update.',
  },
)

export const UpdateDimensionGroupRequestSchema = t.Object(
  {
    dimensionGroup: t.Optional(DimensionGroupSchema),
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `dimensionGroup` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
  },
  { description: 'Updates the state of the specified group.' },
)

export const DimensionPropertiesSchema = t.Object(
  {
    dataSourceColumnReference: t.ReadonlyOptional(DataSourceColumnReferenceSchema),
    developerMetadata: t.Optional(
      t.Array(DeveloperMetadataSchema, {
        description: 'The developer metadata associated with a single row or column.',
      }),
    ),
    hiddenByFilter: t.Optional(
      t.Boolean({
        description: 'True if this dimension is being filtered. This field is read-only.',
      }),
    ),
    hiddenByUser: t.Optional(
      t.Boolean({ description: 'True if this dimension is explicitly hidden.' }),
    ),
    pixelSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The height (if a row) or width (if a column) of the dimension in pixels.',
      }),
    ),
  },
  { description: 'Properties about a dimension.' },
)

export const UpdateDimensionPropertiesRequestSchema = t.Object(
  {
    dataSourceSheetRange: t.Optional(DataSourceSheetDimensionRangeSchema),
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    properties: t.Optional(DimensionPropertiesSchema),
    range: t.Optional(DimensionRangeSchema),
  },
  { description: 'Updates properties of dimensions within the specified range.' },
)

export const UpdateEmbeddedObjectBorderRequestSchema = t.Object(
  {
    border: t.Optional(EmbeddedObjectBorderSchema),
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `border` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    objectId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the embedded object to update.',
      }),
    ),
  },
  { description: "Updates an embedded object's border property." },
)

export const UpdateEmbeddedObjectPositionRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields of OverlayPosition that should be updated when setting a new position. Used only if newPosition.overlayPosition is set, in which case at least one field must be specified. The root `newPosition.overlayPosition` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    newPosition: t.Optional(EmbeddedObjectPositionSchema),
    objectId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the object to moved.',
      }),
    ),
  },
  {
    description:
      "Update an embedded object's position (such as a moving or resizing a chart or image).",
  },
)

export const UpdateFilterViewRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `filter` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    filter: t.Optional(FilterViewSchema),
  },
  { description: 'Updates properties of the filter view.' },
)

export const UpdateNamedRangeRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `namedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    namedRange: t.Optional(NamedRangeSchema),
  },
  { description: 'Updates properties of the named range with the specified namedRangeId.' },
)

export const UpdateProtectedRangeRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `protectedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    protectedRange: t.Optional(ProtectedRangeSchema),
  },
  { description: 'Updates an existing protected range with the specified protectedRangeId.' },
)

export const UpdateSheetPropertiesRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    properties: t.Optional(SheetPropertiesSchema),
  },
  { description: 'Updates properties of the sheet with the specified sheetId.' },
)

export const UpdateSlicerSpecRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root `SlicerSpec` is implied and should not be specified. A single "*"` can be used as short-hand for listing every field.',
      }),
    ),
    slicerId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the slicer to update.',
      }),
    ),
    spec: t.Optional(SlicerSpecSchema),
  },
  {
    description:
      "Updates a slicer's specifications. (This does not move or resize a slicer. To move or resize a slicer use UpdateEmbeddedObjectPositionRequest.",
  },
)

export const IterativeCalculationSettingsSchema = t.Object(
  {
    convergenceThreshold: t.Optional(
      t.Number({
        format: 'double',
        description:
          'When iterative calculation is enabled and successive results differ by less than this threshold value, the calculation rounds stop.',
      }),
    ),
    maxIterations: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'When iterative calculation is enabled, the maximum number of calculation rounds to perform.',
      }),
    ),
  },
  {
    description:
      'Settings to control how circular dependencies are resolved with iterative calculation.',
  },
)

export const ThemeColorPairSchema = t.Object(
  {
    color: t.Optional(ColorStyleSchema),
    colorType: t.Optional(
      t.UnionEnum(
        [
          'THEME_COLOR_TYPE_UNSPECIFIED',
          'TEXT',
          'BACKGROUND',
          'ACCENT1',
          'ACCENT2',
          'ACCENT3',
          'ACCENT4',
          'ACCENT5',
          'ACCENT6',
          'LINK',
        ],
        { description: 'The type of the spreadsheet theme color.', default: undefined },
      ),
    ),
  },
  {
    description:
      'A pair mapping a spreadsheet theme color type to the concrete color it represents.',
  },
)

export const SpreadsheetThemeSchema = t.Object(
  {
    primaryFontFamily: t.Optional(t.String({ description: 'Name of the primary font family.' })),
    themeColors: t.Optional(
      t.Array(ThemeColorPairSchema, {
        description:
          'The spreadsheet theme color pairs. To update you must provide all theme color pairs.',
      }),
    ),
  },
  { description: 'Represents spreadsheet theme' },
)

export const SpreadsheetPropertiesSchema = t.Object(
  {
    autoRecalc: t.Optional(
      t.UnionEnum(['RECALCULATION_INTERVAL_UNSPECIFIED', 'ON_CHANGE', 'MINUTE', 'HOUR'], {
        description: 'The amount of time to wait before volatile functions are recalculated.',
        default: undefined,
      }),
    ),
    defaultFormat: t.Optional(CellFormatSchema),
    iterativeCalculationSettings: t.Optional(IterativeCalculationSettingsSchema),
    locale: t.Optional(
      t.String({
        description:
          'The locale of the spreadsheet in one of the following formats: * an ISO 639-1 language code such as `en` * an ISO 639-2 language code such as `fil`, if no 639-1 code exists * a combination of the ISO language code and country code, such as `en_US` Note: when updating this field, not all locales/languages are supported.',
      }),
    ),
    spreadsheetTheme: t.Optional(SpreadsheetThemeSchema),
    timeZone: t.Optional(
      t.String({
        description:
          "The time zone of the spreadsheet, in CLDR format such as `America/New_York`. If the time zone isn't recognized, this may be a custom time zone such as `GMT-07:00`.",
      }),
    ),
    title: t.Optional(t.String({ description: 'The title of the spreadsheet.' })),
  },
  { description: 'Properties of a spreadsheet.' },
)

export const UpdateSpreadsheetPropertiesRequestSchema = t.Object(
  {
    fields: t.Optional(
      t.String({
        description:
          'The fields that should be updated. At least one field must be specified. The root \'properties\' is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
      }),
    ),
    properties: t.Optional(SpreadsheetPropertiesSchema),
  },
  { description: 'Updates properties of a spreadsheet.' },
)

export const RequestSchema = t.Object(
  {
    addBanding: t.Optional(AddBandingRequestSchema),
    addChart: t.Optional(AddChartRequestSchema),
    addConditionalFormatRule: t.Optional(AddConditionalFormatRuleRequestSchema),
    addDataSource: t.Optional(AddDataSourceRequestSchema),
    addDimensionGroup: t.Optional(AddDimensionGroupRequestSchema),
    addFilterView: t.Optional(AddFilterViewRequestSchema),
    addNamedRange: t.Optional(AddNamedRangeRequestSchema),
    addProtectedRange: t.Optional(AddProtectedRangeRequestSchema),
    addSheet: t.Optional(AddSheetRequestSchema),
    addSlicer: t.Optional(AddSlicerRequestSchema),
    appendCells: t.Optional(AppendCellsRequestSchema),
    appendDimension: t.Optional(AppendDimensionRequestSchema),
    autoFill: t.Optional(AutoFillRequestSchema),
    autoResizeDimensions: t.Optional(AutoResizeDimensionsRequestSchema),
    clearBasicFilter: t.Optional(ClearBasicFilterRequestSchema),
    copyPaste: t.Optional(CopyPasteRequestSchema),
    createDeveloperMetadata: t.Optional(CreateDeveloperMetadataRequestSchema),
    cutPaste: t.Optional(CutPasteRequestSchema),
    deleteBanding: t.Optional(DeleteBandingRequestSchema),
    deleteConditionalFormatRule: t.Optional(DeleteConditionalFormatRuleRequestSchema),
    deleteDataSource: t.Optional(DeleteDataSourceRequestSchema),
    deleteDeveloperMetadata: t.Optional(DeleteDeveloperMetadataRequestSchema),
    deleteDimension: t.Optional(DeleteDimensionRequestSchema),
    deleteDimensionGroup: t.Optional(DeleteDimensionGroupRequestSchema),
    deleteDuplicates: t.Optional(DeleteDuplicatesRequestSchema),
    deleteEmbeddedObject: t.Optional(DeleteEmbeddedObjectRequestSchema),
    deleteFilterView: t.Optional(DeleteFilterViewRequestSchema),
    deleteNamedRange: t.Optional(DeleteNamedRangeRequestSchema),
    deleteProtectedRange: t.Optional(DeleteProtectedRangeRequestSchema),
    deleteRange: t.Optional(DeleteRangeRequestSchema),
    deleteSheet: t.Optional(DeleteSheetRequestSchema),
    duplicateFilterView: t.Optional(DuplicateFilterViewRequestSchema),
    duplicateSheet: t.Optional(DuplicateSheetRequestSchema),
    findReplace: t.Optional(FindReplaceRequestSchema),
    insertDimension: t.Optional(InsertDimensionRequestSchema),
    insertRange: t.Optional(InsertRangeRequestSchema),
    mergeCells: t.Optional(MergeCellsRequestSchema),
    moveDimension: t.Optional(MoveDimensionRequestSchema),
    pasteData: t.Optional(PasteDataRequestSchema),
    randomizeRange: t.Optional(RandomizeRangeRequestSchema),
    refreshDataSource: t.Optional(RefreshDataSourceRequestSchema),
    repeatCell: t.Optional(RepeatCellRequestSchema),
    setBasicFilter: t.Optional(SetBasicFilterRequestSchema),
    setDataValidation: t.Optional(SetDataValidationRequestSchema),
    sortRange: t.Optional(SortRangeRequestSchema),
    textToColumns: t.Optional(TextToColumnsRequestSchema),
    trimWhitespace: t.Optional(TrimWhitespaceRequestSchema),
    unmergeCells: t.Optional(UnmergeCellsRequestSchema),
    updateBanding: t.Optional(UpdateBandingRequestSchema),
    updateBorders: t.Optional(UpdateBordersRequestSchema),
    updateCells: t.Optional(UpdateCellsRequestSchema),
    updateChartSpec: t.Optional(UpdateChartSpecRequestSchema),
    updateConditionalFormatRule: t.Optional(UpdateConditionalFormatRuleRequestSchema),
    updateDataSource: t.Optional(UpdateDataSourceRequestSchema),
    updateDeveloperMetadata: t.Optional(UpdateDeveloperMetadataRequestSchema),
    updateDimensionGroup: t.Optional(UpdateDimensionGroupRequestSchema),
    updateDimensionProperties: t.Optional(UpdateDimensionPropertiesRequestSchema),
    updateEmbeddedObjectBorder: t.Optional(UpdateEmbeddedObjectBorderRequestSchema),
    updateEmbeddedObjectPosition: t.Optional(UpdateEmbeddedObjectPositionRequestSchema),
    updateFilterView: t.Optional(UpdateFilterViewRequestSchema),
    updateNamedRange: t.Optional(UpdateNamedRangeRequestSchema),
    updateProtectedRange: t.Optional(UpdateProtectedRangeRequestSchema),
    updateSheetProperties: t.Optional(UpdateSheetPropertiesRequestSchema),
    updateSlicerSpec: t.Optional(UpdateSlicerSpecRequestSchema),
    updateSpreadsheetProperties: t.Optional(UpdateSpreadsheetPropertiesRequestSchema),
  },
  { description: 'A single kind of update to apply to a spreadsheet.' },
)

export const BatchUpdateSpreadsheetRequestSchema = t.Object(
  {
    includeSpreadsheetInResponse: t.Optional(
      t.Boolean({
        description: 'Determines if the update response should include the spreadsheet resource.',
      }),
    ),
    requests: t.Optional(
      t.Array(RequestSchema, {
        description:
          'A list of updates to apply to the spreadsheet. Requests will be applied in the order they are specified. If any request is not valid, no requests will be applied.',
      }),
    ),
    responseIncludeGridData: t.Optional(
      t.Boolean({
        description:
          "True if grid data should be returned. Meaningful only if include_spreadsheet_in_response is 'true'. This parameter is ignored if a field mask was set in the request.",
      }),
    ),
    responseRanges: t.Optional(
      t.Array(t.String(), {
        description:
          "Limits the ranges included in the response spreadsheet. Meaningful only if include_spreadsheet_in_response is 'true'.",
      }),
    ),
  },
  { description: 'The request for updating any aspect of a spreadsheet.' },
)

export const CreateDeveloperMetadataResponseSchema = t.Object(
  { developerMetadata: t.Optional(DeveloperMetadataSchema) },
  { description: 'The response from creating developer metadata.' },
)

export const DeleteConditionalFormatRuleResponseSchema = t.Object(
  { rule: t.Optional(ConditionalFormatRuleSchema) },
  { description: 'The result of deleting a conditional format rule.' },
)

export const DeleteDeveloperMetadataResponseSchema = t.Object(
  {
    deletedDeveloperMetadata: t.Optional(
      t.Array(DeveloperMetadataSchema, { description: 'The metadata that was deleted.' }),
    ),
  },
  { description: 'The response from deleting developer metadata.' },
)

export const DeleteDimensionGroupResponseSchema = t.Object(
  {
    dimensionGroups: t.Optional(
      t.Array(DimensionGroupSchema, {
        description: 'All groups of a dimension after deleting a group from that dimension.',
      }),
    ),
  },
  { description: 'The result of deleting a group.' },
)

export const DeleteDuplicatesResponseSchema = t.Object(
  {
    duplicatesRemovedCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of duplicate rows removed.',
      }),
    ),
  },
  { description: 'The result of removing duplicates in a range.' },
)

export const DuplicateFilterViewResponseSchema = t.Object(
  { filter: t.Optional(FilterViewSchema) },
  { description: 'The result of a filter view being duplicated.' },
)

export const DuplicateSheetResponseSchema = t.Object(
  { properties: t.Optional(SheetPropertiesSchema) },
  { description: 'The result of duplicating a sheet.' },
)

export const FindReplaceResponseSchema = t.Object(
  {
    formulasChanged: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of formula cells changed.',
      }),
    ),
    occurrencesChanged: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of occurrences (possibly multiple within a cell) changed. For example, if replacing `"e"` with `"o"` in `"Google Sheets"`, this would be `"3"` because `"Google Sheets"` -> `"Googlo Shoots"`.',
      }),
    ),
    rowsChanged: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of rows changed.',
      }),
    ),
    sheetsChanged: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of sheets changed.',
      }),
    ),
    valuesChanged: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of non-formula cells changed.',
      }),
    ),
  },
  { description: 'The result of the find/replace.' },
)

export const RefreshDataSourceObjectExecutionStatusSchema = t.Object(
  {
    dataExecutionStatus: t.Optional(DataExecutionStatusSchema),
    reference: t.Optional(DataSourceObjectReferenceSchema),
  },
  { description: 'The execution status of refreshing one data source object.' },
)

export const RefreshDataSourceResponseSchema = t.Object(
  {
    statuses: t.Optional(
      t.Array(RefreshDataSourceObjectExecutionStatusSchema, {
        description:
          'All the refresh status for the data source object references specified in the request. If is_all is specified, the field contains only those in failure status.',
      }),
    ),
  },
  { description: 'The response from refreshing one or multiple data source objects.' },
)

export const TrimWhitespaceResponseSchema = t.Object(
  {
    cellsChangedCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of cells that were trimmed of whitespace.',
      }),
    ),
  },
  { description: 'The result of trimming whitespace in cells.' },
)

export const UpdateConditionalFormatRuleResponseSchema = t.Object(
  {
    newIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the new rule.',
      }),
    ),
    newRule: t.Optional(ConditionalFormatRuleSchema),
    oldIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The old index of the rule. Not set if a rule was replaced (because it is the same as new_index).',
      }),
    ),
    oldRule: t.Optional(ConditionalFormatRuleSchema),
  },
  { description: 'The result of updating a conditional format rule.' },
)

export const UpdateDataSourceResponseSchema = t.Object(
  {
    dataExecutionStatus: t.Optional(DataExecutionStatusSchema),
    dataSource: t.Optional(DataSourceSchema),
  },
  { description: 'The response from updating data source.' },
)

export const UpdateDeveloperMetadataResponseSchema = t.Object(
  {
    developerMetadata: t.Optional(
      t.Array(DeveloperMetadataSchema, { description: 'The updated developer metadata.' }),
    ),
  },
  { description: 'The response from updating developer metadata.' },
)

export const UpdateEmbeddedObjectPositionResponseSchema = t.Object(
  { position: t.Optional(EmbeddedObjectPositionSchema) },
  { description: "The result of updating an embedded object's position." },
)

export const ResponseSchema = t.Object(
  {
    addBanding: t.Optional(AddBandingResponseSchema),
    addChart: t.Optional(AddChartResponseSchema),
    addDataSource: t.Optional(AddDataSourceResponseSchema),
    addDimensionGroup: t.Optional(AddDimensionGroupResponseSchema),
    addFilterView: t.Optional(AddFilterViewResponseSchema),
    addNamedRange: t.Optional(AddNamedRangeResponseSchema),
    addProtectedRange: t.Optional(AddProtectedRangeResponseSchema),
    addSheet: t.Optional(AddSheetResponseSchema),
    addSlicer: t.Optional(AddSlicerResponseSchema),
    createDeveloperMetadata: t.Optional(CreateDeveloperMetadataResponseSchema),
    deleteConditionalFormatRule: t.Optional(DeleteConditionalFormatRuleResponseSchema),
    deleteDeveloperMetadata: t.Optional(DeleteDeveloperMetadataResponseSchema),
    deleteDimensionGroup: t.Optional(DeleteDimensionGroupResponseSchema),
    deleteDuplicates: t.Optional(DeleteDuplicatesResponseSchema),
    duplicateFilterView: t.Optional(DuplicateFilterViewResponseSchema),
    duplicateSheet: t.Optional(DuplicateSheetResponseSchema),
    findReplace: t.Optional(FindReplaceResponseSchema),
    refreshDataSource: t.Optional(RefreshDataSourceResponseSchema),
    trimWhitespace: t.Optional(TrimWhitespaceResponseSchema),
    updateConditionalFormatRule: t.Optional(UpdateConditionalFormatRuleResponseSchema),
    updateDataSource: t.Optional(UpdateDataSourceResponseSchema),
    updateDeveloperMetadata: t.Optional(UpdateDeveloperMetadataResponseSchema),
    updateEmbeddedObjectPosition: t.Optional(UpdateEmbeddedObjectPositionResponseSchema),
  },
  { description: 'A single response from an update.' },
)

export const TimeOfDaySchema = t.Object(
  {
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minutes of hour of day. Must be from 0 to 59.',
      }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export const DataSourceRefreshDailyScheduleSchema = t.Object(
  { startTime: t.Optional(TimeOfDaySchema) },
  { description: 'A schedule for data to refresh every day in a given time interval.' },
)

export const DataSourceRefreshMonthlyScheduleSchema = t.Object(
  {
    daysOfMonth: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Days of the month to refresh. Only 1-28 are supported, mapping to the 1st to the 28th day. At least one day must be specified.',
      }),
    ),
    startTime: t.Optional(TimeOfDaySchema),
  },
  {
    description:
      'A monthly schedule for data to refresh on specific days in the month in a given time interval.',
  },
)

export const IntervalSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
      }),
    ),
  },
  {
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  },
)

export const DataSourceRefreshWeeklyScheduleSchema = t.Object(
  {
    daysOfWeek: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'DAY_OF_WEEK_UNSPECIFIED',
            'MONDAY',
            'TUESDAY',
            'WEDNESDAY',
            'THURSDAY',
            'FRIDAY',
            'SATURDAY',
            'SUNDAY',
          ],
          { default: undefined },
        ),
        { description: 'Days of the week to refresh. At least one day must be specified.' },
      ),
    ),
    startTime: t.Optional(TimeOfDaySchema),
  },
  {
    description: 'A weekly schedule for data to refresh on specific days in a given time interval.',
  },
)

export const DataSourceRefreshScheduleSchema = t.Object(
  {
    dailySchedule: t.Optional(DataSourceRefreshDailyScheduleSchema),
    enabled: t.Optional(
      t.Boolean({ description: 'True if the refresh schedule is enabled, or false otherwise.' }),
    ),
    monthlySchedule: t.Optional(DataSourceRefreshMonthlyScheduleSchema),
    nextRun: t.ReadonlyOptional(IntervalSchema),
    refreshScope: t.Optional(
      t.UnionEnum(['DATA_SOURCE_REFRESH_SCOPE_UNSPECIFIED', 'ALL_DATA_SOURCES'], {
        description: 'The scope of the refresh. Must be ALL_DATA_SOURCES.',
        default: undefined,
      }),
    ),
    weeklySchedule: t.Optional(DataSourceRefreshWeeklyScheduleSchema),
  },
  {
    description:
      'Schedule for refreshing the data source. Data sources in the spreadsheet are refreshed within a time interval. You can specify the start time by clicking the Scheduled Refresh button in the Sheets editor, but the interval is fixed at 4 hours. For example, if you specify a start time of 8 AM , the refresh will take place between 8 AM and 12 PM every day.',
  },
)

export const GridDataSchema = t.Object(
  {
    columnMetadata: t.Optional(
      t.Array(DimensionPropertiesSchema, {
        description:
          'Metadata about the requested columns in the grid, starting with the column in start_column.',
      }),
    ),
    rowData: t.Optional(
      t.Array(RowDataSchema, {
        description:
          'The data in the grid, one entry per row, starting with the row in startRow. The values in RowData will correspond to columns starting at start_column.',
      }),
    ),
    rowMetadata: t.Optional(
      t.Array(DimensionPropertiesSchema, {
        description:
          'Metadata about the requested rows in the grid, starting with the row in start_row.',
      }),
    ),
    startColumn: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The first column this GridData refers to, zero-based.',
      }),
    ),
    startRow: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The first row this GridData refers to, zero-based.',
      }),
    ),
  },
  { description: 'Data in the grid, as well as metadata about the dimensions.' },
)

export const SheetSchema = t.Object(
  {
    bandedRanges: t.Optional(
      t.Array(BandedRangeSchema, {
        description: 'The banded (alternating colors) ranges on this sheet.',
      }),
    ),
    basicFilter: t.Optional(BasicFilterSchema),
    charts: t.Optional(
      t.Array(EmbeddedChartSchema, {
        description: 'The specifications of every chart on this sheet.',
      }),
    ),
    columnGroups: t.Optional(
      t.Array(DimensionGroupSchema, {
        description:
          'All column groups on this sheet, ordered by increasing range start index, then by group depth.',
      }),
    ),
    conditionalFormats: t.Optional(
      t.Array(ConditionalFormatRuleSchema, {
        description: 'The conditional format rules in this sheet.',
      }),
    ),
    data: t.Optional(
      t.Array(GridDataSchema, {
        description:
          'Data in the grid, if this is a grid sheet. The number of GridData objects returned is dependent on the number of ranges requested on this sheet. For example, if this is representing `Sheet1`, and the spreadsheet was requested with ranges `Sheet1!A1:C10` and `Sheet1!D15:E20`, then the first GridData will have a startRow/startColumn of `0`, while the second one will have `startRow 14` (zero-based row 15), and `startColumn 3` (zero-based column D). For a DATA_SOURCE sheet, you can not request a specific range, the GridData contains all the values.',
      }),
    ),
    developerMetadata: t.Optional(
      t.Array(DeveloperMetadataSchema, {
        description: 'The developer metadata associated with a sheet.',
      }),
    ),
    filterViews: t.Optional(
      t.Array(FilterViewSchema, { description: 'The filter views in this sheet.' }),
    ),
    merges: t.Optional(
      t.Array(GridRangeSchema, { description: 'The ranges that are merged together.' }),
    ),
    properties: t.Optional(SheetPropertiesSchema),
    protectedRanges: t.Optional(
      t.Array(ProtectedRangeSchema, { description: 'The protected ranges in this sheet.' }),
    ),
    rowGroups: t.Optional(
      t.Array(DimensionGroupSchema, {
        description:
          'All row groups on this sheet, ordered by increasing range start index, then by group depth.',
      }),
    ),
    slicers: t.Optional(t.Array(SlicerSchema, { description: 'The slicers on this sheet.' })),
  },
  { description: 'A sheet in a spreadsheet.' },
)

export const SpreadsheetSchema = t.Object(
  {
    dataSourceSchedules: t.ReadonlyOptional(
      t.Array(DataSourceRefreshScheduleSchema, {
        description: 'Output only. A list of data source refresh schedules.',
        readOnly: true,
      }),
    ),
    dataSources: t.Optional(
      t.Array(DataSourceSchema, {
        description: 'A list of external data sources connected with the spreadsheet.',
      }),
    ),
    developerMetadata: t.Optional(
      t.Array(DeveloperMetadataSchema, {
        description: 'The developer metadata associated with a spreadsheet.',
      }),
    ),
    namedRanges: t.Optional(
      t.Array(NamedRangeSchema, { description: 'The named ranges defined in a spreadsheet.' }),
    ),
    properties: t.Optional(SpreadsheetPropertiesSchema),
    sheets: t.Optional(
      t.Array(SheetSchema, { description: 'The sheets that are part of a spreadsheet.' }),
    ),
    spreadsheetId: t.Optional(
      t.String({ description: 'The ID of the spreadsheet. This field is read-only.' }),
    ),
    spreadsheetUrl: t.Optional(
      t.String({ description: 'The url of the spreadsheet. This field is read-only.' }),
    ),
  },
  { description: 'Resource that represents a spreadsheet.' },
)

export const BatchUpdateSpreadsheetResponseSchema = t.Object(
  {
    replies: t.Optional(
      t.Array(ResponseSchema, {
        description:
          'The reply of the updates. This maps 1:1 with the updates, although replies to some requests may be empty.',
      }),
    ),
    spreadsheetId: t.Optional(
      t.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
    updatedSpreadsheet: t.Optional(SpreadsheetSchema),
  },
  { description: 'The reply for batch updating a spreadsheet.' },
)

export const DataFilterValueRangeSchema = t.Object(
  {
    dataFilter: t.Optional(DataFilterSchema),
    majorDimension: t.Optional(
      t.UnionEnum(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS'], {
        description: 'The major dimension of the values.',
        default: undefined,
      }),
    ),
    values: t.Optional(
      t.Array(t.Array(t.Unknown()), {
        description:
          'The data to be written. If the provided values exceed any of the ranges matched by the data filter then the request fails. If the provided values are less than the matched ranges only the specified values are written, existing values in the matched ranges remain unaffected.',
      }),
    ),
  },
  { description: 'A range of values whose location is specified by a DataFilter.' },
)

export const BatchUpdateValuesByDataFilterRequestSchema = t.Object(
  {
    data: t.Optional(
      t.Array(DataFilterValueRangeSchema, {
        description:
          'The new values to apply to the spreadsheet. If more than one range is matched by the specified DataFilter the specified values are applied to all of those ranges.',
      }),
    ),
    includeValuesInResponse: t.Optional(
      t.Boolean({
        description:
          'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
      }),
    ),
    responseDateTimeRenderOption: t.Optional(
      t.UnionEnum(['SERIAL_NUMBER', 'FORMATTED_STRING'], {
        description:
          'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
        default: undefined,
      }),
    ),
    responseValueRenderOption: t.Optional(
      t.UnionEnum(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA'], {
        description:
          'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
        default: undefined,
      }),
    ),
    valueInputOption: t.Optional(
      t.UnionEnum(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED'], {
        description: 'How the input data should be interpreted.',
        default: undefined,
      }),
    ),
  },
  { description: 'The request for updating more than one range of values in a spreadsheet.' },
)

export const UpdateValuesByDataFilterResponseSchema = t.Object(
  {
    dataFilter: t.Optional(DataFilterSchema),
    updatedCells: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of cells updated.',
      }),
    ),
    updatedColumns: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of columns where at least one cell in the column was updated.',
      }),
    ),
    updatedData: t.Optional(ValueRangeSchema),
    updatedRange: t.Optional(
      t.String({
        description:
          'The range (in [A1 notation](/sheets/api/guides/concepts#cell)) that updates were applied to.',
      }),
    ),
    updatedRows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of rows where at least one cell in the row was updated.',
      }),
    ),
  },
  {
    description: 'The response when updating a range of values by a data filter in a spreadsheet.',
  },
)

export const BatchUpdateValuesByDataFilterResponseSchema = t.Object(
  {
    responses: t.Optional(
      t.Array(UpdateValuesByDataFilterResponseSchema, {
        description: 'The response for each range updated.',
      }),
    ),
    spreadsheetId: t.Optional(
      t.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
    totalUpdatedCells: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of cells updated.',
      }),
    ),
    totalUpdatedColumns: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of columns where at least one cell in the column was updated.',
      }),
    ),
    totalUpdatedRows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of rows where at least one cell in the row was updated.',
      }),
    ),
    totalUpdatedSheets: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of sheets where at least one cell in the sheet was updated.',
      }),
    ),
  },
  { description: 'The response when updating a range of values in a spreadsheet.' },
)

export const BatchUpdateValuesRequestSchema = t.Object(
  {
    data: t.Optional(
      t.Array(ValueRangeSchema, { description: 'The new values to apply to the spreadsheet.' }),
    ),
    includeValuesInResponse: t.Optional(
      t.Boolean({
        description:
          'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
      }),
    ),
    responseDateTimeRenderOption: t.Optional(
      t.UnionEnum(['SERIAL_NUMBER', 'FORMATTED_STRING'], {
        description:
          'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
        default: undefined,
      }),
    ),
    responseValueRenderOption: t.Optional(
      t.UnionEnum(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA'], {
        description:
          'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
        default: undefined,
      }),
    ),
    valueInputOption: t.Optional(
      t.UnionEnum(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED'], {
        description: 'How the input data should be interpreted.',
        default: undefined,
      }),
    ),
  },
  { description: 'The request for updating more than one range of values in a spreadsheet.' },
)

export const BatchUpdateValuesResponseSchema = t.Object(
  {
    responses: t.Optional(
      t.Array(UpdateValuesResponseSchema, {
        description:
          'One UpdateValuesResponse per requested range, in the same order as the requests appeared.',
      }),
    ),
    spreadsheetId: t.Optional(
      t.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
    totalUpdatedCells: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of cells updated.',
      }),
    ),
    totalUpdatedColumns: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of columns where at least one cell in the column was updated.',
      }),
    ),
    totalUpdatedRows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of rows where at least one cell in the row was updated.',
      }),
    ),
    totalUpdatedSheets: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of sheets where at least one cell in the sheet was updated.',
      }),
    ),
  },
  { description: 'The response when updating a range of values in a spreadsheet.' },
)

export const ClearValuesRequestSchema = t.Object(
  {},
  { description: 'The request for clearing a range of values in a spreadsheet.' },
)

export const ClearValuesResponseSchema = t.Object(
  {
    clearedRange: t.Optional(
      t.String({
        description:
          "The range (in A1 notation) that was cleared. (If the request was for an unbounded range or a ranger larger than the bounds of the sheet, this will be the actual range that was cleared, bounded to the sheet's limits.)",
      }),
    ),
    spreadsheetId: t.Optional(
      t.String({ description: 'The spreadsheet the updates were applied to.' }),
    ),
  },
  { description: 'The response when clearing a range of values in a spreadsheet.' },
)

export const CopySheetToAnotherSpreadsheetRequestSchema = t.Object(
  {
    destinationSpreadsheetId: t.Optional(
      t.String({ description: 'The ID of the spreadsheet to copy the sheet to.' }),
    ),
  },
  { description: 'The request to copy a sheet across spreadsheets.' },
)

export const GetSpreadsheetByDataFilterRequestSchema = t.Object(
  {
    dataFilters: t.Optional(
      t.Array(DataFilterSchema, {
        description:
          'The DataFilters used to select which ranges to retrieve from the spreadsheet.',
      }),
    ),
    includeGridData: t.Optional(
      t.Boolean({
        description:
          'True if grid data should be returned. This parameter is ignored if a field mask was set in the request.',
      }),
    ),
  },
  { description: 'The request for retrieving a Spreadsheet.' },
)

export const MatchedDeveloperMetadataSchema = t.Object(
  {
    dataFilters: t.Optional(
      t.Array(DataFilterSchema, {
        description: 'All filters matching the returned developer metadata.',
      }),
    ),
    developerMetadata: t.Optional(DeveloperMetadataSchema),
  },
  {
    description:
      'A developer metadata entry and the data filters specified in the original request that matched it.',
  },
)

export const SearchDeveloperMetadataRequestSchema = t.Object(
  {
    dataFilters: t.Optional(
      t.Array(DataFilterSchema, {
        description:
          'The data filters describing the criteria used to determine which DeveloperMetadata entries to return. DeveloperMetadata matching any of the specified filters are included in the response.',
      }),
    ),
  },
  {
    description:
      'A request to retrieve all developer metadata matching the set of specified criteria.',
  },
)

export const SearchDeveloperMetadataResponseSchema = t.Object(
  {
    matchedDeveloperMetadata: t.Optional(
      t.Array(MatchedDeveloperMetadataSchema, {
        description: 'The metadata matching the criteria of the search request.',
      }),
    ),
  },
  { description: 'A reply to a developer metadata search request.' },
)
