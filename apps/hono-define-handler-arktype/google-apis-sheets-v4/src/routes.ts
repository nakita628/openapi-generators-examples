import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ColorSchema = type({
  'alpha?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
    ),
  'blue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of blue in the color as a value in the interval [0, 1].'),
  'green?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of green in the color as a value in the interval [0, 1].'),
  'red?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of red in the color as a value in the interval [0, 1].'),
}).describe(
  "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
)

export type Color = typeof ColorSchema.infer

export const ColorStyleSchema = type({
  'rgbColor?': ColorSchema.describe(
    "RGB color. The [`alpha`](/sheets/api/reference/rest/v4/spreadsheets/other#Color.FIELDS.alpha) value in the [`Color`](/sheets/api/reference/rest/v4/spreadsheets/other#color) object isn't generally supported.",
  ),
  'themeColor?': type(
    "'THEME_COLOR_TYPE_UNSPECIFIED' | 'TEXT' | 'BACKGROUND' | 'ACCENT1' | 'ACCENT2' | 'ACCENT3' | 'ACCENT4' | 'ACCENT5' | 'ACCENT6' | 'LINK'",
  ).describe('Theme color.'),
}).describe('A color value.')

export type ColorStyle = typeof ColorStyleSchema.infer

export const BandingPropertiesSchema = type({
  'firstBandColor?': ColorSchema.describe(
    'The first color that is alternating. (Required) Deprecated: Use first_band_color_style.',
  ),
  'firstBandColorStyle?': ColorStyleSchema.describe(
    'The first color that is alternating. (Required) If first_band_color is also set, this field takes precedence.',
  ),
  'footerColor?': ColorSchema.describe(
    'The color of the last row or column. If this field is not set, the last row or column is filled with either first_band_color or second_band_color, depending on the color of the previous row or column. Deprecated: Use footer_color_style.',
  ),
  'footerColorStyle?': ColorStyleSchema.describe(
    'The color of the last row or column. If this field is not set, the last row or column is filled with either first_band_color or second_band_color, depending on the color of the previous row or column. If footer_color is also set, this field takes precedence.',
  ),
  'headerColor?': ColorSchema.describe(
    'The color of the first row or column. If this field is set, the first row or column is filled with this color and the colors alternate between first_band_color and second_band_color starting from the second row or column. Otherwise, the first row or column is filled with first_band_color and the colors proceed to alternate as they normally would. Deprecated: Use header_color_style.',
  ),
  'headerColorStyle?': ColorStyleSchema.describe(
    'The color of the first row or column. If this field is set, the first row or column is filled with this color and the colors alternate between first_band_color and second_band_color starting from the second row or column. Otherwise, the first row or column is filled with first_band_color and the colors proceed to alternate as they normally would. If header_color is also set, this field takes precedence.',
  ),
  'secondBandColor?': ColorSchema.describe(
    'The second color that is alternating. (Required) Deprecated: Use second_band_color_style.',
  ),
  'secondBandColorStyle?': ColorStyleSchema.describe(
    'The second color that is alternating. (Required) If second_band_color is also set, this field takes precedence.',
  ),
}).describe(
  'Properties referring a single dimension (either row or column). If both BandedRange.row_properties and BandedRange.column_properties are set, the fill colors are applied to cells according to the following rules: * header_color and footer_color take priority over band colors. * first_band_color takes priority over second_band_color. * row_properties takes priority over column_properties. For example, the first row color takes priority over the first column color, but the first column color takes priority over the second row color. Similarly, the row header takes priority over the column header in the top left cell, but the column header takes priority over the first row color if the row header is not set.',
)

export type BandingProperties = typeof BandingPropertiesSchema.infer

export const GridRangeSchema = type({
  'endColumnIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The end column (exclusive) of the range, or not set if unbounded.',
  ),
  'endRowIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The end row (exclusive) of the range, or not set if unbounded.',
  ),
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sheet this range is on.',
  ),
  'startColumnIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The start column (inclusive) of the range, or not set if unbounded.'),
  'startRowIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The start row (inclusive) of the range, or not set if unbounded.',
  ),
}).describe(
  'A range on a sheet. All indexes are zero-based. Indexes are half open, i.e. the start index is inclusive and the end index is exclusive -- [start_index, end_index). Missing indexes indicate the range is unbounded on that side. For example, if `"Sheet1"` is sheet ID 123456, then: `Sheet1!A1:A1 == sheet_id: 123456, start_row_index: 0, end_row_index: 1, start_column_index: 0, end_column_index: 1` `Sheet1!A3:B4 == sheet_id: 123456, start_row_index: 2, end_row_index: 4, start_column_index: 0, end_column_index: 2` `Sheet1!A:B == sheet_id: 123456, start_column_index: 0, end_column_index: 2` `Sheet1!A5:B == sheet_id: 123456, start_row_index: 4, start_column_index: 0, end_column_index: 2` `Sheet1 == sheet_id: 123456` The start index must always be less than or equal to the end index. If the start index equals the end index, then the range is empty. Empty ranges are typically not meaningful and are usually rendered in the UI as `#REF!`.',
)

export type GridRange = typeof GridRangeSchema.infer

export const BandedRangeSchema = type({
  'bandedRangeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the banded range.',
  ),
  'columnProperties?': BandingPropertiesSchema.describe(
    'Properties for column bands. These properties are applied on a column- by-column basis throughout all the columns in the range. At least one of row_properties or column_properties must be specified.',
  ),
  'range?': GridRangeSchema.describe('The range over which these properties are applied.'),
  'rowProperties?': BandingPropertiesSchema.describe(
    'Properties for row bands. These properties are applied on a row-by-row basis throughout all the rows in the range. At least one of row_properties or column_properties must be specified.',
  ),
}).describe('A banded (alternating colors) range in a sheet.')

export type BandedRange = typeof BandedRangeSchema.infer

export const AddBandingRequestSchema = type({
  'bandedRange?': BandedRangeSchema.describe(
    'The banded range to add. The bandedRangeId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a range that already exists.)',
  ),
}).describe('Adds a new banded range to the spreadsheet.')

export type AddBandingRequest = typeof AddBandingRequestSchema.infer

export const AddBandingResponseSchema = type({
  'bandedRange?': BandedRangeSchema.describe('The banded range that was added.'),
}).describe('The result of adding a banded range.')

export type AddBandingResponse = typeof AddBandingResponseSchema.infer

export const EmbeddedObjectBorderSchema = type({
  'color?': ColorSchema.describe('The color of the border. Deprecated: Use color_style.'),
  'colorStyle?': ColorStyleSchema.describe(
    'The color of the border. If color is also set, this field takes precedence.',
  ),
}).describe('A border along an embedded object.')

export type EmbeddedObjectBorder = typeof EmbeddedObjectBorderSchema.infer

export const GridCoordinateSchema = type({
  'columnIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The column index of the coordinate.',
  ),
  'rowIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The row index of the coordinate.',
  ),
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sheet this coordinate is on.',
  ),
}).describe('A coordinate in a sheet. All indexes are zero-based.')

export type GridCoordinate = typeof GridCoordinateSchema.infer

export const OverlayPositionSchema = type({
  'anchorCell?': GridCoordinateSchema.describe('The cell the object is anchored to.'),
  'heightPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the object, in pixels. Defaults to 371.',
  ),
  'offsetXPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The horizontal offset, in pixels, that the object is offset from the anchor cell.',
  ),
  'offsetYPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The vertical offset, in pixels, that the object is offset from the anchor cell.',
  ),
  'widthPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the object, in pixels. Defaults to 600.',
  ),
}).describe('The location an object is overlaid on top of a grid.')

export type OverlayPosition = typeof OverlayPositionSchema.infer

export const EmbeddedObjectPositionSchema = type({
  'newSheet?': type('boolean').describe(
    'If true, the embedded object is put on a new sheet whose ID is chosen for you. Used only when writing.',
  ),
  'overlayPosition?': OverlayPositionSchema.describe(
    'The position at which the object is overlaid on top of a grid.',
  ),
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sheet this is on. Set only if the embedded object is on its own sheet. Must be non-negative.',
  ),
}).describe('The position of an embedded object such as a chart.')

export type EmbeddedObjectPosition = typeof EmbeddedObjectPositionSchema.infer

export const LinkSchema = type({
  'uri?': type('string').describe('The link identifier.'),
}).describe('An external or local reference.')

export type Link = typeof LinkSchema.infer

export const TextFormatSchema = type({
  'bold?': type('boolean').describe('True if the text is bold.'),
  'fontFamily?': type('string').describe('The font family.'),
  'fontSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The size of the font.',
  ),
  'foregroundColor?': ColorSchema.describe(
    'The foreground color of the text. Deprecated: Use foreground_color_style.',
  ),
  'foregroundColorStyle?': ColorStyleSchema.describe(
    'The foreground color of the text. If foreground_color is also set, this field takes precedence.',
  ),
  'italic?': type('boolean').describe('True if the text is italicized.'),
  'link?': LinkSchema.describe(
    "The link destination of the text, if any. Setting the link field in a TextFormatRun will clear the cell's existing links or a cell-level link set in the same request. When a link is set, the text foreground color will be set to the default link color and the text will be underlined. If these fields are modified in the same request, those values will be used instead of the link defaults.",
  ),
  'strikethrough?': type('boolean').describe('True if the text has a strikethrough.'),
  'underline?': type('boolean').describe('True if the text is underlined.'),
}).describe(
  "The format of a run of text in a cell. Absent values indicate that the field isn't specified.",
)

export type TextFormat = typeof TextFormatSchema.infer

export const TextPositionSchema = type({
  'horizontalAlignment?': type(
    "'HORIZONTAL_ALIGN_UNSPECIFIED' | 'LEFT' | 'CENTER' | 'RIGHT'",
  ).describe('Horizontal alignment setting for the piece of text.'),
}).describe('Position settings for text.')

export type TextPosition = typeof TextPositionSchema.infer

export const ChartAxisViewWindowOptionsSchema = type({
  'viewWindowMax?': type('number').describe(
    'The maximum numeric value to be shown in this view window. If unset, will automatically determine a maximum value that looks good for the data.',
  ),
  'viewWindowMin?': type('number').describe(
    'The minimum numeric value to be shown in this view window. If unset, will automatically determine a minimum value that looks good for the data.',
  ),
  'viewWindowMode?': type(
    "'DEFAULT_VIEW_WINDOW_MODE' | 'VIEW_WINDOW_MODE_UNSUPPORTED' | 'EXPLICIT' | 'PRETTY'",
  ).describe("The view window's mode."),
}).describe(
  'The options that define a "view window" for a chart (such as the visible values in an axis).',
)

export type ChartAxisViewWindowOptions = typeof ChartAxisViewWindowOptionsSchema.infer

export const BasicChartAxisSchema = type({
  'format?': TextFormatSchema.describe(
    'The format of the title. Only valid if the axis is not associated with the domain. The link field is not supported.',
  ),
  'position?': type(
    "'BASIC_CHART_AXIS_POSITION_UNSPECIFIED' | 'BOTTOM_AXIS' | 'LEFT_AXIS' | 'RIGHT_AXIS'",
  ).describe('The position of this axis.'),
  'title?': type('string').describe(
    'The title of this axis. If set, this overrides any title inferred from headers of the data.',
  ),
  'titleTextPosition?': TextPositionSchema.describe('The axis title text position.'),
  'viewWindowOptions?': ChartAxisViewWindowOptionsSchema.describe(
    'The view window options for this axis.',
  ),
}).describe('An axis of the chart. A chart may not have more than one axis per axis position.')

export type BasicChartAxis = typeof BasicChartAxisSchema.infer

export const DataSourceColumnReferenceSchema = type({
  'name?': type('string').describe(
    'The display name of the column. It should be unique within a data source.',
  ),
}).describe('An unique identifier that references a data source column.')

export type DataSourceColumnReference = typeof DataSourceColumnReferenceSchema.infer

export const ChartDateTimeRuleSchema = type({
  'type?': type(
    "'CHART_DATE_TIME_RULE_TYPE_UNSPECIFIED' | 'SECOND' | 'MINUTE' | 'HOUR' | 'HOUR_MINUTE' | 'HOUR_MINUTE_AMPM' | 'DAY_OF_WEEK' | 'DAY_OF_YEAR' | 'DAY_OF_MONTH' | 'DAY_MONTH' | 'MONTH' | 'QUARTER' | 'YEAR' | 'YEAR_MONTH' | 'YEAR_QUARTER' | 'YEAR_MONTH_DAY'",
  ).describe('The type of date-time grouping to apply.'),
}).describe(
  'Allows you to organize the date-time values in a source data column into buckets based on selected parts of their date or time values.',
)

export type ChartDateTimeRule = typeof ChartDateTimeRuleSchema.infer

export const ChartHistogramRuleSchema = type({
  'intervalSize?': type('number').describe(
    'The size of the buckets that are created. Must be positive.',
  ),
  'maxValue?': type('number').describe(
    'The maximum value at which items are placed into buckets. Values greater than the maximum are grouped into a single bucket. If omitted, it is determined by the maximum item value.',
  ),
  'minValue?': type('number').describe(
    'The minimum value at which items are placed into buckets. Values that are less than the minimum are grouped into a single bucket. If omitted, it is determined by the minimum item value.',
  ),
}).describe(
  'Allows you to organize numeric values in a source data column into buckets of constant size.',
)

export type ChartHistogramRule = typeof ChartHistogramRuleSchema.infer

export const ChartGroupRuleSchema = type({
  'dateTimeRule?': ChartDateTimeRuleSchema.describe('A ChartDateTimeRule.'),
  'histogramRule?': ChartHistogramRuleSchema.describe('A ChartHistogramRule'),
}).describe(
  'An optional setting on the ChartData of the domain of a data source chart that defines buckets for the values in the domain rather than breaking out each individual value. For example, when plotting a data source chart, you can specify a histogram rule on the domain (it should only contain numeric values), grouping its values into buckets. Any values of a chart series that fall into the same bucket are aggregated based on the aggregate_type.',
)

export type ChartGroupRule = typeof ChartGroupRuleSchema.infer

export const ChartSourceRangeSchema = type({
  'sources?': type(GridRangeSchema)
    .array()
    .describe(
      'The ranges of data for a series or domain. Exactly one dimension must have a length of 1, and all sources in the list must have the same dimension with length 1. The domain (if it exists) & all series must have the same number of source ranges. If using more than one source range, then the source range at a given offset must be in order and contiguous across the domain and series. For example, these are valid configurations: domain sources: A1:A5 series1 sources: B1:B5 series2 sources: D6:D10 domain sources: A1:A5, C10:C12 series1 sources: B1:B5, D10:D12 series2 sources: C1:C5, E10:E12',
    ),
}).describe('Source ranges for a chart.')

export type ChartSourceRange = typeof ChartSourceRangeSchema.infer

export const ChartDataSchema = type({
  'aggregateType?': type(
    "'CHART_AGGREGATE_TYPE_UNSPECIFIED' | 'AVERAGE' | 'COUNT' | 'MAX' | 'MEDIAN' | 'MIN' | 'SUM'",
  ).describe(
    'The aggregation type for the series of a data source chart. Only supported for data source charts.',
  ),
  'columnReference?': DataSourceColumnReferenceSchema.describe(
    'The reference to the data source column that the data reads from.',
  ),
  'groupRule?': ChartGroupRuleSchema.describe(
    'The rule to group the data by if the ChartData backs the domain of a data source chart. Only supported for data source charts.',
  ),
  'sourceRange?': ChartSourceRangeSchema.describe('The source ranges of the data.'),
}).describe('The data included in a domain or series.')

export type ChartData = typeof ChartDataSchema.infer

export const BasicChartDomainSchema = type({
  'domain?': ChartDataSchema.describe(
    'The data of the domain. For example, if charting stock prices over time, this is the data representing the dates.',
  ),
  'reversed?': type('boolean').describe(
    'True to reverse the order of the domain values (horizontal axis).',
  ),
}).describe(
  'The domain of a chart. For example, if charting stock prices over time, this would be the date.',
)

export type BasicChartDomain = typeof BasicChartDomainSchema.infer

export const DataLabelSchema = type({
  'customLabelData?': ChartDataSchema.describe(
    'Data to use for custom labels. Only used if type is set to CUSTOM. This data must be the same length as the series or other element this data label is applied to. In addition, if the series is split into multiple source ranges, this source data must come from the next column in the source data. For example, if the series is B2:B4,E6:E8 then this data must come from C2:C4,F6:F8.',
  ),
  'placement?': type(
    "'DATA_LABEL_PLACEMENT_UNSPECIFIED' | 'CENTER' | 'LEFT' | 'RIGHT' | 'ABOVE' | 'BELOW' | 'INSIDE_END' | 'INSIDE_BASE' | 'OUTSIDE_END'",
  ).describe('The placement of the data label relative to the labeled data.'),
  'textFormat?': TextFormatSchema.describe(
    'The text format used for the data label. The link field is not supported.',
  ),
  'type?': type("'DATA_LABEL_TYPE_UNSPECIFIED' | 'NONE' | 'DATA' | 'CUSTOM'").describe(
    'The type of the data label.',
  ),
}).describe(
  'Settings for one set of data labels. Data labels are annotations that appear next to a set of data, such as the points on a line chart, and provide additional information about what the data represents, such as a text representation of the value behind that point on the graph.',
)

export type DataLabel = typeof DataLabelSchema.infer

export const LineStyleSchema = type({
  'type?': type(
    "'LINE_DASH_TYPE_UNSPECIFIED' | 'INVISIBLE' | 'CUSTOM' | 'SOLID' | 'DOTTED' | 'MEDIUM_DASHED' | 'MEDIUM_DASHED_DOTTED' | 'LONG_DASHED' | 'LONG_DASHED_DOTTED'",
  ).describe('The dash type of the line.'),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The thickness of the line, in px.',
  ),
}).describe('Properties that describe the style of a line.')

export type LineStyle = typeof LineStyleSchema.infer

export const PointStyleSchema = type({
  'shape?': type(
    "'POINT_SHAPE_UNSPECIFIED' | 'CIRCLE' | 'DIAMOND' | 'HEXAGON' | 'PENTAGON' | 'SQUARE' | 'STAR' | 'TRIANGLE' | 'X_MARK'",
  ).describe('The point shape. If empty or unspecified, a default shape is used.'),
  'size?': type('number').describe('The point size. If empty, a default size is used.'),
}).describe('The style of a point on the chart.')

export type PointStyle = typeof PointStyleSchema.infer

export const BasicSeriesDataPointStyleOverrideSchema = type({
  'color?': ColorSchema.describe(
    'Color of the series data point. If empty, the series default is used. Deprecated: Use color_style.',
  ),
  'colorStyle?': ColorStyleSchema.describe(
    'Color of the series data point. If empty, the series default is used. If color is also set, this field takes precedence.',
  ),
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based index of the series data point.',
  ),
  'pointStyle?': PointStyleSchema.describe(
    'Point style of the series data point. Valid only if the chartType is AREA, LINE, or SCATTER. COMBO charts are also supported if the series chart type is AREA, LINE, or SCATTER. If empty, the series default is used.',
  ),
}).describe('Style override settings for a single series data point.')

export type BasicSeriesDataPointStyleOverride = typeof BasicSeriesDataPointStyleOverrideSchema.infer

export const BasicChartSeriesSchema = type({
  'color?': ColorSchema.describe(
    'The color for elements (such as bars, lines, and points) associated with this series. If empty, a default color is used. Deprecated: Use color_style.',
  ),
  'colorStyle?': ColorStyleSchema.describe(
    'The color for elements (such as bars, lines, and points) associated with this series. If empty, a default color is used. If color is also set, this field takes precedence.',
  ),
  'dataLabel?': DataLabelSchema.describe('Information about the data labels for this series.'),
  'lineStyle?': LineStyleSchema.describe(
    'The line style of this series. Valid only if the chartType is AREA, LINE, or SCATTER. COMBO charts are also supported if the series chart type is AREA or LINE.',
  ),
  'pointStyle?': PointStyleSchema.describe(
    'The style for points associated with this series. Valid only if the chartType is AREA, LINE, or SCATTER. COMBO charts are also supported if the series chart type is AREA, LINE, or SCATTER. If empty, a default point style is used.',
  ),
  'series?': ChartDataSchema.describe('The data being visualized in this chart series.'),
  'styleOverrides?': type(BasicSeriesDataPointStyleOverrideSchema)
    .array()
    .describe('Style override settings for series data points.'),
  'targetAxis?': type(
    "'BASIC_CHART_AXIS_POSITION_UNSPECIFIED' | 'BOTTOM_AXIS' | 'LEFT_AXIS' | 'RIGHT_AXIS'",
  ).describe(
    'The minor axis that will specify the range of values for this series. For example, if charting stocks over time, the "Volume" series may want to be pinned to the right with the prices pinned to the left, because the scale of trading volume is different than the scale of prices. It is an error to specify an axis that isn\'t a valid minor axis for the chart\'s type.',
  ),
  'type?': type(
    "'BASIC_CHART_TYPE_UNSPECIFIED' | 'BAR' | 'LINE' | 'AREA' | 'COLUMN' | 'SCATTER' | 'COMBO' | 'STEPPED_AREA'",
  ).describe(
    'The type of this series. Valid only if the chartType is COMBO. Different types will change the way the series is visualized. Only LINE, AREA, and COLUMN are supported.',
  ),
}).describe(
  'A single series of data in a chart. For example, if charting stock prices over time, multiple series may exist, one for the "Open Price", "High Price", "Low Price" and "Close Price".',
)

export type BasicChartSeries = typeof BasicChartSeriesSchema.infer

export const BasicChartSpecSchema = type({
  'axis?': type(BasicChartAxisSchema).array().describe('The axis on the chart.'),
  'chartType?': type(
    "'BASIC_CHART_TYPE_UNSPECIFIED' | 'BAR' | 'LINE' | 'AREA' | 'COLUMN' | 'SCATTER' | 'COMBO' | 'STEPPED_AREA'",
  ).describe('The type of the chart.'),
  'compareMode?': type("'BASIC_CHART_COMPARE_MODE_UNSPECIFIED' | 'DATUM' | 'CATEGORY'").describe(
    'The behavior of tooltips and data highlighting when hovering on data and chart area.',
  ),
  'domains?': type(BasicChartDomainSchema)
    .array()
    .describe('The domain of data this is charting. Only a single domain is supported.'),
  'headerCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of rows or columns in the data that are "headers". If not set, Google Sheets will guess how many rows are headers based on the data. (Note that BasicChartAxis.title may override the axis title inferred from the header values.)',
  ),
  'interpolateNulls?': type('boolean').describe(
    'If some values in a series are missing, gaps may appear in the chart (e.g, segments of lines in a line chart will be missing). To eliminate these gaps set this to true. Applies to Line, Area, and Combo charts.',
  ),
  'legendPosition?': type(
    "'BASIC_CHART_LEGEND_POSITION_UNSPECIFIED' | 'BOTTOM_LEGEND' | 'LEFT_LEGEND' | 'RIGHT_LEGEND' | 'TOP_LEGEND' | 'NO_LEGEND'",
  ).describe('The position of the chart legend.'),
  'lineSmoothing?': type('boolean').describe(
    'Gets whether all lines should be rendered smooth or straight by default. Applies to Line charts.',
  ),
  'series?': type(BasicChartSeriesSchema).array().describe('The data this chart is visualizing.'),
  'stackedType?': type(
    "'BASIC_CHART_STACKED_TYPE_UNSPECIFIED' | 'NOT_STACKED' | 'STACKED' | 'PERCENT_STACKED'",
  ).describe(
    'The stacked type for charts that support vertical stacking. Applies to Area, Bar, Column, Combo, and Stepped Area charts.',
  ),
  'threeDimensional?': type('boolean').describe(
    'True to make the chart 3D. Applies to Bar and Column charts.',
  ),
  'totalDataLabel?': DataLabelSchema.describe(
    'Controls whether to display additional data labels on stacked charts which sum the total value of all stacked values at each value along the domain axis. These data labels can only be set when chart_type is one of AREA, BAR, COLUMN, COMBO or STEPPED_AREA and stacked_type is either STACKED or PERCENT_STACKED. In addition, for COMBO, this will only be supported if there is only one type of stackable series type or one type has more series than the others and each of the other types have no more than one series. For example, if a chart has two stacked bar series and one area series, the total data labels will be supported. If it has three bar series and two area series, total data labels are not allowed. Neither CUSTOM nor placement can be set on the total_data_label.',
  ),
}).describe(
  'The specification for a basic chart. See BasicChartType for the list of charts this supports.',
)

export type BasicChartSpec = typeof BasicChartSpecSchema.infer

export const BubbleChartSpecSchema = type({
  'bubbleBorderColor?': ColorSchema.describe(
    'The bubble border color. Deprecated: Use bubble_border_color_style.',
  ),
  'bubbleBorderColorStyle?': ColorStyleSchema.describe(
    'The bubble border color. If bubble_border_color is also set, this field takes precedence.',
  ),
  'bubbleLabels?': ChartDataSchema.describe(
    'The data containing the bubble labels. These do not need to be unique.',
  ),
  'bubbleMaxRadiusSize?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The max radius size of the bubbles, in pixels. If specified, the field must be a positive value.',
  ),
  'bubbleMinRadiusSize?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The minimum radius size of the bubbles, in pixels. If specific, the field must be a positive value.',
  ),
  'bubbleOpacity?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The opacity of the bubbles between 0 and 1.0. 0 is fully transparent and 1 is fully opaque.',
    ),
  'bubbleSizes?': ChartDataSchema.describe(
    'The data containing the bubble sizes. Bubble sizes are used to draw the bubbles at different sizes relative to each other. If specified, group_ids must also be specified. This field is optional.',
  ),
  'bubbleTextStyle?': TextFormatSchema.describe(
    'The format of the text inside the bubbles. Strikethrough, underline, and link are not supported.',
  ),
  'domain?': ChartDataSchema.describe(
    'The data containing the bubble x-values. These values locate the bubbles in the chart horizontally.',
  ),
  'groupIds?': ChartDataSchema.describe(
    'The data containing the bubble group IDs. All bubbles with the same group ID are drawn in the same color. If bubble_sizes is specified then this field must also be specified but may contain blank values. This field is optional.',
  ),
  'legendPosition?': type(
    "'BUBBLE_CHART_LEGEND_POSITION_UNSPECIFIED' | 'BOTTOM_LEGEND' | 'LEFT_LEGEND' | 'RIGHT_LEGEND' | 'TOP_LEGEND' | 'NO_LEGEND' | 'INSIDE_LEGEND'",
  ).describe('Where the legend of the chart should be drawn.'),
  'series?': ChartDataSchema.describe(
    'The data containing the bubble y-values. These values locate the bubbles in the chart vertically.',
  ),
}).describe('A bubble chart.')

export type BubbleChartSpec = typeof BubbleChartSpecSchema.infer

export const CandlestickSeriesSchema = type({
  'data?': ChartDataSchema.describe('The data of the CandlestickSeries.'),
}).describe('The series of a CandlestickData.')

export type CandlestickSeries = typeof CandlestickSeriesSchema.infer

export const CandlestickDataSchema = type({
  'closeSeries?': CandlestickSeriesSchema.describe(
    'The range data (vertical axis) for the close/final value for each candle. This is the top of the candle body. If greater than the open value the candle will be filled. Otherwise the candle will be hollow.',
  ),
  'highSeries?': CandlestickSeriesSchema.describe(
    "The range data (vertical axis) for the high/maximum value for each candle. This is the top of the candle's center line.",
  ),
  'lowSeries?': CandlestickSeriesSchema.describe(
    "The range data (vertical axis) for the low/minimum value for each candle. This is the bottom of the candle's center line.",
  ),
  'openSeries?': CandlestickSeriesSchema.describe(
    'The range data (vertical axis) for the open/initial value for each candle. This is the bottom of the candle body. If less than the close value the candle will be filled. Otherwise the candle will be hollow.',
  ),
}).describe(
  'The Candlestick chart data, each containing the low, open, close, and high values for a series.',
)

export type CandlestickData = typeof CandlestickDataSchema.infer

export const CandlestickDomainSchema = type({
  'data?': ChartDataSchema.describe('The data of the CandlestickDomain.'),
  'reversed?': type('boolean').describe(
    'True to reverse the order of the domain values (horizontal axis).',
  ),
}).describe('The domain of a CandlestickChart.')

export type CandlestickDomain = typeof CandlestickDomainSchema.infer

export const CandlestickChartSpecSchema = type({
  'data?': type(CandlestickDataSchema)
    .array()
    .describe('The Candlestick chart data. Only one CandlestickData is supported.'),
  'domain?': CandlestickDomainSchema.describe(
    'The domain data (horizontal axis) for the candlestick chart. String data will be treated as discrete labels, other data will be treated as continuous values.',
  ),
}).describe('A candlestick chart.')

export type CandlestickChartSpec = typeof CandlestickChartSpecSchema.infer

export const DataExecutionStatusSchema = type({
  'errorCode?': type
    .enumerated(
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
    )
    .describe('The error code.'),
  'errorMessage?': type('string').describe('The error message, which may be empty.'),
  'lastRefreshTime?': type('string').describe(
    'Gets the time the data last successfully refreshed.',
  ),
  'state?': type(
    "'DATA_EXECUTION_STATE_UNSPECIFIED' | 'NOT_STARTED' | 'RUNNING' | 'SUCCEEDED' | 'FAILED'",
  ).describe('The state of the data execution.'),
}).describe(
  'The data execution status. A data execution is created to sync a data source object with the latest data from a DataSource. It is usually scheduled to run at background, you can check its state to tell if an execution completes There are several scenarios where a data execution is triggered to run: * Adding a data source creates an associated data source sheet as well as a data execution to sync the data from the data source to the sheet. * Updating a data source creates a data execution to refresh the associated data source sheet similarly. * You can send refresh request to explicitly refresh one or multiple data source objects.',
)

export type DataExecutionStatus = typeof DataExecutionStatusSchema.infer

export const DataSourceChartPropertiesSchema = type({
  'dataExecutionStatus?': DataExecutionStatusSchema.describe(
    'Output only. The data execution status.',
  ),
  'dataSourceId?': type('string').describe(
    'ID of the data source that the chart is associated with.',
  ),
}).describe('Properties of a data source chart.')

export type DataSourceChartProperties = typeof DataSourceChartPropertiesSchema.infer

export const ConditionValueSchema = type({
  'relativeDate?': type(
    "'RELATIVE_DATE_UNSPECIFIED' | 'PAST_YEAR' | 'PAST_MONTH' | 'PAST_WEEK' | 'YESTERDAY' | 'TODAY' | 'TOMORROW'",
  ).describe(
    'A relative date (based on the current date). Valid only if the type is DATE_BEFORE, DATE_AFTER, DATE_ON_OR_BEFORE or DATE_ON_OR_AFTER. Relative dates are not supported in data validation. They are supported only in conditional formatting and conditional filters.',
  ),
  'userEnteredValue?': type('string').describe(
    "A value the condition is based on. The value is parsed as if the user typed into a cell. Formulas are supported (and must begin with an `=` or a '+').",
  ),
}).describe('The value of the condition.')

export type ConditionValue = typeof ConditionValueSchema.infer

export const BooleanConditionSchema = type({
  'type?': type
    .enumerated(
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
    )
    .describe('The type of condition.'),
  'values?': type(ConditionValueSchema)
    .array()
    .describe(
      'The values of the condition. The number of supported values depends on the condition type. Some support zero values, others one or two values, and ConditionType.ONE_OF_LIST supports an arbitrary number of values.',
    ),
}).describe(
  'A condition that can evaluate to true or false. BooleanConditions are used by conditional formatting, data validation, and the criteria in filters.',
)

export type BooleanCondition = typeof BooleanConditionSchema.infer

export const FilterCriteriaSchema = type({
  'condition?': BooleanConditionSchema.describe(
    'A condition that must be true for values to be shown. (This does not override hidden_values -- if a value is listed there, it will still be hidden.)',
  ),
  'hiddenValues?': type('string[]').describe('Values that should be hidden.'),
  'visibleBackgroundColor?': ColorSchema.describe(
    'The background fill color to filter by; only cells with this fill color are shown. Mutually exclusive with visible_foreground_color. Deprecated: Use visible_background_color_style.',
  ),
  'visibleBackgroundColorStyle?': ColorStyleSchema.describe(
    'The background fill color to filter by; only cells with this fill color are shown. This field is mutually exclusive with visible_foreground_color, and must be set to an RGB-type color. If visible_background_color is also set, this field takes precedence.',
  ),
  'visibleForegroundColor?': ColorSchema.describe(
    'The foreground color to filter by; only cells with this foreground color are shown. Mutually exclusive with visible_background_color. Deprecated: Use visible_foreground_color_style.',
  ),
  'visibleForegroundColorStyle?': ColorStyleSchema.describe(
    'The foreground color to filter by; only cells with this foreground color are shown. This field is mutually exclusive with visible_background_color, and must be set to an RGB-type color. If visible_foreground_color is also set, this field takes precedence.',
  ),
}).describe('Criteria for showing/hiding rows in a filter or filter view.')

export type FilterCriteria = typeof FilterCriteriaSchema.infer

export const FilterSpecSchema = type({
  'columnIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based column index.',
  ),
  'dataSourceColumnReference?': DataSourceColumnReferenceSchema.describe(
    'Reference to a data source column.',
  ),
  'filterCriteria?': FilterCriteriaSchema.describe('The criteria for the column.'),
}).describe('The filter criteria associated with a specific column.')

export type FilterSpec = typeof FilterSpecSchema.infer

export const HistogramSeriesSchema = type({
  'barColor?': ColorSchema.describe(
    'The color of the column representing this series in each bucket. This field is optional. Deprecated: Use bar_color_style.',
  ),
  'barColorStyle?': ColorStyleSchema.describe(
    'The color of the column representing this series in each bucket. This field is optional. If bar_color is also set, this field takes precedence.',
  ),
  'data?': ChartDataSchema.describe('The data for this histogram series.'),
}).describe('A histogram series containing the series color and data.')

export type HistogramSeries = typeof HistogramSeriesSchema.infer

export const HistogramChartSpecSchema = type({
  'bucketSize?': type('number').describe(
    'By default the bucket size (the range of values stacked in a single column) is chosen automatically, but it may be overridden here. E.g., A bucket size of 1.5 results in buckets from 0 - 1.5, 1.5 - 3.0, etc. Cannot be negative. This field is optional.',
  ),
  'legendPosition?': type(
    "'HISTOGRAM_CHART_LEGEND_POSITION_UNSPECIFIED' | 'BOTTOM_LEGEND' | 'LEFT_LEGEND' | 'RIGHT_LEGEND' | 'TOP_LEGEND' | 'NO_LEGEND' | 'INSIDE_LEGEND'",
  ).describe('The position of the chart legend.'),
  'outlierPercentile?': type('number').describe(
    'The outlier percentile is used to ensure that outliers do not adversely affect the calculation of bucket sizes. For example, setting an outlier percentile of 0.05 indicates that the top and bottom 5% of values when calculating buckets. The values are still included in the chart, they will be added to the first or last buckets instead of their own buckets. Must be between 0.0 and 0.5.',
  ),
  'series?': type(HistogramSeriesSchema)
    .array()
    .describe(
      'The series for a histogram may be either a single series of values to be bucketed or multiple series, each of the same length, containing the name of the series followed by the values to be bucketed for that series.',
    ),
  'showItemDividers?': type('boolean').describe(
    'Whether horizontal divider lines should be displayed between items in each column.',
  ),
}).describe(
  'A histogram chart. A histogram chart groups data items into bins, displaying each bin as a column of stacked items. Histograms are used to display the distribution of a dataset. Each column of items represents a range into which those items fall. The number of bins can be chosen automatically or specified explicitly.',
)

export type HistogramChartSpec = typeof HistogramChartSpecSchema.infer

export const OrgChartSpecSchema = type({
  'labels?': ChartDataSchema.describe(
    'The data containing the labels for all the nodes in the chart. Labels must be unique.',
  ),
  'nodeColor?': ColorSchema.describe(
    'The color of the org chart nodes. Deprecated: Use node_color_style.',
  ),
  'nodeColorStyle?': ColorStyleSchema.describe(
    'The color of the org chart nodes. If node_color is also set, this field takes precedence.',
  ),
  'nodeSize?': type("'ORG_CHART_LABEL_SIZE_UNSPECIFIED' | 'SMALL' | 'MEDIUM' | 'LARGE'").describe(
    'The size of the org chart nodes.',
  ),
  'parentLabels?': ChartDataSchema.describe(
    'The data containing the label of the parent for the corresponding node. A blank value indicates that the node has no parent and is a top-level node. This field is optional.',
  ),
  'selectedNodeColor?': ColorSchema.describe(
    'The color of the selected org chart nodes. Deprecated: Use selected_node_color_style.',
  ),
  'selectedNodeColorStyle?': ColorStyleSchema.describe(
    'The color of the selected org chart nodes. If selected_node_color is also set, this field takes precedence.',
  ),
  'tooltips?': ChartDataSchema.describe(
    'The data containing the tooltip for the corresponding node. A blank value results in no tooltip being displayed for the node. This field is optional.',
  ),
}).describe(
  'An org chart. Org charts require a unique set of labels in labels and may optionally include parent_labels and tooltips. parent_labels contain, for each node, the label identifying the parent node. tooltips contain, for each node, an optional tooltip. For example, to describe an OrgChart with Alice as the CEO, Bob as the President (reporting to Alice) and Cathy as VP of Sales (also reporting to Alice), have labels contain "Alice", "Bob", "Cathy", parent_labels contain "", "Alice", "Alice" and tooltips contain "CEO", "President", "VP Sales".',
)

export type OrgChartSpec = typeof OrgChartSpecSchema.infer

export const PieChartSpecSchema = type({
  'domain?': ChartDataSchema.describe('The data that covers the domain of the pie chart.'),
  'legendPosition?': type(
    "'PIE_CHART_LEGEND_POSITION_UNSPECIFIED' | 'BOTTOM_LEGEND' | 'LEFT_LEGEND' | 'RIGHT_LEGEND' | 'TOP_LEGEND' | 'NO_LEGEND' | 'LABELED_LEGEND'",
  ).describe('Where the legend of the pie chart should be drawn.'),
  'pieHole?': type('number').describe('The size of the hole in the pie chart.'),
  'series?': ChartDataSchema.describe(
    'The data that covers the one and only series of the pie chart.',
  ),
  'threeDimensional?': type('boolean').describe('True if the pie is three dimensional.'),
}).describe('A pie chart.')

export type PieChartSpec = typeof PieChartSpecSchema.infer

export const BaselineValueFormatSchema = type({
  'comparisonType?': type(
    "'COMPARISON_TYPE_UNDEFINED' | 'ABSOLUTE_DIFFERENCE' | 'PERCENTAGE_DIFFERENCE'",
  ).describe('The comparison type of key value with baseline value.'),
  'description?': type('string').describe(
    'Description which is appended after the baseline value. This field is optional.',
  ),
  'negativeColor?': ColorSchema.describe(
    'Color to be used, in case baseline value represents a negative change for key value. This field is optional. Deprecated: Use negative_color_style.',
  ),
  'negativeColorStyle?': ColorStyleSchema.describe(
    'Color to be used, in case baseline value represents a negative change for key value. This field is optional. If negative_color is also set, this field takes precedence.',
  ),
  'position?': TextPositionSchema.describe(
    'Specifies the horizontal text positioning of baseline value. This field is optional. If not specified, default positioning is used.',
  ),
  'positiveColor?': ColorSchema.describe(
    'Color to be used, in case baseline value represents a positive change for key value. This field is optional. Deprecated: Use positive_color_style.',
  ),
  'positiveColorStyle?': ColorStyleSchema.describe(
    'Color to be used, in case baseline value represents a positive change for key value. This field is optional. If positive_color is also set, this field takes precedence.',
  ),
  'textFormat?': TextFormatSchema.describe(
    'Text formatting options for baseline value. The link field is not supported.',
  ),
}).describe('Formatting options for baseline value.')

export type BaselineValueFormat = typeof BaselineValueFormatSchema.infer

export const ChartCustomNumberFormatOptionsSchema = type({
  'prefix?': type('string').describe(
    'Custom prefix to be prepended to the chart attribute. This field is optional.',
  ),
  'suffix?': type('string').describe(
    'Custom suffix to be appended to the chart attribute. This field is optional.',
  ),
}).describe('Custom number formatting options for chart attributes.')

export type ChartCustomNumberFormatOptions = typeof ChartCustomNumberFormatOptionsSchema.infer

export const KeyValueFormatSchema = type({
  'position?': TextPositionSchema.describe(
    'Specifies the horizontal text positioning of key value. This field is optional. If not specified, default positioning is used.',
  ),
  'textFormat?': TextFormatSchema.describe(
    'Text formatting options for key value. The link field is not supported.',
  ),
}).describe('Formatting options for key value.')

export type KeyValueFormat = typeof KeyValueFormatSchema.infer

export const ScorecardChartSpecSchema = type({
  'aggregateType?': type(
    "'CHART_AGGREGATE_TYPE_UNSPECIFIED' | 'AVERAGE' | 'COUNT' | 'MAX' | 'MEDIAN' | 'MIN' | 'SUM'",
  ).describe(
    'The aggregation type for key and baseline chart data in scorecard chart. This field is not supported for data source charts. Use the ChartData.aggregateType field of the key_value_data or baseline_value_data instead for data source charts. This field is optional.',
  ),
  'baselineValueData?': ChartDataSchema.describe(
    'The data for scorecard baseline value. This field is optional.',
  ),
  'baselineValueFormat?': BaselineValueFormatSchema.describe(
    'Formatting options for baseline value. This field is needed only if baseline_value_data is specified.',
  ),
  'customFormatOptions?': ChartCustomNumberFormatOptionsSchema.describe(
    'Custom formatting options for numeric key/baseline values in scorecard chart. This field is used only when number_format_source is set to CUSTOM. This field is optional.',
  ),
  'keyValueData?': ChartDataSchema.describe('The data for scorecard key value.'),
  'keyValueFormat?': KeyValueFormatSchema.describe('Formatting options for key value.'),
  'numberFormatSource?': type(
    "'CHART_NUMBER_FORMAT_SOURCE_UNDEFINED' | 'FROM_DATA' | 'CUSTOM'",
  ).describe('The number format source used in the scorecard chart. This field is optional.'),
  'scaleFactor?': type('number').describe(
    'Value to scale scorecard key and baseline value. For example, a factor of 10 can be used to divide all values in the chart by 10. This field is optional.',
  ),
}).describe(
  'A scorecard chart. Scorecard charts are used to highlight key performance indicators, known as KPIs, on the spreadsheet. A scorecard chart can represent things like total sales, average cost, or a top selling item. You can specify a single data value, or aggregate over a range of data. Percentage or absolute difference from a baseline value can be highlighted, like changes over time.',
)

export type ScorecardChartSpec = typeof ScorecardChartSpecSchema.infer

export const SortSpecSchema = type({
  'backgroundColor?': ColorSchema.describe(
    'The background fill color to sort by; cells with this fill color are sorted to the top. Mutually exclusive with foreground_color. Deprecated: Use background_color_style.',
  ),
  'backgroundColorStyle?': ColorStyleSchema.describe(
    'The background fill color to sort by; cells with this fill color are sorted to the top. Mutually exclusive with foreground_color, and must be an RGB-type color. If background_color is also set, this field takes precedence.',
  ),
  'dataSourceColumnReference?': DataSourceColumnReferenceSchema.describe(
    'Reference to a data source column.',
  ),
  'dimensionIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The dimension the sort should be applied to.',
  ),
  'foregroundColor?': ColorSchema.describe(
    'The foreground color to sort by; cells with this foreground color are sorted to the top. Mutually exclusive with background_color. Deprecated: Use foreground_color_style.',
  ),
  'foregroundColorStyle?': ColorStyleSchema.describe(
    'The foreground color to sort by; cells with this foreground color are sorted to the top. Mutually exclusive with background_color, and must be an RGB-type color. If foreground_color is also set, this field takes precedence.',
  ),
  'sortOrder?': type("'SORT_ORDER_UNSPECIFIED' | 'ASCENDING' | 'DESCENDING'").describe(
    'The order data should be sorted.',
  ),
}).describe('A sort order associated with a specific column or row.')

export type SortSpec = typeof SortSpecSchema.infer

export const TreemapChartColorScaleSchema = type({
  'maxValueColor?': ColorSchema.describe(
    'The background color for cells with a color value greater than or equal to maxValue. Defaults to #109618 if not specified. Deprecated: Use max_value_color_style.',
  ),
  'maxValueColorStyle?': ColorStyleSchema.describe(
    'The background color for cells with a color value greater than or equal to maxValue. Defaults to #109618 if not specified. If max_value_color is also set, this field takes precedence.',
  ),
  'midValueColor?': ColorSchema.describe(
    'The background color for cells with a color value at the midpoint between minValue and maxValue. Defaults to #efe6dc if not specified. Deprecated: Use mid_value_color_style.',
  ),
  'midValueColorStyle?': ColorStyleSchema.describe(
    'The background color for cells with a color value at the midpoint between minValue and maxValue. Defaults to #efe6dc if not specified. If mid_value_color is also set, this field takes precedence.',
  ),
  'minValueColor?': ColorSchema.describe(
    'The background color for cells with a color value less than or equal to minValue. Defaults to #dc3912 if not specified. Deprecated: Use min_value_color_style.',
  ),
  'minValueColorStyle?': ColorStyleSchema.describe(
    'The background color for cells with a color value less than or equal to minValue. Defaults to #dc3912 if not specified. If min_value_color is also set, this field takes precedence.',
  ),
  'noDataColor?': ColorSchema.describe(
    'The background color for cells that have no color data associated with them. Defaults to #000000 if not specified. Deprecated: Use no_data_color_style.',
  ),
  'noDataColorStyle?': ColorStyleSchema.describe(
    'The background color for cells that have no color data associated with them. Defaults to #000000 if not specified. If no_data_color is also set, this field takes precedence.',
  ),
}).describe('A color scale for a treemap chart.')

export type TreemapChartColorScale = typeof TreemapChartColorScaleSchema.infer

export const TreemapChartSpecSchema = type({
  'colorData?': ChartDataSchema.describe(
    'The data that determines the background color of each treemap data cell. This field is optional. If not specified, size_data is used to determine background colors. If specified, the data is expected to be numeric. color_scale will determine how the values in this data map to data cell background colors.',
  ),
  'colorScale?': TreemapChartColorScaleSchema.describe(
    'The color scale for data cells in the treemap chart. Data cells are assigned colors based on their color values. These color values come from color_data, or from size_data if color_data is not specified. Cells with color values less than or equal to min_value will have minValueColor as their background color. Cells with color values greater than or equal to max_value will have maxValueColor as their background color. Cells with color values between min_value and max_value will have background colors on a gradient between minValueColor and maxValueColor, the midpoint of the gradient being midValueColor. Cells with missing or non-numeric color values will have noDataColor as their background color.',
  ),
  'headerColor?': ColorSchema.describe(
    'The background color for header cells. Deprecated: Use header_color_style.',
  ),
  'headerColorStyle?': ColorStyleSchema.describe(
    'The background color for header cells. If header_color is also set, this field takes precedence.',
  ),
  'hideTooltips?': type('boolean').describe('True to hide tooltips.'),
  'hintedLevels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of additional data levels beyond the labeled levels to be shown on the treemap chart. These levels are not interactive and are shown without their labels. Defaults to 0 if not specified.',
  ),
  'labels?': ChartDataSchema.describe('The data that contains the treemap cell labels.'),
  'levels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of data levels to show on the treemap chart. These levels are interactive and are shown with their labels. Defaults to 2 if not specified.',
  ),
  'maxValue?': type('number').describe(
    'The maximum possible data value. Cells with values greater than this will have the same color as cells with this value. If not specified, defaults to the actual maximum value from color_data, or the maximum value from size_data if color_data is not specified.',
  ),
  'minValue?': type('number').describe(
    'The minimum possible data value. Cells with values less than this will have the same color as cells with this value. If not specified, defaults to the actual minimum value from color_data, or the minimum value from size_data if color_data is not specified.',
  ),
  'parentLabels?': ChartDataSchema.describe(
    "The data the contains the treemap cells' parent labels.",
  ),
  'sizeData?': ChartDataSchema.describe(
    'The data that determines the size of each treemap data cell. This data is expected to be numeric. The cells corresponding to non-numeric or missing data will not be rendered. If color_data is not specified, this data is used to determine data cell background colors as well.',
  ),
  'textFormat?': TextFormatSchema.describe(
    'The text format for all labels on the chart. The link field is not supported.',
  ),
}).describe('A Treemap chart.')

export type TreemapChartSpec = typeof TreemapChartSpecSchema.infer

export const WaterfallChartDomainSchema = type({
  'data?': ChartDataSchema.describe('The data of the WaterfallChartDomain.'),
  'reversed?': type('boolean').describe(
    'True to reverse the order of the domain values (horizontal axis).',
  ),
}).describe('The domain of a waterfall chart.')

export type WaterfallChartDomain = typeof WaterfallChartDomainSchema.infer

export const WaterfallChartCustomSubtotalSchema = type({
  'dataIsSubtotal?': type('boolean').describe(
    'True if the data point at subtotal_index is the subtotal. If false, the subtotal will be computed and appear after the data point.',
  ),
  'label?': type('string').describe('A label for the subtotal column.'),
  'subtotalIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based index of a data point within the series. If data_is_subtotal is true, the data point at this index is the subtotal. Otherwise, the subtotal appears after the data point with this index. A series can have multiple subtotals at arbitrary indices, but subtotals do not affect the indices of the data points. For example, if a series has three data points, their indices will always be 0, 1, and 2, regardless of how many subtotals exist on the series or what data points they are associated with.',
  ),
}).describe('A custom subtotal column for a waterfall chart series.')

export type WaterfallChartCustomSubtotal = typeof WaterfallChartCustomSubtotalSchema.infer

export const WaterfallChartColumnStyleSchema = type({
  'color?': ColorSchema.describe('The color of the column. Deprecated: Use color_style.'),
  'colorStyle?': ColorStyleSchema.describe(
    'The color of the column. If color is also set, this field takes precedence.',
  ),
  'label?': type('string').describe("The label of the column's legend."),
}).describe('Styles for a waterfall chart column.')

export type WaterfallChartColumnStyle = typeof WaterfallChartColumnStyleSchema.infer

export const WaterfallChartSeriesSchema = type({
  'customSubtotals?': type(WaterfallChartCustomSubtotalSchema)
    .array()
    .describe(
      'Custom subtotal columns appearing in this series. The order in which subtotals are defined is not significant. Only one subtotal may be defined for each data point.',
    ),
  'data?': ChartDataSchema.describe('The data being visualized in this series.'),
  'dataLabel?': DataLabelSchema.describe('Information about the data labels for this series.'),
  'hideTrailingSubtotal?': type('boolean').describe(
    'True to hide the subtotal column from the end of the series. By default, a subtotal column will appear at the end of each series. Setting this field to true will hide that subtotal column for this series.',
  ),
  'negativeColumnsStyle?': WaterfallChartColumnStyleSchema.describe(
    'Styles for all columns in this series with negative values.',
  ),
  'positiveColumnsStyle?': WaterfallChartColumnStyleSchema.describe(
    'Styles for all columns in this series with positive values.',
  ),
  'subtotalColumnsStyle?': WaterfallChartColumnStyleSchema.describe(
    'Styles for all subtotal columns in this series.',
  ),
}).describe('A single series of data for a waterfall chart.')

export type WaterfallChartSeries = typeof WaterfallChartSeriesSchema.infer

export const WaterfallChartSpecSchema = type({
  'connectorLineStyle?': LineStyleSchema.describe('The line style for the connector lines.'),
  'domain?': WaterfallChartDomainSchema.describe(
    'The domain data (horizontal axis) for the waterfall chart.',
  ),
  'firstValueIsTotal?': type('boolean').describe('True to interpret the first value as a total.'),
  'hideConnectorLines?': type('boolean').describe('True to hide connector lines between columns.'),
  'series?': type(WaterfallChartSeriesSchema)
    .array()
    .describe('The data this waterfall chart is visualizing.'),
  'stackedType?': type("'WATERFALL_STACKED_TYPE_UNSPECIFIED' | 'STACKED' | 'SEQUENTIAL'").describe(
    'The stacked type.',
  ),
  'totalDataLabel?': DataLabelSchema.describe(
    'Controls whether to display additional data labels on stacked charts which sum the total value of all stacked values at each value along the domain axis. stacked_type must be STACKED and neither CUSTOM nor placement can be set on the total_data_label.',
  ),
}).describe('A waterfall chart.')

export type WaterfallChartSpec = typeof WaterfallChartSpecSchema.infer

export const ChartSpecSchema = type({
  'altText?': type('string').describe(
    'The alternative text that describes the chart. This is often used for accessibility.',
  ),
  'backgroundColor?': ColorSchema.describe(
    'The background color of the entire chart. Not applicable to Org charts. Deprecated: Use background_color_style.',
  ),
  'backgroundColorStyle?': ColorStyleSchema.describe(
    'The background color of the entire chart. Not applicable to Org charts. If background_color is also set, this field takes precedence.',
  ),
  'basicChart?': BasicChartSpecSchema.describe(
    'A basic chart specification, can be one of many kinds of charts. See BasicChartType for the list of all charts this supports.',
  ),
  'bubbleChart?': BubbleChartSpecSchema.describe('A bubble chart specification.'),
  'candlestickChart?': CandlestickChartSpecSchema.describe('A candlestick chart specification.'),
  'dataSourceChartProperties?': DataSourceChartPropertiesSchema.describe(
    'If present, the field contains data source chart specific properties.',
  ),
  'filterSpecs?': type(FilterSpecSchema)
    .array()
    .describe(
      'The filters applied to the source data of the chart. Only supported for data source charts.',
    ),
  'fontName?': type('string').describe(
    'The name of the font to use by default for all chart text (e.g. title, axis labels, legend). If a font is specified for a specific part of the chart it will override this font name.',
  ),
  'hiddenDimensionStrategy?': type(
    "'CHART_HIDDEN_DIMENSION_STRATEGY_UNSPECIFIED' | 'SKIP_HIDDEN_ROWS_AND_COLUMNS' | 'SKIP_HIDDEN_ROWS' | 'SKIP_HIDDEN_COLUMNS' | 'SHOW_ALL'",
  ).describe('Determines how the charts will use hidden rows or columns.'),
  'histogramChart?': HistogramChartSpecSchema.describe('A histogram chart specification.'),
  'maximized?': type('boolean').describe(
    "True to make a chart fill the entire space in which it's rendered with minimum padding. False to use the default padding. (Not applicable to Geo and Org charts.)",
  ),
  'orgChart?': OrgChartSpecSchema.describe('An org chart specification.'),
  'pieChart?': PieChartSpecSchema.describe('A pie chart specification.'),
  'scorecardChart?': ScorecardChartSpecSchema.describe('A scorecard chart specification.'),
  'sortSpecs?': type(SortSpecSchema)
    .array()
    .describe(
      'The order to sort the chart data by. Only a single sort spec is supported. Only supported for data source charts.',
    ),
  'subtitle?': type('string').describe('The subtitle of the chart.'),
  'subtitleTextFormat?': TextFormatSchema.describe(
    'The subtitle text format. Strikethrough, underline, and link are not supported.',
  ),
  'subtitleTextPosition?': TextPositionSchema.describe(
    'The subtitle text position. This field is optional.',
  ),
  'title?': type('string').describe('The title of the chart.'),
  'titleTextFormat?': TextFormatSchema.describe(
    'The title text format. Strikethrough, underline, and link are not supported.',
  ),
  'titleTextPosition?': TextPositionSchema.describe(
    'The title text position. This field is optional.',
  ),
  'treemapChart?': TreemapChartSpecSchema.describe('A treemap chart specification.'),
  'waterfallChart?': WaterfallChartSpecSchema.describe('A waterfall chart specification.'),
}).describe('The specifications of a chart.')

export type ChartSpec = typeof ChartSpecSchema.infer

export const EmbeddedChartSchema = type({
  'border?': EmbeddedObjectBorderSchema.describe('The border of the chart.'),
  'chartId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the chart.',
  ),
  'position?': EmbeddedObjectPositionSchema.describe('The position of the chart.'),
  'spec?': ChartSpecSchema.describe('The specification of the chart.'),
}).describe('A chart embedded in a sheet.')

export type EmbeddedChart = typeof EmbeddedChartSchema.infer

export const AddChartRequestSchema = type({
  'chart?': EmbeddedChartSchema.describe(
    'The chart that should be added to the spreadsheet, including the position where it should be placed. The chartId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of an embedded object that already exists.)',
  ),
}).describe('Adds a chart to a sheet in the spreadsheet.')

export type AddChartRequest = typeof AddChartRequestSchema.infer

export const AddChartResponseSchema = type({
  'chart?': EmbeddedChartSchema.describe('The newly added chart.'),
}).describe('The result of adding a chart to a spreadsheet.')

export type AddChartResponse = typeof AddChartResponseSchema.infer

export const BorderSchema = type({
  'color?': ColorSchema.describe('The color of the border. Deprecated: Use color_style.'),
  'colorStyle?': ColorStyleSchema.describe(
    'The color of the border. If color is also set, this field takes precedence.',
  ),
  'style?': type(
    "'STYLE_UNSPECIFIED' | 'DOTTED' | 'DASHED' | 'SOLID' | 'SOLID_MEDIUM' | 'SOLID_THICK' | 'NONE' | 'DOUBLE'",
  ).describe('The style of the border.'),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the border, in pixels. Deprecated; the width is determined by the "style" field.',
  ),
}).describe('A border along a cell.')

export type Border = typeof BorderSchema.infer

export const BordersSchema = type({
  'bottom?': BorderSchema.describe('The bottom border of the cell.'),
  'left?': BorderSchema.describe('The left border of the cell.'),
  'right?': BorderSchema.describe('The right border of the cell.'),
  'top?': BorderSchema.describe('The top border of the cell.'),
}).describe('The borders of the cell.')

export type Borders = typeof BordersSchema.infer

export const NumberFormatSchema = type({
  'pattern?': type('string').describe(
    "Pattern string used for formatting. If not set, a default pattern based on the user's locale will be used if necessary for the given type. See the [Date and Number Formats guide](/sheets/api/guides/formats) for more information about the supported patterns.",
  ),
  'type?': type(
    "'NUMBER_FORMAT_TYPE_UNSPECIFIED' | 'TEXT' | 'NUMBER' | 'PERCENT' | 'CURRENCY' | 'DATE' | 'TIME' | 'DATE_TIME' | 'SCIENTIFIC'",
  ).describe('The type of the number format. When writing, this field must be set.'),
}).describe('The number format of a cell.')

export type NumberFormat = typeof NumberFormatSchema.infer

export const PaddingSchema = type({
  'bottom?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The bottom padding of the cell.',
  ),
  'left?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The left padding of the cell.',
  ),
  'right?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The right padding of the cell.',
  ),
  'top?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The top padding of the cell.',
  ),
}).describe(
  'The amount of padding around the cell, in pixels. When updating padding, every field must be specified.',
)

export type Padding = typeof PaddingSchema.infer

export const TextRotationSchema = type({
  'angle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The angle between the standard orientation and the desired orientation. Measured in degrees. Valid values are between -90 and 90. Positive angles are angled upwards, negative are angled downwards. Note: For LTR text direction positive angles are in the counterclockwise direction, whereas for RTL they are in the clockwise direction',
  ),
  'vertical?': type('boolean').describe(
    'If true, text reads top to bottom, but the orientation of individual characters is unchanged. For example: | V | | e | | r | | t | | i | | c | | a | | l |',
  ),
}).describe('The rotation applied to text in a cell.')

export type TextRotation = typeof TextRotationSchema.infer

export const CellFormatSchema = type({
  'backgroundColor?': ColorSchema.describe(
    'The background color of the cell. Deprecated: Use background_color_style.',
  ),
  'backgroundColorStyle?': ColorStyleSchema.describe(
    'The background color of the cell. If background_color is also set, this field takes precedence.',
  ),
  'borders?': BordersSchema.describe('The borders of the cell.'),
  'horizontalAlignment?': type(
    "'HORIZONTAL_ALIGN_UNSPECIFIED' | 'LEFT' | 'CENTER' | 'RIGHT'",
  ).describe('The horizontal alignment of the value in the cell.'),
  'hyperlinkDisplayType?': type(
    "'HYPERLINK_DISPLAY_TYPE_UNSPECIFIED' | 'LINKED' | 'PLAIN_TEXT'",
  ).describe('If one exists, how a hyperlink should be displayed in the cell.'),
  'numberFormat?': NumberFormatSchema.describe(
    'A format describing how number values should be represented to the user.',
  ),
  'padding?': PaddingSchema.describe('The padding of the cell.'),
  'textDirection?': type(
    "'TEXT_DIRECTION_UNSPECIFIED' | 'LEFT_TO_RIGHT' | 'RIGHT_TO_LEFT'",
  ).describe('The direction of the text in the cell.'),
  'textFormat?': TextFormatSchema.describe(
    "The format of the text in the cell (unless overridden by a format run). Setting a cell-level link here clears the cell's existing links. Setting the link field in a TextFormatRun takes precedence over the cell-level link.",
  ),
  'textRotation?': TextRotationSchema.describe('The rotation applied to text in the cell.'),
  'verticalAlignment?': type("'VERTICAL_ALIGN_UNSPECIFIED' | 'TOP' | 'MIDDLE' | 'BOTTOM'").describe(
    'The vertical alignment of the value in the cell.',
  ),
  'wrapStrategy?': type(
    "'WRAP_STRATEGY_UNSPECIFIED' | 'OVERFLOW_CELL' | 'LEGACY_WRAP' | 'CLIP' | 'WRAP'",
  ).describe('The wrap strategy for the value in the cell.'),
}).describe('The format of a cell.')

export type CellFormat = typeof CellFormatSchema.infer

export const BooleanRuleSchema = type({
  'condition?': BooleanConditionSchema.describe(
    'The condition of the rule. If the condition evaluates to true, the format is applied.',
  ),
  'format?': CellFormatSchema.describe(
    'The format to apply. Conditional formatting can only apply a subset of formatting: bold, italic, strikethrough, foreground color and, background color.',
  ),
}).describe('A rule that may or may not match, depending on the condition.')

export type BooleanRule = typeof BooleanRuleSchema.infer

export const InterpolationPointSchema = type({
  'color?': ColorSchema.describe(
    'The color this interpolation point should use. Deprecated: Use color_style.',
  ),
  'colorStyle?': ColorStyleSchema.describe(
    'The color this interpolation point should use. If color is also set, this field takes precedence.',
  ),
  'type?': type(
    "'INTERPOLATION_POINT_TYPE_UNSPECIFIED' | 'MIN' | 'MAX' | 'NUMBER' | 'PERCENT' | 'PERCENTILE'",
  ).describe('How the value should be interpreted.'),
  'value?': type('string').describe(
    'The value this interpolation point uses. May be a formula. Unused if type is MIN or MAX.',
  ),
}).describe(
  'A single interpolation point on a gradient conditional format. These pin the gradient color scale according to the color, type and value chosen.',
)

export type InterpolationPoint = typeof InterpolationPointSchema.infer

export const GradientRuleSchema = type({
  'maxpoint?': InterpolationPointSchema.describe('The final interpolation point.'),
  'midpoint?': InterpolationPointSchema.describe('An optional midway interpolation point.'),
  'minpoint?': InterpolationPointSchema.describe('The starting interpolation point.'),
}).describe(
  'A rule that applies a gradient color scale format, based on the interpolation points listed. The format of a cell will vary based on its contents as compared to the values of the interpolation points.',
)

export type GradientRule = typeof GradientRuleSchema.infer

export const ConditionalFormatRuleSchema = type({
  'booleanRule?': BooleanRuleSchema.describe(
    'The formatting is either "on" or "off" according to the rule.',
  ),
  'gradientRule?': GradientRuleSchema.describe(
    'The formatting will vary based on the gradients in the rule.',
  ),
  'ranges?': type(GridRangeSchema)
    .array()
    .describe(
      'The ranges that are formatted if the condition is true. All the ranges must be on the same grid.',
    ),
}).describe('A rule describing a conditional format.')

export type ConditionalFormatRule = typeof ConditionalFormatRuleSchema.infer

export const AddConditionalFormatRuleRequestSchema = type({
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based index where the rule should be inserted.',
  ),
  'rule?': ConditionalFormatRuleSchema.describe('The rule to add.'),
}).describe(
  "Adds a new conditional format rule at the given index. All subsequent rules' indexes are incremented.",
)

export type AddConditionalFormatRuleRequest = typeof AddConditionalFormatRuleRequestSchema.infer

export const DataSourceColumnSchema = type({
  'formula?': type('string').describe('The formula of the calculated column.'),
  'reference?': DataSourceColumnReferenceSchema.describe('The column reference.'),
}).describe('A column in a data source.')

export type DataSourceColumn = typeof DataSourceColumnSchema.infer

export const BigQueryQuerySpecSchema = type({
  'rawQuery?': type('string').describe('The raw query string.'),
}).describe('Specifies a custom BigQuery query.')

export type BigQueryQuerySpec = typeof BigQueryQuerySpecSchema.infer

export const BigQueryTableSpecSchema = type({
  'datasetId?': type('string').describe('The BigQuery dataset id.'),
  'tableId?': type('string').describe('The BigQuery table id.'),
  'tableProjectId?': type('string').describe(
    'The ID of a BigQuery project the table belongs to. If not specified, the project_id is assumed.',
  ),
}).describe(
  'Specifies a BigQuery table definition. Only [native tables](https://cloud.google.com/bigquery/docs/tables-intro) are allowed.',
)

export type BigQueryTableSpec = typeof BigQueryTableSpecSchema.infer

export const BigQueryDataSourceSpecSchema = type({
  'projectId?': type('string').describe(
    'The ID of a BigQuery enabled Google Cloud project with a billing account attached. For any queries executed against the data source, the project is charged.',
  ),
  'querySpec?': BigQueryQuerySpecSchema.describe('A BigQueryQuerySpec.'),
  'tableSpec?': BigQueryTableSpecSchema.describe('A BigQueryTableSpec.'),
}).describe("The specification of a BigQuery data source that's connected to a sheet.")

export type BigQueryDataSourceSpec = typeof BigQueryDataSourceSpecSchema.infer

export const DataSourceParameterSchema = type({
  'name?': type('string').describe(
    'Named parameter. Must be a legitimate identifier for the DataSource that supports it. For example, [BigQuery identifier](https://cloud.google.com/bigquery/docs/reference/standard-sql/lexical#identifiers).',
  ),
  'namedRangeId?': type('string').describe('ID of a NamedRange. Its size must be 1x1.'),
  'range?': GridRangeSchema.describe(
    'A range that contains the value of the parameter. Its size must be 1x1.',
  ),
}).describe(
  "A parameter in a data source's query. The parameter allows the user to pass in values from the spreadsheet into a query.",
)

export type DataSourceParameter = typeof DataSourceParameterSchema.infer

export const DataSourceSpecSchema = type({
  'bigQuery?': BigQueryDataSourceSpecSchema.describe('A BigQueryDataSourceSpec.'),
  'parameters?': type(DataSourceParameterSchema)
    .array()
    .describe('The parameters of the data source, used when querying the data source.'),
}).describe(
  'This specifies the details of the data source. For example, for BigQuery, this specifies information about the BigQuery source.',
)

export type DataSourceSpec = typeof DataSourceSpecSchema.infer

export const DataSourceSchema = type({
  'calculatedColumns?': type(DataSourceColumnSchema)
    .array()
    .describe('All calculated columns in the data source.'),
  'dataSourceId?': type('string').describe(
    'The spreadsheet-scoped unique ID that identifies the data source. Example: 1080547365.',
  ),
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the Sheet connected with the data source. The field cannot be changed once set. When creating a data source, an associated DATA_SOURCE sheet is also created, if the field is not specified, the ID of the created sheet will be randomly generated.',
  ),
  'spec?': DataSourceSpecSchema.describe(
    'The DataSourceSpec for the data source connected with this spreadsheet.',
  ),
}).describe('Information about an external data source in the spreadsheet.')

export type DataSource = typeof DataSourceSchema.infer

export const AddDataSourceRequestSchema = type({
  'dataSource?': DataSourceSchema.describe('The data source to add.'),
}).describe(
  'Adds a data source. After the data source is added successfully, an associated DATA_SOURCE sheet is created and an execution is triggered to refresh the sheet to read data from the data source. The request requires an additional `bigquery.readonly` OAuth scope.',
)

export type AddDataSourceRequest = typeof AddDataSourceRequestSchema.infer

export const AddDataSourceResponseSchema = type({
  'dataExecutionStatus?': DataExecutionStatusSchema.describe('The data execution status.'),
  'dataSource?': DataSourceSchema.describe('The data source that was created.'),
}).describe('The result of adding a data source.')

export type AddDataSourceResponse = typeof AddDataSourceResponseSchema.infer

export const DimensionRangeSchema = type({
  'dimension?': type("'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'").describe(
    'The dimension of the span.',
  ),
  'endIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The end (exclusive) of the span, or not set if unbounded.',
  ),
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sheet this span is on.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The start (inclusive) of the span, or not set if unbounded.',
  ),
}).describe(
  'A range along a single dimension on a sheet. All indexes are zero-based. Indexes are half open: the start index is inclusive and the end index is exclusive. Missing indexes indicate the range is unbounded on that side.',
)

export type DimensionRange = typeof DimensionRangeSchema.infer

export const AddDimensionGroupRequestSchema = type({
  'range?': DimensionRangeSchema.describe('The range over which to create a group.'),
}).describe(
  "Creates a group over the specified range. If the requested range is a superset of the range of an existing group G, then the depth of G is incremented and this new group G' has the depth of that group. For example, a group [C:D, depth 1] + [B:E] results in groups [B:E, depth 1] and [C:D, depth 2]. If the requested range is a subset of the range of an existing group G, then the depth of the new group G' becomes one greater than the depth of G. For example, a group [B:E, depth 1] + [C:D] results in groups [B:E, depth 1] and [C:D, depth 2]. If the requested range starts before and ends within, or starts within and ends after, the range of an existing group G, then the range of the existing group G becomes the union of the ranges, and the new group G' has depth one greater than the depth of G and range as the intersection of the ranges. For example, a group [B:D, depth 1] + [C:E] results in groups [B:E, depth 1] and [C:D, depth 2].",
)

export type AddDimensionGroupRequest = typeof AddDimensionGroupRequestSchema.infer

export const DimensionGroupSchema = type({
  'collapsed?': type('boolean').describe(
    "This field is true if this group is collapsed. A collapsed group remains collapsed if an overlapping group at a shallower depth is expanded. A true value does not imply that all dimensions within the group are hidden, since a dimension's visibility can change independently from this group property. However, when this property is updated, all dimensions within it are set to hidden if this field is true, or set to visible if this field is false.",
  ),
  'depth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The depth of the group, representing how many groups have a range that wholly contains the range of this group.',
  ),
  'range?': DimensionRangeSchema.describe('The range over which this group exists.'),
}).describe(
  'A group over an interval of rows or columns on a sheet, which can contain or be contained within other groups. A group can be collapsed or expanded as a unit on the sheet.',
)

export type DimensionGroup = typeof DimensionGroupSchema.infer

export const AddDimensionGroupResponseSchema = type({
  'dimensionGroups?': type(DimensionGroupSchema)
    .array()
    .describe('All groups of a dimension after adding a group to that dimension.'),
}).describe('The result of adding a group.')

export type AddDimensionGroupResponse = typeof AddDimensionGroupResponseSchema.infer

export const FilterViewSchema = type({
  'criteria?': type({ '[string]': FilterCriteriaSchema }).describe(
    "The criteria for showing/hiding values per column. The map's key is the column index, and the value is the criteria for that column. This field is deprecated in favor of filter_specs.",
  ),
  'filterSpecs?': type(FilterSpecSchema)
    .array()
    .describe(
      'The filter criteria for showing/hiding values per column. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
    ),
  'filterViewId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the filter view.',
  ),
  'namedRangeId?': type('string').describe(
    'The named range this filter view is backed by, if any. When writing, only one of range or named_range_id may be set.',
  ),
  'range?': GridRangeSchema.describe(
    'The range this filter view covers. When writing, only one of range or named_range_id may be set.',
  ),
  'sortSpecs?': type(SortSpecSchema)
    .array()
    .describe(
      'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
    ),
  'title?': type('string').describe('The name of the filter view.'),
}).describe('A filter view.')

export type FilterView = typeof FilterViewSchema.infer

export const AddFilterViewRequestSchema = type({
  'filter?': FilterViewSchema.describe(
    'The filter to add. The filterViewId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a filter that already exists.)',
  ),
}).describe('Adds a filter view.')

export type AddFilterViewRequest = typeof AddFilterViewRequestSchema.infer

export const AddFilterViewResponseSchema = type({
  'filter?': FilterViewSchema.describe('The newly added filter view.'),
}).describe('The result of adding a filter view.')

export type AddFilterViewResponse = typeof AddFilterViewResponseSchema.infer

export const NamedRangeSchema = type({
  'name?': type('string').describe('The name of the named range.'),
  'namedRangeId?': type('string').describe('The ID of the named range.'),
  'range?': GridRangeSchema.describe('The range this represents.'),
}).describe('A named range.')

export type NamedRange = typeof NamedRangeSchema.infer

export const AddNamedRangeRequestSchema = type({
  'namedRange?': NamedRangeSchema.describe(
    'The named range to add. The namedRangeId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a range that already exists.)',
  ),
}).describe('Adds a named range to the spreadsheet.')

export type AddNamedRangeRequest = typeof AddNamedRangeRequestSchema.infer

export const AddNamedRangeResponseSchema = type({
  'namedRange?': NamedRangeSchema.describe('The named range to add.'),
}).describe('The result of adding a named range.')

export type AddNamedRangeResponse = typeof AddNamedRangeResponseSchema.infer

export const EditorsSchema = type({
  'domainUsersCanEdit?': type('boolean').describe(
    "True if anyone in the document's domain has edit access to the protected range. Domain protection is only supported on documents within a domain.",
  ),
  'groups?': type('string[]').describe(
    'The email addresses of groups with edit access to the protected range.',
  ),
  'users?': type('string[]').describe(
    'The email addresses of users with edit access to the protected range.',
  ),
}).describe('The editors of a protected range.')

export type Editors = typeof EditorsSchema.infer

export const ProtectedRangeSchema = type({
  'description?': type('string').describe('The description of this protected range.'),
  'editors?': EditorsSchema.describe(
    'The users and groups with edit access to the protected range. This field is only visible to users with edit access to the protected range and the document. Editors are not supported with warning_only protection.',
  ),
  'namedRangeId?': type('string').describe(
    'The named range this protected range is backed by, if any. When writing, only one of range or named_range_id may be set.',
  ),
  'protectedRangeId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The ID of the protected range. This field is read-only.'),
  'range?': GridRangeSchema.describe(
    'The range that is being protected. The range may be fully unbounded, in which case this is considered a protected sheet. When writing, only one of range or named_range_id may be set.',
  ),
  'requestingUserCanEdit?': type('boolean').describe(
    'True if the user who requested this protected range can edit the protected area. This field is read-only.',
  ),
  'unprotectedRanges?': type(GridRangeSchema)
    .array()
    .describe(
      'The list of unprotected ranges within a protected sheet. Unprotected ranges are only supported on protected sheets.',
    ),
  'warningOnly?': type('boolean').describe(
    'True if this protected range will show a warning when editing. Warning-based protection means that every user can edit data in the protected range, except editing will prompt a warning asking the user to confirm the edit. When writing: if this field is true, then editors are ignored. Additionally, if this field is changed from true to false and the `editors` field is not set (nor included in the field mask), then the editors will be set to all the editors in the document.',
  ),
}).describe('A protected range.')

export type ProtectedRange = typeof ProtectedRangeSchema.infer

export const AddProtectedRangeRequestSchema = type({
  'protectedRange?': ProtectedRangeSchema.describe(
    'The protected range to be added. The protectedRangeId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a range that already exists.)',
  ),
}).describe('Adds a new protected range.')

export type AddProtectedRangeRequest = typeof AddProtectedRangeRequestSchema.infer

export const AddProtectedRangeResponseSchema = type({
  'protectedRange?': ProtectedRangeSchema.describe('The newly added protected range.'),
}).describe('The result of adding a new protected range.')

export type AddProtectedRangeResponse = typeof AddProtectedRangeResponseSchema.infer

export const DataSourceSheetPropertiesSchema = type({
  'columns?': type(DataSourceColumnSchema)
    .array()
    .describe('The columns displayed on the sheet, corresponding to the values in RowData.'),
  'dataExecutionStatus?': DataExecutionStatusSchema.describe('The data execution status.'),
  'dataSourceId?': type('string').describe('ID of the DataSource the sheet is connected to.'),
}).describe('Additional properties of a DATA_SOURCE sheet.')

export type DataSourceSheetProperties = typeof DataSourceSheetPropertiesSchema.infer

export const GridPropertiesSchema = type({
  'columnCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of columns in the grid.',
  ),
  'columnGroupControlAfter?': type('boolean').describe(
    'True if the column grouping control toggle is shown after the group.',
  ),
  'frozenColumnCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of columns that are frozen in the grid.'),
  'frozenRowCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of rows that are frozen in the grid.',
  ),
  'hideGridlines?': type('boolean').describe("True if the grid isn't showing gridlines in the UI."),
  'rowCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of rows in the grid.',
  ),
  'rowGroupControlAfter?': type('boolean').describe(
    'True if the row grouping control toggle is shown after the group.',
  ),
}).describe('Properties of a grid.')

export type GridProperties = typeof GridPropertiesSchema.infer

export const SheetPropertiesSchema = type({
  'dataSourceSheetProperties?': DataSourceSheetPropertiesSchema.describe(
    'Output only. If present, the field contains DATA_SOURCE sheet specific properties.',
  ),
  'gridProperties?': GridPropertiesSchema.describe(
    'Additional properties of the sheet if this sheet is a grid. (If the sheet is an object sheet, containing a chart or image, then this field will be absent.) When writing it is an error to set any grid properties on non-grid sheets. If this sheet is a DATA_SOURCE sheet, this field is output only but contains the properties that reflect how a data source sheet is rendered in the UI, e.g. row_count.',
  ),
  'hidden?': type('boolean').describe(
    "True if the sheet is hidden in the UI, false if it's visible.",
  ),
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the sheet within the spreadsheet. When adding or updating sheet properties, if this field is excluded then the sheet is added or moved to the end of the sheet list. When updating sheet indices or inserting sheets, movement is considered in "before the move" indexes. For example, if there were three sheets (S1, S2, S3) in order to move S1 ahead of S2 the index would have to be set to 2. A sheet index update request is ignored if the requested index is identical to the sheets current index or if the requested new index is equal to the current sheet index + 1.',
  ),
  'rightToLeft?': type('boolean').describe(
    'True if the sheet is an RTL sheet instead of an LTR sheet.',
  ),
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the sheet. Must be non-negative. This field cannot be changed once set.',
  ),
  'sheetType?': type("'SHEET_TYPE_UNSPECIFIED' | 'GRID' | 'OBJECT' | 'DATA_SOURCE'").describe(
    'The type of sheet. Defaults to GRID. This field cannot be changed once set.',
  ),
  'tabColor?': ColorSchema.describe(
    'The color of the tab in the UI. Deprecated: Use tab_color_style.',
  ),
  'tabColorStyle?': ColorStyleSchema.describe(
    'The color of the tab in the UI. If tab_color is also set, this field takes precedence.',
  ),
  'title?': type('string').describe('The name of the sheet.'),
}).describe('Properties of a sheet.')

export type SheetProperties = typeof SheetPropertiesSchema.infer

export const AddSheetRequestSchema = type({
  'properties?': SheetPropertiesSchema.describe(
    'The properties the new sheet should have. All properties are optional. The sheetId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a sheet that already exists.)',
  ),
}).describe(
  "Adds a new sheet. When a sheet is added at a given index, all subsequent sheets' indexes are incremented. To add an object sheet, use AddChartRequest instead and specify EmbeddedObjectPosition.sheetId or EmbeddedObjectPosition.newSheet.",
)

export type AddSheetRequest = typeof AddSheetRequestSchema.infer

export const AddSheetResponseSchema = type({
  'properties?': SheetPropertiesSchema.describe('The properties of the newly added sheet.'),
}).describe('The result of adding a sheet.')

export type AddSheetResponse = typeof AddSheetResponseSchema.infer

export const SlicerSpecSchema = type({
  'applyToPivotTables?': type('boolean').describe(
    'True if the filter should apply to pivot tables. If not set, default to `True`.',
  ),
  'backgroundColor?': ColorSchema.describe(
    'The background color of the slicer. Deprecated: Use background_color_style.',
  ),
  'backgroundColorStyle?': ColorStyleSchema.describe(
    'The background color of the slicer. If background_color is also set, this field takes precedence.',
  ),
  'columnIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based column index in the data table on which the filter is applied to.',
  ),
  'dataRange?': GridRangeSchema.describe('The data range of the slicer.'),
  'filterCriteria?': FilterCriteriaSchema.describe('The filtering criteria of the slicer.'),
  'horizontalAlignment?': type(
    "'HORIZONTAL_ALIGN_UNSPECIFIED' | 'LEFT' | 'CENTER' | 'RIGHT'",
  ).describe('The horizontal alignment of title in the slicer. If unspecified, defaults to `LEFT`'),
  'textFormat?': TextFormatSchema.describe(
    'The text format of title in the slicer. The link field is not supported.',
  ),
  'title?': type('string').describe('The title of the slicer.'),
}).describe('The specifications of a slicer.')

export type SlicerSpec = typeof SlicerSpecSchema.infer

export const SlicerSchema = type({
  'position?': EmbeddedObjectPositionSchema.describe(
    'The position of the slicer. Note that slicer can be positioned only on existing sheet. Also, width and height of slicer can be automatically adjusted to keep it within permitted limits.',
  ),
  'slicerId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the slicer.',
  ),
  'spec?': SlicerSpecSchema.describe('The specification of the slicer.'),
}).describe('A slicer in a sheet.')

export type Slicer = typeof SlicerSchema.infer

export const AddSlicerRequestSchema = type({
  'slicer?': SlicerSchema.describe(
    'The slicer that should be added to the spreadsheet, including the position where it should be placed. The slicerId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a slicer that already exists.)',
  ),
}).describe('Adds a slicer to a sheet in the spreadsheet.')

export type AddSlicerRequest = typeof AddSlicerRequestSchema.infer

export const AddSlicerResponseSchema = type({
  'slicer?': SlicerSchema.describe('The newly added slicer.'),
}).describe('The result of adding a slicer to a spreadsheet.')

export type AddSlicerResponse = typeof AddSlicerResponseSchema.infer

export const DataSourceFormulaSchema = type({
  'dataExecutionStatus?': DataExecutionStatusSchema.describe(
    'Output only. The data execution status.',
  ),
  'dataSourceId?': type('string').describe(
    'The ID of the data source the formula is associated with.',
  ),
}).describe('A data source formula.')

export type DataSourceFormula = typeof DataSourceFormulaSchema.infer

export const DataSourceTableSchema = type({
  'columnSelectionType?': type(
    "'DATA_SOURCE_TABLE_COLUMN_SELECTION_TYPE_UNSPECIFIED' | 'SELECTED' | 'SYNC_ALL'",
  ).describe('The type to select columns for the data source table. Defaults to SELECTED.'),
  'columns?': type(DataSourceColumnReferenceSchema)
    .array()
    .describe(
      'Columns selected for the data source table. The column_selection_type must be SELECTED.',
    ),
  'dataExecutionStatus?': DataExecutionStatusSchema.describe(
    'Output only. The data execution status.',
  ),
  'dataSourceId?': type('string').describe(
    'The ID of the data source the data source table is associated with.',
  ),
  'filterSpecs?': type(FilterSpecSchema)
    .array()
    .describe('Filter specifications in the data source table.'),
  'rowLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The limit of rows to return. If not set, a default limit is applied. Please refer to the Sheets editor for the default and max limit.',
  ),
  'sortSpecs?': type(SortSpecSchema)
    .array()
    .describe(
      'Sort specifications in the data source table. The result of the data source table is sorted based on the sort specifications in order.',
    ),
}).describe(
  'A data source table, which allows the user to import a static table of data from the DataSource into Sheets. This is also known as "Extract" in the Sheets editor.',
)

export type DataSourceTable = typeof DataSourceTableSchema.infer

export const DataValidationRuleSchema = type({
  'condition?': BooleanConditionSchema.describe('The condition that data in the cell must match.'),
  'inputMessage?': type('string').describe(
    'A message to show the user when adding data to the cell.',
  ),
  'showCustomUi?': type('boolean').describe(
    'True if the UI should be customized based on the kind of condition. If true, "List" conditions will show a dropdown.',
  ),
  'strict?': type('boolean').describe('True if invalid data should be rejected.'),
}).describe('A data validation rule.')

export type DataValidationRule = typeof DataValidationRuleSchema.infer

export const ErrorValueSchema = type({
  'message?': type('string').describe(
    "A message with more information about the error (in the spreadsheet's locale).",
  ),
  'type?': type(
    "'ERROR_TYPE_UNSPECIFIED' | 'ERROR' | 'NULL_VALUE' | 'DIVIDE_BY_ZERO' | 'VALUE' | 'REF' | 'NAME' | 'NUM' | 'N_A' | 'LOADING'",
  ).describe('The type of error.'),
}).describe('An error in a cell.')

export type ErrorValue = typeof ErrorValueSchema.infer

export const ExtendedValueSchema = type({
  'boolValue?': type('boolean').describe('Represents a boolean value.'),
  'errorValue?': ErrorValueSchema.describe('Represents an error. This field is read-only.'),
  'formulaValue?': type('string').describe('Represents a formula.'),
  'numberValue?': type('number').describe(
    'Represents a double value. Note: Dates, Times and DateTimes are represented as doubles in SERIAL_NUMBER format.',
  ),
  'stringValue?': type('string').describe(
    'Represents a string value. Leading single quotes are not included. For example, if the user typed `\'123` into the UI, this would be represented as a `stringValue` of `"123"`.',
  ),
}).describe('The kinds of value that a cell in a spreadsheet can have.')

export type ExtendedValue = typeof ExtendedValueSchema.infer

export const PivotGroupLimitSchema = type({
  'applyOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The order in which the group limit is applied to the pivot table. Pivot group limits are applied from lower to higher order number. Order numbers are normalized to consecutive integers from 0. For write request, to fully customize the applying orders, all pivot group limits should have this field set with an unique number. Otherwise, the order is determined by the index in the PivotTable.rows list and then the PivotTable.columns list.',
  ),
  'countLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The count limit.',
  ),
}).describe('The count limit on rows or columns in the pivot group.')

export type PivotGroupLimit = typeof PivotGroupLimitSchema.infer

export const DateTimeRuleSchema = type({
  'type?': type(
    "'DATE_TIME_RULE_TYPE_UNSPECIFIED' | 'SECOND' | 'MINUTE' | 'HOUR' | 'HOUR_MINUTE' | 'HOUR_MINUTE_AMPM' | 'DAY_OF_WEEK' | 'DAY_OF_YEAR' | 'DAY_OF_MONTH' | 'DAY_MONTH' | 'MONTH' | 'QUARTER' | 'YEAR' | 'YEAR_MONTH' | 'YEAR_QUARTER' | 'YEAR_MONTH_DAY'",
  ).describe('The type of date-time grouping to apply.'),
}).describe(
  'Allows you to organize the date-time values in a source data column into buckets based on selected parts of their date or time values. For example, consider a pivot table showing sales transactions by date: +----------+--------------+ | Date | SUM of Sales | +----------+--------------+ | 1/1/2017 | $621.14 | | 2/3/2017 | $708.84 | | 5/8/2017 | $326.84 | ... +----------+--------------+ Applying a date-time group rule with a DateTimeRuleType of YEAR_MONTH results in the following pivot table. +--------------+--------------+ | Grouped Date | SUM of Sales | +--------------+--------------+ | 2017-Jan | $53,731.78 | | 2017-Feb | $83,475.32 | | 2017-Mar | $94,385.05 | ... +--------------+--------------+',
)

export type DateTimeRule = typeof DateTimeRuleSchema.infer

export const HistogramRuleSchema = type({
  'end?': type('number').describe(
    'The maximum value at which items are placed into buckets of constant size. Values above end are lumped into a single bucket. This field is optional.',
  ),
  'interval?': type('number').describe(
    'The size of the buckets that are created. Must be positive.',
  ),
  'start?': type('number').describe(
    'The minimum value at which items are placed into buckets of constant size. Values below start are lumped into a single bucket. This field is optional.',
  ),
}).describe(
  'Allows you to organize the numeric values in a source data column into buckets of a constant size. All values from HistogramRule.start to HistogramRule.end are placed into groups of size HistogramRule.interval. In addition, all values below HistogramRule.start are placed in one group, and all values above HistogramRule.end are placed in another. Only HistogramRule.interval is required, though if HistogramRule.start and HistogramRule.end are both provided, HistogramRule.start must be less than HistogramRule.end. For example, a pivot table showing average purchase amount by age that has 50+ rows: +-----+-------------------+ | Age | AVERAGE of Amount | +-----+-------------------+ | 16 | $27.13 | | 17 | $5.24 | | 18 | $20.15 | ... +-----+-------------------+ could be turned into a pivot table that looks like the one below by applying a histogram group rule with a HistogramRule.start of 25, an HistogramRule.interval of 20, and an HistogramRule.end of 65. +-------------+-------------------+ | Grouped Age | AVERAGE of Amount | +-------------+-------------------+ | < 25 | $19.34 | | 25-45 | $31.43 | | 45-65 | $35.87 | | > 65 | $27.55 | +-------------+-------------------+ | Grand Total | $29.12 | +-------------+-------------------+',
)

export type HistogramRule = typeof HistogramRuleSchema.infer

export const ManualRuleGroupSchema = type({
  'groupName?': ExtendedValueSchema.describe(
    'The group name, which must be a string. Each group in a given ManualRule must have a unique group name.',
  ),
  'items?': type(ExtendedValueSchema)
    .array()
    .describe(
      'The items in the source data that should be placed into this group. Each item may be a string, number, or boolean. Items may appear in at most one group within a given ManualRule. Items that do not appear in any group will appear on their own.',
    ),
}).describe(
  'A group name and a list of items from the source data that should be placed in the group with this name.',
)

export type ManualRuleGroup = typeof ManualRuleGroupSchema.infer

export const ManualRuleSchema = type({
  'groups?': type(ManualRuleGroupSchema)
    .array()
    .describe(
      'The list of group names and the corresponding items from the source data that map to each group name.',
    ),
}).describe(
  "Allows you to manually organize the values in a source data column into buckets with names of your choosing. For example, a pivot table that aggregates population by state: +-------+-------------------+ | State | SUM of Population | +-------+-------------------+ | AK | 0.7 | | AL | 4.8 | | AR | 2.9 | ... +-------+-------------------+ could be turned into a pivot table that aggregates population by time zone by providing a list of groups (for example, groupName = 'Central', items = ['AL', 'AR', 'IA', ...]) to a manual group rule. Note that a similar effect could be achieved by adding a time zone column to the source data and adjusting the pivot table. +-----------+-------------------+ | Time Zone | SUM of Population | +-----------+-------------------+ | Central | 106.3 | | Eastern | 151.9 | | Mountain | 17.4 | ... +-----------+-------------------+",
)

export type ManualRule = typeof ManualRuleSchema.infer

export const PivotGroupRuleSchema = type({
  'dateTimeRule?': DateTimeRuleSchema.describe('A DateTimeRule.'),
  'histogramRule?': HistogramRuleSchema.describe('A HistogramRule.'),
  'manualRule?': ManualRuleSchema.describe('A ManualRule.'),
}).describe(
  'An optional setting on a PivotGroup that defines buckets for the values in the source data column rather than breaking out each individual value. Only one PivotGroup with a group rule may be added for each column in the source data, though on any given column you may add both a PivotGroup that has a rule and a PivotGroup that does not.',
)

export type PivotGroupRule = typeof PivotGroupRuleSchema.infer

export const PivotGroupSortValueBucketSchema = type({
  'buckets?': type(ExtendedValueSchema)
    .array()
    .describe(
      'Determines the bucket from which values are chosen to sort. For example, in a pivot table with one row group & two column groups, the row group can list up to two values. The first value corresponds to a value within the first column group, and the second value corresponds to a value in the second column group. If no values are listed, this would indicate that the row should be sorted according to the "Grand Total" over the column groups. If a single value is listed, this would correspond to using the "Total" of that bucket.',
    ),
  'valuesIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The offset in the PivotTable.values list which the values in this grouping should be sorted by.',
  ),
}).describe('Information about which values in a pivot group should be used for sorting.')

export type PivotGroupSortValueBucket = typeof PivotGroupSortValueBucketSchema.infer

export const PivotGroupValueMetadataSchema = type({
  'collapsed?': type('boolean').describe(
    'True if the data corresponding to the value is collapsed.',
  ),
  'value?': ExtendedValueSchema.describe(
    'The calculated value the metadata corresponds to. (Note that formulaValue is not valid, because the values will be calculated.)',
  ),
}).describe('Metadata about a value in a pivot grouping.')

export type PivotGroupValueMetadata = typeof PivotGroupValueMetadataSchema.infer

export const PivotGroupSchema = type({
  'dataSourceColumnReference?': DataSourceColumnReferenceSchema.describe(
    'The reference to the data source column this grouping is based on.',
  ),
  'groupLimit?': PivotGroupLimitSchema.describe(
    'The count limit on rows or columns to apply to this pivot group.',
  ),
  'groupRule?': PivotGroupRuleSchema.describe('The group rule to apply to this row/column group.'),
  'label?': type('string').describe(
    "The labels to use for the row/column groups which can be customized. For example, in the following pivot table, the row label is `Region` (which could be renamed to `State`) and the column label is `Product` (which could be renamed `Item`). Pivot tables created before December 2017 do not have header labels. If you'd like to add header labels to an existing pivot table, please delete the existing pivot table and then create a new pivot table with same parameters. +--------------+---------+-------+ | SUM of Units | Product | | | Region | Pen | Paper | +--------------+---------+-------+ | New York | 345 | 98 | | Oregon | 234 | 123 | | Tennessee | 531 | 415 | +--------------+---------+-------+ | Grand Total | 1110 | 636 | +--------------+---------+-------+",
  ),
  'repeatHeadings?': type('boolean').describe(
    'True if the headings in this pivot group should be repeated. This is only valid for row groupings and is ignored by columns. By default, we minimize repetition of headings by not showing higher level headings where they are the same. For example, even though the third row below corresponds to "Q1 Mar", "Q1" is not shown because it is redundant with previous rows. Setting repeat_headings to true would cause "Q1" to be repeated for "Feb" and "Mar". +--------------+ | Q1 | Jan | | | Feb | | | Mar | +--------+-----+ | Q1 Total | +--------------+',
  ),
  'showTotals?': type('boolean').describe(
    'True if the pivot table should include the totals for this grouping.',
  ),
  'sortOrder?': type("'SORT_ORDER_UNSPECIFIED' | 'ASCENDING' | 'DESCENDING'").describe(
    'The order the values in this group should be sorted.',
  ),
  'sourceColumnOffset?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The column offset of the source range that this grouping is based on. For example, if the source was `C10:E15`, a `sourceColumnOffset` of `0` means this group refers to column `C`, whereas the offset `1` would refer to column `D`.',
  ),
  'valueBucket?': PivotGroupSortValueBucketSchema.describe(
    "The bucket of the opposite pivot group to sort by. If not specified, sorting is alphabetical by this group's values.",
  ),
  'valueMetadata?': type(PivotGroupValueMetadataSchema)
    .array()
    .describe('Metadata about values in the grouping.'),
}).describe('A single grouping (either row or column) in a pivot table.')

export type PivotGroup = typeof PivotGroupSchema.infer

export const PivotFilterCriteriaSchema = type({
  'condition?': BooleanConditionSchema.describe(
    'A condition that must be true for values to be shown. (`visibleValues` does not override this -- even if a value is listed there, it is still hidden if it does not meet the condition.) Condition values that refer to ranges in A1-notation are evaluated relative to the pivot table sheet. References are treated absolutely, so are not filled down the pivot table. For example, a condition value of `=A1` on "Pivot Table 1" is treated as `\'Pivot Table 1\'!$A$1`. The source data of the pivot table can be referenced by column header name. For example, if the source data has columns named "Revenue" and "Cost" and a condition is applied to the "Revenue" column with type `NUMBER_GREATER` and value `=Cost`, then only columns where "Revenue" > "Cost" are included.',
  ),
  'visibleByDefault?': type('boolean').describe(
    'Whether values are visible by default. If true, the visible_values are ignored, all values that meet condition (if specified) are shown. If false, values that are both in visible_values and meet condition are shown.',
  ),
  'visibleValues?': type('string[]').describe(
    'Values that should be included. Values not listed here are excluded.',
  ),
}).describe('Criteria for showing/hiding rows in a pivot table.')

export type PivotFilterCriteria = typeof PivotFilterCriteriaSchema.infer

export const PivotFilterSpecSchema = type({
  'columnOffsetIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The zero-based column offset of the source range.'),
  'dataSourceColumnReference?': DataSourceColumnReferenceSchema.describe(
    'The reference to the data source column.',
  ),
  'filterCriteria?': PivotFilterCriteriaSchema.describe('The criteria for the column.'),
}).describe('The pivot table filter criteria associated with a specific source column offset.')

export type PivotFilterSpec = typeof PivotFilterSpecSchema.infer

export const PivotValueSchema = type({
  'calculatedDisplayType?': type(
    "'PIVOT_VALUE_CALCULATED_DISPLAY_TYPE_UNSPECIFIED' | 'PERCENT_OF_ROW_TOTAL' | 'PERCENT_OF_COLUMN_TOTAL' | 'PERCENT_OF_GRAND_TOTAL'",
  ).describe(
    'If specified, indicates that pivot values should be displayed as the result of a calculation with another pivot value. For example, if calculated_display_type is specified as PERCENT_OF_GRAND_TOTAL, all the pivot values are displayed as the percentage of the grand total. In the Sheets editor, this is referred to as "Show As" in the value section of a pivot table.',
  ),
  'dataSourceColumnReference?': DataSourceColumnReferenceSchema.describe(
    'The reference to the data source column that this value reads from.',
  ),
  'formula?': type('string').describe(
    'A custom formula to calculate the value. The formula must start with an `=` character.',
  ),
  'name?': type('string').describe('A name to use for the value.'),
  'sourceColumnOffset?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The column offset of the source range that this value reads from. For example, if the source was `C10:E15`, a `sourceColumnOffset` of `0` means this value refers to column `C`, whereas the offset `1` would refer to column `D`.',
  ),
  'summarizeFunction?': type(
    "'PIVOT_STANDARD_VALUE_FUNCTION_UNSPECIFIED' | 'SUM' | 'COUNTA' | 'COUNT' | 'COUNTUNIQUE' | 'AVERAGE' | 'MAX' | 'MIN' | 'MEDIAN' | 'PRODUCT' | 'STDEV' | 'STDEVP' | 'VAR' | 'VARP' | 'CUSTOM'",
  ).describe(
    'A function to summarize the value. If formula is set, the only supported values are SUM and CUSTOM. If sourceColumnOffset is set, then `CUSTOM` is not supported.',
  ),
}).describe('The definition of how a value in a pivot table should be calculated.')

export type PivotValue = typeof PivotValueSchema.infer

export const PivotTableSchema = type({
  'columns?': type(PivotGroupSchema).array().describe('Each column grouping in the pivot table.'),
  'criteria?': type({ '[string]': PivotFilterCriteriaSchema }).describe(
    "An optional mapping of filters per source column offset. The filters are applied before aggregating data into the pivot table. The map's key is the column offset of the source range that you want to filter, and the value is the criteria for that column. For example, if the source was `C10:E15`, a key of `0` will have the filter for column `C`, whereas the key `1` is for column `D`. This field is deprecated in favor of filter_specs.",
  ),
  'dataExecutionStatus?': DataExecutionStatusSchema.describe(
    'Output only. The data execution status for data source pivot tables.',
  ),
  'dataSourceId?': type('string').describe(
    'The ID of the data source the pivot table is reading data from.',
  ),
  'filterSpecs?': type(PivotFilterSpecSchema)
    .array()
    .describe(
      'The filters applied to the source columns before aggregating data for the pivot table. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
    ),
  'rows?': type(PivotGroupSchema).array().describe('Each row grouping in the pivot table.'),
  'source?': GridRangeSchema.describe('The range the pivot table is reading data from.'),
  'valueLayout?': type("'HORIZONTAL' | 'VERTICAL'").describe(
    'Whether values should be listed horizontally (as columns) or vertically (as rows).',
  ),
  'values?': type(PivotValueSchema)
    .array()
    .describe('A list of values to include in the pivot table.'),
}).describe('A pivot table.')

export type PivotTable = typeof PivotTableSchema.infer

export const TextFormatRunSchema = type({
  'format?': TextFormatSchema.describe(
    "The format of this run. Absent values inherit the cell's format.",
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based character index where this run starts, in UTF-16 code units.',
  ),
}).describe(
  'A run of a text format. The format of this run continues until the start index of the next run. When updating, all fields must be set.',
)

export type TextFormatRun = typeof TextFormatRunSchema.infer

export const CellDataSchema = type({
  'dataSourceFormula?': DataSourceFormulaSchema.describe(
    'Output only. Information about a data source formula on the cell. The field is set if user_entered_value is a formula referencing some DATA_SOURCE sheet, e.g. `=SUM(DataSheet!Column)`.',
  ),
  'dataSourceTable?': DataSourceTableSchema.describe(
    'A data source table anchored at this cell. The size of data source table itself is computed dynamically based on its configuration. Only the first cell of the data source table contains the data source table definition. The other cells will contain the display values of the data source table result in their effective_value fields.',
  ),
  'dataValidation?': DataValidationRuleSchema.describe(
    'A data validation rule on the cell, if any. When writing, the new data validation rule will overwrite any prior rule.',
  ),
  'effectiveFormat?': CellFormatSchema.describe(
    'The effective format being used by the cell. This includes the results of applying any conditional formatting and, if the cell contains a formula, the computed number format. If the effective format is the default format, effective format will not be written. This field is read-only.',
  ),
  'effectiveValue?': ExtendedValueSchema.describe(
    'The effective value of the cell. For cells with formulas, this is the calculated value. For cells with literals, this is the same as the user_entered_value. This field is read-only.',
  ),
  'formattedValue?': type('string').describe(
    "The formatted value of the cell. This is the value as it's shown to the user. This field is read-only.",
  ),
  'hyperlink?': type('string').describe(
    'A hyperlink this cell points to, if any. If the cell contains multiple hyperlinks, this field will be empty. This field is read-only. To set it, use a `=HYPERLINK` formula in the userEnteredValue.formulaValue field. A cell-level link can also be set from the userEnteredFormat.textFormat field. Alternatively, set a hyperlink in the textFormatRun.format.link field that spans the entire cell.',
  ),
  'note?': type('string').describe('Any note on the cell.'),
  'pivotTable?': PivotTableSchema.describe(
    'A pivot table anchored at this cell. The size of pivot table itself is computed dynamically based on its data, grouping, filters, values, etc. Only the top-left cell of the pivot table contains the pivot table definition. The other cells will contain the calculated values of the results of the pivot in their effective_value fields.',
  ),
  'textFormatRuns?': type(TextFormatRunSchema)
    .array()
    .describe(
      'Runs of rich text applied to subsections of the cell. Runs are only valid on user entered strings, not formulas, bools, or numbers. Properties of a run start at a specific index in the text and continue until the next run. Runs will inherit the properties of the cell unless explicitly changed. When writing, the new runs will overwrite any prior runs. When writing a new user_entered_value, previous runs are erased.',
    ),
  'userEnteredFormat?': CellFormatSchema.describe(
    'The format the user entered for the cell. When writing, the new format will be merged with the existing format.',
  ),
  'userEnteredValue?': ExtendedValueSchema.describe(
    "The value the user entered in the cell. e.g., `1234`, `'Hello'`, or `=NOW()` Note: Dates, Times and DateTimes are represented as doubles in serial number format.",
  ),
}).describe('Data about a specific cell.')

export type CellData = typeof CellDataSchema.infer

export const RowDataSchema = type({
  'values?': type(CellDataSchema).array().describe('The values in the row, one per column.'),
}).describe('Data about each cell in a row.')

export type RowData = typeof RowDataSchema.infer

export const AppendCellsRequestSchema = type({
  'fields?': type('string').describe(
    'The fields of CellData that should be updated. At least one field must be specified. The root is the CellData; \'row.values.\' should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
  'rows?': type(RowDataSchema).array().describe('The data to append.'),
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sheet ID to append the data to.',
  ),
}).describe(
  'Adds new cells after the last row with data in a sheet, inserting new rows into the sheet if necessary.',
)

export type AppendCellsRequest = typeof AppendCellsRequestSchema.infer

export const AppendDimensionRequestSchema = type({
  'dimension?': type("'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'").describe(
    'Whether rows or columns should be appended.',
  ),
  'length?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of rows or columns to append.',
  ),
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sheet to append rows or columns to.',
  ),
}).describe('Appends rows or columns to the end of a sheet.')

export type AppendDimensionRequest = typeof AppendDimensionRequestSchema.infer

export const ValueRangeSchema = type({
  'majorDimension?': type("'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'").describe(
    'The major dimension of the values. For output, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `range=A1:B2,majorDimension=ROWS` will return `[[1,2],[3,4]]`, whereas requesting `range=A1:B2,majorDimension=COLUMNS` will return `[[1,3],[2,4]]`. For input, with `range=A1:B2,majorDimension=ROWS` then `[[1,2],[3,4]]` will set `A1=1,B1=2,A2=3,B2=4`. With `range=A1:B2,majorDimension=COLUMNS` then `[[1,2],[3,4]]` will set `A1=1,B1=3,A2=2,B2=4`. When writing, if this field is not set, it defaults to ROWS.',
  ),
  'range?': type('string').describe(
    'The range the values cover, in [A1 notation](/sheets/api/guides/concepts#cell). For output, this range indicates the entire requested range, even though the values will exclude trailing rows and columns. When appending values, this field represents the range to search for a table, after which values will be appended.',
  ),
  'values?': type('unknown[][]').describe(
    'The data that was read or to be written. This is an array of arrays, the outer array representing all the data and each inner array representing a major dimension. Each item in the inner array corresponds with one cell. For output, empty trailing rows and columns will not be included. For input, supported value types are: bool, string, and double. Null values will be skipped. To set a cell to an empty value, set the string value to an empty string.',
  ),
}).describe('Data within a range of the spreadsheet.')

export type ValueRange = typeof ValueRangeSchema.infer

export const UpdateValuesResponseSchema = type({
  'spreadsheetId?': type('string').describe('The spreadsheet the updates were applied to.'),
  'updatedCells?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of cells updated.',
  ),
  'updatedColumns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of columns where at least one cell in the column was updated.',
  ),
  'updatedData?': ValueRangeSchema.describe(
    "The values of the cells after updates were applied. This is only included if the request's `includeValuesInResponse` field was `true`.",
  ),
  'updatedRange?': type('string').describe(
    'The range (in A1 notation) that updates were applied to.',
  ),
  'updatedRows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of rows where at least one cell in the row was updated.',
  ),
}).describe('The response when updating a range of values in a spreadsheet.')

export type UpdateValuesResponse = typeof UpdateValuesResponseSchema.infer

export const AppendValuesResponseSchema = type({
  'spreadsheetId?': type('string').describe('The spreadsheet the updates were applied to.'),
  'tableRange?': type('string').describe(
    'The range (in A1 notation) of the table that values are being appended to (before the values were appended). Empty if no table was found.',
  ),
  'updates?': UpdateValuesResponseSchema.describe(
    'Information about the updates that were applied.',
  ),
}).describe('The response when updating a range of values in a spreadsheet.')

export type AppendValuesResponse = typeof AppendValuesResponseSchema.infer

export const SourceAndDestinationSchema = type({
  'dimension?': type("'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'").describe(
    'The dimension that data should be filled into.',
  ),
  'fillLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of rows or columns that data should be filled into. Positive numbers expand beyond the last row or last column of the source. Negative numbers expand before the first row or first column of the source.',
  ),
  'source?': GridRangeSchema.describe(
    'The location of the data to use as the source of the autofill.',
  ),
}).describe('A combination of a source range and how to extend that source.')

export type SourceAndDestination = typeof SourceAndDestinationSchema.infer

export const AutoFillRequestSchema = type({
  'range?': GridRangeSchema.describe(
    'The range to autofill. This will examine the range and detect the location that has data and automatically fill that data in to the rest of the range.',
  ),
  'sourceAndDestination?': SourceAndDestinationSchema.describe(
    'The source and destination areas to autofill. This explicitly lists the source of the autofill and where to extend that data.',
  ),
  'useAlternateSeries?': type('boolean').describe(
    'True if we should generate data with the "alternate" series. This differs based on the type and amount of source data.',
  ),
}).describe('Fills in more data based on existing data.')

export type AutoFillRequest = typeof AutoFillRequestSchema.infer

export const DataSourceSheetDimensionRangeSchema = type({
  'columnReferences?': type(DataSourceColumnReferenceSchema)
    .array()
    .describe('The columns on the data source sheet.'),
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the data source sheet the range is on.',
  ),
}).describe('A range along a single dimension on a DATA_SOURCE sheet.')

export type DataSourceSheetDimensionRange = typeof DataSourceSheetDimensionRangeSchema.infer

export const AutoResizeDimensionsRequestSchema = type({
  'dataSourceSheetDimensions?': DataSourceSheetDimensionRangeSchema.describe(
    'The dimensions on a data source sheet to automatically resize.',
  ),
  'dimensions?': DimensionRangeSchema.describe('The dimensions to automatically resize.'),
}).describe(
  'Automatically resizes one or more dimensions based on the contents of the cells in that dimension.',
)

export type AutoResizeDimensionsRequest = typeof AutoResizeDimensionsRequestSchema.infer

export const BasicFilterSchema = type({
  'criteria?': type({ '[string]': FilterCriteriaSchema }).describe(
    "The criteria for showing/hiding values per column. The map's key is the column index, and the value is the criteria for that column. This field is deprecated in favor of filter_specs.",
  ),
  'filterSpecs?': type(FilterSpecSchema)
    .array()
    .describe(
      'The filter criteria per column. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
    ),
  'range?': GridRangeSchema.describe('The range the filter covers.'),
  'sortSpecs?': type(SortSpecSchema)
    .array()
    .describe(
      'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
    ),
}).describe('The default filter associated with a sheet.')

export type BasicFilter = typeof BasicFilterSchema.infer

export const DeveloperMetadataLocationSchema = type({
  'dimensionRange?': DimensionRangeSchema.describe(
    'Represents the row or column when metadata is associated with a dimension. The specified DimensionRange must represent a single row or column; it cannot be unbounded or span multiple rows or columns.',
  ),
  'locationType?': type(
    "'DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED' | 'ROW' | 'COLUMN' | 'SHEET' | 'SPREADSHEET'",
  ).describe('The type of location this object represents. This field is read-only.'),
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the sheet when metadata is associated with an entire sheet.',
  ),
  'spreadsheet?': type('boolean').describe(
    'True when metadata is associated with an entire spreadsheet.',
  ),
}).describe('A location where metadata may be associated in a spreadsheet.')

export type DeveloperMetadataLocation = typeof DeveloperMetadataLocationSchema.infer

export const DeveloperMetadataLookupSchema = type({
  'locationMatchingStrategy?': type(
    "'DEVELOPER_METADATA_LOCATION_MATCHING_STRATEGY_UNSPECIFIED' | 'EXACT_LOCATION' | 'INTERSECTING_LOCATION'",
  ).describe(
    'Determines how this lookup matches the location. If this field is specified as EXACT, only developer metadata associated on the exact location specified is matched. If this field is specified to INTERSECTING, developer metadata associated on intersecting locations is also matched. If left unspecified, this field assumes a default value of INTERSECTING. If this field is specified, a metadataLocation must also be specified.',
  ),
  'locationType?': type(
    "'DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED' | 'ROW' | 'COLUMN' | 'SHEET' | 'SPREADSHEET'",
  ).describe(
    'Limits the selected developer metadata to those entries which are associated with locations of the specified type. For example, when this field is specified as ROW this lookup only considers developer metadata associated on rows. If the field is left unspecified, all location types are considered. This field cannot be specified as SPREADSHEET when the locationMatchingStrategy is specified as INTERSECTING or when the metadataLocation is specified as a non-spreadsheet location: spreadsheet metadata cannot intersect any other developer metadata location. This field also must be left unspecified when the locationMatchingStrategy is specified as EXACT.',
  ),
  'metadataId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_id.',
  ),
  'metadataKey?': type('string').describe(
    'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_key.',
  ),
  'metadataLocation?': DeveloperMetadataLocationSchema.describe(
    'Limits the selected developer metadata to those entries associated with the specified location. This field either matches exact locations or all intersecting locations according the specified locationMatchingStrategy.',
  ),
  'metadataValue?': type('string').describe(
    'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_value.',
  ),
  'visibility?': type(
    "'DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED' | 'DOCUMENT' | 'PROJECT'",
  ).describe(
    'Limits the selected developer metadata to that which has a matching DeveloperMetadata.visibility. If left unspecified, all developer metadata visibile to the requesting project is considered.',
  ),
}).describe(
  'Selects DeveloperMetadata that matches all of the specified fields. For example, if only a metadata ID is specified this considers the DeveloperMetadata with that particular unique ID. If a metadata key is specified, this considers all developer metadata with that key. If a key, visibility, and location type are all specified, this considers all developer metadata with that key and visibility that are associated with a location of that type. In general, this selects all DeveloperMetadata that matches the intersection of all the specified fields; any field or combination of fields may be specified.',
)

export type DeveloperMetadataLookup = typeof DeveloperMetadataLookupSchema.infer

export const DataFilterSchema = type({
  'a1Range?': type('string').describe('Selects data that matches the specified A1 range.'),
  'developerMetadataLookup?': DeveloperMetadataLookupSchema.describe(
    'Selects data associated with the developer metadata matching the criteria described by this DeveloperMetadataLookup.',
  ),
  'gridRange?': GridRangeSchema.describe(
    'Selects data that matches the range described by the GridRange.',
  ),
}).describe('Filter that describes what data should be selected or returned from a request.')

export type DataFilter = typeof DataFilterSchema.infer

export const BatchClearValuesByDataFilterRequestSchema = type({
  'dataFilters?': type(DataFilterSchema)
    .array()
    .describe('The DataFilters used to determine which ranges to clear.'),
}).describe(
  'The request for clearing more than one range selected by a DataFilter in a spreadsheet.',
)

export type BatchClearValuesByDataFilterRequest =
  typeof BatchClearValuesByDataFilterRequestSchema.infer

export const BatchClearValuesByDataFilterResponseSchema = type({
  'clearedRanges?': type('string[]').describe(
    "The ranges that were cleared, in [A1 notation](/sheets/api/guides/concepts#cell). If the requests are for an unbounded range or a ranger larger than the bounds of the sheet, this is the actual ranges that were cleared, bounded to the sheet's limits.",
  ),
  'spreadsheetId?': type('string').describe('The spreadsheet the updates were applied to.'),
}).describe(
  'The response when clearing a range of values selected with DataFilters in a spreadsheet.',
)

export type BatchClearValuesByDataFilterResponse =
  typeof BatchClearValuesByDataFilterResponseSchema.infer

export const BatchClearValuesRequestSchema = type({
  'ranges?': type('string[]').describe(
    'The ranges to clear, in [A1 notation or R1C1 notation](/sheets/api/guides/concepts#cell).',
  ),
}).describe('The request for clearing more than one range of values in a spreadsheet.')

export type BatchClearValuesRequest = typeof BatchClearValuesRequestSchema.infer

export const BatchClearValuesResponseSchema = type({
  'clearedRanges?': type('string[]').describe(
    "The ranges that were cleared, in A1 notation. If the requests are for an unbounded range or a ranger larger than the bounds of the sheet, this is the actual ranges that were cleared, bounded to the sheet's limits.",
  ),
  'spreadsheetId?': type('string').describe('The spreadsheet the updates were applied to.'),
}).describe('The response when clearing a range of values in a spreadsheet.')

export type BatchClearValuesResponse = typeof BatchClearValuesResponseSchema.infer

export const BatchGetValuesByDataFilterRequestSchema = type({
  'dataFilters?': type(DataFilterSchema)
    .array()
    .describe(
      'The data filters used to match the ranges of values to retrieve. Ranges that match any of the specified data filters are included in the response.',
    ),
  'dateTimeRenderOption?': type("'SERIAL_NUMBER' | 'FORMATTED_STRING'").describe(
    'How dates, times, and durations should be represented in the output. This is ignored if value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
  ),
  'majorDimension?': type("'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'").describe(
    'The major dimension that results should use. For example, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then a request that selects that range and sets `majorDimension=ROWS` returns `[[1,2],[3,4]]`, whereas a request that sets `majorDimension=COLUMNS` returns `[[1,3],[2,4]]`.',
  ),
  'valueRenderOption?': type("'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA'").describe(
    'How values should be represented in the output. The default render option is FORMATTED_VALUE.',
  ),
}).describe(
  'The request for retrieving a range of values in a spreadsheet selected by a set of DataFilters.',
)

export type BatchGetValuesByDataFilterRequest = typeof BatchGetValuesByDataFilterRequestSchema.infer

export const MatchedValueRangeSchema = type({
  'dataFilters?': type(DataFilterSchema)
    .array()
    .describe('The DataFilters from the request that matched the range of values.'),
  'valueRange?': ValueRangeSchema.describe('The values matched by the DataFilter.'),
}).describe('A value range that was matched by one or more data filers.')

export type MatchedValueRange = typeof MatchedValueRangeSchema.infer

export const BatchGetValuesByDataFilterResponseSchema = type({
  'spreadsheetId?': type('string').describe(
    'The ID of the spreadsheet the data was retrieved from.',
  ),
  'valueRanges?': type(MatchedValueRangeSchema)
    .array()
    .describe('The requested values with the list of data filters that matched them.'),
}).describe(
  'The response when retrieving more than one range of values in a spreadsheet selected by DataFilters.',
)

export type BatchGetValuesByDataFilterResponse =
  typeof BatchGetValuesByDataFilterResponseSchema.infer

export const BatchGetValuesResponseSchema = type({
  'spreadsheetId?': type('string').describe(
    'The ID of the spreadsheet the data was retrieved from.',
  ),
  'valueRanges?': type(ValueRangeSchema)
    .array()
    .describe(
      'The requested values. The order of the ValueRanges is the same as the order of the requested ranges.',
    ),
}).describe('The response when retrieving more than one range of values in a spreadsheet.')

export type BatchGetValuesResponse = typeof BatchGetValuesResponseSchema.infer

export const ClearBasicFilterRequestSchema = type({
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sheet ID on which the basic filter should be cleared.',
  ),
}).describe('Clears the basic filter, if any exists on the sheet.')

export type ClearBasicFilterRequest = typeof ClearBasicFilterRequestSchema.infer

export const CopyPasteRequestSchema = type({
  'destination?': GridRangeSchema.describe(
    "The location to paste to. If the range covers a span that's a multiple of the source's height or width, then the data will be repeated to fill in the destination range. If the range is smaller than the source range, the entire source data will still be copied (beyond the end of the destination range).",
  ),
  'pasteOrientation?': type("'NORMAL' | 'TRANSPOSE'").describe(
    'How that data should be oriented when pasting.',
  ),
  'pasteType?': type(
    "'PASTE_NORMAL' | 'PASTE_VALUES' | 'PASTE_FORMAT' | 'PASTE_NO_BORDERS' | 'PASTE_FORMULA' | 'PASTE_DATA_VALIDATION' | 'PASTE_CONDITIONAL_FORMATTING'",
  ).describe('What kind of data to paste.'),
  'source?': GridRangeSchema.describe('The source range to copy.'),
}).describe('Copies data from the source to the destination.')

export type CopyPasteRequest = typeof CopyPasteRequestSchema.infer

export const DeveloperMetadataSchema = type({
  'location?': DeveloperMetadataLocationSchema.describe(
    'The location where the metadata is associated.',
  ),
  'metadataId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The spreadsheet-scoped unique ID that identifies the metadata. IDs may be specified when metadata is created, otherwise one will be randomly generated and assigned. Must be positive.',
  ),
  'metadataKey?': type('string').describe(
    'The metadata key. There may be multiple metadata in a spreadsheet with the same key. Developer metadata must always have a key specified.',
  ),
  'metadataValue?': type('string').describe("Data associated with the metadata's key."),
  'visibility?': type(
    "'DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED' | 'DOCUMENT' | 'PROJECT'",
  ).describe(
    'The metadata visibility. Developer metadata must always have a visibility specified.',
  ),
}).describe(
  'Developer metadata associated with a location or object in a spreadsheet. Developer metadata may be used to associate arbitrary data with various parts of a spreadsheet and will remain associated at those locations as they move around and the spreadsheet is edited. For example, if developer metadata is associated with row 5 and another row is then subsequently inserted above row 5, that original metadata will still be associated with the row it was first associated with (what is now row 6). If the associated object is deleted its metadata is deleted too.',
)

export type DeveloperMetadata = typeof DeveloperMetadataSchema.infer

export const CreateDeveloperMetadataRequestSchema = type({
  'developerMetadata?': DeveloperMetadataSchema.describe('The developer metadata to create.'),
}).describe('A request to create developer metadata.')

export type CreateDeveloperMetadataRequest = typeof CreateDeveloperMetadataRequestSchema.infer

export const CutPasteRequestSchema = type({
  'destination?': GridCoordinateSchema.describe(
    'The top-left coordinate where the data should be pasted.',
  ),
  'pasteType?': type(
    "'PASTE_NORMAL' | 'PASTE_VALUES' | 'PASTE_FORMAT' | 'PASTE_NO_BORDERS' | 'PASTE_FORMULA' | 'PASTE_DATA_VALIDATION' | 'PASTE_CONDITIONAL_FORMATTING'",
  ).describe(
    'What kind of data to paste. All the source data will be cut, regardless of what is pasted.',
  ),
  'source?': GridRangeSchema.describe('The source data to cut.'),
}).describe('Moves data from the source to the destination.')

export type CutPasteRequest = typeof CutPasteRequestSchema.infer

export const DeleteBandingRequestSchema = type({
  'bandedRangeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the banded range to delete.',
  ),
}).describe('Removes the banded range with the given ID from the spreadsheet.')

export type DeleteBandingRequest = typeof DeleteBandingRequestSchema.infer

export const DeleteConditionalFormatRuleRequestSchema = type({
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based index of the rule to be deleted.',
  ),
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sheet the rule is being deleted from.',
  ),
}).describe(
  "Deletes a conditional format rule at the given index. All subsequent rules' indexes are decremented.",
)

export type DeleteConditionalFormatRuleRequest =
  typeof DeleteConditionalFormatRuleRequestSchema.infer

export const DeleteDataSourceRequestSchema = type({
  'dataSourceId?': type('string').describe('The ID of the data source to delete.'),
}).describe(
  'Deletes a data source. The request also deletes the associated data source sheet, and unlinks all associated data source objects.',
)

export type DeleteDataSourceRequest = typeof DeleteDataSourceRequestSchema.infer

export const DeleteDeveloperMetadataRequestSchema = type({
  'dataFilter?': DataFilterSchema.describe(
    'The data filter describing the criteria used to select which developer metadata entry to delete.',
  ),
}).describe('A request to delete developer metadata.')

export type DeleteDeveloperMetadataRequest = typeof DeleteDeveloperMetadataRequestSchema.infer

export const DeleteDimensionRequestSchema = type({
  'range?': DimensionRangeSchema.describe('The dimensions to delete from the sheet.'),
}).describe('Deletes the dimensions from the sheet.')

export type DeleteDimensionRequest = typeof DeleteDimensionRequestSchema.infer

export const DeleteDimensionGroupRequestSchema = type({
  'range?': DimensionRangeSchema.describe('The range of the group to be deleted.'),
}).describe(
  'Deletes a group over the specified range by decrementing the depth of the dimensions in the range. For example, assume the sheet has a depth-1 group over B:E and a depth-2 group over C:D. Deleting a group over D:E leaves the sheet with a depth-1 group over B:D and a depth-2 group over C:C.',
)

export type DeleteDimensionGroupRequest = typeof DeleteDimensionGroupRequestSchema.infer

export const DeleteDuplicatesRequestSchema = type({
  'comparisonColumns?': type(DimensionRangeSchema)
    .array()
    .describe(
      'The columns in the range to analyze for duplicate values. If no columns are selected then all columns are analyzed for duplicates.',
    ),
  'range?': GridRangeSchema.describe('The range to remove duplicates rows from.'),
}).describe(
  "Removes rows within this range that contain values in the specified columns that are duplicates of values in any previous row. Rows with identical values but different letter cases, formatting, or formulas are considered to be duplicates. This request also removes duplicate rows hidden from view (for example, due to a filter). When removing duplicates, the first instance of each duplicate row scanning from the top downwards is kept in the resulting range. Content outside of the specified range isn't removed, and rows considered duplicates do not have to be adjacent to each other in the range.",
)

export type DeleteDuplicatesRequest = typeof DeleteDuplicatesRequestSchema.infer

export const DeleteEmbeddedObjectRequestSchema = type({
  'objectId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the embedded object to delete.',
  ),
}).describe('Deletes the embedded object with the given ID.')

export type DeleteEmbeddedObjectRequest = typeof DeleteEmbeddedObjectRequestSchema.infer

export const DeleteFilterViewRequestSchema = type({
  'filterId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the filter to delete.',
  ),
}).describe('Deletes a particular filter view.')

export type DeleteFilterViewRequest = typeof DeleteFilterViewRequestSchema.infer

export const DeleteNamedRangeRequestSchema = type({
  'namedRangeId?': type('string').describe('The ID of the named range to delete.'),
}).describe('Removes the named range with the given ID from the spreadsheet.')

export type DeleteNamedRangeRequest = typeof DeleteNamedRangeRequestSchema.infer

export const DeleteProtectedRangeRequestSchema = type({
  'protectedRangeId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The ID of the protected range to delete.'),
}).describe('Deletes the protected range with the given ID.')

export type DeleteProtectedRangeRequest = typeof DeleteProtectedRangeRequestSchema.infer

export const DeleteRangeRequestSchema = type({
  'range?': GridRangeSchema.describe('The range of cells to delete.'),
  'shiftDimension?': type("'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'").describe(
    'The dimension from which deleted cells will be replaced with. If ROWS, existing cells will be shifted upward to replace the deleted cells. If COLUMNS, existing cells will be shifted left to replace the deleted cells.',
  ),
}).describe('Deletes a range of cells, shifting other cells into the deleted area.')

export type DeleteRangeRequest = typeof DeleteRangeRequestSchema.infer

export const DeleteSheetRequestSchema = type({
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the sheet to delete. If the sheet is of DATA_SOURCE type, the associated DataSource is also deleted.',
  ),
}).describe('Deletes the requested sheet.')

export type DeleteSheetRequest = typeof DeleteSheetRequestSchema.infer

export const DuplicateFilterViewRequestSchema = type({
  'filterId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the filter being duplicated.',
  ),
}).describe('Duplicates a particular filter view.')

export type DuplicateFilterViewRequest = typeof DuplicateFilterViewRequestSchema.infer

export const DuplicateSheetRequestSchema = type({
  'insertSheetIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The zero-based index where the new sheet should be inserted. The index of all sheets after this are incremented.',
  ),
  'newSheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If set, the ID of the new sheet. If not set, an ID is chosen. If set, the ID must not conflict with any existing sheet ID. If set, it must be non-negative.',
  ),
  'newSheetName?': type('string').describe(
    'The name of the new sheet. If empty, a new name is chosen for you.',
  ),
  'sourceSheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sheet to duplicate. If the source sheet is of DATA_SOURCE type, its backing DataSource is also duplicated and associated with the new copy of the sheet. No data execution is triggered, the grid data of this sheet is also copied over but only available after the batch request completes.',
  ),
}).describe('Duplicates the contents of a sheet.')

export type DuplicateSheetRequest = typeof DuplicateSheetRequestSchema.infer

export const FindReplaceRequestSchema = type({
  'allSheets?': type('boolean').describe('True to find/replace over all sheets.'),
  'find?': type('string').describe('The value to search.'),
  'includeFormulas?': type('boolean').describe(
    'True if the search should include cells with formulas. False to skip cells with formulas.',
  ),
  'matchCase?': type('boolean').describe('True if the search is case sensitive.'),
  'matchEntireCell?': type('boolean').describe(
    'True if the find value should match the entire cell.',
  ),
  'range?': GridRangeSchema.describe('The range to find/replace over.'),
  'replacement?': type('string').describe('The value to use as the replacement.'),
  'searchByRegex?': type('boolean').describe(
    'True if the find value is a regex. The regular expression and replacement should follow Java regex rules at https://docs.oracle.com/javase/8/docs/api/java/util/regex/Pattern.html. The replacement string is allowed to refer to capturing groups. For example, if one cell has the contents `"Google Sheets"` and another has `"Google Docs"`, then searching for `"o.* (.*)"` with a replacement of `"$1 Rocks"` would change the contents of the cells to `"GSheets Rocks"` and `"GDocs Rocks"` respectively.',
  ),
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sheet to find/replace over.',
  ),
}).describe('Finds and replaces data in cells over a range, sheet, or all sheets.')

export type FindReplaceRequest = typeof FindReplaceRequestSchema.infer

export const InsertDimensionRequestSchema = type({
  'inheritFromBefore?': type('boolean').describe(
    'Whether dimension properties should be extended from the dimensions before or after the newly inserted dimensions. True to inherit from the dimensions before (in which case the start index must be greater than 0), and false to inherit from the dimensions after. For example, if row index 0 has red background and row index 1 has a green background, then inserting 2 rows at index 1 can inherit either the green or red background. If `inheritFromBefore` is true, the two new rows will be red (because the row before the insertion point was red), whereas if `inheritFromBefore` is false, the two new rows will be green (because the row after the insertion point was green).',
  ),
  'range?': DimensionRangeSchema.describe(
    'The dimensions to insert. Both the start and end indexes must be bounded.',
  ),
}).describe('Inserts rows or columns in a sheet at a particular index.')

export type InsertDimensionRequest = typeof InsertDimensionRequestSchema.infer

export const InsertRangeRequestSchema = type({
  'range?': GridRangeSchema.describe('The range to insert new cells into.'),
  'shiftDimension?': type("'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'").describe(
    'The dimension which will be shifted when inserting cells. If ROWS, existing cells will be shifted down. If COLUMNS, existing cells will be shifted right.',
  ),
}).describe('Inserts cells into a range, shifting the existing cells over or down.')

export type InsertRangeRequest = typeof InsertRangeRequestSchema.infer

export const MergeCellsRequestSchema = type({
  'mergeType?': type("'MERGE_ALL' | 'MERGE_COLUMNS' | 'MERGE_ROWS'").describe(
    'How the cells should be merged.',
  ),
  'range?': GridRangeSchema.describe('The range of cells to merge.'),
}).describe('Merges all cells in the range.')

export type MergeCellsRequest = typeof MergeCellsRequestSchema.infer

export const MoveDimensionRequestSchema = type({
  'destinationIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The zero-based start index of where to move the source data to, based on the coordinates *before* the source data is removed from the grid. Existing data will be shifted down or right (depending on the dimension) to make room for the moved dimensions. The source dimensions are removed from the grid, so the the data may end up in a different index than specified. For example, given `A1..A5` of `0, 1, 2, 3, 4` and wanting to move `"1"` and `"2"` to between `"3"` and `"4"`, the source would be `ROWS [1..3)`,and the destination index would be `"4"` (the zero-based index of row 5). The end result would be `A1..A5` of `0, 3, 1, 2, 4`.',
  ),
  'source?': DimensionRangeSchema.describe('The source dimensions to move.'),
}).describe('Moves one or more rows or columns.')

export type MoveDimensionRequest = typeof MoveDimensionRequestSchema.infer

export const PasteDataRequestSchema = type({
  'coordinate?': GridCoordinateSchema.describe(
    'The coordinate at which the data should start being inserted.',
  ),
  'data?': type('string').describe('The data to insert.'),
  'delimiter?': type('string').describe('The delimiter in the data.'),
  'html?': type('boolean').describe('True if the data is HTML.'),
  'type?': type(
    "'PASTE_NORMAL' | 'PASTE_VALUES' | 'PASTE_FORMAT' | 'PASTE_NO_BORDERS' | 'PASTE_FORMULA' | 'PASTE_DATA_VALIDATION' | 'PASTE_CONDITIONAL_FORMATTING'",
  ).describe('How the data should be pasted.'),
}).describe('Inserts data into the spreadsheet starting at the specified coordinate.')

export type PasteDataRequest = typeof PasteDataRequestSchema.infer

export const RandomizeRangeRequestSchema = type({
  'range?': GridRangeSchema.describe('The range to randomize.'),
}).describe('Randomizes the order of the rows in a range.')

export type RandomizeRangeRequest = typeof RandomizeRangeRequestSchema.infer

export const DataSourceObjectReferenceSchema = type({
  'chartId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'References to a data source chart.',
  ),
  'dataSourceFormulaCell?': GridCoordinateSchema.describe(
    'References to a cell containing DataSourceFormula.',
  ),
  'dataSourcePivotTableAnchorCell?': GridCoordinateSchema.describe(
    'References to a data source PivotTable anchored at the cell.',
  ),
  'dataSourceTableAnchorCell?': GridCoordinateSchema.describe(
    'References to a DataSourceTable anchored at the cell.',
  ),
  'sheetId?': type('string').describe('References to a DATA_SOURCE sheet.'),
}).describe('Reference to a data source object.')

export type DataSourceObjectReference = typeof DataSourceObjectReferenceSchema.infer

export const DataSourceObjectReferencesSchema = type({
  'references?': type(DataSourceObjectReferenceSchema).array().describe('The references.'),
}).describe('A list of references to data source objects.')

export type DataSourceObjectReferences = typeof DataSourceObjectReferencesSchema.infer

export const RefreshDataSourceRequestSchema = type({
  'dataSourceId?': type('string').describe(
    'Reference to a DataSource. If specified, refreshes all associated data source objects for the data source.',
  ),
  'force?': type('boolean').describe(
    'Refreshes the data source objects regardless of the current state. If not set and a referenced data source object was in error state, the refresh will fail immediately.',
  ),
  'isAll?': type('boolean').describe(
    'Refreshes all existing data source objects in the spreadsheet.',
  ),
  'references?': DataSourceObjectReferencesSchema.describe(
    'References to data source objects to refresh.',
  ),
}).describe(
  'Refreshes one or multiple data source objects in the spreadsheet by the specified references. The request requires an additional `bigquery.readonly` OAuth scope. If there are multiple refresh requests referencing the same data source objects in one batch, only the last refresh request is processed, and all those requests will have the same response accordingly.',
)

export type RefreshDataSourceRequest = typeof RefreshDataSourceRequestSchema.infer

export const RepeatCellRequestSchema = type({
  'cell?': CellDataSchema.describe('The data to write.'),
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `cell` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
  'range?': GridRangeSchema.describe('The range to repeat the cell in.'),
}).describe(
  "Updates all cells in the range to the values in the given Cell object. Only the fields listed in the fields field are updated; others are unchanged. If writing a cell with a formula, the formula's ranges will automatically increment for each field in the range. For example, if writing a cell with formula `=A1` into range B2:C4, B2 would be `=A1`, B3 would be `=A2`, B4 would be `=A3`, C2 would be `=B1`, C3 would be `=B2`, C4 would be `=B3`. To keep the formula's ranges static, use the `$` indicator. For example, use the formula `=$A$1` to prevent both the row and the column from incrementing.",
)

export type RepeatCellRequest = typeof RepeatCellRequestSchema.infer

export const SetBasicFilterRequestSchema = type({
  'filter?': BasicFilterSchema.describe('The filter to set.'),
}).describe('Sets the basic filter associated with a sheet.')

export type SetBasicFilterRequest = typeof SetBasicFilterRequestSchema.infer

export const SetDataValidationRequestSchema = type({
  'range?': GridRangeSchema.describe('The range the data validation rule should apply to.'),
  'rule?': DataValidationRuleSchema.describe(
    'The data validation rule to set on each cell in the range, or empty to clear the data validation in the range.',
  ),
}).describe(
  'Sets a data validation rule to every cell in the range. To clear validation in a range, call this with no rule specified.',
)

export type SetDataValidationRequest = typeof SetDataValidationRequestSchema.infer

export const SortRangeRequestSchema = type({
  'range?': GridRangeSchema.describe('The range to sort.'),
  'sortSpecs?': type(SortSpecSchema)
    .array()
    .describe(
      'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
    ),
}).describe('Sorts data in rows based on a sort order per column.')

export type SortRangeRequest = typeof SortRangeRequestSchema.infer

export const TextToColumnsRequestSchema = type({
  'delimiter?': type('string').describe(
    'The delimiter to use. Used only if delimiterType is CUSTOM.',
  ),
  'delimiterType?': type(
    "'DELIMITER_TYPE_UNSPECIFIED' | 'COMMA' | 'SEMICOLON' | 'PERIOD' | 'SPACE' | 'CUSTOM' | 'AUTODETECT'",
  ).describe('The delimiter type to use.'),
  'source?': GridRangeSchema.describe('The source data range. This must span exactly one column.'),
}).describe('Splits a column of text into multiple columns, based on a delimiter in each cell.')

export type TextToColumnsRequest = typeof TextToColumnsRequestSchema.infer

export const TrimWhitespaceRequestSchema = type({
  'range?': GridRangeSchema.describe('The range whose cells to trim.'),
}).describe(
  "Trims the whitespace (such as spaces, tabs, or new lines) in every cell in the specified range. This request removes all whitespace from the start and end of each cell's text, and reduces any subsequence of remaining whitespace characters to a single space. If the resulting trimmed text starts with a '+' or '=' character, the text remains as a string value and isn't interpreted as a formula.",
)

export type TrimWhitespaceRequest = typeof TrimWhitespaceRequestSchema.infer

export const UnmergeCellsRequestSchema = type({
  'range?': GridRangeSchema.describe(
    'The range within which all cells should be unmerged. If the range spans multiple merges, all will be unmerged. The range must not partially span any merge.',
  ),
}).describe('Unmerges cells in the given range.')

export type UnmergeCellsRequest = typeof UnmergeCellsRequestSchema.infer

export const UpdateBandingRequestSchema = type({
  'bandedRange?': BandedRangeSchema.describe('The banded range to update with the new properties.'),
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `bandedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
}).describe('Updates properties of the supplied banded range.')

export type UpdateBandingRequest = typeof UpdateBandingRequestSchema.infer

export const UpdateBordersRequestSchema = type({
  'bottom?': BorderSchema.describe('The border to put at the bottom of the range.'),
  'innerHorizontal?': BorderSchema.describe('The horizontal border to put within the range.'),
  'innerVertical?': BorderSchema.describe('The vertical border to put within the range.'),
  'left?': BorderSchema.describe('The border to put at the left of the range.'),
  'range?': GridRangeSchema.describe('The range whose borders should be updated.'),
  'right?': BorderSchema.describe('The border to put at the right of the range.'),
  'top?': BorderSchema.describe('The border to put at the top of the range.'),
}).describe(
  'Updates the borders of a range. If a field is not set in the request, that means the border remains as-is. For example, with two subsequent UpdateBordersRequest: 1. range: A1:A5 `{ top: RED, bottom: WHITE }` 2. range: A1:A5 `{ left: BLUE }` That would result in A1:A5 having a borders of `{ top: RED, bottom: WHITE, left: BLUE }`. If you want to clear a border, explicitly set the style to NONE.',
)

export type UpdateBordersRequest = typeof UpdateBordersRequestSchema.infer

export const UpdateCellsRequestSchema = type({
  'fields?': type('string').describe(
    'The fields of CellData that should be updated. At least one field must be specified. The root is the CellData; \'row.values.\' should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
  'range?': GridRangeSchema.describe(
    'The range to write data to. If the data in rows does not cover the entire requested range, the fields matching those set in fields will be cleared.',
  ),
  'rows?': type(RowDataSchema).array().describe('The data to write.'),
  'start?': GridCoordinateSchema.describe(
    'The coordinate to start writing data at. Any number of rows and columns (including a different number of columns per row) may be written.',
  ),
}).describe('Updates all cells in a range with new data.')

export type UpdateCellsRequest = typeof UpdateCellsRequestSchema.infer

export const UpdateChartSpecRequestSchema = type({
  'chartId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the chart to update.',
  ),
  'spec?': ChartSpecSchema.describe('The specification to apply to the chart.'),
}).describe(
  "Updates a chart's specifications. (This does not move or resize a chart. To move or resize a chart, use UpdateEmbeddedObjectPositionRequest.)",
)

export type UpdateChartSpecRequest = typeof UpdateChartSpecRequestSchema.infer

export const UpdateConditionalFormatRuleRequestSchema = type({
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based index of the rule that should be replaced or moved.',
  ),
  'newIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The zero-based new index the rule should end up at.',
  ),
  'rule?': ConditionalFormatRuleSchema.describe(
    'The rule that should replace the rule at the given index.',
  ),
  'sheetId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sheet of the rule to move. Required if new_index is set, unused otherwise.',
  ),
}).describe(
  'Updates a conditional format rule at the given index, or moves a conditional format rule to another index.',
)

export type UpdateConditionalFormatRuleRequest =
  typeof UpdateConditionalFormatRuleRequestSchema.infer

export const UpdateDataSourceRequestSchema = type({
  'dataSource?': DataSourceSchema.describe('The data source to update.'),
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `dataSource` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
}).describe(
  'Updates a data source. After the data source is updated successfully, an execution is triggered to refresh the associated DATA_SOURCE sheet to read data from the updated data source. The request requires an additional `bigquery.readonly` OAuth scope.',
)

export type UpdateDataSourceRequest = typeof UpdateDataSourceRequestSchema.infer

export const UpdateDeveloperMetadataRequestSchema = type({
  'dataFilters?': type(DataFilterSchema)
    .array()
    .describe('The filters matching the developer metadata entries to update.'),
  'developerMetadata?': DeveloperMetadataSchema.describe(
    'The value that all metadata matched by the data filters will be updated to.',
  ),
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `developerMetadata` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
}).describe(
  'A request to update properties of developer metadata. Updates the properties of the developer metadata selected by the filters to the values provided in the DeveloperMetadata resource. Callers must specify the properties they wish to update in the fields parameter, as well as specify at least one DataFilter matching the metadata they wish to update.',
)

export type UpdateDeveloperMetadataRequest = typeof UpdateDeveloperMetadataRequestSchema.infer

export const UpdateDimensionGroupRequestSchema = type({
  'dimensionGroup?': DimensionGroupSchema.describe(
    'The group whose state should be updated. The range and depth of the group should specify a valid group on the sheet, and all other fields updated.',
  ),
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `dimensionGroup` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
}).describe('Updates the state of the specified group.')

export type UpdateDimensionGroupRequest = typeof UpdateDimensionGroupRequestSchema.infer

export const DimensionPropertiesSchema = type({
  'dataSourceColumnReference?': DataSourceColumnReferenceSchema.describe(
    'Output only. If set, this is a column in a data source sheet.',
  ),
  'developerMetadata?': type(DeveloperMetadataSchema)
    .array()
    .describe('The developer metadata associated with a single row or column.'),
  'hiddenByFilter?': type('boolean').describe(
    'True if this dimension is being filtered. This field is read-only.',
  ),
  'hiddenByUser?': type('boolean').describe('True if this dimension is explicitly hidden.'),
  'pixelSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height (if a row) or width (if a column) of the dimension in pixels.',
  ),
}).describe('Properties about a dimension.')

export type DimensionProperties = typeof DimensionPropertiesSchema.infer

export const UpdateDimensionPropertiesRequestSchema = type({
  'dataSourceSheetRange?': DataSourceSheetDimensionRangeSchema.describe(
    'The columns on a data source sheet to update.',
  ),
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
  'properties?': DimensionPropertiesSchema.describe('Properties to update.'),
  'range?': DimensionRangeSchema.describe('The rows or columns to update.'),
}).describe('Updates properties of dimensions within the specified range.')

export type UpdateDimensionPropertiesRequest = typeof UpdateDimensionPropertiesRequestSchema.infer

export const UpdateEmbeddedObjectBorderRequestSchema = type({
  'border?': EmbeddedObjectBorderSchema.describe('The border that applies to the embedded object.'),
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `border` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
  'objectId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the embedded object to update.',
  ),
}).describe("Updates an embedded object's border property.")

export type UpdateEmbeddedObjectBorderRequest = typeof UpdateEmbeddedObjectBorderRequestSchema.infer

export const UpdateEmbeddedObjectPositionRequestSchema = type({
  'fields?': type('string').describe(
    'The fields of OverlayPosition that should be updated when setting a new position. Used only if newPosition.overlayPosition is set, in which case at least one field must be specified. The root `newPosition.overlayPosition` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
  'newPosition?': EmbeddedObjectPositionSchema.describe(
    'An explicit position to move the embedded object to. If newPosition.sheetId is set, a new sheet with that ID will be created. If newPosition.newSheet is set to true, a new sheet will be created with an ID that will be chosen for you.',
  ),
  'objectId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the object to moved.',
  ),
}).describe("Update an embedded object's position (such as a moving or resizing a chart or image).")

export type UpdateEmbeddedObjectPositionRequest =
  typeof UpdateEmbeddedObjectPositionRequestSchema.infer

export const UpdateFilterViewRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `filter` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
  'filter?': FilterViewSchema.describe('The new properties of the filter view.'),
}).describe('Updates properties of the filter view.')

export type UpdateFilterViewRequest = typeof UpdateFilterViewRequestSchema.infer

export const UpdateNamedRangeRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `namedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
  'namedRange?': NamedRangeSchema.describe('The named range to update with the new properties.'),
}).describe('Updates properties of the named range with the specified namedRangeId.')

export type UpdateNamedRangeRequest = typeof UpdateNamedRangeRequestSchema.infer

export const UpdateProtectedRangeRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `protectedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
  'protectedRange?': ProtectedRangeSchema.describe(
    'The protected range to update with the new properties.',
  ),
}).describe('Updates an existing protected range with the specified protectedRangeId.')

export type UpdateProtectedRangeRequest = typeof UpdateProtectedRangeRequestSchema.infer

export const UpdateSheetPropertiesRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
  'properties?': SheetPropertiesSchema.describe('The properties to update.'),
}).describe('Updates properties of the sheet with the specified sheetId.')

export type UpdateSheetPropertiesRequest = typeof UpdateSheetPropertiesRequestSchema.infer

export const UpdateSlicerSpecRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root `SlicerSpec` is implied and should not be specified. A single "*"` can be used as short-hand for listing every field.',
  ),
  'slicerId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the slicer to update.',
  ),
  'spec?': SlicerSpecSchema.describe('The specification to apply to the slicer.'),
}).describe(
  "Updates a slicer's specifications. (This does not move or resize a slicer. To move or resize a slicer use UpdateEmbeddedObjectPositionRequest.",
)

export type UpdateSlicerSpecRequest = typeof UpdateSlicerSpecRequestSchema.infer

export const IterativeCalculationSettingsSchema = type({
  'convergenceThreshold?': type('number').describe(
    'When iterative calculation is enabled and successive results differ by less than this threshold value, the calculation rounds stop.',
  ),
  'maxIterations?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'When iterative calculation is enabled, the maximum number of calculation rounds to perform.',
  ),
}).describe(
  'Settings to control how circular dependencies are resolved with iterative calculation.',
)

export type IterativeCalculationSettings = typeof IterativeCalculationSettingsSchema.infer

export const ThemeColorPairSchema = type({
  'color?': ColorStyleSchema.describe('The concrete color corresponding to the theme color type.'),
  'colorType?': type(
    "'THEME_COLOR_TYPE_UNSPECIFIED' | 'TEXT' | 'BACKGROUND' | 'ACCENT1' | 'ACCENT2' | 'ACCENT3' | 'ACCENT4' | 'ACCENT5' | 'ACCENT6' | 'LINK'",
  ).describe('The type of the spreadsheet theme color.'),
}).describe('A pair mapping a spreadsheet theme color type to the concrete color it represents.')

export type ThemeColorPair = typeof ThemeColorPairSchema.infer

export const SpreadsheetThemeSchema = type({
  'primaryFontFamily?': type('string').describe('Name of the primary font family.'),
  'themeColors?': type(ThemeColorPairSchema)
    .array()
    .describe(
      'The spreadsheet theme color pairs. To update you must provide all theme color pairs.',
    ),
}).describe('Represents spreadsheet theme')

export type SpreadsheetTheme = typeof SpreadsheetThemeSchema.infer

export const SpreadsheetPropertiesSchema = type({
  'autoRecalc?': type(
    "'RECALCULATION_INTERVAL_UNSPECIFIED' | 'ON_CHANGE' | 'MINUTE' | 'HOUR'",
  ).describe('The amount of time to wait before volatile functions are recalculated.'),
  'defaultFormat?': CellFormatSchema.describe(
    "The default format of all cells in the spreadsheet. CellData.effectiveFormat will not be set if the cell's format is equal to this default format. This field is read-only.",
  ),
  'iterativeCalculationSettings?': IterativeCalculationSettingsSchema.describe(
    'Determines whether and how circular references are resolved with iterative calculation. Absence of this field means that circular references result in calculation errors.',
  ),
  'locale?': type('string').describe(
    'The locale of the spreadsheet in one of the following formats: * an ISO 639-1 language code such as `en` * an ISO 639-2 language code such as `fil`, if no 639-1 code exists * a combination of the ISO language code and country code, such as `en_US` Note: when updating this field, not all locales/languages are supported.',
  ),
  'spreadsheetTheme?': SpreadsheetThemeSchema.describe('Theme applied to the spreadsheet.'),
  'timeZone?': type('string').describe(
    "The time zone of the spreadsheet, in CLDR format such as `America/New_York`. If the time zone isn't recognized, this may be a custom time zone such as `GMT-07:00`.",
  ),
  'title?': type('string').describe('The title of the spreadsheet.'),
}).describe('Properties of a spreadsheet.')

export type SpreadsheetProperties = typeof SpreadsheetPropertiesSchema.infer

export const UpdateSpreadsheetPropertiesRequestSchema = type({
  'fields?': type('string').describe(
    'The fields that should be updated. At least one field must be specified. The root \'properties\' is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
  ),
  'properties?': SpreadsheetPropertiesSchema.describe('The properties to update.'),
}).describe('Updates properties of a spreadsheet.')

export type UpdateSpreadsheetPropertiesRequest =
  typeof UpdateSpreadsheetPropertiesRequestSchema.infer

export const RequestSchema = type({
  'addBanding?': AddBandingRequestSchema.describe('Adds a new banded range'),
  'addChart?': AddChartRequestSchema.describe('Adds a chart.'),
  'addConditionalFormatRule?': AddConditionalFormatRuleRequestSchema.describe(
    'Adds a new conditional format rule.',
  ),
  'addDataSource?': AddDataSourceRequestSchema.describe('Adds a data source.'),
  'addDimensionGroup?': AddDimensionGroupRequestSchema.describe(
    'Creates a group over the specified range.',
  ),
  'addFilterView?': AddFilterViewRequestSchema.describe('Adds a filter view.'),
  'addNamedRange?': AddNamedRangeRequestSchema.describe('Adds a named range.'),
  'addProtectedRange?': AddProtectedRangeRequestSchema.describe('Adds a protected range.'),
  'addSheet?': AddSheetRequestSchema.describe('Adds a sheet.'),
  'addSlicer?': AddSlicerRequestSchema.describe('Adds a slicer.'),
  'appendCells?': AppendCellsRequestSchema.describe(
    'Appends cells after the last row with data in a sheet.',
  ),
  'appendDimension?': AppendDimensionRequestSchema.describe(
    'Appends dimensions to the end of a sheet.',
  ),
  'autoFill?': AutoFillRequestSchema.describe(
    'Automatically fills in more data based on existing data.',
  ),
  'autoResizeDimensions?': AutoResizeDimensionsRequestSchema.describe(
    'Automatically resizes one or more dimensions based on the contents of the cells in that dimension.',
  ),
  'clearBasicFilter?': ClearBasicFilterRequestSchema.describe(
    'Clears the basic filter on a sheet.',
  ),
  'copyPaste?': CopyPasteRequestSchema.describe(
    'Copies data from one area and pastes it to another.',
  ),
  'createDeveloperMetadata?': CreateDeveloperMetadataRequestSchema.describe(
    'Creates new developer metadata',
  ),
  'cutPaste?': CutPasteRequestSchema.describe('Cuts data from one area and pastes it to another.'),
  'deleteBanding?': DeleteBandingRequestSchema.describe('Removes a banded range'),
  'deleteConditionalFormatRule?': DeleteConditionalFormatRuleRequestSchema.describe(
    'Deletes an existing conditional format rule.',
  ),
  'deleteDataSource?': DeleteDataSourceRequestSchema.describe('Deletes a data source.'),
  'deleteDeveloperMetadata?': DeleteDeveloperMetadataRequestSchema.describe(
    'Deletes developer metadata',
  ),
  'deleteDimension?': DeleteDimensionRequestSchema.describe('Deletes rows or columns in a sheet.'),
  'deleteDimensionGroup?': DeleteDimensionGroupRequestSchema.describe(
    'Deletes a group over the specified range.',
  ),
  'deleteDuplicates?': DeleteDuplicatesRequestSchema.describe(
    'Removes rows containing duplicate values in specified columns of a cell range.',
  ),
  'deleteEmbeddedObject?': DeleteEmbeddedObjectRequestSchema.describe(
    'Deletes an embedded object (e.g, chart, image) in a sheet.',
  ),
  'deleteFilterView?': DeleteFilterViewRequestSchema.describe(
    'Deletes a filter view from a sheet.',
  ),
  'deleteNamedRange?': DeleteNamedRangeRequestSchema.describe('Deletes a named range.'),
  'deleteProtectedRange?': DeleteProtectedRangeRequestSchema.describe('Deletes a protected range.'),
  'deleteRange?': DeleteRangeRequestSchema.describe(
    'Deletes a range of cells from a sheet, shifting the remaining cells.',
  ),
  'deleteSheet?': DeleteSheetRequestSchema.describe('Deletes a sheet.'),
  'duplicateFilterView?': DuplicateFilterViewRequestSchema.describe('Duplicates a filter view.'),
  'duplicateSheet?': DuplicateSheetRequestSchema.describe('Duplicates a sheet.'),
  'findReplace?': FindReplaceRequestSchema.describe(
    'Finds and replaces occurrences of some text with other text.',
  ),
  'insertDimension?': InsertDimensionRequestSchema.describe(
    'Inserts new rows or columns in a sheet.',
  ),
  'insertRange?': InsertRangeRequestSchema.describe(
    'Inserts new cells in a sheet, shifting the existing cells.',
  ),
  'mergeCells?': MergeCellsRequestSchema.describe('Merges cells together.'),
  'moveDimension?': MoveDimensionRequestSchema.describe(
    'Moves rows or columns to another location in a sheet.',
  ),
  'pasteData?': PasteDataRequestSchema.describe('Pastes data (HTML or delimited) into a sheet.'),
  'randomizeRange?': RandomizeRangeRequestSchema.describe(
    'Randomizes the order of the rows in a range.',
  ),
  'refreshDataSource?': RefreshDataSourceRequestSchema.describe(
    'Refreshes one or multiple data sources and associated dbobjects.',
  ),
  'repeatCell?': RepeatCellRequestSchema.describe('Repeats a single cell across a range.'),
  'setBasicFilter?': SetBasicFilterRequestSchema.describe('Sets the basic filter on a sheet.'),
  'setDataValidation?': SetDataValidationRequestSchema.describe(
    'Sets data validation for one or more cells.',
  ),
  'sortRange?': SortRangeRequestSchema.describe('Sorts data in a range.'),
  'textToColumns?': TextToColumnsRequestSchema.describe(
    'Converts a column of text into many columns of text.',
  ),
  'trimWhitespace?': TrimWhitespaceRequestSchema.describe(
    'Trims cells of whitespace (such as spaces, tabs, or new lines).',
  ),
  'unmergeCells?': UnmergeCellsRequestSchema.describe('Unmerges merged cells.'),
  'updateBanding?': UpdateBandingRequestSchema.describe('Updates a banded range'),
  'updateBorders?': UpdateBordersRequestSchema.describe('Updates the borders in a range of cells.'),
  'updateCells?': UpdateCellsRequestSchema.describe('Updates many cells at once.'),
  'updateChartSpec?': UpdateChartSpecRequestSchema.describe("Updates a chart's specifications."),
  'updateConditionalFormatRule?': UpdateConditionalFormatRuleRequestSchema.describe(
    'Updates an existing conditional format rule.',
  ),
  'updateDataSource?': UpdateDataSourceRequestSchema.describe('Updates a data source.'),
  'updateDeveloperMetadata?': UpdateDeveloperMetadataRequestSchema.describe(
    'Updates an existing developer metadata entry',
  ),
  'updateDimensionGroup?': UpdateDimensionGroupRequestSchema.describe(
    'Updates the state of the specified group.',
  ),
  'updateDimensionProperties?': UpdateDimensionPropertiesRequestSchema.describe(
    "Updates dimensions' properties.",
  ),
  'updateEmbeddedObjectBorder?': UpdateEmbeddedObjectBorderRequestSchema.describe(
    "Updates an embedded object's border.",
  ),
  'updateEmbeddedObjectPosition?': UpdateEmbeddedObjectPositionRequestSchema.describe(
    "Updates an embedded object's (e.g. chart, image) position.",
  ),
  'updateFilterView?': UpdateFilterViewRequestSchema.describe(
    'Updates the properties of a filter view.',
  ),
  'updateNamedRange?': UpdateNamedRangeRequestSchema.describe('Updates a named range.'),
  'updateProtectedRange?': UpdateProtectedRangeRequestSchema.describe('Updates a protected range.'),
  'updateSheetProperties?': UpdateSheetPropertiesRequestSchema.describe(
    "Updates a sheet's properties.",
  ),
  'updateSlicerSpec?': UpdateSlicerSpecRequestSchema.describe("Updates a slicer's specifications."),
  'updateSpreadsheetProperties?': UpdateSpreadsheetPropertiesRequestSchema.describe(
    "Updates the spreadsheet's properties.",
  ),
}).describe('A single kind of update to apply to a spreadsheet.')

export type Request = typeof RequestSchema.infer

export const BatchUpdateSpreadsheetRequestSchema = type({
  'includeSpreadsheetInResponse?': type('boolean').describe(
    'Determines if the update response should include the spreadsheet resource.',
  ),
  'requests?': type(RequestSchema)
    .array()
    .describe(
      'A list of updates to apply to the spreadsheet. Requests will be applied in the order they are specified. If any request is not valid, no requests will be applied.',
    ),
  'responseIncludeGridData?': type('boolean').describe(
    "True if grid data should be returned. Meaningful only if include_spreadsheet_in_response is 'true'. This parameter is ignored if a field mask was set in the request.",
  ),
  'responseRanges?': type('string[]').describe(
    "Limits the ranges included in the response spreadsheet. Meaningful only if include_spreadsheet_in_response is 'true'.",
  ),
}).describe('The request for updating any aspect of a spreadsheet.')

export type BatchUpdateSpreadsheetRequest = typeof BatchUpdateSpreadsheetRequestSchema.infer

export const CreateDeveloperMetadataResponseSchema = type({
  'developerMetadata?': DeveloperMetadataSchema.describe(
    'The developer metadata that was created.',
  ),
}).describe('The response from creating developer metadata.')

export type CreateDeveloperMetadataResponse = typeof CreateDeveloperMetadataResponseSchema.infer

export const DeleteConditionalFormatRuleResponseSchema = type({
  'rule?': ConditionalFormatRuleSchema.describe('The rule that was deleted.'),
}).describe('The result of deleting a conditional format rule.')

export type DeleteConditionalFormatRuleResponse =
  typeof DeleteConditionalFormatRuleResponseSchema.infer

export const DeleteDeveloperMetadataResponseSchema = type({
  'deletedDeveloperMetadata?': type(DeveloperMetadataSchema)
    .array()
    .describe('The metadata that was deleted.'),
}).describe('The response from deleting developer metadata.')

export type DeleteDeveloperMetadataResponse = typeof DeleteDeveloperMetadataResponseSchema.infer

export const DeleteDimensionGroupResponseSchema = type({
  'dimensionGroups?': type(DimensionGroupSchema)
    .array()
    .describe('All groups of a dimension after deleting a group from that dimension.'),
}).describe('The result of deleting a group.')

export type DeleteDimensionGroupResponse = typeof DeleteDimensionGroupResponseSchema.infer

export const DeleteDuplicatesResponseSchema = type({
  'duplicatesRemovedCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of duplicate rows removed.'),
}).describe('The result of removing duplicates in a range.')

export type DeleteDuplicatesResponse = typeof DeleteDuplicatesResponseSchema.infer

export const DuplicateFilterViewResponseSchema = type({
  'filter?': FilterViewSchema.describe('The newly created filter.'),
}).describe('The result of a filter view being duplicated.')

export type DuplicateFilterViewResponse = typeof DuplicateFilterViewResponseSchema.infer

export const DuplicateSheetResponseSchema = type({
  'properties?': SheetPropertiesSchema.describe('The properties of the duplicate sheet.'),
}).describe('The result of duplicating a sheet.')

export type DuplicateSheetResponse = typeof DuplicateSheetResponseSchema.infer

export const FindReplaceResponseSchema = type({
  'formulasChanged?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of formula cells changed.',
  ),
  'occurrencesChanged?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of occurrences (possibly multiple within a cell) changed. For example, if replacing `"e"` with `"o"` in `"Google Sheets"`, this would be `"3"` because `"Google Sheets"` -> `"Googlo Shoots"`.',
  ),
  'rowsChanged?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of rows changed.',
  ),
  'sheetsChanged?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of sheets changed.',
  ),
  'valuesChanged?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of non-formula cells changed.',
  ),
}).describe('The result of the find/replace.')

export type FindReplaceResponse = typeof FindReplaceResponseSchema.infer

export const RefreshDataSourceObjectExecutionStatusSchema = type({
  'dataExecutionStatus?': DataExecutionStatusSchema.describe('The data execution status.'),
  'reference?': DataSourceObjectReferenceSchema.describe(
    'Reference to a data source object being refreshed.',
  ),
}).describe('The execution status of refreshing one data source object.')

export type RefreshDataSourceObjectExecutionStatus =
  typeof RefreshDataSourceObjectExecutionStatusSchema.infer

export const RefreshDataSourceResponseSchema = type({
  'statuses?': type(RefreshDataSourceObjectExecutionStatusSchema)
    .array()
    .describe(
      'All the refresh status for the data source object references specified in the request. If is_all is specified, the field contains only those in failure status.',
    ),
}).describe('The response from refreshing one or multiple data source objects.')

export type RefreshDataSourceResponse = typeof RefreshDataSourceResponseSchema.infer

export const TrimWhitespaceResponseSchema = type({
  'cellsChangedCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of cells that were trimmed of whitespace.'),
}).describe('The result of trimming whitespace in cells.')

export type TrimWhitespaceResponse = typeof TrimWhitespaceResponseSchema.infer

export const UpdateConditionalFormatRuleResponseSchema = type({
  'newIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the new rule.',
  ),
  'newRule?': ConditionalFormatRuleSchema.describe(
    'The new rule that replaced the old rule (if replacing), or the rule that was moved (if moved)',
  ),
  'oldIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The old index of the rule. Not set if a rule was replaced (because it is the same as new_index).',
  ),
  'oldRule?': ConditionalFormatRuleSchema.describe(
    'The old (deleted) rule. Not set if a rule was moved (because it is the same as new_rule).',
  ),
}).describe('The result of updating a conditional format rule.')

export type UpdateConditionalFormatRuleResponse =
  typeof UpdateConditionalFormatRuleResponseSchema.infer

export const UpdateDataSourceResponseSchema = type({
  'dataExecutionStatus?': DataExecutionStatusSchema.describe('The data execution status.'),
  'dataSource?': DataSourceSchema.describe('The updated data source.'),
}).describe('The response from updating data source.')

export type UpdateDataSourceResponse = typeof UpdateDataSourceResponseSchema.infer

export const UpdateDeveloperMetadataResponseSchema = type({
  'developerMetadata?': type(DeveloperMetadataSchema)
    .array()
    .describe('The updated developer metadata.'),
}).describe('The response from updating developer metadata.')

export type UpdateDeveloperMetadataResponse = typeof UpdateDeveloperMetadataResponseSchema.infer

export const UpdateEmbeddedObjectPositionResponseSchema = type({
  'position?': EmbeddedObjectPositionSchema.describe('The new position of the embedded object.'),
}).describe("The result of updating an embedded object's position.")

export type UpdateEmbeddedObjectPositionResponse =
  typeof UpdateEmbeddedObjectPositionResponseSchema.infer

export const ResponseSchema = type({
  'addBanding?': AddBandingResponseSchema.describe('A reply from adding a banded range.'),
  'addChart?': AddChartResponseSchema.describe('A reply from adding a chart.'),
  'addDataSource?': AddDataSourceResponseSchema.describe('A reply from adding a data source.'),
  'addDimensionGroup?': AddDimensionGroupResponseSchema.describe(
    'A reply from adding a dimension group.',
  ),
  'addFilterView?': AddFilterViewResponseSchema.describe('A reply from adding a filter view.'),
  'addNamedRange?': AddNamedRangeResponseSchema.describe('A reply from adding a named range.'),
  'addProtectedRange?': AddProtectedRangeResponseSchema.describe(
    'A reply from adding a protected range.',
  ),
  'addSheet?': AddSheetResponseSchema.describe('A reply from adding a sheet.'),
  'addSlicer?': AddSlicerResponseSchema.describe('A reply from adding a slicer.'),
  'createDeveloperMetadata?': CreateDeveloperMetadataResponseSchema.describe(
    'A reply from creating a developer metadata entry.',
  ),
  'deleteConditionalFormatRule?': DeleteConditionalFormatRuleResponseSchema.describe(
    'A reply from deleting a conditional format rule.',
  ),
  'deleteDeveloperMetadata?': DeleteDeveloperMetadataResponseSchema.describe(
    'A reply from deleting a developer metadata entry.',
  ),
  'deleteDimensionGroup?': DeleteDimensionGroupResponseSchema.describe(
    'A reply from deleting a dimension group.',
  ),
  'deleteDuplicates?': DeleteDuplicatesResponseSchema.describe(
    'A reply from removing rows containing duplicate values.',
  ),
  'duplicateFilterView?': DuplicateFilterViewResponseSchema.describe(
    'A reply from duplicating a filter view.',
  ),
  'duplicateSheet?': DuplicateSheetResponseSchema.describe('A reply from duplicating a sheet.'),
  'findReplace?': FindReplaceResponseSchema.describe('A reply from doing a find/replace.'),
  'refreshDataSource?': RefreshDataSourceResponseSchema.describe(
    'A reply from refreshing data source objects.',
  ),
  'trimWhitespace?': TrimWhitespaceResponseSchema.describe('A reply from trimming whitespace.'),
  'updateConditionalFormatRule?': UpdateConditionalFormatRuleResponseSchema.describe(
    'A reply from updating a conditional format rule.',
  ),
  'updateDataSource?': UpdateDataSourceResponseSchema.describe(
    'A reply from updating a data source.',
  ),
  'updateDeveloperMetadata?': UpdateDeveloperMetadataResponseSchema.describe(
    'A reply from updating a developer metadata entry.',
  ),
  'updateEmbeddedObjectPosition?': UpdateEmbeddedObjectPositionResponseSchema.describe(
    "A reply from updating an embedded object's position.",
  ),
}).describe('A single response from an update.')

export type Response = typeof ResponseSchema.infer

export const TimeOfDaySchema = type({
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minutes of hour of day. Must be from 0 to 59.',
  ),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
  ),
}).describe(
  'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
)

export type TimeOfDay = typeof TimeOfDaySchema.infer

export const DataSourceRefreshDailyScheduleSchema = type({
  'startTime?': TimeOfDaySchema.describe(
    'The start time of a time interval in which a data source refresh is scheduled. Only `hours` part is used. The time interval size defaults to that in the Sheets editor.',
  ),
}).describe('A schedule for data to refresh every day in a given time interval.')

export type DataSourceRefreshDailySchedule = typeof DataSourceRefreshDailyScheduleSchema.infer

export const DataSourceRefreshMonthlyScheduleSchema = type({
  'daysOfMonth?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Days of the month to refresh. Only 1-28 are supported, mapping to the 1st to the 28th day. At least one day must be specified.',
    ),
  'startTime?': TimeOfDaySchema.describe(
    'The start time of a time interval in which a data source refresh is scheduled. Only `hours` part is used. The time interval size defaults to that in the Sheets editor.',
  ),
}).describe(
  'A monthly schedule for data to refresh on specific days in the month in a given time interval.',
)

export type DataSourceRefreshMonthlySchedule = typeof DataSourceRefreshMonthlyScheduleSchema.infer

export const IntervalSchema = type({
  'endTime?': type('string').describe(
    'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
  ),
  'startTime?': type('string').describe(
    'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
  ),
}).describe(
  'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
)

export type Interval = typeof IntervalSchema.infer

export const DataSourceRefreshWeeklyScheduleSchema = type({
  'daysOfWeek?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  )
    .array()
    .describe('Days of the week to refresh. At least one day must be specified.'),
  'startTime?': TimeOfDaySchema.describe(
    'The start time of a time interval in which a data source refresh is scheduled. Only `hours` part is used. The time interval size defaults to that in the Sheets editor.',
  ),
}).describe('A weekly schedule for data to refresh on specific days in a given time interval.')

export type DataSourceRefreshWeeklySchedule = typeof DataSourceRefreshWeeklyScheduleSchema.infer

export const DataSourceRefreshScheduleSchema = type({
  'dailySchedule?': DataSourceRefreshDailyScheduleSchema.describe('Daily refresh schedule.'),
  'enabled?': type('boolean').describe(
    'True if the refresh schedule is enabled, or false otherwise.',
  ),
  'monthlySchedule?': DataSourceRefreshMonthlyScheduleSchema.describe('Monthly refresh schedule.'),
  'nextRun?': IntervalSchema.describe('Output only. The time interval of the next run.'),
  'refreshScope?': type("'DATA_SOURCE_REFRESH_SCOPE_UNSPECIFIED' | 'ALL_DATA_SOURCES'").describe(
    'The scope of the refresh. Must be ALL_DATA_SOURCES.',
  ),
  'weeklySchedule?': DataSourceRefreshWeeklyScheduleSchema.describe('Weekly refresh schedule.'),
}).describe(
  'Schedule for refreshing the data source. Data sources in the spreadsheet are refreshed within a time interval. You can specify the start time by clicking the Scheduled Refresh button in the Sheets editor, but the interval is fixed at 4 hours. For example, if you specify a start time of 8 AM , the refresh will take place between 8 AM and 12 PM every day.',
)

export type DataSourceRefreshSchedule = typeof DataSourceRefreshScheduleSchema.infer

export const GridDataSchema = type({
  'columnMetadata?': type(DimensionPropertiesSchema)
    .array()
    .describe(
      'Metadata about the requested columns in the grid, starting with the column in start_column.',
    ),
  'rowData?': type(RowDataSchema)
    .array()
    .describe(
      'The data in the grid, one entry per row, starting with the row in startRow. The values in RowData will correspond to columns starting at start_column.',
    ),
  'rowMetadata?': type(DimensionPropertiesSchema)
    .array()
    .describe('Metadata about the requested rows in the grid, starting with the row in start_row.'),
  'startColumn?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The first column this GridData refers to, zero-based.',
  ),
  'startRow?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The first row this GridData refers to, zero-based.',
  ),
}).describe('Data in the grid, as well as metadata about the dimensions.')

export type GridData = typeof GridDataSchema.infer

export const SheetSchema = type({
  'bandedRanges?': type(BandedRangeSchema)
    .array()
    .describe('The banded (alternating colors) ranges on this sheet.'),
  'basicFilter?': BasicFilterSchema.describe('The filter on this sheet, if any.'),
  'charts?': type(EmbeddedChartSchema)
    .array()
    .describe('The specifications of every chart on this sheet.'),
  'columnGroups?': type(DimensionGroupSchema)
    .array()
    .describe(
      'All column groups on this sheet, ordered by increasing range start index, then by group depth.',
    ),
  'conditionalFormats?': type(ConditionalFormatRuleSchema)
    .array()
    .describe('The conditional format rules in this sheet.'),
  'data?': type(GridDataSchema)
    .array()
    .describe(
      'Data in the grid, if this is a grid sheet. The number of GridData objects returned is dependent on the number of ranges requested on this sheet. For example, if this is representing `Sheet1`, and the spreadsheet was requested with ranges `Sheet1!A1:C10` and `Sheet1!D15:E20`, then the first GridData will have a startRow/startColumn of `0`, while the second one will have `startRow 14` (zero-based row 15), and `startColumn 3` (zero-based column D). For a DATA_SOURCE sheet, you can not request a specific range, the GridData contains all the values.',
    ),
  'developerMetadata?': type(DeveloperMetadataSchema)
    .array()
    .describe('The developer metadata associated with a sheet.'),
  'filterViews?': type(FilterViewSchema).array().describe('The filter views in this sheet.'),
  'merges?': type(GridRangeSchema).array().describe('The ranges that are merged together.'),
  'properties?': SheetPropertiesSchema.describe('The properties of the sheet.'),
  'protectedRanges?': type(ProtectedRangeSchema)
    .array()
    .describe('The protected ranges in this sheet.'),
  'rowGroups?': type(DimensionGroupSchema)
    .array()
    .describe(
      'All row groups on this sheet, ordered by increasing range start index, then by group depth.',
    ),
  'slicers?': type(SlicerSchema).array().describe('The slicers on this sheet.'),
}).describe('A sheet in a spreadsheet.')

export type Sheet = typeof SheetSchema.infer

export const SpreadsheetSchema = type({
  'dataSourceSchedules?': type(DataSourceRefreshScheduleSchema)
    .array()
    .describe('Output only. A list of data source refresh schedules.'),
  'dataSources?': type(DataSourceSchema)
    .array()
    .describe('A list of external data sources connected with the spreadsheet.'),
  'developerMetadata?': type(DeveloperMetadataSchema)
    .array()
    .describe('The developer metadata associated with a spreadsheet.'),
  'namedRanges?': type(NamedRangeSchema)
    .array()
    .describe('The named ranges defined in a spreadsheet.'),
  'properties?': SpreadsheetPropertiesSchema.describe('Overall properties of a spreadsheet.'),
  'sheets?': type(SheetSchema).array().describe('The sheets that are part of a spreadsheet.'),
  'spreadsheetId?': type('string').describe('The ID of the spreadsheet. This field is read-only.'),
  'spreadsheetUrl?': type('string').describe(
    'The url of the spreadsheet. This field is read-only.',
  ),
}).describe('Resource that represents a spreadsheet.')

export type Spreadsheet = typeof SpreadsheetSchema.infer

export const BatchUpdateSpreadsheetResponseSchema = type({
  'replies?': type(ResponseSchema)
    .array()
    .describe(
      'The reply of the updates. This maps 1:1 with the updates, although replies to some requests may be empty.',
    ),
  'spreadsheetId?': type('string').describe('The spreadsheet the updates were applied to.'),
  'updatedSpreadsheet?': SpreadsheetSchema.describe(
    'The spreadsheet after updates were applied. This is only set if BatchUpdateSpreadsheetRequest.include_spreadsheet_in_response is `true`.',
  ),
}).describe('The reply for batch updating a spreadsheet.')

export type BatchUpdateSpreadsheetResponse = typeof BatchUpdateSpreadsheetResponseSchema.infer

export const DataFilterValueRangeSchema = type({
  'dataFilter?': DataFilterSchema.describe(
    'The data filter describing the location of the values in the spreadsheet.',
  ),
  'majorDimension?': type("'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'").describe(
    'The major dimension of the values.',
  ),
  'values?': type('unknown[][]').describe(
    'The data to be written. If the provided values exceed any of the ranges matched by the data filter then the request fails. If the provided values are less than the matched ranges only the specified values are written, existing values in the matched ranges remain unaffected.',
  ),
}).describe('A range of values whose location is specified by a DataFilter.')

export type DataFilterValueRange = typeof DataFilterValueRangeSchema.infer

export const BatchUpdateValuesByDataFilterRequestSchema = type({
  'data?': type(DataFilterValueRangeSchema)
    .array()
    .describe(
      'The new values to apply to the spreadsheet. If more than one range is matched by the specified DataFilter the specified values are applied to all of those ranges.',
    ),
  'includeValuesInResponse?': type('boolean').describe(
    'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
  ),
  'responseDateTimeRenderOption?': type("'SERIAL_NUMBER' | 'FORMATTED_STRING'").describe(
    'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
  ),
  'responseValueRenderOption?': type(
    "'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA'",
  ).describe(
    'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
  ),
  'valueInputOption?': type("'INPUT_VALUE_OPTION_UNSPECIFIED' | 'RAW' | 'USER_ENTERED'").describe(
    'How the input data should be interpreted.',
  ),
}).describe('The request for updating more than one range of values in a spreadsheet.')

export type BatchUpdateValuesByDataFilterRequest =
  typeof BatchUpdateValuesByDataFilterRequestSchema.infer

export const UpdateValuesByDataFilterResponseSchema = type({
  'dataFilter?': DataFilterSchema.describe(
    'The data filter that selected the range that was updated.',
  ),
  'updatedCells?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of cells updated.',
  ),
  'updatedColumns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of columns where at least one cell in the column was updated.',
  ),
  'updatedData?': ValueRangeSchema.describe(
    "The values of the cells in the range matched by the dataFilter after all updates were applied. This is only included if the request's `includeValuesInResponse` field was `true`.",
  ),
  'updatedRange?': type('string').describe(
    'The range (in [A1 notation](/sheets/api/guides/concepts#cell)) that updates were applied to.',
  ),
  'updatedRows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of rows where at least one cell in the row was updated.',
  ),
}).describe('The response when updating a range of values by a data filter in a spreadsheet.')

export type UpdateValuesByDataFilterResponse = typeof UpdateValuesByDataFilterResponseSchema.infer

export const BatchUpdateValuesByDataFilterResponseSchema = type({
  'responses?': type(UpdateValuesByDataFilterResponseSchema)
    .array()
    .describe('The response for each range updated.'),
  'spreadsheetId?': type('string').describe('The spreadsheet the updates were applied to.'),
  'totalUpdatedCells?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of cells updated.'),
  'totalUpdatedColumns?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of columns where at least one cell in the column was updated.'),
  'totalUpdatedRows?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of rows where at least one cell in the row was updated.'),
  'totalUpdatedSheets?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of sheets where at least one cell in the sheet was updated.'),
}).describe('The response when updating a range of values in a spreadsheet.')

export type BatchUpdateValuesByDataFilterResponse =
  typeof BatchUpdateValuesByDataFilterResponseSchema.infer

export const BatchUpdateValuesRequestSchema = type({
  'data?': type(ValueRangeSchema).array().describe('The new values to apply to the spreadsheet.'),
  'includeValuesInResponse?': type('boolean').describe(
    'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
  ),
  'responseDateTimeRenderOption?': type("'SERIAL_NUMBER' | 'FORMATTED_STRING'").describe(
    'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
  ),
  'responseValueRenderOption?': type(
    "'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA'",
  ).describe(
    'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
  ),
  'valueInputOption?': type("'INPUT_VALUE_OPTION_UNSPECIFIED' | 'RAW' | 'USER_ENTERED'").describe(
    'How the input data should be interpreted.',
  ),
}).describe('The request for updating more than one range of values in a spreadsheet.')

export type BatchUpdateValuesRequest = typeof BatchUpdateValuesRequestSchema.infer

export const BatchUpdateValuesResponseSchema = type({
  'responses?': type(UpdateValuesResponseSchema)
    .array()
    .describe(
      'One UpdateValuesResponse per requested range, in the same order as the requests appeared.',
    ),
  'spreadsheetId?': type('string').describe('The spreadsheet the updates were applied to.'),
  'totalUpdatedCells?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of cells updated.'),
  'totalUpdatedColumns?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of columns where at least one cell in the column was updated.'),
  'totalUpdatedRows?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of rows where at least one cell in the row was updated.'),
  'totalUpdatedSheets?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of sheets where at least one cell in the sheet was updated.'),
}).describe('The response when updating a range of values in a spreadsheet.')

export type BatchUpdateValuesResponse = typeof BatchUpdateValuesResponseSchema.infer

export const ClearValuesRequestSchema = type({}).describe(
  'The request for clearing a range of values in a spreadsheet.',
)

export type ClearValuesRequest = typeof ClearValuesRequestSchema.infer

export const ClearValuesResponseSchema = type({
  'clearedRange?': type('string').describe(
    "The range (in A1 notation) that was cleared. (If the request was for an unbounded range or a ranger larger than the bounds of the sheet, this will be the actual range that was cleared, bounded to the sheet's limits.)",
  ),
  'spreadsheetId?': type('string').describe('The spreadsheet the updates were applied to.'),
}).describe('The response when clearing a range of values in a spreadsheet.')

export type ClearValuesResponse = typeof ClearValuesResponseSchema.infer

export const CopySheetToAnotherSpreadsheetRequestSchema = type({
  'destinationSpreadsheetId?': type('string').describe(
    'The ID of the spreadsheet to copy the sheet to.',
  ),
}).describe('The request to copy a sheet across spreadsheets.')

export type CopySheetToAnotherSpreadsheetRequest =
  typeof CopySheetToAnotherSpreadsheetRequestSchema.infer

export const GetSpreadsheetByDataFilterRequestSchema = type({
  'dataFilters?': type(DataFilterSchema)
    .array()
    .describe('The DataFilters used to select which ranges to retrieve from the spreadsheet.'),
  'includeGridData?': type('boolean').describe(
    'True if grid data should be returned. This parameter is ignored if a field mask was set in the request.',
  ),
}).describe('The request for retrieving a Spreadsheet.')

export type GetSpreadsheetByDataFilterRequest = typeof GetSpreadsheetByDataFilterRequestSchema.infer

export const MatchedDeveloperMetadataSchema = type({
  'dataFilters?': type(DataFilterSchema)
    .array()
    .describe('All filters matching the returned developer metadata.'),
  'developerMetadata?': DeveloperMetadataSchema.describe(
    'The developer metadata matching the specified filters.',
  ),
}).describe(
  'A developer metadata entry and the data filters specified in the original request that matched it.',
)

export type MatchedDeveloperMetadata = typeof MatchedDeveloperMetadataSchema.infer

export const SearchDeveloperMetadataRequestSchema = type({
  'dataFilters?': type(DataFilterSchema)
    .array()
    .describe(
      'The data filters describing the criteria used to determine which DeveloperMetadata entries to return. DeveloperMetadata matching any of the specified filters are included in the response.',
    ),
}).describe('A request to retrieve all developer metadata matching the set of specified criteria.')

export type SearchDeveloperMetadataRequest = typeof SearchDeveloperMetadataRequestSchema.infer

export const SearchDeveloperMetadataResponseSchema = type({
  'matchedDeveloperMetadata?': type(MatchedDeveloperMetadataSchema)
    .array()
    .describe('The metadata matching the criteria of the search request.'),
}).describe('A reply to a developer metadata search request.')

export type SearchDeveloperMetadataResponse = typeof SearchDeveloperMetadataResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const postV4SpreadsheetsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SpreadsheetSchema['~standard'] },
  response: { '~standard': SpreadsheetSchema['~standard'] },
})

export const getV4SpreadsheetsSpreadsheetIdHandler = defineHandler({
  param: { '~standard': type({ spreadsheetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'includeGridData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ranges?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': SpreadsheetSchema['~standard'] },
})

export const getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataIdHandler = defineHandler({
  param: {
    '~standard': type({
      spreadsheetId: 'string',
      metadataId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeveloperMetadataSchema['~standard'] },
})

export const postV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearchHandler = defineHandler({
  param: { '~standard': type({ spreadsheetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SearchDeveloperMetadataRequestSchema['~standard'] },
  response: { '~standard': SearchDeveloperMetadataResponseSchema['~standard'] },
})

export const postV4SpreadsheetsSpreadsheetIdSheetsSheetIdCopyToHandler = defineHandler({
  param: {
    '~standard': type({
      spreadsheetId: 'string',
      sheetId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CopySheetToAnotherSpreadsheetRequestSchema['~standard'] },
  response: { '~standard': SheetPropertiesSchema['~standard'] },
})

export const getV4SpreadsheetsSpreadsheetIdValuesRangeHandler = defineHandler({
  param: { '~standard': type({ spreadsheetId: 'string', range: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'dateTimeRenderOption?': "'SERIAL_NUMBER' | 'FORMATTED_STRING'",
      'majorDimension?': "'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'",
      'valueRenderOption?': "'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA'",
    })['~standard'],
  },
  response: { '~standard': ValueRangeSchema['~standard'] },
})

export const putV4SpreadsheetsSpreadsheetIdValuesRangeHandler = defineHandler({
  param: { '~standard': type({ spreadsheetId: 'string', range: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'includeValuesInResponse?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'responseDateTimeRenderOption?': "'SERIAL_NUMBER' | 'FORMATTED_STRING'",
      'responseValueRenderOption?': "'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA'",
      'valueInputOption?': "'INPUT_VALUE_OPTION_UNSPECIFIED' | 'RAW' | 'USER_ENTERED'",
    })['~standard'],
  },
  json: { '~standard': ValueRangeSchema['~standard'] },
  response: { '~standard': UpdateValuesResponseSchema['~standard'] },
})

export const postV4SpreadsheetsSpreadsheetIdValuesRangeAppendHandler = defineHandler({
  param: { '~standard': type({ spreadsheetId: 'string', range: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'includeValuesInResponse?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'insertDataOption?': "'OVERWRITE' | 'INSERT_ROWS'",
      'responseDateTimeRenderOption?': "'SERIAL_NUMBER' | 'FORMATTED_STRING'",
      'responseValueRenderOption?': "'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA'",
      'valueInputOption?': "'INPUT_VALUE_OPTION_UNSPECIFIED' | 'RAW' | 'USER_ENTERED'",
    })['~standard'],
  },
  json: { '~standard': ValueRangeSchema['~standard'] },
  response: { '~standard': AppendValuesResponseSchema['~standard'] },
})

export const postV4SpreadsheetsSpreadsheetIdValuesRangeClearHandler = defineHandler({
  param: { '~standard': type({ spreadsheetId: 'string', range: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ClearValuesRequestSchema['~standard'] },
  response: { '~standard': ClearValuesResponseSchema['~standard'] },
})

export const postV4SpreadsheetsSpreadsheetIdValuesBatchClearHandler = defineHandler({
  param: { '~standard': type({ spreadsheetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchClearValuesRequestSchema['~standard'] },
  response: { '~standard': BatchClearValuesResponseSchema['~standard'] },
})

export const postV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilterHandler = defineHandler({
  param: { '~standard': type({ spreadsheetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchClearValuesByDataFilterRequestSchema['~standard'] },
  response: { '~standard': BatchClearValuesByDataFilterResponseSchema['~standard'] },
})

export const getV4SpreadsheetsSpreadsheetIdValuesBatchGetHandler = defineHandler({
  param: { '~standard': type({ spreadsheetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'dateTimeRenderOption?': "'SERIAL_NUMBER' | 'FORMATTED_STRING'",
      'majorDimension?': "'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'",
      'ranges?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'valueRenderOption?': "'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA'",
    })['~standard'],
  },
  response: { '~standard': BatchGetValuesResponseSchema['~standard'] },
})

export const postV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilterHandler = defineHandler({
  param: { '~standard': type({ spreadsheetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchGetValuesByDataFilterRequestSchema['~standard'] },
  response: { '~standard': BatchGetValuesByDataFilterResponseSchema['~standard'] },
})

export const postV4SpreadsheetsSpreadsheetIdValuesBatchUpdateHandler = defineHandler({
  param: { '~standard': type({ spreadsheetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchUpdateValuesRequestSchema['~standard'] },
  response: { '~standard': BatchUpdateValuesResponseSchema['~standard'] },
})

export const postV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilterHandler = defineHandler({
  param: { '~standard': type({ spreadsheetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchUpdateValuesByDataFilterRequestSchema['~standard'] },
  response: { '~standard': BatchUpdateValuesByDataFilterResponseSchema['~standard'] },
})

export const postV4SpreadsheetsSpreadsheetIdBatchUpdateHandler = defineHandler({
  param: { '~standard': type({ spreadsheetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchUpdateSpreadsheetRequestSchema['~standard'] },
  response: { '~standard': BatchUpdateSpreadsheetResponseSchema['~standard'] },
})

export const postV4SpreadsheetsSpreadsheetIdGetByDataFilterHandler = defineHandler({
  param: { '~standard': type({ spreadsheetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GetSpreadsheetByDataFilterRequestSchema['~standard'] },
  response: { '~standard': SpreadsheetSchema['~standard'] },
})
