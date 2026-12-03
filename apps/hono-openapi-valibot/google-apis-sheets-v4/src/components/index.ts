import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ColorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alpha: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
          ),
        ),
        blue: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of blue in the color as a value in the interval [0, 1].'),
        ),
        green: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of green in the color as a value in the interval [0, 1].'),
        ),
        red: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of red in the color as a value in the interval [0, 1].'),
        ),
      }),
    ),
    v.description(
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to and from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't have information about the absolute color space that should be used to interpret the RGB value—for example, sRGB, Adobe RGB, DCI-P3, and BT.2020. By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most `1e-5`. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
    ),
  ),
  v.metadata({ ref: 'Color' }),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const ColorStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rgbColor: v.pipe(
          ColorSchema,
          v.description(
            "RGB color. The [`alpha`](/sheets/api/reference/rest/v4/spreadsheets/other#Color.FIELDS.alpha) value in the [`Color`](/sheets/api/reference/rest/v4/spreadsheets/other#color) object isn't generally supported.",
          ),
        ),
        themeColor: v.pipe(
          v.picklist([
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
          ]),
          v.description('Theme color.'),
        ),
      }),
    ),
    v.description('A color value.'),
  ),
  v.metadata({ ref: 'ColorStyle' }),
)

export type ColorStyle = v.InferOutput<typeof ColorStyleSchema>

export const BandingPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        firstBandColor: v.pipe(
          ColorSchema,
          v.description(
            'The first color that is alternating. (Required) Deprecated: Use first_band_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        firstBandColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The first color that is alternating. (Required) If first_band_color is also set, this field takes precedence.',
          ),
        ),
        footerColor: v.pipe(
          ColorSchema,
          v.description(
            'The color of the last row or column. If this field is not set, the last row or column is filled with either first_band_color or second_band_color, depending on the color of the previous row or column. Deprecated: Use footer_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        footerColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The color of the last row or column. If this field is not set, the last row or column is filled with either first_band_color or second_band_color, depending on the color of the previous row or column. If footer_color is also set, this field takes precedence.',
          ),
        ),
        headerColor: v.pipe(
          ColorSchema,
          v.description(
            'The color of the first row or column. If this field is set, the first row or column is filled with this color and the colors alternate between first_band_color and second_band_color starting from the second row or column. Otherwise, the first row or column is filled with first_band_color and the colors proceed to alternate as they normally would. Deprecated: Use header_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        headerColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The color of the first row or column. If this field is set, the first row or column is filled with this color and the colors alternate between first_band_color and second_band_color starting from the second row or column. Otherwise, the first row or column is filled with first_band_color and the colors proceed to alternate as they normally would. If header_color is also set, this field takes precedence.',
          ),
        ),
        secondBandColor: v.pipe(
          ColorSchema,
          v.description(
            'The second color that is alternating. (Required) Deprecated: Use second_band_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        secondBandColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The second color that is alternating. (Required) If second_band_color is also set, this field takes precedence.',
          ),
        ),
      }),
    ),
    v.description(
      'Properties referring a single dimension (either row or column). If both BandedRange.row_properties and BandedRange.column_properties are set, the fill colors are applied to cells according to the following rules: * header_color and footer_color take priority over band colors. * first_band_color takes priority over second_band_color. * row_properties takes priority over column_properties. For example, the first row color takes priority over the first column color, but the first column color takes priority over the second row color. Similarly, the row header takes priority over the column header in the top left cell, but the column header takes priority over the first row color if the row header is not set.',
    ),
  ),
  v.metadata({ ref: 'BandingProperties' }),
)

export type BandingProperties = v.InferOutput<typeof BandingPropertiesSchema>

export const GridRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endColumnIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The end column (exclusive) of the range, or not set if unbounded.'),
        ),
        endRowIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The end row (exclusive) of the range, or not set if unbounded.'),
        ),
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The sheet this range is on.'),
        ),
        startColumnIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The start column (inclusive) of the range, or not set if unbounded.'),
        ),
        startRowIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The start row (inclusive) of the range, or not set if unbounded.'),
        ),
      }),
    ),
    v.description(
      'A range on a sheet. All indexes are zero-based. Indexes are half open, i.e. the start index is inclusive and the end index is exclusive -- [start_index, end_index). Missing indexes indicate the range is unbounded on that side. For example, if `"Sheet1"` is sheet ID 123456, then: `Sheet1!A1:A1 == sheet_id: 123456, start_row_index: 0, end_row_index: 1, start_column_index: 0, end_column_index: 1` `Sheet1!A3:B4 == sheet_id: 123456, start_row_index: 2, end_row_index: 4, start_column_index: 0, end_column_index: 2` `Sheet1!A:B == sheet_id: 123456, start_column_index: 0, end_column_index: 2` `Sheet1!A5:B == sheet_id: 123456, start_row_index: 4, start_column_index: 0, end_column_index: 2` `Sheet1 == sheet_id: 123456` The start index must always be less than or equal to the end index. If the start index equals the end index, then the range is empty. Empty ranges are typically not meaningful and are usually rendered in the UI as `#REF!`.',
    ),
  ),
  v.metadata({ ref: 'GridRange' }),
)

export type GridRange = v.InferOutput<typeof GridRangeSchema>

export const BandedRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bandedRangeId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the banded range.'),
        ),
        columnProperties: v.pipe(
          BandingPropertiesSchema,
          v.description(
            'Properties for column bands. These properties are applied on a column- by-column basis throughout all the columns in the range. At least one of row_properties or column_properties must be specified.',
          ),
        ),
        range: v.pipe(
          GridRangeSchema,
          v.description('The range over which these properties are applied.'),
        ),
        rowProperties: v.pipe(
          BandingPropertiesSchema,
          v.description(
            'Properties for row bands. These properties are applied on a row-by-row basis throughout all the rows in the range. At least one of row_properties or column_properties must be specified.',
          ),
        ),
      }),
    ),
    v.description('A banded (alternating colors) range in a sheet.'),
  ),
  v.metadata({ ref: 'BandedRange' }),
)

export type BandedRange = v.InferOutput<typeof BandedRangeSchema>

export const AddBandingRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bandedRange: v.pipe(
          BandedRangeSchema,
          v.description(
            'The banded range to add. The bandedRangeId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a range that already exists.)',
          ),
        ),
      }),
    ),
    v.description('Adds a new banded range to the spreadsheet.'),
  ),
  v.metadata({ ref: 'AddBandingRequest' }),
)

export type AddBandingRequest = v.InferOutput<typeof AddBandingRequestSchema>

export const AddBandingResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bandedRange: v.pipe(BandedRangeSchema, v.description('The banded range that was added.')),
      }),
    ),
    v.description('The result of adding a banded range.'),
  ),
  v.metadata({ ref: 'AddBandingResponse' }),
)

export type AddBandingResponse = v.InferOutput<typeof AddBandingResponseSchema>

export const EmbeddedObjectBorderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(
          ColorSchema,
          v.description('The color of the border. Deprecated: Use color_style.'),
          v.metadata({ deprecated: true }),
        ),
        colorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The color of the border. If color is also set, this field takes precedence.',
          ),
        ),
      }),
    ),
    v.description('A border along an embedded object.'),
  ),
  v.metadata({ ref: 'EmbeddedObjectBorder' }),
)

export type EmbeddedObjectBorder = v.InferOutput<typeof EmbeddedObjectBorderSchema>

export const GridCoordinateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The column index of the coordinate.'),
        ),
        rowIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The row index of the coordinate.'),
        ),
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The sheet this coordinate is on.'),
        ),
      }),
    ),
    v.description('A coordinate in a sheet. All indexes are zero-based.'),
  ),
  v.metadata({ ref: 'GridCoordinate' }),
)

export type GridCoordinate = v.InferOutput<typeof GridCoordinateSchema>

export const OverlayPositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        anchorCell: v.pipe(
          GridCoordinateSchema,
          v.description('The cell the object is anchored to.'),
        ),
        heightPixels: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The height of the object, in pixels. Defaults to 371.'),
        ),
        offsetXPixels: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The horizontal offset, in pixels, that the object is offset from the anchor cell.',
          ),
        ),
        offsetYPixels: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The vertical offset, in pixels, that the object is offset from the anchor cell.',
          ),
        ),
        widthPixels: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The width of the object, in pixels. Defaults to 600.'),
        ),
      }),
    ),
    v.description('The location an object is overlaid on top of a grid.'),
  ),
  v.metadata({ ref: 'OverlayPosition' }),
)

export type OverlayPosition = v.InferOutput<typeof OverlayPositionSchema>

export const EmbeddedObjectPositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        newSheet: v.pipe(
          v.boolean(),
          v.description(
            'If true, the embedded object is put on a new sheet whose ID is chosen for you. Used only when writing.',
          ),
        ),
        overlayPosition: v.pipe(
          OverlayPositionSchema,
          v.description('The position at which the object is overlaid on top of a grid.'),
        ),
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The sheet this is on. Set only if the embedded object is on its own sheet. Must be non-negative.',
          ),
        ),
      }),
    ),
    v.description('The position of an embedded object such as a chart.'),
  ),
  v.metadata({ ref: 'EmbeddedObjectPosition' }),
)

export type EmbeddedObjectPosition = v.InferOutput<typeof EmbeddedObjectPositionSchema>

export const LinkSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ uri: v.pipe(v.string(), v.description('The link identifier.')) })),
    v.description('An external or local reference.'),
  ),
  v.metadata({ ref: 'Link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const TextFormatSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bold: v.pipe(v.boolean(), v.description('True if the text is bold.')),
        fontFamily: v.pipe(v.string(), v.description('The font family.')),
        fontSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The size of the font.'),
        ),
        foregroundColor: v.pipe(
          ColorSchema,
          v.description(
            'The foreground color of the text. Deprecated: Use foreground_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        foregroundColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The foreground color of the text. If foreground_color is also set, this field takes precedence.',
          ),
        ),
        italic: v.pipe(v.boolean(), v.description('True if the text is italicized.')),
        link: v.pipe(
          LinkSchema,
          v.description(
            "The link destination of the text, if any. Setting the link field in a TextFormatRun will clear the cell's existing links or a cell-level link set in the same request. When a link is set, the text foreground color will be set to the default link color and the text will be underlined. If these fields are modified in the same request, those values will be used instead of the link defaults.",
          ),
        ),
        strikethrough: v.pipe(v.boolean(), v.description('True if the text has a strikethrough.')),
        underline: v.pipe(v.boolean(), v.description('True if the text is underlined.')),
      }),
    ),
    v.description(
      "The format of a run of text in a cell. Absent values indicate that the field isn't specified.",
    ),
  ),
  v.metadata({ ref: 'TextFormat' }),
)

export type TextFormat = v.InferOutput<typeof TextFormatSchema>

export const TextPositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        horizontalAlignment: v.pipe(
          v.picklist(['HORIZONTAL_ALIGN_UNSPECIFIED', 'LEFT', 'CENTER', 'RIGHT']),
          v.description('Horizontal alignment setting for the piece of text.'),
        ),
      }),
    ),
    v.description('Position settings for text.'),
  ),
  v.metadata({ ref: 'TextPosition' }),
)

export type TextPosition = v.InferOutput<typeof TextPositionSchema>

export const ChartAxisViewWindowOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        viewWindowMax: v.pipe(
          v.number(),
          v.description(
            'The maximum numeric value to be shown in this view window. If unset, will automatically determine a maximum value that looks good for the data.',
          ),
        ),
        viewWindowMin: v.pipe(
          v.number(),
          v.description(
            'The minimum numeric value to be shown in this view window. If unset, will automatically determine a minimum value that looks good for the data.',
          ),
        ),
        viewWindowMode: v.pipe(
          v.picklist([
            'DEFAULT_VIEW_WINDOW_MODE',
            'VIEW_WINDOW_MODE_UNSUPPORTED',
            'EXPLICIT',
            'PRETTY',
          ]),
          v.description("The view window's mode."),
        ),
      }),
    ),
    v.description(
      'The options that define a "view window" for a chart (such as the visible values in an axis).',
    ),
  ),
  v.metadata({ ref: 'ChartAxisViewWindowOptions' }),
)

export type ChartAxisViewWindowOptions = v.InferOutput<typeof ChartAxisViewWindowOptionsSchema>

export const BasicChartAxisSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        format: v.pipe(
          TextFormatSchema,
          v.description(
            'The format of the title. Only valid if the axis is not associated with the domain. The link field is not supported.',
          ),
        ),
        position: v.pipe(
          v.picklist([
            'BASIC_CHART_AXIS_POSITION_UNSPECIFIED',
            'BOTTOM_AXIS',
            'LEFT_AXIS',
            'RIGHT_AXIS',
          ]),
          v.description('The position of this axis.'),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'The title of this axis. If set, this overrides any title inferred from headers of the data.',
          ),
        ),
        titleTextPosition: v.pipe(
          TextPositionSchema,
          v.description('The axis title text position.'),
        ),
        viewWindowOptions: v.pipe(
          ChartAxisViewWindowOptionsSchema,
          v.description('The view window options for this axis.'),
        ),
      }),
    ),
    v.description(
      'An axis of the chart. A chart may not have more than one axis per axis position.',
    ),
  ),
  v.metadata({ ref: 'BasicChartAxis' }),
)

export type BasicChartAxis = v.InferOutput<typeof BasicChartAxisSchema>

export const DataSourceColumnReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The display name of the column. It should be unique within a data source.',
          ),
        ),
      }),
    ),
    v.description('An unique identifier that references a data source column.'),
  ),
  v.metadata({ ref: 'DataSourceColumnReference' }),
)

export type DataSourceColumnReference = v.InferOutput<typeof DataSourceColumnReferenceSchema>

export const ChartDateTimeRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of date-time grouping to apply.'),
        ),
      }),
    ),
    v.description(
      'Allows you to organize the date-time values in a source data column into buckets based on selected parts of their date or time values.',
    ),
  ),
  v.metadata({ ref: 'ChartDateTimeRule' }),
)

export type ChartDateTimeRule = v.InferOutput<typeof ChartDateTimeRuleSchema>

export const ChartHistogramRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        intervalSize: v.pipe(
          v.number(),
          v.description('The size of the buckets that are created. Must be positive.'),
        ),
        maxValue: v.pipe(
          v.number(),
          v.description(
            'The maximum value at which items are placed into buckets. Values greater than the maximum are grouped into a single bucket. If omitted, it is determined by the maximum item value.',
          ),
        ),
        minValue: v.pipe(
          v.number(),
          v.description(
            'The minimum value at which items are placed into buckets. Values that are less than the minimum are grouped into a single bucket. If omitted, it is determined by the minimum item value.',
          ),
        ),
      }),
    ),
    v.description(
      'Allows you to organize numeric values in a source data column into buckets of constant size.',
    ),
  ),
  v.metadata({ ref: 'ChartHistogramRule' }),
)

export type ChartHistogramRule = v.InferOutput<typeof ChartHistogramRuleSchema>

export const ChartGroupRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dateTimeRule: v.pipe(ChartDateTimeRuleSchema, v.description('A ChartDateTimeRule.')),
        histogramRule: v.pipe(ChartHistogramRuleSchema, v.description('A ChartHistogramRule')),
      }),
    ),
    v.description(
      'An optional setting on the ChartData of the domain of a data source chart that defines buckets for the values in the domain rather than breaking out each individual value. For example, when plotting a data source chart, you can specify a histogram rule on the domain (it should only contain numeric values), grouping its values into buckets. Any values of a chart series that fall into the same bucket are aggregated based on the aggregate_type.',
    ),
  ),
  v.metadata({ ref: 'ChartGroupRule' }),
)

export type ChartGroupRule = v.InferOutput<typeof ChartGroupRuleSchema>

export const ChartSourceRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sources: v.pipe(
          v.array(GridRangeSchema),
          v.description(
            'The ranges of data for a series or domain. Exactly one dimension must have a length of 1, and all sources in the list must have the same dimension with length 1. The domain (if it exists) & all series must have the same number of source ranges. If using more than one source range, then the source range at a given offset must be in order and contiguous across the domain and series. For example, these are valid configurations: domain sources: A1:A5 series1 sources: B1:B5 series2 sources: D6:D10 domain sources: A1:A5, C10:C12 series1 sources: B1:B5, D10:D12 series2 sources: C1:C5, E10:E12',
          ),
        ),
      }),
    ),
    v.description('Source ranges for a chart.'),
  ),
  v.metadata({ ref: 'ChartSourceRange' }),
)

export type ChartSourceRange = v.InferOutput<typeof ChartSourceRangeSchema>

export const ChartDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aggregateType: v.pipe(
          v.picklist([
            'CHART_AGGREGATE_TYPE_UNSPECIFIED',
            'AVERAGE',
            'COUNT',
            'MAX',
            'MEDIAN',
            'MIN',
            'SUM',
          ]),
          v.description(
            'The aggregation type for the series of a data source chart. Only supported for data source charts.',
          ),
        ),
        columnReference: v.pipe(
          DataSourceColumnReferenceSchema,
          v.description('The reference to the data source column that the data reads from.'),
        ),
        groupRule: v.pipe(
          ChartGroupRuleSchema,
          v.description(
            'The rule to group the data by if the ChartData backs the domain of a data source chart. Only supported for data source charts.',
          ),
        ),
        sourceRange: v.pipe(
          ChartSourceRangeSchema,
          v.description('The source ranges of the data.'),
        ),
      }),
    ),
    v.description('The data included in a domain or series.'),
  ),
  v.metadata({ ref: 'ChartData' }),
)

export type ChartData = v.InferOutput<typeof ChartDataSchema>

export const BasicChartDomainSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        domain: v.pipe(
          ChartDataSchema,
          v.description(
            'The data of the domain. For example, if charting stock prices over time, this is the data representing the dates.',
          ),
        ),
        reversed: v.pipe(
          v.boolean(),
          v.description('True to reverse the order of the domain values (horizontal axis).'),
        ),
      }),
    ),
    v.description(
      'The domain of a chart. For example, if charting stock prices over time, this would be the date.',
    ),
  ),
  v.metadata({ ref: 'BasicChartDomain' }),
)

export type BasicChartDomain = v.InferOutput<typeof BasicChartDomainSchema>

export const DataLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customLabelData: v.pipe(
          ChartDataSchema,
          v.description(
            'Data to use for custom labels. Only used if type is set to CUSTOM. This data must be the same length as the series or other element this data label is applied to. In addition, if the series is split into multiple source ranges, this source data must come from the next column in the source data. For example, if the series is B2:B4,E6:E8 then this data must come from C2:C4,F6:F8.',
          ),
        ),
        placement: v.pipe(
          v.picklist([
            'DATA_LABEL_PLACEMENT_UNSPECIFIED',
            'CENTER',
            'LEFT',
            'RIGHT',
            'ABOVE',
            'BELOW',
            'INSIDE_END',
            'INSIDE_BASE',
            'OUTSIDE_END',
          ]),
          v.description('The placement of the data label relative to the labeled data.'),
        ),
        textFormat: v.pipe(
          TextFormatSchema,
          v.description(
            'The text format used for the data label. The link field is not supported.',
          ),
        ),
        type: v.pipe(
          v.picklist(['DATA_LABEL_TYPE_UNSPECIFIED', 'NONE', 'DATA', 'CUSTOM']),
          v.description('The type of the data label.'),
        ),
      }),
    ),
    v.description(
      'Settings for one set of data labels. Data labels are annotations that appear next to a set of data, such as the points on a line chart, and provide additional information about what the data represents, such as a text representation of the value behind that point on the graph.',
    ),
  ),
  v.metadata({ ref: 'DataLabel' }),
)

export type DataLabel = v.InferOutput<typeof DataLabelSchema>

export const LineStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist([
            'LINE_DASH_TYPE_UNSPECIFIED',
            'INVISIBLE',
            'CUSTOM',
            'SOLID',
            'DOTTED',
            'MEDIUM_DASHED',
            'MEDIUM_DASHED_DOTTED',
            'LONG_DASHED',
            'LONG_DASHED_DOTTED',
          ]),
          v.description('The dash type of the line.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The thickness of the line, in px.'),
        ),
      }),
    ),
    v.description('Properties that describe the style of a line.'),
  ),
  v.metadata({ ref: 'LineStyle' }),
)

export type LineStyle = v.InferOutput<typeof LineStyleSchema>

export const PointStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        shape: v.pipe(
          v.picklist([
            'POINT_SHAPE_UNSPECIFIED',
            'CIRCLE',
            'DIAMOND',
            'HEXAGON',
            'PENTAGON',
            'SQUARE',
            'STAR',
            'TRIANGLE',
            'X_MARK',
          ]),
          v.description('The point shape. If empty or unspecified, a default shape is used.'),
        ),
        size: v.pipe(
          v.number(),
          v.description('The point size. If empty, a default size is used.'),
        ),
      }),
    ),
    v.description('The style of a point on the chart.'),
  ),
  v.metadata({ ref: 'PointStyle' }),
)

export type PointStyle = v.InferOutput<typeof PointStyleSchema>

export const BasicSeriesDataPointStyleOverrideSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(
          ColorSchema,
          v.description(
            'Color of the series data point. If empty, the series default is used. Deprecated: Use color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        colorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'Color of the series data point. If empty, the series default is used. If color is also set, this field takes precedence.',
          ),
        ),
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The zero-based index of the series data point.'),
        ),
        pointStyle: v.pipe(
          PointStyleSchema,
          v.description(
            'Point style of the series data point. Valid only if the chartType is AREA, LINE, or SCATTER. COMBO charts are also supported if the series chart type is AREA, LINE, or SCATTER. If empty, the series default is used.',
          ),
        ),
      }),
    ),
    v.description('Style override settings for a single series data point.'),
  ),
  v.metadata({ ref: 'BasicSeriesDataPointStyleOverride' }),
)

export type BasicSeriesDataPointStyleOverride = v.InferOutput<
  typeof BasicSeriesDataPointStyleOverrideSchema
>

export const BasicChartSeriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(
          ColorSchema,
          v.description(
            'The color for elements (such as bars, lines, and points) associated with this series. If empty, a default color is used. Deprecated: Use color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        colorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The color for elements (such as bars, lines, and points) associated with this series. If empty, a default color is used. If color is also set, this field takes precedence.',
          ),
        ),
        dataLabel: v.pipe(
          DataLabelSchema,
          v.description('Information about the data labels for this series.'),
        ),
        lineStyle: v.pipe(
          LineStyleSchema,
          v.description(
            'The line style of this series. Valid only if the chartType is AREA, LINE, or SCATTER. COMBO charts are also supported if the series chart type is AREA or LINE.',
          ),
        ),
        pointStyle: v.pipe(
          PointStyleSchema,
          v.description(
            'The style for points associated with this series. Valid only if the chartType is AREA, LINE, or SCATTER. COMBO charts are also supported if the series chart type is AREA, LINE, or SCATTER. If empty, a default point style is used.',
          ),
        ),
        series: v.pipe(
          ChartDataSchema,
          v.description('The data being visualized in this chart series.'),
        ),
        styleOverrides: v.pipe(
          v.array(BasicSeriesDataPointStyleOverrideSchema),
          v.description('Style override settings for series data points.'),
        ),
        targetAxis: v.pipe(
          v.picklist([
            'BASIC_CHART_AXIS_POSITION_UNSPECIFIED',
            'BOTTOM_AXIS',
            'LEFT_AXIS',
            'RIGHT_AXIS',
          ]),
          v.description(
            'The minor axis that will specify the range of values for this series. For example, if charting stocks over time, the "Volume" series may want to be pinned to the right with the prices pinned to the left, because the scale of trading volume is different than the scale of prices. It is an error to specify an axis that isn\'t a valid minor axis for the chart\'s type.',
          ),
        ),
        type: v.pipe(
          v.picklist([
            'BASIC_CHART_TYPE_UNSPECIFIED',
            'BAR',
            'LINE',
            'AREA',
            'COLUMN',
            'SCATTER',
            'COMBO',
            'STEPPED_AREA',
          ]),
          v.description(
            'The type of this series. Valid only if the chartType is COMBO. Different types will change the way the series is visualized. Only LINE, AREA, and COLUMN are supported.',
          ),
        ),
      }),
    ),
    v.description(
      'A single series of data in a chart. For example, if charting stock prices over time, multiple series may exist, one for the "Open Price", "High Price", "Low Price" and "Close Price".',
    ),
  ),
  v.metadata({ ref: 'BasicChartSeries' }),
)

export type BasicChartSeries = v.InferOutput<typeof BasicChartSeriesSchema>

export const BasicChartSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        axis: v.pipe(v.array(BasicChartAxisSchema), v.description('The axis on the chart.')),
        chartType: v.pipe(
          v.picklist([
            'BASIC_CHART_TYPE_UNSPECIFIED',
            'BAR',
            'LINE',
            'AREA',
            'COLUMN',
            'SCATTER',
            'COMBO',
            'STEPPED_AREA',
          ]),
          v.description('The type of the chart.'),
        ),
        compareMode: v.pipe(
          v.picklist(['BASIC_CHART_COMPARE_MODE_UNSPECIFIED', 'DATUM', 'CATEGORY']),
          v.description(
            'The behavior of tooltips and data highlighting when hovering on data and chart area.',
          ),
        ),
        domains: v.pipe(
          v.array(BasicChartDomainSchema),
          v.description('The domain of data this is charting. Only a single domain is supported.'),
        ),
        headerCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of rows or columns in the data that are "headers". If not set, Google Sheets will guess how many rows are headers based on the data. (Note that BasicChartAxis.title may override the axis title inferred from the header values.)',
          ),
        ),
        interpolateNulls: v.pipe(
          v.boolean(),
          v.description(
            'If some values in a series are missing, gaps may appear in the chart (e.g, segments of lines in a line chart will be missing). To eliminate these gaps set this to true. Applies to Line, Area, and Combo charts.',
          ),
        ),
        legendPosition: v.pipe(
          v.picklist([
            'BASIC_CHART_LEGEND_POSITION_UNSPECIFIED',
            'BOTTOM_LEGEND',
            'LEFT_LEGEND',
            'RIGHT_LEGEND',
            'TOP_LEGEND',
            'NO_LEGEND',
          ]),
          v.description('The position of the chart legend.'),
        ),
        lineSmoothing: v.pipe(
          v.boolean(),
          v.description(
            'Gets whether all lines should be rendered smooth or straight by default. Applies to Line charts.',
          ),
        ),
        series: v.pipe(
          v.array(BasicChartSeriesSchema),
          v.description('The data this chart is visualizing.'),
        ),
        stackedType: v.pipe(
          v.picklist([
            'BASIC_CHART_STACKED_TYPE_UNSPECIFIED',
            'NOT_STACKED',
            'STACKED',
            'PERCENT_STACKED',
          ]),
          v.description(
            'The stacked type for charts that support vertical stacking. Applies to Area, Bar, Column, Combo, and Stepped Area charts.',
          ),
        ),
        threeDimensional: v.pipe(
          v.boolean(),
          v.description('True to make the chart 3D. Applies to Bar and Column charts.'),
        ),
        totalDataLabel: v.pipe(
          DataLabelSchema,
          v.description(
            'Controls whether to display additional data labels on stacked charts which sum the total value of all stacked values at each value along the domain axis. These data labels can only be set when chart_type is one of AREA, BAR, COLUMN, COMBO or STEPPED_AREA and stacked_type is either STACKED or PERCENT_STACKED. In addition, for COMBO, this will only be supported if there is only one type of stackable series type or one type has more series than the others and each of the other types have no more than one series. For example, if a chart has two stacked bar series and one area series, the total data labels will be supported. If it has three bar series and two area series, total data labels are not allowed. Neither CUSTOM nor placement can be set on the total_data_label.',
          ),
        ),
      }),
    ),
    v.description(
      'The specification for a basic chart. See BasicChartType for the list of charts this supports.',
    ),
  ),
  v.metadata({ ref: 'BasicChartSpec' }),
)

export type BasicChartSpec = v.InferOutput<typeof BasicChartSpecSchema>

export const BubbleChartSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bubbleBorderColor: v.pipe(
          ColorSchema,
          v.description('The bubble border color. Deprecated: Use bubble_border_color_style.'),
          v.metadata({ deprecated: true }),
        ),
        bubbleBorderColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The bubble border color. If bubble_border_color is also set, this field takes precedence.',
          ),
        ),
        bubbleLabels: v.pipe(
          ChartDataSchema,
          v.description('The data containing the bubble labels. These do not need to be unique.'),
        ),
        bubbleMaxRadiusSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The max radius size of the bubbles, in pixels. If specified, the field must be a positive value.',
          ),
        ),
        bubbleMinRadiusSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The minimum radius size of the bubbles, in pixels. If specific, the field must be a positive value.',
          ),
        ),
        bubbleOpacity: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The opacity of the bubbles between 0 and 1.0. 0 is fully transparent and 1 is fully opaque.',
          ),
        ),
        bubbleSizes: v.pipe(
          ChartDataSchema,
          v.description(
            'The data containing the bubble sizes. Bubble sizes are used to draw the bubbles at different sizes relative to each other. If specified, group_ids must also be specified. This field is optional.',
          ),
        ),
        bubbleTextStyle: v.pipe(
          TextFormatSchema,
          v.description(
            'The format of the text inside the bubbles. Strikethrough, underline, and link are not supported.',
          ),
        ),
        domain: v.pipe(
          ChartDataSchema,
          v.description(
            'The data containing the bubble x-values. These values locate the bubbles in the chart horizontally.',
          ),
        ),
        groupIds: v.pipe(
          ChartDataSchema,
          v.description(
            'The data containing the bubble group IDs. All bubbles with the same group ID are drawn in the same color. If bubble_sizes is specified then this field must also be specified but may contain blank values. This field is optional.',
          ),
        ),
        legendPosition: v.pipe(
          v.picklist([
            'BUBBLE_CHART_LEGEND_POSITION_UNSPECIFIED',
            'BOTTOM_LEGEND',
            'LEFT_LEGEND',
            'RIGHT_LEGEND',
            'TOP_LEGEND',
            'NO_LEGEND',
            'INSIDE_LEGEND',
          ]),
          v.description('Where the legend of the chart should be drawn.'),
        ),
        series: v.pipe(
          ChartDataSchema,
          v.description(
            'The data containing the bubble y-values. These values locate the bubbles in the chart vertically.',
          ),
        ),
      }),
    ),
    v.description('A bubble chart.'),
  ),
  v.metadata({ ref: 'BubbleChartSpec' }),
)

export type BubbleChartSpec = v.InferOutput<typeof BubbleChartSpecSchema>

export const CandlestickSeriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.pipe(ChartDataSchema, v.description('The data of the CandlestickSeries.')),
      }),
    ),
    v.description('The series of a CandlestickData.'),
  ),
  v.metadata({ ref: 'CandlestickSeries' }),
)

export type CandlestickSeries = v.InferOutput<typeof CandlestickSeriesSchema>

export const CandlestickDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        closeSeries: v.pipe(
          CandlestickSeriesSchema,
          v.description(
            'The range data (vertical axis) for the close/final value for each candle. This is the top of the candle body. If greater than the open value the candle will be filled. Otherwise the candle will be hollow.',
          ),
        ),
        highSeries: v.pipe(
          CandlestickSeriesSchema,
          v.description(
            "The range data (vertical axis) for the high/maximum value for each candle. This is the top of the candle's center line.",
          ),
        ),
        lowSeries: v.pipe(
          CandlestickSeriesSchema,
          v.description(
            "The range data (vertical axis) for the low/minimum value for each candle. This is the bottom of the candle's center line.",
          ),
        ),
        openSeries: v.pipe(
          CandlestickSeriesSchema,
          v.description(
            'The range data (vertical axis) for the open/initial value for each candle. This is the bottom of the candle body. If less than the close value the candle will be filled. Otherwise the candle will be hollow.',
          ),
        ),
      }),
    ),
    v.description(
      'The Candlestick chart data, each containing the low, open, close, and high values for a series.',
    ),
  ),
  v.metadata({ ref: 'CandlestickData' }),
)

export type CandlestickData = v.InferOutput<typeof CandlestickDataSchema>

export const CandlestickDomainSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.pipe(ChartDataSchema, v.description('The data of the CandlestickDomain.')),
        reversed: v.pipe(
          v.boolean(),
          v.description('True to reverse the order of the domain values (horizontal axis).'),
        ),
      }),
    ),
    v.description('The domain of a CandlestickChart.'),
  ),
  v.metadata({ ref: 'CandlestickDomain' }),
)

export type CandlestickDomain = v.InferOutput<typeof CandlestickDomainSchema>

export const CandlestickChartSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.pipe(
          v.array(CandlestickDataSchema),
          v.description('The Candlestick chart data. Only one CandlestickData is supported.'),
        ),
        domain: v.pipe(
          CandlestickDomainSchema,
          v.description(
            'The domain data (horizontal axis) for the candlestick chart. String data will be treated as discrete labels, other data will be treated as continuous values.',
          ),
        ),
      }),
    ),
    v.description('A candlestick chart.'),
  ),
  v.metadata({ ref: 'CandlestickChartSpec' }),
)

export type CandlestickChartSpec = v.InferOutput<typeof CandlestickChartSpecSchema>

export const DataExecutionStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errorCode: v.pipe(
          v.picklist([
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
          ]),
          v.description('The error code.'),
        ),
        errorMessage: v.pipe(v.string(), v.description('The error message, which may be empty.')),
        lastRefreshTime: v.pipe(
          v.string(),
          v.description('Gets the time the data last successfully refreshed.'),
        ),
        state: v.pipe(
          v.picklist([
            'DATA_EXECUTION_STATE_UNSPECIFIED',
            'NOT_STARTED',
            'RUNNING',
            'SUCCEEDED',
            'FAILED',
          ]),
          v.description('The state of the data execution.'),
        ),
      }),
    ),
    v.description(
      'The data execution status. A data execution is created to sync a data source object with the latest data from a DataSource. It is usually scheduled to run at background, you can check its state to tell if an execution completes There are several scenarios where a data execution is triggered to run: * Adding a data source creates an associated data source sheet as well as a data execution to sync the data from the data source to the sheet. * Updating a data source creates a data execution to refresh the associated data source sheet similarly. * You can send refresh request to explicitly refresh one or multiple data source objects.',
    ),
  ),
  v.metadata({ ref: 'DataExecutionStatus' }),
)

export type DataExecutionStatus = v.InferOutput<typeof DataExecutionStatusSchema>

export const DataSourceChartPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataExecutionStatus: v.pipe(
          DataExecutionStatusSchema,
          v.description('Output only. The data execution status.'),
          v.metadata({ readOnly: true }),
        ),
        dataSourceId: v.pipe(
          v.string(),
          v.description('ID of the data source that the chart is associated with.'),
        ),
      }),
    ),
    v.description('Properties of a data source chart.'),
  ),
  v.metadata({ ref: 'DataSourceChartProperties' }),
)

export type DataSourceChartProperties = v.InferOutput<typeof DataSourceChartPropertiesSchema>

export const ConditionValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        relativeDate: v.pipe(
          v.picklist([
            'RELATIVE_DATE_UNSPECIFIED',
            'PAST_YEAR',
            'PAST_MONTH',
            'PAST_WEEK',
            'YESTERDAY',
            'TODAY',
            'TOMORROW',
          ]),
          v.description(
            'A relative date (based on the current date). Valid only if the type is DATE_BEFORE, DATE_AFTER, DATE_ON_OR_BEFORE or DATE_ON_OR_AFTER. Relative dates are not supported in data validation. They are supported only in conditional formatting and conditional filters.',
          ),
        ),
        userEnteredValue: v.pipe(
          v.string(),
          v.description(
            "A value the condition is based on. The value is parsed as if the user typed into a cell. Formulas are supported (and must begin with an `=` or a '+').",
          ),
        ),
      }),
    ),
    v.description('The value of the condition.'),
  ),
  v.metadata({ ref: 'ConditionValue' }),
)

export type ConditionValue = v.InferOutput<typeof ConditionValueSchema>

export const BooleanConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of condition.'),
        ),
        values: v.pipe(
          v.array(ConditionValueSchema),
          v.description(
            'The values of the condition. The number of supported values depends on the condition type. Some support zero values, others one or two values, and ConditionType.ONE_OF_LIST supports an arbitrary number of values.',
          ),
        ),
      }),
    ),
    v.description(
      'A condition that can evaluate to true or false. BooleanConditions are used by conditional formatting, data validation, and the criteria in filters.',
    ),
  ),
  v.metadata({ ref: 'BooleanCondition' }),
)

export type BooleanCondition = v.InferOutput<typeof BooleanConditionSchema>

export const FilterCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        condition: v.pipe(
          BooleanConditionSchema,
          v.description(
            'A condition that must be true for values to be shown. (This does not override hidden_values -- if a value is listed there, it will still be hidden.)',
          ),
        ),
        hiddenValues: v.pipe(v.array(v.string()), v.description('Values that should be hidden.')),
        visibleBackgroundColor: v.pipe(
          ColorSchema,
          v.description(
            'The background fill color to filter by; only cells with this fill color are shown. Mutually exclusive with visible_foreground_color. Deprecated: Use visible_background_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        visibleBackgroundColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The background fill color to filter by; only cells with this fill color are shown. This field is mutually exclusive with visible_foreground_color, and must be set to an RGB-type color. If visible_background_color is also set, this field takes precedence.',
          ),
        ),
        visibleForegroundColor: v.pipe(
          ColorSchema,
          v.description(
            'The foreground color to filter by; only cells with this foreground color are shown. Mutually exclusive with visible_background_color. Deprecated: Use visible_foreground_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        visibleForegroundColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The foreground color to filter by; only cells with this foreground color are shown. This field is mutually exclusive with visible_background_color, and must be set to an RGB-type color. If visible_foreground_color is also set, this field takes precedence.',
          ),
        ),
      }),
    ),
    v.description('Criteria for showing/hiding rows in a filter or filter view.'),
  ),
  v.metadata({ ref: 'FilterCriteria' }),
)

export type FilterCriteria = v.InferOutput<typeof FilterCriteriaSchema>

export const FilterSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The zero-based column index.'),
        ),
        dataSourceColumnReference: v.pipe(
          DataSourceColumnReferenceSchema,
          v.description('Reference to a data source column.'),
        ),
        filterCriteria: v.pipe(FilterCriteriaSchema, v.description('The criteria for the column.')),
      }),
    ),
    v.description('The filter criteria associated with a specific column.'),
  ),
  v.metadata({ ref: 'FilterSpec' }),
)

export type FilterSpec = v.InferOutput<typeof FilterSpecSchema>

export const HistogramSeriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        barColor: v.pipe(
          ColorSchema,
          v.description(
            'The color of the column representing this series in each bucket. This field is optional. Deprecated: Use bar_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        barColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The color of the column representing this series in each bucket. This field is optional. If bar_color is also set, this field takes precedence.',
          ),
        ),
        data: v.pipe(ChartDataSchema, v.description('The data for this histogram series.')),
      }),
    ),
    v.description('A histogram series containing the series color and data.'),
  ),
  v.metadata({ ref: 'HistogramSeries' }),
)

export type HistogramSeries = v.InferOutput<typeof HistogramSeriesSchema>

export const HistogramChartSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucketSize: v.pipe(
          v.number(),
          v.description(
            'By default the bucket size (the range of values stacked in a single column) is chosen automatically, but it may be overridden here. E.g., A bucket size of 1.5 results in buckets from 0 - 1.5, 1.5 - 3.0, etc. Cannot be negative. This field is optional.',
          ),
        ),
        legendPosition: v.pipe(
          v.picklist([
            'HISTOGRAM_CHART_LEGEND_POSITION_UNSPECIFIED',
            'BOTTOM_LEGEND',
            'LEFT_LEGEND',
            'RIGHT_LEGEND',
            'TOP_LEGEND',
            'NO_LEGEND',
            'INSIDE_LEGEND',
          ]),
          v.description('The position of the chart legend.'),
        ),
        outlierPercentile: v.pipe(
          v.number(),
          v.description(
            'The outlier percentile is used to ensure that outliers do not adversely affect the calculation of bucket sizes. For example, setting an outlier percentile of 0.05 indicates that the top and bottom 5% of values when calculating buckets. The values are still included in the chart, they will be added to the first or last buckets instead of their own buckets. Must be between 0.0 and 0.5.',
          ),
        ),
        series: v.pipe(
          v.array(HistogramSeriesSchema),
          v.description(
            'The series for a histogram may be either a single series of values to be bucketed or multiple series, each of the same length, containing the name of the series followed by the values to be bucketed for that series.',
          ),
        ),
        showItemDividers: v.pipe(
          v.boolean(),
          v.description(
            'Whether horizontal divider lines should be displayed between items in each column.',
          ),
        ),
      }),
    ),
    v.description(
      'A histogram chart. A histogram chart groups data items into bins, displaying each bin as a column of stacked items. Histograms are used to display the distribution of a dataset. Each column of items represents a range into which those items fall. The number of bins can be chosen automatically or specified explicitly.',
    ),
  ),
  v.metadata({ ref: 'HistogramChartSpec' }),
)

export type HistogramChartSpec = v.InferOutput<typeof HistogramChartSpecSchema>

export const OrgChartSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        labels: v.pipe(
          ChartDataSchema,
          v.description(
            'The data containing the labels for all the nodes in the chart. Labels must be unique.',
          ),
        ),
        nodeColor: v.pipe(
          ColorSchema,
          v.description('The color of the org chart nodes. Deprecated: Use node_color_style.'),
          v.metadata({ deprecated: true }),
        ),
        nodeColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The color of the org chart nodes. If node_color is also set, this field takes precedence.',
          ),
        ),
        nodeSize: v.pipe(
          v.picklist(['ORG_CHART_LABEL_SIZE_UNSPECIFIED', 'SMALL', 'MEDIUM', 'LARGE']),
          v.description('The size of the org chart nodes.'),
        ),
        parentLabels: v.pipe(
          ChartDataSchema,
          v.description(
            'The data containing the label of the parent for the corresponding node. A blank value indicates that the node has no parent and is a top-level node. This field is optional.',
          ),
        ),
        selectedNodeColor: v.pipe(
          ColorSchema,
          v.description(
            'The color of the selected org chart nodes. Deprecated: Use selected_node_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        selectedNodeColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The color of the selected org chart nodes. If selected_node_color is also set, this field takes precedence.',
          ),
        ),
        tooltips: v.pipe(
          ChartDataSchema,
          v.description(
            'The data containing the tooltip for the corresponding node. A blank value results in no tooltip being displayed for the node. This field is optional.',
          ),
        ),
      }),
    ),
    v.description(
      'An org chart. Org charts require a unique set of labels in labels and may optionally include parent_labels and tooltips. parent_labels contain, for each node, the label identifying the parent node. tooltips contain, for each node, an optional tooltip. For example, to describe an OrgChart with Alice as the CEO, Bob as the President (reporting to Alice) and Cathy as VP of Sales (also reporting to Alice), have labels contain "Alice", "Bob", "Cathy", parent_labels contain "", "Alice", "Alice" and tooltips contain "CEO", "President", "VP Sales".',
    ),
  ),
  v.metadata({ ref: 'OrgChartSpec' }),
)

export type OrgChartSpec = v.InferOutput<typeof OrgChartSpecSchema>

export const PieChartSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        domain: v.pipe(
          ChartDataSchema,
          v.description('The data that covers the domain of the pie chart.'),
        ),
        legendPosition: v.pipe(
          v.picklist([
            'PIE_CHART_LEGEND_POSITION_UNSPECIFIED',
            'BOTTOM_LEGEND',
            'LEFT_LEGEND',
            'RIGHT_LEGEND',
            'TOP_LEGEND',
            'NO_LEGEND',
            'LABELED_LEGEND',
          ]),
          v.description('Where the legend of the pie chart should be drawn.'),
        ),
        pieHole: v.pipe(v.number(), v.description('The size of the hole in the pie chart.')),
        series: v.pipe(
          ChartDataSchema,
          v.description('The data that covers the one and only series of the pie chart.'),
        ),
        threeDimensional: v.pipe(
          v.boolean(),
          v.description('True if the pie is three dimensional.'),
        ),
      }),
    ),
    v.description('A pie chart.'),
  ),
  v.metadata({ ref: 'PieChartSpec' }),
)

export type PieChartSpec = v.InferOutput<typeof PieChartSpecSchema>

export const BaselineValueFormatSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comparisonType: v.pipe(
          v.picklist(['COMPARISON_TYPE_UNDEFINED', 'ABSOLUTE_DIFFERENCE', 'PERCENTAGE_DIFFERENCE']),
          v.description('The comparison type of key value with baseline value.'),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'Description which is appended after the baseline value. This field is optional.',
          ),
        ),
        negativeColor: v.pipe(
          ColorSchema,
          v.description(
            'Color to be used, in case baseline value represents a negative change for key value. This field is optional. Deprecated: Use negative_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        negativeColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'Color to be used, in case baseline value represents a negative change for key value. This field is optional. If negative_color is also set, this field takes precedence.',
          ),
        ),
        position: v.pipe(
          TextPositionSchema,
          v.description(
            'Specifies the horizontal text positioning of baseline value. This field is optional. If not specified, default positioning is used.',
          ),
        ),
        positiveColor: v.pipe(
          ColorSchema,
          v.description(
            'Color to be used, in case baseline value represents a positive change for key value. This field is optional. Deprecated: Use positive_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        positiveColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'Color to be used, in case baseline value represents a positive change for key value. This field is optional. If positive_color is also set, this field takes precedence.',
          ),
        ),
        textFormat: v.pipe(
          TextFormatSchema,
          v.description(
            'Text formatting options for baseline value. The link field is not supported.',
          ),
        ),
      }),
    ),
    v.description('Formatting options for baseline value.'),
  ),
  v.metadata({ ref: 'BaselineValueFormat' }),
)

export type BaselineValueFormat = v.InferOutput<typeof BaselineValueFormatSchema>

export const ChartCustomNumberFormatOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        prefix: v.pipe(
          v.string(),
          v.description(
            'Custom prefix to be prepended to the chart attribute. This field is optional.',
          ),
        ),
        suffix: v.pipe(
          v.string(),
          v.description(
            'Custom suffix to be appended to the chart attribute. This field is optional.',
          ),
        ),
      }),
    ),
    v.description('Custom number formatting options for chart attributes.'),
  ),
  v.metadata({ ref: 'ChartCustomNumberFormatOptions' }),
)

export type ChartCustomNumberFormatOptions = v.InferOutput<
  typeof ChartCustomNumberFormatOptionsSchema
>

export const KeyValueFormatSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        position: v.pipe(
          TextPositionSchema,
          v.description(
            'Specifies the horizontal text positioning of key value. This field is optional. If not specified, default positioning is used.',
          ),
        ),
        textFormat: v.pipe(
          TextFormatSchema,
          v.description('Text formatting options for key value. The link field is not supported.'),
        ),
      }),
    ),
    v.description('Formatting options for key value.'),
  ),
  v.metadata({ ref: 'KeyValueFormat' }),
)

export type KeyValueFormat = v.InferOutput<typeof KeyValueFormatSchema>

export const ScorecardChartSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aggregateType: v.pipe(
          v.picklist([
            'CHART_AGGREGATE_TYPE_UNSPECIFIED',
            'AVERAGE',
            'COUNT',
            'MAX',
            'MEDIAN',
            'MIN',
            'SUM',
          ]),
          v.description(
            'The aggregation type for key and baseline chart data in scorecard chart. This field is not supported for data source charts. Use the ChartData.aggregateType field of the key_value_data or baseline_value_data instead for data source charts. This field is optional.',
          ),
        ),
        baselineValueData: v.pipe(
          ChartDataSchema,
          v.description('The data for scorecard baseline value. This field is optional.'),
        ),
        baselineValueFormat: v.pipe(
          BaselineValueFormatSchema,
          v.description(
            'Formatting options for baseline value. This field is needed only if baseline_value_data is specified.',
          ),
        ),
        customFormatOptions: v.pipe(
          ChartCustomNumberFormatOptionsSchema,
          v.description(
            'Custom formatting options for numeric key/baseline values in scorecard chart. This field is used only when number_format_source is set to CUSTOM. This field is optional.',
          ),
        ),
        keyValueData: v.pipe(ChartDataSchema, v.description('The data for scorecard key value.')),
        keyValueFormat: v.pipe(
          KeyValueFormatSchema,
          v.description('Formatting options for key value.'),
        ),
        numberFormatSource: v.pipe(
          v.picklist(['CHART_NUMBER_FORMAT_SOURCE_UNDEFINED', 'FROM_DATA', 'CUSTOM']),
          v.description(
            'The number format source used in the scorecard chart. This field is optional.',
          ),
        ),
        scaleFactor: v.pipe(
          v.number(),
          v.description(
            'Value to scale scorecard key and baseline value. For example, a factor of 10 can be used to divide all values in the chart by 10. This field is optional.',
          ),
        ),
      }),
    ),
    v.description(
      'A scorecard chart. Scorecard charts are used to highlight key performance indicators, known as KPIs, on the spreadsheet. A scorecard chart can represent things like total sales, average cost, or a top selling item. You can specify a single data value, or aggregate over a range of data. Percentage or absolute difference from a baseline value can be highlighted, like changes over time.',
    ),
  ),
  v.metadata({ ref: 'ScorecardChartSpec' }),
)

export type ScorecardChartSpec = v.InferOutput<typeof ScorecardChartSpecSchema>

export const SortSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backgroundColor: v.pipe(
          ColorSchema,
          v.description(
            'The background fill color to sort by; cells with this fill color are sorted to the top. Mutually exclusive with foreground_color. Deprecated: Use background_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        backgroundColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The background fill color to sort by; cells with this fill color are sorted to the top. Mutually exclusive with foreground_color, and must be an RGB-type color. If background_color is also set, this field takes precedence.',
          ),
        ),
        dataSourceColumnReference: v.pipe(
          DataSourceColumnReferenceSchema,
          v.description('Reference to a data source column.'),
        ),
        dimensionIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The dimension the sort should be applied to.'),
        ),
        foregroundColor: v.pipe(
          ColorSchema,
          v.description(
            'The foreground color to sort by; cells with this foreground color are sorted to the top. Mutually exclusive with background_color. Deprecated: Use foreground_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        foregroundColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The foreground color to sort by; cells with this foreground color are sorted to the top. Mutually exclusive with background_color, and must be an RGB-type color. If foreground_color is also set, this field takes precedence.',
          ),
        ),
        sortOrder: v.pipe(
          v.picklist(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']),
          v.description('The order data should be sorted.'),
        ),
      }),
    ),
    v.description('A sort order associated with a specific column or row.'),
  ),
  v.metadata({ ref: 'SortSpec' }),
)

export type SortSpec = v.InferOutput<typeof SortSpecSchema>

export const TreemapChartColorScaleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        maxValueColor: v.pipe(
          ColorSchema,
          v.description(
            'The background color for cells with a color value greater than or equal to maxValue. Defaults to #109618 if not specified. Deprecated: Use max_value_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        maxValueColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The background color for cells with a color value greater than or equal to maxValue. Defaults to #109618 if not specified. If max_value_color is also set, this field takes precedence.',
          ),
        ),
        midValueColor: v.pipe(
          ColorSchema,
          v.description(
            'The background color for cells with a color value at the midpoint between minValue and maxValue. Defaults to #efe6dc if not specified. Deprecated: Use mid_value_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        midValueColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The background color for cells with a color value at the midpoint between minValue and maxValue. Defaults to #efe6dc if not specified. If mid_value_color is also set, this field takes precedence.',
          ),
        ),
        minValueColor: v.pipe(
          ColorSchema,
          v.description(
            'The background color for cells with a color value less than or equal to minValue. Defaults to #dc3912 if not specified. Deprecated: Use min_value_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        minValueColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The background color for cells with a color value less than or equal to minValue. Defaults to #dc3912 if not specified. If min_value_color is also set, this field takes precedence.',
          ),
        ),
        noDataColor: v.pipe(
          ColorSchema,
          v.description(
            'The background color for cells that have no color data associated with them. Defaults to #000000 if not specified. Deprecated: Use no_data_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        noDataColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The background color for cells that have no color data associated with them. Defaults to #000000 if not specified. If no_data_color is also set, this field takes precedence.',
          ),
        ),
      }),
    ),
    v.description('A color scale for a treemap chart.'),
  ),
  v.metadata({ ref: 'TreemapChartColorScale' }),
)

export type TreemapChartColorScale = v.InferOutput<typeof TreemapChartColorScaleSchema>

export const TreemapChartSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        colorData: v.pipe(
          ChartDataSchema,
          v.description(
            'The data that determines the background color of each treemap data cell. This field is optional. If not specified, size_data is used to determine background colors. If specified, the data is expected to be numeric. color_scale will determine how the values in this data map to data cell background colors.',
          ),
        ),
        colorScale: v.pipe(
          TreemapChartColorScaleSchema,
          v.description(
            'The color scale for data cells in the treemap chart. Data cells are assigned colors based on their color values. These color values come from color_data, or from size_data if color_data is not specified. Cells with color values less than or equal to min_value will have minValueColor as their background color. Cells with color values greater than or equal to max_value will have maxValueColor as their background color. Cells with color values between min_value and max_value will have background colors on a gradient between minValueColor and maxValueColor, the midpoint of the gradient being midValueColor. Cells with missing or non-numeric color values will have noDataColor as their background color.',
          ),
        ),
        headerColor: v.pipe(
          ColorSchema,
          v.description(
            'The background color for header cells. Deprecated: Use header_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        headerColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The background color for header cells. If header_color is also set, this field takes precedence.',
          ),
        ),
        hideTooltips: v.pipe(v.boolean(), v.description('True to hide tooltips.')),
        hintedLevels: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of additional data levels beyond the labeled levels to be shown on the treemap chart. These levels are not interactive and are shown without their labels. Defaults to 0 if not specified.',
          ),
        ),
        labels: v.pipe(
          ChartDataSchema,
          v.description('The data that contains the treemap cell labels.'),
        ),
        levels: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of data levels to show on the treemap chart. These levels are interactive and are shown with their labels. Defaults to 2 if not specified.',
          ),
        ),
        maxValue: v.pipe(
          v.number(),
          v.description(
            'The maximum possible data value. Cells with values greater than this will have the same color as cells with this value. If not specified, defaults to the actual maximum value from color_data, or the maximum value from size_data if color_data is not specified.',
          ),
        ),
        minValue: v.pipe(
          v.number(),
          v.description(
            'The minimum possible data value. Cells with values less than this will have the same color as cells with this value. If not specified, defaults to the actual minimum value from color_data, or the minimum value from size_data if color_data is not specified.',
          ),
        ),
        parentLabels: v.pipe(
          ChartDataSchema,
          v.description("The data the contains the treemap cells' parent labels."),
        ),
        sizeData: v.pipe(
          ChartDataSchema,
          v.description(
            'The data that determines the size of each treemap data cell. This data is expected to be numeric. The cells corresponding to non-numeric or missing data will not be rendered. If color_data is not specified, this data is used to determine data cell background colors as well.',
          ),
        ),
        textFormat: v.pipe(
          TextFormatSchema,
          v.description(
            'The text format for all labels on the chart. The link field is not supported.',
          ),
        ),
      }),
    ),
    v.description('A Treemap chart.'),
  ),
  v.metadata({ ref: 'TreemapChartSpec' }),
)

export type TreemapChartSpec = v.InferOutput<typeof TreemapChartSpecSchema>

export const WaterfallChartDomainSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.pipe(ChartDataSchema, v.description('The data of the WaterfallChartDomain.')),
        reversed: v.pipe(
          v.boolean(),
          v.description('True to reverse the order of the domain values (horizontal axis).'),
        ),
      }),
    ),
    v.description('The domain of a waterfall chart.'),
  ),
  v.metadata({ ref: 'WaterfallChartDomain' }),
)

export type WaterfallChartDomain = v.InferOutput<typeof WaterfallChartDomainSchema>

export const WaterfallChartCustomSubtotalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataIsSubtotal: v.pipe(
          v.boolean(),
          v.description(
            'True if the data point at subtotal_index is the subtotal. If false, the subtotal will be computed and appear after the data point.',
          ),
        ),
        label: v.pipe(v.string(), v.description('A label for the subtotal column.')),
        subtotalIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-based index of a data point within the series. If data_is_subtotal is true, the data point at this index is the subtotal. Otherwise, the subtotal appears after the data point with this index. A series can have multiple subtotals at arbitrary indices, but subtotals do not affect the indices of the data points. For example, if a series has three data points, their indices will always be 0, 1, and 2, regardless of how many subtotals exist on the series or what data points they are associated with.',
          ),
        ),
      }),
    ),
    v.description('A custom subtotal column for a waterfall chart series.'),
  ),
  v.metadata({ ref: 'WaterfallChartCustomSubtotal' }),
)

export type WaterfallChartCustomSubtotal = v.InferOutput<typeof WaterfallChartCustomSubtotalSchema>

export const WaterfallChartColumnStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(
          ColorSchema,
          v.description('The color of the column. Deprecated: Use color_style.'),
          v.metadata({ deprecated: true }),
        ),
        colorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The color of the column. If color is also set, this field takes precedence.',
          ),
        ),
        label: v.pipe(v.string(), v.description("The label of the column's legend.")),
      }),
    ),
    v.description('Styles for a waterfall chart column.'),
  ),
  v.metadata({ ref: 'WaterfallChartColumnStyle' }),
)

export type WaterfallChartColumnStyle = v.InferOutput<typeof WaterfallChartColumnStyleSchema>

export const WaterfallChartSeriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customSubtotals: v.pipe(
          v.array(WaterfallChartCustomSubtotalSchema),
          v.description(
            'Custom subtotal columns appearing in this series. The order in which subtotals are defined is not significant. Only one subtotal may be defined for each data point.',
          ),
        ),
        data: v.pipe(ChartDataSchema, v.description('The data being visualized in this series.')),
        dataLabel: v.pipe(
          DataLabelSchema,
          v.description('Information about the data labels for this series.'),
        ),
        hideTrailingSubtotal: v.pipe(
          v.boolean(),
          v.description(
            'True to hide the subtotal column from the end of the series. By default, a subtotal column will appear at the end of each series. Setting this field to true will hide that subtotal column for this series.',
          ),
        ),
        negativeColumnsStyle: v.pipe(
          WaterfallChartColumnStyleSchema,
          v.description('Styles for all columns in this series with negative values.'),
        ),
        positiveColumnsStyle: v.pipe(
          WaterfallChartColumnStyleSchema,
          v.description('Styles for all columns in this series with positive values.'),
        ),
        subtotalColumnsStyle: v.pipe(
          WaterfallChartColumnStyleSchema,
          v.description('Styles for all subtotal columns in this series.'),
        ),
      }),
    ),
    v.description('A single series of data for a waterfall chart.'),
  ),
  v.metadata({ ref: 'WaterfallChartSeries' }),
)

export type WaterfallChartSeries = v.InferOutput<typeof WaterfallChartSeriesSchema>

export const WaterfallChartSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        connectorLineStyle: v.pipe(
          LineStyleSchema,
          v.description('The line style for the connector lines.'),
        ),
        domain: v.pipe(
          WaterfallChartDomainSchema,
          v.description('The domain data (horizontal axis) for the waterfall chart.'),
        ),
        firstValueIsTotal: v.pipe(
          v.boolean(),
          v.description('True to interpret the first value as a total.'),
        ),
        hideConnectorLines: v.pipe(
          v.boolean(),
          v.description('True to hide connector lines between columns.'),
        ),
        series: v.pipe(
          v.array(WaterfallChartSeriesSchema),
          v.description('The data this waterfall chart is visualizing.'),
        ),
        stackedType: v.pipe(
          v.picklist(['WATERFALL_STACKED_TYPE_UNSPECIFIED', 'STACKED', 'SEQUENTIAL']),
          v.description('The stacked type.'),
        ),
        totalDataLabel: v.pipe(
          DataLabelSchema,
          v.description(
            'Controls whether to display additional data labels on stacked charts which sum the total value of all stacked values at each value along the domain axis. stacked_type must be STACKED and neither CUSTOM nor placement can be set on the total_data_label.',
          ),
        ),
      }),
    ),
    v.description('A waterfall chart.'),
  ),
  v.metadata({ ref: 'WaterfallChartSpec' }),
)

export type WaterfallChartSpec = v.InferOutput<typeof WaterfallChartSpecSchema>

export const ChartSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        altText: v.pipe(
          v.string(),
          v.description(
            'The alternative text that describes the chart. This is often used for accessibility.',
          ),
        ),
        backgroundColor: v.pipe(
          ColorSchema,
          v.description(
            'The background color of the entire chart. Not applicable to Org charts. Deprecated: Use background_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        backgroundColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The background color of the entire chart. Not applicable to Org charts. If background_color is also set, this field takes precedence.',
          ),
        ),
        basicChart: v.pipe(
          BasicChartSpecSchema,
          v.description(
            'A basic chart specification, can be one of many kinds of charts. See BasicChartType for the list of all charts this supports.',
          ),
        ),
        bubbleChart: v.pipe(BubbleChartSpecSchema, v.description('A bubble chart specification.')),
        candlestickChart: v.pipe(
          CandlestickChartSpecSchema,
          v.description('A candlestick chart specification.'),
        ),
        dataSourceChartProperties: v.pipe(
          DataSourceChartPropertiesSchema,
          v.description('If present, the field contains data source chart specific properties.'),
        ),
        filterSpecs: v.pipe(
          v.array(FilterSpecSchema),
          v.description(
            'The filters applied to the source data of the chart. Only supported for data source charts.',
          ),
        ),
        fontName: v.pipe(
          v.string(),
          v.description(
            'The name of the font to use by default for all chart text (e.g. title, axis labels, legend). If a font is specified for a specific part of the chart it will override this font name.',
          ),
        ),
        hiddenDimensionStrategy: v.pipe(
          v.picklist([
            'CHART_HIDDEN_DIMENSION_STRATEGY_UNSPECIFIED',
            'SKIP_HIDDEN_ROWS_AND_COLUMNS',
            'SKIP_HIDDEN_ROWS',
            'SKIP_HIDDEN_COLUMNS',
            'SHOW_ALL',
          ]),
          v.description('Determines how the charts will use hidden rows or columns.'),
        ),
        histogramChart: v.pipe(
          HistogramChartSpecSchema,
          v.description('A histogram chart specification.'),
        ),
        maximized: v.pipe(
          v.boolean(),
          v.description(
            "True to make a chart fill the entire space in which it's rendered with minimum padding. False to use the default padding. (Not applicable to Geo and Org charts.)",
          ),
        ),
        orgChart: v.pipe(OrgChartSpecSchema, v.description('An org chart specification.')),
        pieChart: v.pipe(PieChartSpecSchema, v.description('A pie chart specification.')),
        scorecardChart: v.pipe(
          ScorecardChartSpecSchema,
          v.description('A scorecard chart specification.'),
        ),
        sortSpecs: v.pipe(
          v.array(SortSpecSchema),
          v.description(
            'The order to sort the chart data by. Only a single sort spec is supported. Only supported for data source charts.',
          ),
        ),
        subtitle: v.pipe(v.string(), v.description('The subtitle of the chart.')),
        subtitleTextFormat: v.pipe(
          TextFormatSchema,
          v.description(
            'The subtitle text format. Strikethrough, underline, and link are not supported.',
          ),
        ),
        subtitleTextPosition: v.pipe(
          TextPositionSchema,
          v.description('The subtitle text position. This field is optional.'),
        ),
        title: v.pipe(v.string(), v.description('The title of the chart.')),
        titleTextFormat: v.pipe(
          TextFormatSchema,
          v.description(
            'The title text format. Strikethrough, underline, and link are not supported.',
          ),
        ),
        titleTextPosition: v.pipe(
          TextPositionSchema,
          v.description('The title text position. This field is optional.'),
        ),
        treemapChart: v.pipe(
          TreemapChartSpecSchema,
          v.description('A treemap chart specification.'),
        ),
        waterfallChart: v.pipe(
          WaterfallChartSpecSchema,
          v.description('A waterfall chart specification.'),
        ),
      }),
    ),
    v.description('The specifications of a chart.'),
  ),
  v.metadata({ ref: 'ChartSpec' }),
)

export type ChartSpec = v.InferOutput<typeof ChartSpecSchema>

export const EmbeddedChartSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        border: v.pipe(EmbeddedObjectBorderSchema, v.description('The border of the chart.')),
        chartId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the chart.'),
        ),
        position: v.pipe(EmbeddedObjectPositionSchema, v.description('The position of the chart.')),
        spec: v.pipe(ChartSpecSchema, v.description('The specification of the chart.')),
      }),
    ),
    v.description('A chart embedded in a sheet.'),
  ),
  v.metadata({ ref: 'EmbeddedChart' }),
)

export type EmbeddedChart = v.InferOutput<typeof EmbeddedChartSchema>

export const AddChartRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        chart: v.pipe(
          EmbeddedChartSchema,
          v.description(
            'The chart that should be added to the spreadsheet, including the position where it should be placed. The chartId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of an embedded object that already exists.)',
          ),
        ),
      }),
    ),
    v.description('Adds a chart to a sheet in the spreadsheet.'),
  ),
  v.metadata({ ref: 'AddChartRequest' }),
)

export type AddChartRequest = v.InferOutput<typeof AddChartRequestSchema>

export const AddChartResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ chart: v.pipe(EmbeddedChartSchema, v.description('The newly added chart.')) }),
    ),
    v.description('The result of adding a chart to a spreadsheet.'),
  ),
  v.metadata({ ref: 'AddChartResponse' }),
)

export type AddChartResponse = v.InferOutput<typeof AddChartResponseSchema>

export const BorderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(
          ColorSchema,
          v.description('The color of the border. Deprecated: Use color_style.'),
          v.metadata({ deprecated: true }),
        ),
        colorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The color of the border. If color is also set, this field takes precedence.',
          ),
        ),
        style: v.pipe(
          v.picklist([
            'STYLE_UNSPECIFIED',
            'DOTTED',
            'DASHED',
            'SOLID',
            'SOLID_MEDIUM',
            'SOLID_THICK',
            'NONE',
            'DOUBLE',
          ]),
          v.description('The style of the border.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The width of the border, in pixels. Deprecated; the width is determined by the "style" field.',
          ),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
    v.description('A border along a cell.'),
  ),
  v.metadata({ ref: 'Border' }),
)

export type Border = v.InferOutput<typeof BorderSchema>

export const BordersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bottom: v.pipe(BorderSchema, v.description('The bottom border of the cell.')),
        left: v.pipe(BorderSchema, v.description('The left border of the cell.')),
        right: v.pipe(BorderSchema, v.description('The right border of the cell.')),
        top: v.pipe(BorderSchema, v.description('The top border of the cell.')),
      }),
    ),
    v.description('The borders of the cell.'),
  ),
  v.metadata({ ref: 'Borders' }),
)

export type Borders = v.InferOutput<typeof BordersSchema>

export const NumberFormatSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pattern: v.pipe(
          v.string(),
          v.description(
            "Pattern string used for formatting. If not set, a default pattern based on the user's locale will be used if necessary for the given type. See the [Date and Number Formats guide](/sheets/api/guides/formats) for more information about the supported patterns.",
          ),
        ),
        type: v.pipe(
          v.picklist([
            'NUMBER_FORMAT_TYPE_UNSPECIFIED',
            'TEXT',
            'NUMBER',
            'PERCENT',
            'CURRENCY',
            'DATE',
            'TIME',
            'DATE_TIME',
            'SCIENTIFIC',
          ]),
          v.description('The type of the number format. When writing, this field must be set.'),
        ),
      }),
    ),
    v.description('The number format of a cell.'),
  ),
  v.metadata({ ref: 'NumberFormat' }),
)

export type NumberFormat = v.InferOutput<typeof NumberFormatSchema>

export const PaddingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bottom: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The bottom padding of the cell.'),
        ),
        left: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The left padding of the cell.'),
        ),
        right: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The right padding of the cell.'),
        ),
        top: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The top padding of the cell.'),
        ),
      }),
    ),
    v.description(
      'The amount of padding around the cell, in pixels. When updating padding, every field must be specified.',
    ),
  ),
  v.metadata({ ref: 'Padding' }),
)

export type Padding = v.InferOutput<typeof PaddingSchema>

export const TextRotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        angle: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The angle between the standard orientation and the desired orientation. Measured in degrees. Valid values are between -90 and 90. Positive angles are angled upwards, negative are angled downwards. Note: For LTR text direction positive angles are in the counterclockwise direction, whereas for RTL they are in the clockwise direction',
          ),
        ),
        vertical: v.pipe(
          v.boolean(),
          v.description(
            'If true, text reads top to bottom, but the orientation of individual characters is unchanged. For example: | V | | e | | r | | t | | i | | c | | a | | l |',
          ),
        ),
      }),
    ),
    v.description('The rotation applied to text in a cell.'),
  ),
  v.metadata({ ref: 'TextRotation' }),
)

export type TextRotation = v.InferOutput<typeof TextRotationSchema>

export const CellFormatSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backgroundColor: v.pipe(
          ColorSchema,
          v.description(
            'The background color of the cell. Deprecated: Use background_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        backgroundColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The background color of the cell. If background_color is also set, this field takes precedence.',
          ),
        ),
        borders: v.pipe(BordersSchema, v.description('The borders of the cell.')),
        horizontalAlignment: v.pipe(
          v.picklist(['HORIZONTAL_ALIGN_UNSPECIFIED', 'LEFT', 'CENTER', 'RIGHT']),
          v.description('The horizontal alignment of the value in the cell.'),
        ),
        hyperlinkDisplayType: v.pipe(
          v.picklist(['HYPERLINK_DISPLAY_TYPE_UNSPECIFIED', 'LINKED', 'PLAIN_TEXT']),
          v.description('If one exists, how a hyperlink should be displayed in the cell.'),
        ),
        numberFormat: v.pipe(
          NumberFormatSchema,
          v.description('A format describing how number values should be represented to the user.'),
        ),
        padding: v.pipe(PaddingSchema, v.description('The padding of the cell.')),
        textDirection: v.pipe(
          v.picklist(['TEXT_DIRECTION_UNSPECIFIED', 'LEFT_TO_RIGHT', 'RIGHT_TO_LEFT']),
          v.description('The direction of the text in the cell.'),
        ),
        textFormat: v.pipe(
          TextFormatSchema,
          v.description(
            "The format of the text in the cell (unless overridden by a format run). Setting a cell-level link here clears the cell's existing links. Setting the link field in a TextFormatRun takes precedence over the cell-level link.",
          ),
        ),
        textRotation: v.pipe(
          TextRotationSchema,
          v.description('The rotation applied to text in the cell.'),
        ),
        verticalAlignment: v.pipe(
          v.picklist(['VERTICAL_ALIGN_UNSPECIFIED', 'TOP', 'MIDDLE', 'BOTTOM']),
          v.description('The vertical alignment of the value in the cell.'),
        ),
        wrapStrategy: v.pipe(
          v.picklist(['WRAP_STRATEGY_UNSPECIFIED', 'OVERFLOW_CELL', 'LEGACY_WRAP', 'CLIP', 'WRAP']),
          v.description('The wrap strategy for the value in the cell.'),
        ),
      }),
    ),
    v.description('The format of a cell.'),
  ),
  v.metadata({ ref: 'CellFormat' }),
)

export type CellFormat = v.InferOutput<typeof CellFormatSchema>

export const BooleanRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        condition: v.pipe(
          BooleanConditionSchema,
          v.description(
            'The condition of the rule. If the condition evaluates to true, the format is applied.',
          ),
        ),
        format: v.pipe(
          CellFormatSchema,
          v.description(
            'The format to apply. Conditional formatting can only apply a subset of formatting: bold, italic, strikethrough, foreground color and, background color.',
          ),
        ),
      }),
    ),
    v.description('A rule that may or may not match, depending on the condition.'),
  ),
  v.metadata({ ref: 'BooleanRule' }),
)

export type BooleanRule = v.InferOutput<typeof BooleanRuleSchema>

export const InterpolationPointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(
          ColorSchema,
          v.description(
            'The color this interpolation point should use. Deprecated: Use color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        colorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The color this interpolation point should use. If color is also set, this field takes precedence.',
          ),
        ),
        type: v.pipe(
          v.picklist([
            'INTERPOLATION_POINT_TYPE_UNSPECIFIED',
            'MIN',
            'MAX',
            'NUMBER',
            'PERCENT',
            'PERCENTILE',
          ]),
          v.description('How the value should be interpreted.'),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The value this interpolation point uses. May be a formula. Unused if type is MIN or MAX.',
          ),
        ),
      }),
    ),
    v.description(
      'A single interpolation point on a gradient conditional format. These pin the gradient color scale according to the color, type and value chosen.',
    ),
  ),
  v.metadata({ ref: 'InterpolationPoint' }),
)

export type InterpolationPoint = v.InferOutput<typeof InterpolationPointSchema>

export const GradientRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        maxpoint: v.pipe(InterpolationPointSchema, v.description('The final interpolation point.')),
        midpoint: v.pipe(
          InterpolationPointSchema,
          v.description('An optional midway interpolation point.'),
        ),
        minpoint: v.pipe(
          InterpolationPointSchema,
          v.description('The starting interpolation point.'),
        ),
      }),
    ),
    v.description(
      'A rule that applies a gradient color scale format, based on the interpolation points listed. The format of a cell will vary based on its contents as compared to the values of the interpolation points.',
    ),
  ),
  v.metadata({ ref: 'GradientRule' }),
)

export type GradientRule = v.InferOutput<typeof GradientRuleSchema>

export const ConditionalFormatRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        booleanRule: v.pipe(
          BooleanRuleSchema,
          v.description('The formatting is either "on" or "off" according to the rule.'),
        ),
        gradientRule: v.pipe(
          GradientRuleSchema,
          v.description('The formatting will vary based on the gradients in the rule.'),
        ),
        ranges: v.pipe(
          v.array(GridRangeSchema),
          v.description(
            'The ranges that are formatted if the condition is true. All the ranges must be on the same grid.',
          ),
        ),
      }),
    ),
    v.description('A rule describing a conditional format.'),
  ),
  v.metadata({ ref: 'ConditionalFormatRule' }),
)

export type ConditionalFormatRule = v.InferOutput<typeof ConditionalFormatRuleSchema>

export const AddConditionalFormatRuleRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The zero-based index where the rule should be inserted.'),
        ),
        rule: v.pipe(ConditionalFormatRuleSchema, v.description('The rule to add.')),
      }),
    ),
    v.description(
      "Adds a new conditional format rule at the given index. All subsequent rules' indexes are incremented.",
    ),
  ),
  v.metadata({ ref: 'AddConditionalFormatRuleRequest' }),
)

export type AddConditionalFormatRuleRequest = v.InferOutput<
  typeof AddConditionalFormatRuleRequestSchema
>

export const DataSourceColumnSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        formula: v.pipe(v.string(), v.description('The formula of the calculated column.')),
        reference: v.pipe(DataSourceColumnReferenceSchema, v.description('The column reference.')),
      }),
    ),
    v.description('A column in a data source.'),
  ),
  v.metadata({ ref: 'DataSourceColumn' }),
)

export type DataSourceColumn = v.InferOutput<typeof DataSourceColumnSchema>

export const BigQueryQuerySpecSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ rawQuery: v.pipe(v.string(), v.description('The raw query string.')) })),
    v.description('Specifies a custom BigQuery query.'),
  ),
  v.metadata({ ref: 'BigQueryQuerySpec' }),
)

export type BigQueryQuerySpec = v.InferOutput<typeof BigQueryQuerySpecSchema>

export const BigQueryTableSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        datasetId: v.pipe(v.string(), v.description('The BigQuery dataset id.')),
        tableId: v.pipe(v.string(), v.description('The BigQuery table id.')),
        tableProjectId: v.pipe(
          v.string(),
          v.description(
            'The ID of a BigQuery project the table belongs to. If not specified, the project_id is assumed.',
          ),
        ),
      }),
    ),
    v.description(
      'Specifies a BigQuery table definition. Only [native tables](https://cloud.google.com/bigquery/docs/tables-intro) are allowed.',
    ),
  ),
  v.metadata({ ref: 'BigQueryTableSpec' }),
)

export type BigQueryTableSpec = v.InferOutput<typeof BigQueryTableSpecSchema>

export const BigQueryDataSourceSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.description(
            'The ID of a BigQuery enabled Google Cloud project with a billing account attached. For any queries executed against the data source, the project is charged.',
          ),
        ),
        querySpec: v.pipe(BigQueryQuerySpecSchema, v.description('A BigQueryQuerySpec.')),
        tableSpec: v.pipe(BigQueryTableSpecSchema, v.description('A BigQueryTableSpec.')),
      }),
    ),
    v.description("The specification of a BigQuery data source that's connected to a sheet."),
  ),
  v.metadata({ ref: 'BigQueryDataSourceSpec' }),
)

export type BigQueryDataSourceSpec = v.InferOutput<typeof BigQueryDataSourceSpecSchema>

export const DataSourceParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Named parameter. Must be a legitimate identifier for the DataSource that supports it. For example, [BigQuery identifier](https://cloud.google.com/bigquery/docs/reference/standard-sql/lexical#identifiers).',
          ),
        ),
        namedRangeId: v.pipe(
          v.string(),
          v.description('ID of a NamedRange. Its size must be 1x1.'),
        ),
        range: v.pipe(
          GridRangeSchema,
          v.description('A range that contains the value of the parameter. Its size must be 1x1.'),
        ),
      }),
    ),
    v.description(
      "A parameter in a data source's query. The parameter allows the user to pass in values from the spreadsheet into a query.",
    ),
  ),
  v.metadata({ ref: 'DataSourceParameter' }),
)

export type DataSourceParameter = v.InferOutput<typeof DataSourceParameterSchema>

export const DataSourceSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bigQuery: v.pipe(BigQueryDataSourceSpecSchema, v.description('A BigQueryDataSourceSpec.')),
        parameters: v.pipe(
          v.array(DataSourceParameterSchema),
          v.description('The parameters of the data source, used when querying the data source.'),
        ),
      }),
    ),
    v.description(
      'This specifies the details of the data source. For example, for BigQuery, this specifies information about the BigQuery source.',
    ),
  ),
  v.metadata({ ref: 'DataSourceSpec' }),
)

export type DataSourceSpec = v.InferOutput<typeof DataSourceSpecSchema>

export const DataSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        calculatedColumns: v.pipe(
          v.array(DataSourceColumnSchema),
          v.description('All calculated columns in the data source.'),
        ),
        dataSourceId: v.pipe(
          v.string(),
          v.description(
            'The spreadsheet-scoped unique ID that identifies the data source. Example: 1080547365.',
          ),
        ),
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The ID of the Sheet connected with the data source. The field cannot be changed once set. When creating a data source, an associated DATA_SOURCE sheet is also created, if the field is not specified, the ID of the created sheet will be randomly generated.',
          ),
        ),
        spec: v.pipe(
          DataSourceSpecSchema,
          v.description('The DataSourceSpec for the data source connected with this spreadsheet.'),
        ),
      }),
    ),
    v.description('Information about an external data source in the spreadsheet.'),
  ),
  v.metadata({ ref: 'DataSource' }),
)

export type DataSource = v.InferOutput<typeof DataSourceSchema>

export const AddDataSourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ dataSource: v.pipe(DataSourceSchema, v.description('The data source to add.')) }),
    ),
    v.description(
      'Adds a data source. After the data source is added successfully, an associated DATA_SOURCE sheet is created and an execution is triggered to refresh the sheet to read data from the data source. The request requires an additional `bigquery.readonly` OAuth scope.',
    ),
  ),
  v.metadata({ ref: 'AddDataSourceRequest' }),
)

export type AddDataSourceRequest = v.InferOutput<typeof AddDataSourceRequestSchema>

export const AddDataSourceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataExecutionStatus: v.pipe(
          DataExecutionStatusSchema,
          v.description('The data execution status.'),
        ),
        dataSource: v.pipe(DataSourceSchema, v.description('The data source that was created.')),
      }),
    ),
    v.description('The result of adding a data source.'),
  ),
  v.metadata({ ref: 'AddDataSourceResponse' }),
)

export type AddDataSourceResponse = v.InferOutput<typeof AddDataSourceResponseSchema>

export const DimensionRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimension: v.pipe(
          v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
          v.description('The dimension of the span.'),
        ),
        endIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The end (exclusive) of the span, or not set if unbounded.'),
        ),
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The sheet this span is on.'),
        ),
        startIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The start (inclusive) of the span, or not set if unbounded.'),
        ),
      }),
    ),
    v.description(
      'A range along a single dimension on a sheet. All indexes are zero-based. Indexes are half open: the start index is inclusive and the end index is exclusive. Missing indexes indicate the range is unbounded on that side.',
    ),
  ),
  v.metadata({ ref: 'DimensionRange' }),
)

export type DimensionRange = v.InferOutput<typeof DimensionRangeSchema>

export const AddDimensionGroupRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        range: v.pipe(
          DimensionRangeSchema,
          v.description('The range over which to create a group.'),
        ),
      }),
    ),
    v.description(
      "Creates a group over the specified range. If the requested range is a superset of the range of an existing group G, then the depth of G is incremented and this new group G' has the depth of that group. For example, a group [C:D, depth 1] + [B:E] results in groups [B:E, depth 1] and [C:D, depth 2]. If the requested range is a subset of the range of an existing group G, then the depth of the new group G' becomes one greater than the depth of G. For example, a group [B:E, depth 1] + [C:D] results in groups [B:E, depth 1] and [C:D, depth 2]. If the requested range starts before and ends within, or starts within and ends after, the range of an existing group G, then the range of the existing group G becomes the union of the ranges, and the new group G' has depth one greater than the depth of G and range as the intersection of the ranges. For example, a group [B:D, depth 1] + [C:E] results in groups [B:E, depth 1] and [C:D, depth 2].",
    ),
  ),
  v.metadata({ ref: 'AddDimensionGroupRequest' }),
)

export type AddDimensionGroupRequest = v.InferOutput<typeof AddDimensionGroupRequestSchema>

export const DimensionGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        collapsed: v.pipe(
          v.boolean(),
          v.description(
            "This field is true if this group is collapsed. A collapsed group remains collapsed if an overlapping group at a shallower depth is expanded. A true value does not imply that all dimensions within the group are hidden, since a dimension's visibility can change independently from this group property. However, when this property is updated, all dimensions within it are set to hidden if this field is true, or set to visible if this field is false.",
          ),
        ),
        depth: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The depth of the group, representing how many groups have a range that wholly contains the range of this group.',
          ),
        ),
        range: v.pipe(
          DimensionRangeSchema,
          v.description('The range over which this group exists.'),
        ),
      }),
    ),
    v.description(
      'A group over an interval of rows or columns on a sheet, which can contain or be contained within other groups. A group can be collapsed or expanded as a unit on the sheet.',
    ),
  ),
  v.metadata({ ref: 'DimensionGroup' }),
)

export type DimensionGroup = v.InferOutput<typeof DimensionGroupSchema>

export const AddDimensionGroupResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimensionGroups: v.pipe(
          v.array(DimensionGroupSchema),
          v.description('All groups of a dimension after adding a group to that dimension.'),
        ),
      }),
    ),
    v.description('The result of adding a group.'),
  ),
  v.metadata({ ref: 'AddDimensionGroupResponse' }),
)

export type AddDimensionGroupResponse = v.InferOutput<typeof AddDimensionGroupResponseSchema>

export const FilterViewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        criteria: v.pipe(
          v.record(v.string(), FilterCriteriaSchema),
          v.description(
            "The criteria for showing/hiding values per column. The map's key is the column index, and the value is the criteria for that column. This field is deprecated in favor of filter_specs.",
          ),
          v.metadata({ deprecated: true }),
        ),
        filterSpecs: v.pipe(
          v.array(FilterSpecSchema),
          v.description(
            'The filter criteria for showing/hiding values per column. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
          ),
        ),
        filterViewId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the filter view.'),
        ),
        namedRangeId: v.pipe(
          v.string(),
          v.description(
            'The named range this filter view is backed by, if any. When writing, only one of range or named_range_id may be set.',
          ),
        ),
        range: v.pipe(
          GridRangeSchema,
          v.description(
            'The range this filter view covers. When writing, only one of range or named_range_id may be set.',
          ),
        ),
        sortSpecs: v.pipe(
          v.array(SortSpecSchema),
          v.description(
            'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
          ),
        ),
        title: v.pipe(v.string(), v.description('The name of the filter view.')),
      }),
    ),
    v.description('A filter view.'),
  ),
  v.metadata({ ref: 'FilterView' }),
)

export type FilterView = v.InferOutput<typeof FilterViewSchema>

export const AddFilterViewRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filter: v.pipe(
          FilterViewSchema,
          v.description(
            'The filter to add. The filterViewId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a filter that already exists.)',
          ),
        ),
      }),
    ),
    v.description('Adds a filter view.'),
  ),
  v.metadata({ ref: 'AddFilterViewRequest' }),
)

export type AddFilterViewRequest = v.InferOutput<typeof AddFilterViewRequestSchema>

export const AddFilterViewResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ filter: v.pipe(FilterViewSchema, v.description('The newly added filter view.')) }),
    ),
    v.description('The result of adding a filter view.'),
  ),
  v.metadata({ ref: 'AddFilterViewResponse' }),
)

export type AddFilterViewResponse = v.InferOutput<typeof AddFilterViewResponseSchema>

export const NamedRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the named range.')),
        namedRangeId: v.pipe(v.string(), v.description('The ID of the named range.')),
        range: v.pipe(GridRangeSchema, v.description('The range this represents.')),
      }),
    ),
    v.description('A named range.'),
  ),
  v.metadata({ ref: 'NamedRange' }),
)

export type NamedRange = v.InferOutput<typeof NamedRangeSchema>

export const AddNamedRangeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namedRange: v.pipe(
          NamedRangeSchema,
          v.description(
            'The named range to add. The namedRangeId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a range that already exists.)',
          ),
        ),
      }),
    ),
    v.description('Adds a named range to the spreadsheet.'),
  ),
  v.metadata({ ref: 'AddNamedRangeRequest' }),
)

export type AddNamedRangeRequest = v.InferOutput<typeof AddNamedRangeRequestSchema>

export const AddNamedRangeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ namedRange: v.pipe(NamedRangeSchema, v.description('The named range to add.')) }),
    ),
    v.description('The result of adding a named range.'),
  ),
  v.metadata({ ref: 'AddNamedRangeResponse' }),
)

export type AddNamedRangeResponse = v.InferOutput<typeof AddNamedRangeResponseSchema>

export const EditorsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        domainUsersCanEdit: v.pipe(
          v.boolean(),
          v.description(
            "True if anyone in the document's domain has edit access to the protected range. Domain protection is only supported on documents within a domain.",
          ),
        ),
        groups: v.pipe(
          v.array(v.string()),
          v.description('The email addresses of groups with edit access to the protected range.'),
        ),
        users: v.pipe(
          v.array(v.string()),
          v.description('The email addresses of users with edit access to the protected range.'),
        ),
      }),
    ),
    v.description('The editors of a protected range.'),
  ),
  v.metadata({ ref: 'Editors' }),
)

export type Editors = v.InferOutput<typeof EditorsSchema>

export const ProtectedRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('The description of this protected range.')),
        editors: v.pipe(
          EditorsSchema,
          v.description(
            'The users and groups with edit access to the protected range. This field is only visible to users with edit access to the protected range and the document. Editors are not supported with warning_only protection.',
          ),
        ),
        namedRangeId: v.pipe(
          v.string(),
          v.description(
            'The named range this protected range is backed by, if any. When writing, only one of range or named_range_id may be set.',
          ),
        ),
        protectedRangeId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the protected range. This field is read-only.'),
        ),
        range: v.pipe(
          GridRangeSchema,
          v.description(
            'The range that is being protected. The range may be fully unbounded, in which case this is considered a protected sheet. When writing, only one of range or named_range_id may be set.',
          ),
        ),
        requestingUserCanEdit: v.pipe(
          v.boolean(),
          v.description(
            'True if the user who requested this protected range can edit the protected area. This field is read-only.',
          ),
        ),
        unprotectedRanges: v.pipe(
          v.array(GridRangeSchema),
          v.description(
            'The list of unprotected ranges within a protected sheet. Unprotected ranges are only supported on protected sheets.',
          ),
        ),
        warningOnly: v.pipe(
          v.boolean(),
          v.description(
            'True if this protected range will show a warning when editing. Warning-based protection means that every user can edit data in the protected range, except editing will prompt a warning asking the user to confirm the edit. When writing: if this field is true, then editors are ignored. Additionally, if this field is changed from true to false and the `editors` field is not set (nor included in the field mask), then the editors will be set to all the editors in the document.',
          ),
        ),
      }),
    ),
    v.description('A protected range.'),
  ),
  v.metadata({ ref: 'ProtectedRange' }),
)

export type ProtectedRange = v.InferOutput<typeof ProtectedRangeSchema>

export const AddProtectedRangeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        protectedRange: v.pipe(
          ProtectedRangeSchema,
          v.description(
            'The protected range to be added. The protectedRangeId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a range that already exists.)',
          ),
        ),
      }),
    ),
    v.description('Adds a new protected range.'),
  ),
  v.metadata({ ref: 'AddProtectedRangeRequest' }),
)

export type AddProtectedRangeRequest = v.InferOutput<typeof AddProtectedRangeRequestSchema>

export const AddProtectedRangeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        protectedRange: v.pipe(
          ProtectedRangeSchema,
          v.description('The newly added protected range.'),
        ),
      }),
    ),
    v.description('The result of adding a new protected range.'),
  ),
  v.metadata({ ref: 'AddProtectedRangeResponse' }),
)

export type AddProtectedRangeResponse = v.InferOutput<typeof AddProtectedRangeResponseSchema>

export const DataSourceSheetPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columns: v.pipe(
          v.array(DataSourceColumnSchema),
          v.description(
            'The columns displayed on the sheet, corresponding to the values in RowData.',
          ),
        ),
        dataExecutionStatus: v.pipe(
          DataExecutionStatusSchema,
          v.description('The data execution status.'),
        ),
        dataSourceId: v.pipe(
          v.string(),
          v.description('ID of the DataSource the sheet is connected to.'),
        ),
      }),
    ),
    v.description('Additional properties of a DATA_SOURCE sheet.'),
  ),
  v.metadata({ ref: 'DataSourceSheetProperties' }),
)

export type DataSourceSheetProperties = v.InferOutput<typeof DataSourceSheetPropertiesSchema>

export const GridPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of columns in the grid.'),
        ),
        columnGroupControlAfter: v.pipe(
          v.boolean(),
          v.description('True if the column grouping control toggle is shown after the group.'),
        ),
        frozenColumnCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of columns that are frozen in the grid.'),
        ),
        frozenRowCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of rows that are frozen in the grid.'),
        ),
        hideGridlines: v.pipe(
          v.boolean(),
          v.description("True if the grid isn't showing gridlines in the UI."),
        ),
        rowCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of rows in the grid.'),
        ),
        rowGroupControlAfter: v.pipe(
          v.boolean(),
          v.description('True if the row grouping control toggle is shown after the group.'),
        ),
      }),
    ),
    v.description('Properties of a grid.'),
  ),
  v.metadata({ ref: 'GridProperties' }),
)

export type GridProperties = v.InferOutput<typeof GridPropertiesSchema>

export const SheetPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSourceSheetProperties: v.pipe(
          DataSourceSheetPropertiesSchema,
          v.description(
            'Output only. If present, the field contains DATA_SOURCE sheet specific properties.',
          ),
          v.metadata({ readOnly: true }),
        ),
        gridProperties: v.pipe(
          GridPropertiesSchema,
          v.description(
            'Additional properties of the sheet if this sheet is a grid. (If the sheet is an object sheet, containing a chart or image, then this field will be absent.) When writing it is an error to set any grid properties on non-grid sheets. If this sheet is a DATA_SOURCE sheet, this field is output only but contains the properties that reflect how a data source sheet is rendered in the UI, e.g. row_count.',
          ),
        ),
        hidden: v.pipe(
          v.boolean(),
          v.description("True if the sheet is hidden in the UI, false if it's visible."),
        ),
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The index of the sheet within the spreadsheet. When adding or updating sheet properties, if this field is excluded then the sheet is added or moved to the end of the sheet list. When updating sheet indices or inserting sheets, movement is considered in "before the move" indexes. For example, if there were three sheets (S1, S2, S3) in order to move S1 ahead of S2 the index would have to be set to 2. A sheet index update request is ignored if the requested index is identical to the sheets current index or if the requested new index is equal to the current sheet index + 1.',
          ),
        ),
        rightToLeft: v.pipe(
          v.boolean(),
          v.description('True if the sheet is an RTL sheet instead of an LTR sheet.'),
        ),
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The ID of the sheet. Must be non-negative. This field cannot be changed once set.',
          ),
        ),
        sheetType: v.pipe(
          v.picklist(['SHEET_TYPE_UNSPECIFIED', 'GRID', 'OBJECT', 'DATA_SOURCE']),
          v.description(
            'The type of sheet. Defaults to GRID. This field cannot be changed once set.',
          ),
        ),
        tabColor: v.pipe(
          ColorSchema,
          v.description('The color of the tab in the UI. Deprecated: Use tab_color_style.'),
          v.metadata({ deprecated: true }),
        ),
        tabColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The color of the tab in the UI. If tab_color is also set, this field takes precedence.',
          ),
        ),
        title: v.pipe(v.string(), v.description('The name of the sheet.')),
      }),
    ),
    v.description('Properties of a sheet.'),
  ),
  v.metadata({ ref: 'SheetProperties' }),
)

export type SheetProperties = v.InferOutput<typeof SheetPropertiesSchema>

export const AddSheetRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        properties: v.pipe(
          SheetPropertiesSchema,
          v.description(
            'The properties the new sheet should have. All properties are optional. The sheetId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a sheet that already exists.)',
          ),
        ),
      }),
    ),
    v.description(
      "Adds a new sheet. When a sheet is added at a given index, all subsequent sheets' indexes are incremented. To add an object sheet, use AddChartRequest instead and specify EmbeddedObjectPosition.sheetId or EmbeddedObjectPosition.newSheet.",
    ),
  ),
  v.metadata({ ref: 'AddSheetRequest' }),
)

export type AddSheetRequest = v.InferOutput<typeof AddSheetRequestSchema>

export const AddSheetResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        properties: v.pipe(
          SheetPropertiesSchema,
          v.description('The properties of the newly added sheet.'),
        ),
      }),
    ),
    v.description('The result of adding a sheet.'),
  ),
  v.metadata({ ref: 'AddSheetResponse' }),
)

export type AddSheetResponse = v.InferOutput<typeof AddSheetResponseSchema>

export const SlicerSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applyToPivotTables: v.pipe(
          v.boolean(),
          v.description(
            'True if the filter should apply to pivot tables. If not set, default to `True`.',
          ),
        ),
        backgroundColor: v.pipe(
          ColorSchema,
          v.description(
            'The background color of the slicer. Deprecated: Use background_color_style.',
          ),
          v.metadata({ deprecated: true }),
        ),
        backgroundColorStyle: v.pipe(
          ColorStyleSchema,
          v.description(
            'The background color of the slicer. If background_color is also set, this field takes precedence.',
          ),
        ),
        columnIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-based column index in the data table on which the filter is applied to.',
          ),
        ),
        dataRange: v.pipe(GridRangeSchema, v.description('The data range of the slicer.')),
        filterCriteria: v.pipe(
          FilterCriteriaSchema,
          v.description('The filtering criteria of the slicer.'),
        ),
        horizontalAlignment: v.pipe(
          v.picklist(['HORIZONTAL_ALIGN_UNSPECIFIED', 'LEFT', 'CENTER', 'RIGHT']),
          v.description(
            'The horizontal alignment of title in the slicer. If unspecified, defaults to `LEFT`',
          ),
        ),
        textFormat: v.pipe(
          TextFormatSchema,
          v.description('The text format of title in the slicer. The link field is not supported.'),
        ),
        title: v.pipe(v.string(), v.description('The title of the slicer.')),
      }),
    ),
    v.description('The specifications of a slicer.'),
  ),
  v.metadata({ ref: 'SlicerSpec' }),
)

export type SlicerSpec = v.InferOutput<typeof SlicerSpecSchema>

export const SlicerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        position: v.pipe(
          EmbeddedObjectPositionSchema,
          v.description(
            'The position of the slicer. Note that slicer can be positioned only on existing sheet. Also, width and height of slicer can be automatically adjusted to keep it within permitted limits.',
          ),
        ),
        slicerId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the slicer.'),
        ),
        spec: v.pipe(SlicerSpecSchema, v.description('The specification of the slicer.')),
      }),
    ),
    v.description('A slicer in a sheet.'),
  ),
  v.metadata({ ref: 'Slicer' }),
)

export type Slicer = v.InferOutput<typeof SlicerSchema>

export const AddSlicerRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        slicer: v.pipe(
          SlicerSchema,
          v.description(
            'The slicer that should be added to the spreadsheet, including the position where it should be placed. The slicerId field is optional; if one is not set, an id will be randomly generated. (It is an error to specify the ID of a slicer that already exists.)',
          ),
        ),
      }),
    ),
    v.description('Adds a slicer to a sheet in the spreadsheet.'),
  ),
  v.metadata({ ref: 'AddSlicerRequest' }),
)

export type AddSlicerRequest = v.InferOutput<typeof AddSlicerRequestSchema>

export const AddSlicerResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ slicer: v.pipe(SlicerSchema, v.description('The newly added slicer.')) })),
    v.description('The result of adding a slicer to a spreadsheet.'),
  ),
  v.metadata({ ref: 'AddSlicerResponse' }),
)

export type AddSlicerResponse = v.InferOutput<typeof AddSlicerResponseSchema>

export const DataSourceFormulaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataExecutionStatus: v.pipe(
          DataExecutionStatusSchema,
          v.description('Output only. The data execution status.'),
          v.metadata({ readOnly: true }),
        ),
        dataSourceId: v.pipe(
          v.string(),
          v.description('The ID of the data source the formula is associated with.'),
        ),
      }),
    ),
    v.description('A data source formula.'),
  ),
  v.metadata({ ref: 'DataSourceFormula' }),
)

export type DataSourceFormula = v.InferOutput<typeof DataSourceFormulaSchema>

export const DataSourceTableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnSelectionType: v.pipe(
          v.picklist([
            'DATA_SOURCE_TABLE_COLUMN_SELECTION_TYPE_UNSPECIFIED',
            'SELECTED',
            'SYNC_ALL',
          ]),
          v.description(
            'The type to select columns for the data source table. Defaults to SELECTED.',
          ),
        ),
        columns: v.pipe(
          v.array(DataSourceColumnReferenceSchema),
          v.description(
            'Columns selected for the data source table. The column_selection_type must be SELECTED.',
          ),
        ),
        dataExecutionStatus: v.pipe(
          DataExecutionStatusSchema,
          v.description('Output only. The data execution status.'),
          v.metadata({ readOnly: true }),
        ),
        dataSourceId: v.pipe(
          v.string(),
          v.description('The ID of the data source the data source table is associated with.'),
        ),
        filterSpecs: v.pipe(
          v.array(FilterSpecSchema),
          v.description('Filter specifications in the data source table.'),
        ),
        rowLimit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The limit of rows to return. If not set, a default limit is applied. Please refer to the Sheets editor for the default and max limit.',
          ),
        ),
        sortSpecs: v.pipe(
          v.array(SortSpecSchema),
          v.description(
            'Sort specifications in the data source table. The result of the data source table is sorted based on the sort specifications in order.',
          ),
        ),
      }),
    ),
    v.description(
      'A data source table, which allows the user to import a static table of data from the DataSource into Sheets. This is also known as "Extract" in the Sheets editor.',
    ),
  ),
  v.metadata({ ref: 'DataSourceTable' }),
)

export type DataSourceTable = v.InferOutput<typeof DataSourceTableSchema>

export const DataValidationRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        condition: v.pipe(
          BooleanConditionSchema,
          v.description('The condition that data in the cell must match.'),
        ),
        inputMessage: v.pipe(
          v.string(),
          v.description('A message to show the user when adding data to the cell.'),
        ),
        showCustomUi: v.pipe(
          v.boolean(),
          v.description(
            'True if the UI should be customized based on the kind of condition. If true, "List" conditions will show a dropdown.',
          ),
        ),
        strict: v.pipe(v.boolean(), v.description('True if invalid data should be rejected.')),
      }),
    ),
    v.description('A data validation rule.'),
  ),
  v.metadata({ ref: 'DataValidationRule' }),
)

export type DataValidationRule = v.InferOutput<typeof DataValidationRuleSchema>

export const ErrorValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        message: v.pipe(
          v.string(),
          v.description(
            "A message with more information about the error (in the spreadsheet's locale).",
          ),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of error.'),
        ),
      }),
    ),
    v.description('An error in a cell.'),
  ),
  v.metadata({ ref: 'ErrorValue' }),
)

export type ErrorValue = v.InferOutput<typeof ErrorValueSchema>

export const ExtendedValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boolValue: v.pipe(v.boolean(), v.description('Represents a boolean value.')),
        errorValue: v.pipe(
          ErrorValueSchema,
          v.description('Represents an error. This field is read-only.'),
        ),
        formulaValue: v.pipe(v.string(), v.description('Represents a formula.')),
        numberValue: v.pipe(
          v.number(),
          v.description(
            'Represents a double value. Note: Dates, Times and DateTimes are represented as doubles in SERIAL_NUMBER format.',
          ),
        ),
        stringValue: v.pipe(
          v.string(),
          v.description(
            'Represents a string value. Leading single quotes are not included. For example, if the user typed `\'123` into the UI, this would be represented as a `stringValue` of `"123"`.',
          ),
        ),
      }),
    ),
    v.description('The kinds of value that a cell in a spreadsheet can have.'),
  ),
  v.metadata({ ref: 'ExtendedValue' }),
)

export type ExtendedValue = v.InferOutput<typeof ExtendedValueSchema>

export const PivotGroupLimitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applyOrder: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The order in which the group limit is applied to the pivot table. Pivot group limits are applied from lower to higher order number. Order numbers are normalized to consecutive integers from 0. For write request, to fully customize the applying orders, all pivot group limits should have this field set with an unique number. Otherwise, the order is determined by the index in the PivotTable.rows list and then the PivotTable.columns list.',
          ),
        ),
        countLimit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The count limit.'),
        ),
      }),
    ),
    v.description('The count limit on rows or columns in the pivot group.'),
  ),
  v.metadata({ ref: 'PivotGroupLimit' }),
)

export type PivotGroupLimit = v.InferOutput<typeof PivotGroupLimitSchema>

export const DateTimeRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of date-time grouping to apply.'),
        ),
      }),
    ),
    v.description(
      'Allows you to organize the date-time values in a source data column into buckets based on selected parts of their date or time values. For example, consider a pivot table showing sales transactions by date: +----------+--------------+ | Date | SUM of Sales | +----------+--------------+ | 1/1/2017 | $621.14 | | 2/3/2017 | $708.84 | | 5/8/2017 | $326.84 | ... +----------+--------------+ Applying a date-time group rule with a DateTimeRuleType of YEAR_MONTH results in the following pivot table. +--------------+--------------+ | Grouped Date | SUM of Sales | +--------------+--------------+ | 2017-Jan | $53,731.78 | | 2017-Feb | $83,475.32 | | 2017-Mar | $94,385.05 | ... +--------------+--------------+',
    ),
  ),
  v.metadata({ ref: 'DateTimeRule' }),
)

export type DateTimeRule = v.InferOutput<typeof DateTimeRuleSchema>

export const HistogramRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        end: v.pipe(
          v.number(),
          v.description(
            'The maximum value at which items are placed into buckets of constant size. Values above end are lumped into a single bucket. This field is optional.',
          ),
        ),
        interval: v.pipe(
          v.number(),
          v.description('The size of the buckets that are created. Must be positive.'),
        ),
        start: v.pipe(
          v.number(),
          v.description(
            'The minimum value at which items are placed into buckets of constant size. Values below start are lumped into a single bucket. This field is optional.',
          ),
        ),
      }),
    ),
    v.description(
      'Allows you to organize the numeric values in a source data column into buckets of a constant size. All values from HistogramRule.start to HistogramRule.end are placed into groups of size HistogramRule.interval. In addition, all values below HistogramRule.start are placed in one group, and all values above HistogramRule.end are placed in another. Only HistogramRule.interval is required, though if HistogramRule.start and HistogramRule.end are both provided, HistogramRule.start must be less than HistogramRule.end. For example, a pivot table showing average purchase amount by age that has 50+ rows: +-----+-------------------+ | Age | AVERAGE of Amount | +-----+-------------------+ | 16 | $27.13 | | 17 | $5.24 | | 18 | $20.15 | ... +-----+-------------------+ could be turned into a pivot table that looks like the one below by applying a histogram group rule with a HistogramRule.start of 25, an HistogramRule.interval of 20, and an HistogramRule.end of 65. +-------------+-------------------+ | Grouped Age | AVERAGE of Amount | +-------------+-------------------+ | < 25 | $19.34 | | 25-45 | $31.43 | | 45-65 | $35.87 | | > 65 | $27.55 | +-------------+-------------------+ | Grand Total | $29.12 | +-------------+-------------------+',
    ),
  ),
  v.metadata({ ref: 'HistogramRule' }),
)

export type HistogramRule = v.InferOutput<typeof HistogramRuleSchema>

export const ManualRuleGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        groupName: v.pipe(
          ExtendedValueSchema,
          v.description(
            'The group name, which must be a string. Each group in a given ManualRule must have a unique group name.',
          ),
        ),
        items: v.pipe(
          v.array(ExtendedValueSchema),
          v.description(
            'The items in the source data that should be placed into this group. Each item may be a string, number, or boolean. Items may appear in at most one group within a given ManualRule. Items that do not appear in any group will appear on their own.',
          ),
        ),
      }),
    ),
    v.description(
      'A group name and a list of items from the source data that should be placed in the group with this name.',
    ),
  ),
  v.metadata({ ref: 'ManualRuleGroup' }),
)

export type ManualRuleGroup = v.InferOutput<typeof ManualRuleGroupSchema>

export const ManualRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        groups: v.pipe(
          v.array(ManualRuleGroupSchema),
          v.description(
            'The list of group names and the corresponding items from the source data that map to each group name.',
          ),
        ),
      }),
    ),
    v.description(
      "Allows you to manually organize the values in a source data column into buckets with names of your choosing. For example, a pivot table that aggregates population by state: +-------+-------------------+ | State | SUM of Population | +-------+-------------------+ | AK | 0.7 | | AL | 4.8 | | AR | 2.9 | ... +-------+-------------------+ could be turned into a pivot table that aggregates population by time zone by providing a list of groups (for example, groupName = 'Central', items = ['AL', 'AR', 'IA', ...]) to a manual group rule. Note that a similar effect could be achieved by adding a time zone column to the source data and adjusting the pivot table. +-----------+-------------------+ | Time Zone | SUM of Population | +-----------+-------------------+ | Central | 106.3 | | Eastern | 151.9 | | Mountain | 17.4 | ... +-----------+-------------------+",
    ),
  ),
  v.metadata({ ref: 'ManualRule' }),
)

export type ManualRule = v.InferOutput<typeof ManualRuleSchema>

export const PivotGroupRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dateTimeRule: v.pipe(DateTimeRuleSchema, v.description('A DateTimeRule.')),
        histogramRule: v.pipe(HistogramRuleSchema, v.description('A HistogramRule.')),
        manualRule: v.pipe(ManualRuleSchema, v.description('A ManualRule.')),
      }),
    ),
    v.description(
      'An optional setting on a PivotGroup that defines buckets for the values in the source data column rather than breaking out each individual value. Only one PivotGroup with a group rule may be added for each column in the source data, though on any given column you may add both a PivotGroup that has a rule and a PivotGroup that does not.',
    ),
  ),
  v.metadata({ ref: 'PivotGroupRule' }),
)

export type PivotGroupRule = v.InferOutput<typeof PivotGroupRuleSchema>

export const PivotGroupSortValueBucketSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buckets: v.pipe(
          v.array(ExtendedValueSchema),
          v.description(
            'Determines the bucket from which values are chosen to sort. For example, in a pivot table with one row group & two column groups, the row group can list up to two values. The first value corresponds to a value within the first column group, and the second value corresponds to a value in the second column group. If no values are listed, this would indicate that the row should be sorted according to the "Grand Total" over the column groups. If a single value is listed, this would correspond to using the "Total" of that bucket.',
          ),
        ),
        valuesIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The offset in the PivotTable.values list which the values in this grouping should be sorted by.',
          ),
        ),
      }),
    ),
    v.description('Information about which values in a pivot group should be used for sorting.'),
  ),
  v.metadata({ ref: 'PivotGroupSortValueBucket' }),
)

export type PivotGroupSortValueBucket = v.InferOutput<typeof PivotGroupSortValueBucketSchema>

export const PivotGroupValueMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        collapsed: v.pipe(
          v.boolean(),
          v.description('True if the data corresponding to the value is collapsed.'),
        ),
        value: v.pipe(
          ExtendedValueSchema,
          v.description(
            'The calculated value the metadata corresponds to. (Note that formulaValue is not valid, because the values will be calculated.)',
          ),
        ),
      }),
    ),
    v.description('Metadata about a value in a pivot grouping.'),
  ),
  v.metadata({ ref: 'PivotGroupValueMetadata' }),
)

export type PivotGroupValueMetadata = v.InferOutput<typeof PivotGroupValueMetadataSchema>

export const PivotGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSourceColumnReference: v.pipe(
          DataSourceColumnReferenceSchema,
          v.description('The reference to the data source column this grouping is based on.'),
        ),
        groupLimit: v.pipe(
          PivotGroupLimitSchema,
          v.description('The count limit on rows or columns to apply to this pivot group.'),
        ),
        groupRule: v.pipe(
          PivotGroupRuleSchema,
          v.description('The group rule to apply to this row/column group.'),
        ),
        label: v.pipe(
          v.string(),
          v.description(
            "The labels to use for the row/column groups which can be customized. For example, in the following pivot table, the row label is `Region` (which could be renamed to `State`) and the column label is `Product` (which could be renamed `Item`). Pivot tables created before December 2017 do not have header labels. If you'd like to add header labels to an existing pivot table, please delete the existing pivot table and then create a new pivot table with same parameters. +--------------+---------+-------+ | SUM of Units | Product | | | Region | Pen | Paper | +--------------+---------+-------+ | New York | 345 | 98 | | Oregon | 234 | 123 | | Tennessee | 531 | 415 | +--------------+---------+-------+ | Grand Total | 1110 | 636 | +--------------+---------+-------+",
          ),
        ),
        repeatHeadings: v.pipe(
          v.boolean(),
          v.description(
            'True if the headings in this pivot group should be repeated. This is only valid for row groupings and is ignored by columns. By default, we minimize repetition of headings by not showing higher level headings where they are the same. For example, even though the third row below corresponds to "Q1 Mar", "Q1" is not shown because it is redundant with previous rows. Setting repeat_headings to true would cause "Q1" to be repeated for "Feb" and "Mar". +--------------+ | Q1 | Jan | | | Feb | | | Mar | +--------+-----+ | Q1 Total | +--------------+',
          ),
        ),
        showTotals: v.pipe(
          v.boolean(),
          v.description('True if the pivot table should include the totals for this grouping.'),
        ),
        sortOrder: v.pipe(
          v.picklist(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']),
          v.description('The order the values in this group should be sorted.'),
        ),
        sourceColumnOffset: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The column offset of the source range that this grouping is based on. For example, if the source was `C10:E15`, a `sourceColumnOffset` of `0` means this group refers to column `C`, whereas the offset `1` would refer to column `D`.',
          ),
        ),
        valueBucket: v.pipe(
          PivotGroupSortValueBucketSchema,
          v.description(
            "The bucket of the opposite pivot group to sort by. If not specified, sorting is alphabetical by this group's values.",
          ),
        ),
        valueMetadata: v.pipe(
          v.array(PivotGroupValueMetadataSchema),
          v.description('Metadata about values in the grouping.'),
        ),
      }),
    ),
    v.description('A single grouping (either row or column) in a pivot table.'),
  ),
  v.metadata({ ref: 'PivotGroup' }),
)

export type PivotGroup = v.InferOutput<typeof PivotGroupSchema>

export const PivotFilterCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        condition: v.pipe(
          BooleanConditionSchema,
          v.description(
            'A condition that must be true for values to be shown. (`visibleValues` does not override this -- even if a value is listed there, it is still hidden if it does not meet the condition.) Condition values that refer to ranges in A1-notation are evaluated relative to the pivot table sheet. References are treated absolutely, so are not filled down the pivot table. For example, a condition value of `=A1` on "Pivot Table 1" is treated as `\'Pivot Table 1\'!$A$1`. The source data of the pivot table can be referenced by column header name. For example, if the source data has columns named "Revenue" and "Cost" and a condition is applied to the "Revenue" column with type `NUMBER_GREATER` and value `=Cost`, then only columns where "Revenue" > "Cost" are included.',
          ),
        ),
        visibleByDefault: v.pipe(
          v.boolean(),
          v.description(
            'Whether values are visible by default. If true, the visible_values are ignored, all values that meet condition (if specified) are shown. If false, values that are both in visible_values and meet condition are shown.',
          ),
        ),
        visibleValues: v.pipe(
          v.array(v.string()),
          v.description('Values that should be included. Values not listed here are excluded.'),
        ),
      }),
    ),
    v.description('Criteria for showing/hiding rows in a pivot table.'),
  ),
  v.metadata({ ref: 'PivotFilterCriteria' }),
)

export type PivotFilterCriteria = v.InferOutput<typeof PivotFilterCriteriaSchema>

export const PivotFilterSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnOffsetIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The zero-based column offset of the source range.'),
        ),
        dataSourceColumnReference: v.pipe(
          DataSourceColumnReferenceSchema,
          v.description('The reference to the data source column.'),
        ),
        filterCriteria: v.pipe(
          PivotFilterCriteriaSchema,
          v.description('The criteria for the column.'),
        ),
      }),
    ),
    v.description(
      'The pivot table filter criteria associated with a specific source column offset.',
    ),
  ),
  v.metadata({ ref: 'PivotFilterSpec' }),
)

export type PivotFilterSpec = v.InferOutput<typeof PivotFilterSpecSchema>

export const PivotValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        calculatedDisplayType: v.pipe(
          v.picklist([
            'PIVOT_VALUE_CALCULATED_DISPLAY_TYPE_UNSPECIFIED',
            'PERCENT_OF_ROW_TOTAL',
            'PERCENT_OF_COLUMN_TOTAL',
            'PERCENT_OF_GRAND_TOTAL',
          ]),
          v.description(
            'If specified, indicates that pivot values should be displayed as the result of a calculation with another pivot value. For example, if calculated_display_type is specified as PERCENT_OF_GRAND_TOTAL, all the pivot values are displayed as the percentage of the grand total. In the Sheets editor, this is referred to as "Show As" in the value section of a pivot table.',
          ),
        ),
        dataSourceColumnReference: v.pipe(
          DataSourceColumnReferenceSchema,
          v.description('The reference to the data source column that this value reads from.'),
        ),
        formula: v.pipe(
          v.string(),
          v.description(
            'A custom formula to calculate the value. The formula must start with an `=` character.',
          ),
        ),
        name: v.pipe(v.string(), v.description('A name to use for the value.')),
        sourceColumnOffset: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The column offset of the source range that this value reads from. For example, if the source was `C10:E15`, a `sourceColumnOffset` of `0` means this value refers to column `C`, whereas the offset `1` would refer to column `D`.',
          ),
        ),
        summarizeFunction: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'A function to summarize the value. If formula is set, the only supported values are SUM and CUSTOM. If sourceColumnOffset is set, then `CUSTOM` is not supported.',
          ),
        ),
      }),
    ),
    v.description('The definition of how a value in a pivot table should be calculated.'),
  ),
  v.metadata({ ref: 'PivotValue' }),
)

export type PivotValue = v.InferOutput<typeof PivotValueSchema>

export const PivotTableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columns: v.pipe(
          v.array(PivotGroupSchema),
          v.description('Each column grouping in the pivot table.'),
        ),
        criteria: v.pipe(
          v.record(v.string(), PivotFilterCriteriaSchema),
          v.description(
            "An optional mapping of filters per source column offset. The filters are applied before aggregating data into the pivot table. The map's key is the column offset of the source range that you want to filter, and the value is the criteria for that column. For example, if the source was `C10:E15`, a key of `0` will have the filter for column `C`, whereas the key `1` is for column `D`. This field is deprecated in favor of filter_specs.",
          ),
          v.metadata({ deprecated: true }),
        ),
        dataExecutionStatus: v.pipe(
          DataExecutionStatusSchema,
          v.description('Output only. The data execution status for data source pivot tables.'),
          v.metadata({ readOnly: true }),
        ),
        dataSourceId: v.pipe(
          v.string(),
          v.description('The ID of the data source the pivot table is reading data from.'),
        ),
        filterSpecs: v.pipe(
          v.array(PivotFilterSpecSchema),
          v.description(
            'The filters applied to the source columns before aggregating data for the pivot table. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
          ),
        ),
        rows: v.pipe(
          v.array(PivotGroupSchema),
          v.description('Each row grouping in the pivot table.'),
        ),
        source: v.pipe(
          GridRangeSchema,
          v.description('The range the pivot table is reading data from.'),
        ),
        valueLayout: v.pipe(
          v.picklist(['HORIZONTAL', 'VERTICAL']),
          v.description(
            'Whether values should be listed horizontally (as columns) or vertically (as rows).',
          ),
        ),
        values: v.pipe(
          v.array(PivotValueSchema),
          v.description('A list of values to include in the pivot table.'),
        ),
      }),
    ),
    v.description('A pivot table.'),
  ),
  v.metadata({ ref: 'PivotTable' }),
)

export type PivotTable = v.InferOutput<typeof PivotTableSchema>

export const TextFormatRunSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        format: v.pipe(
          TextFormatSchema,
          v.description("The format of this run. Absent values inherit the cell's format."),
        ),
        startIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-based character index where this run starts, in UTF-16 code units.',
          ),
        ),
      }),
    ),
    v.description(
      'A run of a text format. The format of this run continues until the start index of the next run. When updating, all fields must be set.',
    ),
  ),
  v.metadata({ ref: 'TextFormatRun' }),
)

export type TextFormatRun = v.InferOutput<typeof TextFormatRunSchema>

export const CellDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSourceFormula: v.pipe(
          DataSourceFormulaSchema,
          v.description(
            'Output only. Information about a data source formula on the cell. The field is set if user_entered_value is a formula referencing some DATA_SOURCE sheet, e.g. `=SUM(DataSheet!Column)`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        dataSourceTable: v.pipe(
          DataSourceTableSchema,
          v.description(
            'A data source table anchored at this cell. The size of data source table itself is computed dynamically based on its configuration. Only the first cell of the data source table contains the data source table definition. The other cells will contain the display values of the data source table result in their effective_value fields.',
          ),
        ),
        dataValidation: v.pipe(
          DataValidationRuleSchema,
          v.description(
            'A data validation rule on the cell, if any. When writing, the new data validation rule will overwrite any prior rule.',
          ),
        ),
        effectiveFormat: v.pipe(
          CellFormatSchema,
          v.description(
            'The effective format being used by the cell. This includes the results of applying any conditional formatting and, if the cell contains a formula, the computed number format. If the effective format is the default format, effective format will not be written. This field is read-only.',
          ),
        ),
        effectiveValue: v.pipe(
          ExtendedValueSchema,
          v.description(
            'The effective value of the cell. For cells with formulas, this is the calculated value. For cells with literals, this is the same as the user_entered_value. This field is read-only.',
          ),
        ),
        formattedValue: v.pipe(
          v.string(),
          v.description(
            "The formatted value of the cell. This is the value as it's shown to the user. This field is read-only.",
          ),
        ),
        hyperlink: v.pipe(
          v.string(),
          v.description(
            'A hyperlink this cell points to, if any. If the cell contains multiple hyperlinks, this field will be empty. This field is read-only. To set it, use a `=HYPERLINK` formula in the userEnteredValue.formulaValue field. A cell-level link can also be set from the userEnteredFormat.textFormat field. Alternatively, set a hyperlink in the textFormatRun.format.link field that spans the entire cell.',
          ),
        ),
        note: v.pipe(v.string(), v.description('Any note on the cell.')),
        pivotTable: v.pipe(
          PivotTableSchema,
          v.description(
            'A pivot table anchored at this cell. The size of pivot table itself is computed dynamically based on its data, grouping, filters, values, etc. Only the top-left cell of the pivot table contains the pivot table definition. The other cells will contain the calculated values of the results of the pivot in their effective_value fields.',
          ),
        ),
        textFormatRuns: v.pipe(
          v.array(TextFormatRunSchema),
          v.description(
            'Runs of rich text applied to subsections of the cell. Runs are only valid on user entered strings, not formulas, bools, or numbers. Properties of a run start at a specific index in the text and continue until the next run. Runs will inherit the properties of the cell unless explicitly changed. When writing, the new runs will overwrite any prior runs. When writing a new user_entered_value, previous runs are erased.',
          ),
        ),
        userEnteredFormat: v.pipe(
          CellFormatSchema,
          v.description(
            'The format the user entered for the cell. When writing, the new format will be merged with the existing format.',
          ),
        ),
        userEnteredValue: v.pipe(
          ExtendedValueSchema,
          v.description(
            "The value the user entered in the cell. e.g., `1234`, `'Hello'`, or `=NOW()` Note: Dates, Times and DateTimes are represented as doubles in serial number format.",
          ),
        ),
      }),
    ),
    v.description('Data about a specific cell.'),
  ),
  v.metadata({ ref: 'CellData' }),
)

export type CellData = v.InferOutput<typeof CellDataSchema>

export const RowDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        values: v.pipe(
          v.array(CellDataSchema),
          v.description('The values in the row, one per column.'),
        ),
      }),
    ),
    v.description('Data about each cell in a row.'),
  ),
  v.metadata({ ref: 'RowData' }),
)

export type RowData = v.InferOutput<typeof RowDataSchema>

export const AppendCellsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields of CellData that should be updated. At least one field must be specified. The root is the CellData; \'row.values.\' should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
        rows: v.pipe(v.array(RowDataSchema), v.description('The data to append.')),
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The sheet ID to append the data to.'),
        ),
      }),
    ),
    v.description(
      'Adds new cells after the last row with data in a sheet, inserting new rows into the sheet if necessary.',
    ),
  ),
  v.metadata({ ref: 'AppendCellsRequest' }),
)

export type AppendCellsRequest = v.InferOutput<typeof AppendCellsRequestSchema>

export const AppendDimensionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimension: v.pipe(
          v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
          v.description('Whether rows or columns should be appended.'),
        ),
        length: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of rows or columns to append.'),
        ),
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The sheet to append rows or columns to.'),
        ),
      }),
    ),
    v.description('Appends rows or columns to the end of a sheet.'),
  ),
  v.metadata({ ref: 'AppendDimensionRequest' }),
)

export type AppendDimensionRequest = v.InferOutput<typeof AppendDimensionRequestSchema>

export const ValueRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        majorDimension: v.pipe(
          v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
          v.description(
            'The major dimension of the values. For output, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `range=A1:B2,majorDimension=ROWS` will return `[[1,2],[3,4]]`, whereas requesting `range=A1:B2,majorDimension=COLUMNS` will return `[[1,3],[2,4]]`. For input, with `range=A1:B2,majorDimension=ROWS` then `[[1,2],[3,4]]` will set `A1=1,B1=2,A2=3,B2=4`. With `range=A1:B2,majorDimension=COLUMNS` then `[[1,2],[3,4]]` will set `A1=1,B1=3,A2=2,B2=4`. When writing, if this field is not set, it defaults to ROWS.',
          ),
        ),
        range: v.pipe(
          v.string(),
          v.description(
            'The range the values cover, in [A1 notation](/sheets/api/guides/concepts#cell). For output, this range indicates the entire requested range, even though the values will exclude trailing rows and columns. When appending values, this field represents the range to search for a table, after which values will be appended.',
          ),
        ),
        values: v.pipe(
          v.array(v.array(v.any())),
          v.description(
            'The data that was read or to be written. This is an array of arrays, the outer array representing all the data and each inner array representing a major dimension. Each item in the inner array corresponds with one cell. For output, empty trailing rows and columns will not be included. For input, supported value types are: bool, string, and double. Null values will be skipped. To set a cell to an empty value, set the string value to an empty string.',
          ),
        ),
      }),
    ),
    v.description('Data within a range of the spreadsheet.'),
  ),
  v.metadata({ ref: 'ValueRange' }),
)

export type ValueRange = v.InferOutput<typeof ValueRangeSchema>

export const UpdateValuesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        spreadsheetId: v.pipe(
          v.string(),
          v.description('The spreadsheet the updates were applied to.'),
        ),
        updatedCells: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of cells updated.'),
        ),
        updatedColumns: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of columns where at least one cell in the column was updated.'),
        ),
        updatedData: v.pipe(
          ValueRangeSchema,
          v.description(
            "The values of the cells after updates were applied. This is only included if the request's `includeValuesInResponse` field was `true`.",
          ),
        ),
        updatedRange: v.pipe(
          v.string(),
          v.description('The range (in A1 notation) that updates were applied to.'),
        ),
        updatedRows: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of rows where at least one cell in the row was updated.'),
        ),
      }),
    ),
    v.description('The response when updating a range of values in a spreadsheet.'),
  ),
  v.metadata({ ref: 'UpdateValuesResponse' }),
)

export type UpdateValuesResponse = v.InferOutput<typeof UpdateValuesResponseSchema>

export const AppendValuesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        spreadsheetId: v.pipe(
          v.string(),
          v.description('The spreadsheet the updates were applied to.'),
        ),
        tableRange: v.pipe(
          v.string(),
          v.description(
            'The range (in A1 notation) of the table that values are being appended to (before the values were appended). Empty if no table was found.',
          ),
        ),
        updates: v.pipe(
          UpdateValuesResponseSchema,
          v.description('Information about the updates that were applied.'),
        ),
      }),
    ),
    v.description('The response when updating a range of values in a spreadsheet.'),
  ),
  v.metadata({ ref: 'AppendValuesResponse' }),
)

export type AppendValuesResponse = v.InferOutput<typeof AppendValuesResponseSchema>

export const SourceAndDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimension: v.pipe(
          v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
          v.description('The dimension that data should be filled into.'),
        ),
        fillLength: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of rows or columns that data should be filled into. Positive numbers expand beyond the last row or last column of the source. Negative numbers expand before the first row or first column of the source.',
          ),
        ),
        source: v.pipe(
          GridRangeSchema,
          v.description('The location of the data to use as the source of the autofill.'),
        ),
      }),
    ),
    v.description('A combination of a source range and how to extend that source.'),
  ),
  v.metadata({ ref: 'SourceAndDestination' }),
)

export type SourceAndDestination = v.InferOutput<typeof SourceAndDestinationSchema>

export const AutoFillRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        range: v.pipe(
          GridRangeSchema,
          v.description(
            'The range to autofill. This will examine the range and detect the location that has data and automatically fill that data in to the rest of the range.',
          ),
        ),
        sourceAndDestination: v.pipe(
          SourceAndDestinationSchema,
          v.description(
            'The source and destination areas to autofill. This explicitly lists the source of the autofill and where to extend that data.',
          ),
        ),
        useAlternateSeries: v.pipe(
          v.boolean(),
          v.description(
            'True if we should generate data with the "alternate" series. This differs based on the type and amount of source data.',
          ),
        ),
      }),
    ),
    v.description('Fills in more data based on existing data.'),
  ),
  v.metadata({ ref: 'AutoFillRequest' }),
)

export type AutoFillRequest = v.InferOutput<typeof AutoFillRequestSchema>

export const DataSourceSheetDimensionRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnReferences: v.pipe(
          v.array(DataSourceColumnReferenceSchema),
          v.description('The columns on the data source sheet.'),
        ),
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the data source sheet the range is on.'),
        ),
      }),
    ),
    v.description('A range along a single dimension on a DATA_SOURCE sheet.'),
  ),
  v.metadata({ ref: 'DataSourceSheetDimensionRange' }),
)

export type DataSourceSheetDimensionRange = v.InferOutput<
  typeof DataSourceSheetDimensionRangeSchema
>

export const AutoResizeDimensionsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSourceSheetDimensions: v.pipe(
          DataSourceSheetDimensionRangeSchema,
          v.description('The dimensions on a data source sheet to automatically resize.'),
        ),
        dimensions: v.pipe(
          DimensionRangeSchema,
          v.description('The dimensions to automatically resize.'),
        ),
      }),
    ),
    v.description(
      'Automatically resizes one or more dimensions based on the contents of the cells in that dimension.',
    ),
  ),
  v.metadata({ ref: 'AutoResizeDimensionsRequest' }),
)

export type AutoResizeDimensionsRequest = v.InferOutput<typeof AutoResizeDimensionsRequestSchema>

export const BasicFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        criteria: v.pipe(
          v.record(v.string(), FilterCriteriaSchema),
          v.description(
            "The criteria for showing/hiding values per column. The map's key is the column index, and the value is the criteria for that column. This field is deprecated in favor of filter_specs.",
          ),
          v.metadata({ deprecated: true }),
        ),
        filterSpecs: v.pipe(
          v.array(FilterSpecSchema),
          v.description(
            'The filter criteria per column. Both criteria and filter_specs are populated in responses. If both fields are specified in an update request, this field takes precedence.',
          ),
        ),
        range: v.pipe(GridRangeSchema, v.description('The range the filter covers.')),
        sortSpecs: v.pipe(
          v.array(SortSpecSchema),
          v.description(
            'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
          ),
        ),
      }),
    ),
    v.description('The default filter associated with a sheet.'),
  ),
  v.metadata({ ref: 'BasicFilter' }),
)

export type BasicFilter = v.InferOutput<typeof BasicFilterSchema>

export const DeveloperMetadataLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimensionRange: v.pipe(
          DimensionRangeSchema,
          v.description(
            'Represents the row or column when metadata is associated with a dimension. The specified DimensionRange must represent a single row or column; it cannot be unbounded or span multiple rows or columns.',
          ),
        ),
        locationType: v.pipe(
          v.picklist([
            'DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED',
            'ROW',
            'COLUMN',
            'SHEET',
            'SPREADSHEET',
          ]),
          v.description('The type of location this object represents. This field is read-only.'),
        ),
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the sheet when metadata is associated with an entire sheet.'),
        ),
        spreadsheet: v.pipe(
          v.boolean(),
          v.description('True when metadata is associated with an entire spreadsheet.'),
        ),
      }),
    ),
    v.description('A location where metadata may be associated in a spreadsheet.'),
  ),
  v.metadata({ ref: 'DeveloperMetadataLocation' }),
)

export type DeveloperMetadataLocation = v.InferOutput<typeof DeveloperMetadataLocationSchema>

export const DeveloperMetadataLookupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        locationMatchingStrategy: v.pipe(
          v.picklist([
            'DEVELOPER_METADATA_LOCATION_MATCHING_STRATEGY_UNSPECIFIED',
            'EXACT_LOCATION',
            'INTERSECTING_LOCATION',
          ]),
          v.description(
            'Determines how this lookup matches the location. If this field is specified as EXACT, only developer metadata associated on the exact location specified is matched. If this field is specified to INTERSECTING, developer metadata associated on intersecting locations is also matched. If left unspecified, this field assumes a default value of INTERSECTING. If this field is specified, a metadataLocation must also be specified.',
          ),
        ),
        locationType: v.pipe(
          v.picklist([
            'DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED',
            'ROW',
            'COLUMN',
            'SHEET',
            'SPREADSHEET',
          ]),
          v.description(
            'Limits the selected developer metadata to those entries which are associated with locations of the specified type. For example, when this field is specified as ROW this lookup only considers developer metadata associated on rows. If the field is left unspecified, all location types are considered. This field cannot be specified as SPREADSHEET when the locationMatchingStrategy is specified as INTERSECTING or when the metadataLocation is specified as a non-spreadsheet location: spreadsheet metadata cannot intersect any other developer metadata location. This field also must be left unspecified when the locationMatchingStrategy is specified as EXACT.',
          ),
        ),
        metadataId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_id.',
          ),
        ),
        metadataKey: v.pipe(
          v.string(),
          v.description(
            'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_key.',
          ),
        ),
        metadataLocation: v.pipe(
          DeveloperMetadataLocationSchema,
          v.description(
            'Limits the selected developer metadata to those entries associated with the specified location. This field either matches exact locations or all intersecting locations according the specified locationMatchingStrategy.',
          ),
        ),
        metadataValue: v.pipe(
          v.string(),
          v.description(
            'Limits the selected developer metadata to that which has a matching DeveloperMetadata.metadata_value.',
          ),
        ),
        visibility: v.pipe(
          v.picklist(['DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED', 'DOCUMENT', 'PROJECT']),
          v.description(
            'Limits the selected developer metadata to that which has a matching DeveloperMetadata.visibility. If left unspecified, all developer metadata visibile to the requesting project is considered.',
          ),
        ),
      }),
    ),
    v.description(
      'Selects DeveloperMetadata that matches all of the specified fields. For example, if only a metadata ID is specified this considers the DeveloperMetadata with that particular unique ID. If a metadata key is specified, this considers all developer metadata with that key. If a key, visibility, and location type are all specified, this considers all developer metadata with that key and visibility that are associated with a location of that type. In general, this selects all DeveloperMetadata that matches the intersection of all the specified fields; any field or combination of fields may be specified.',
    ),
  ),
  v.metadata({ ref: 'DeveloperMetadataLookup' }),
)

export type DeveloperMetadataLookup = v.InferOutput<typeof DeveloperMetadataLookupSchema>

export const DataFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        a1Range: v.pipe(
          v.string(),
          v.description('Selects data that matches the specified A1 range.'),
        ),
        developerMetadataLookup: v.pipe(
          DeveloperMetadataLookupSchema,
          v.description(
            'Selects data associated with the developer metadata matching the criteria described by this DeveloperMetadataLookup.',
          ),
        ),
        gridRange: v.pipe(
          GridRangeSchema,
          v.description('Selects data that matches the range described by the GridRange.'),
        ),
      }),
    ),
    v.description('Filter that describes what data should be selected or returned from a request.'),
  ),
  v.metadata({ ref: 'DataFilter' }),
)

export type DataFilter = v.InferOutput<typeof DataFilterSchema>

export const BatchClearValuesByDataFilterRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataFilters: v.pipe(
          v.array(DataFilterSchema),
          v.description('The DataFilters used to determine which ranges to clear.'),
        ),
      }),
    ),
    v.description(
      'The request for clearing more than one range selected by a DataFilter in a spreadsheet.',
    ),
  ),
  v.metadata({ ref: 'BatchClearValuesByDataFilterRequest' }),
)

export type BatchClearValuesByDataFilterRequest = v.InferOutput<
  typeof BatchClearValuesByDataFilterRequestSchema
>

export const BatchClearValuesByDataFilterResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clearedRanges: v.pipe(
          v.array(v.string()),
          v.description(
            "The ranges that were cleared, in [A1 notation](/sheets/api/guides/concepts#cell). If the requests are for an unbounded range or a ranger larger than the bounds of the sheet, this is the actual ranges that were cleared, bounded to the sheet's limits.",
          ),
        ),
        spreadsheetId: v.pipe(
          v.string(),
          v.description('The spreadsheet the updates were applied to.'),
        ),
      }),
    ),
    v.description(
      'The response when clearing a range of values selected with DataFilters in a spreadsheet.',
    ),
  ),
  v.metadata({ ref: 'BatchClearValuesByDataFilterResponse' }),
)

export type BatchClearValuesByDataFilterResponse = v.InferOutput<
  typeof BatchClearValuesByDataFilterResponseSchema
>

export const BatchClearValuesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ranges: v.pipe(
          v.array(v.string()),
          v.description(
            'The ranges to clear, in [A1 notation or R1C1 notation](/sheets/api/guides/concepts#cell).',
          ),
        ),
      }),
    ),
    v.description('The request for clearing more than one range of values in a spreadsheet.'),
  ),
  v.metadata({ ref: 'BatchClearValuesRequest' }),
)

export type BatchClearValuesRequest = v.InferOutput<typeof BatchClearValuesRequestSchema>

export const BatchClearValuesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clearedRanges: v.pipe(
          v.array(v.string()),
          v.description(
            "The ranges that were cleared, in A1 notation. If the requests are for an unbounded range or a ranger larger than the bounds of the sheet, this is the actual ranges that were cleared, bounded to the sheet's limits.",
          ),
        ),
        spreadsheetId: v.pipe(
          v.string(),
          v.description('The spreadsheet the updates were applied to.'),
        ),
      }),
    ),
    v.description('The response when clearing a range of values in a spreadsheet.'),
  ),
  v.metadata({ ref: 'BatchClearValuesResponse' }),
)

export type BatchClearValuesResponse = v.InferOutput<typeof BatchClearValuesResponseSchema>

export const BatchGetValuesByDataFilterRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataFilters: v.pipe(
          v.array(DataFilterSchema),
          v.description(
            'The data filters used to match the ranges of values to retrieve. Ranges that match any of the specified data filters are included in the response.',
          ),
        ),
        dateTimeRenderOption: v.pipe(
          v.picklist(['SERIAL_NUMBER', 'FORMATTED_STRING']),
          v.description(
            'How dates, times, and durations should be represented in the output. This is ignored if value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
          ),
        ),
        majorDimension: v.pipe(
          v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
          v.description(
            'The major dimension that results should use. For example, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then a request that selects that range and sets `majorDimension=ROWS` returns `[[1,2],[3,4]]`, whereas a request that sets `majorDimension=COLUMNS` returns `[[1,3],[2,4]]`.',
          ),
        ),
        valueRenderOption: v.pipe(
          v.picklist(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
          v.description(
            'How values should be represented in the output. The default render option is FORMATTED_VALUE.',
          ),
        ),
      }),
    ),
    v.description(
      'The request for retrieving a range of values in a spreadsheet selected by a set of DataFilters.',
    ),
  ),
  v.metadata({ ref: 'BatchGetValuesByDataFilterRequest' }),
)

export type BatchGetValuesByDataFilterRequest = v.InferOutput<
  typeof BatchGetValuesByDataFilterRequestSchema
>

export const MatchedValueRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataFilters: v.pipe(
          v.array(DataFilterSchema),
          v.description('The DataFilters from the request that matched the range of values.'),
        ),
        valueRange: v.pipe(
          ValueRangeSchema,
          v.description('The values matched by the DataFilter.'),
        ),
      }),
    ),
    v.description('A value range that was matched by one or more data filers.'),
  ),
  v.metadata({ ref: 'MatchedValueRange' }),
)

export type MatchedValueRange = v.InferOutput<typeof MatchedValueRangeSchema>

export const BatchGetValuesByDataFilterResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        spreadsheetId: v.pipe(
          v.string(),
          v.description('The ID of the spreadsheet the data was retrieved from.'),
        ),
        valueRanges: v.pipe(
          v.array(MatchedValueRangeSchema),
          v.description('The requested values with the list of data filters that matched them.'),
        ),
      }),
    ),
    v.description(
      'The response when retrieving more than one range of values in a spreadsheet selected by DataFilters.',
    ),
  ),
  v.metadata({ ref: 'BatchGetValuesByDataFilterResponse' }),
)

export type BatchGetValuesByDataFilterResponse = v.InferOutput<
  typeof BatchGetValuesByDataFilterResponseSchema
>

export const BatchGetValuesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        spreadsheetId: v.pipe(
          v.string(),
          v.description('The ID of the spreadsheet the data was retrieved from.'),
        ),
        valueRanges: v.pipe(
          v.array(ValueRangeSchema),
          v.description(
            'The requested values. The order of the ValueRanges is the same as the order of the requested ranges.',
          ),
        ),
      }),
    ),
    v.description('The response when retrieving more than one range of values in a spreadsheet.'),
  ),
  v.metadata({ ref: 'BatchGetValuesResponse' }),
)

export type BatchGetValuesResponse = v.InferOutput<typeof BatchGetValuesResponseSchema>

export const ClearBasicFilterRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The sheet ID on which the basic filter should be cleared.'),
        ),
      }),
    ),
    v.description('Clears the basic filter, if any exists on the sheet.'),
  ),
  v.metadata({ ref: 'ClearBasicFilterRequest' }),
)

export type ClearBasicFilterRequest = v.InferOutput<typeof ClearBasicFilterRequestSchema>

export const CopyPasteRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destination: v.pipe(
          GridRangeSchema,
          v.description(
            "The location to paste to. If the range covers a span that's a multiple of the source's height or width, then the data will be repeated to fill in the destination range. If the range is smaller than the source range, the entire source data will still be copied (beyond the end of the destination range).",
          ),
        ),
        pasteOrientation: v.pipe(
          v.picklist(['NORMAL', 'TRANSPOSE']),
          v.description('How that data should be oriented when pasting.'),
        ),
        pasteType: v.pipe(
          v.picklist([
            'PASTE_NORMAL',
            'PASTE_VALUES',
            'PASTE_FORMAT',
            'PASTE_NO_BORDERS',
            'PASTE_FORMULA',
            'PASTE_DATA_VALIDATION',
            'PASTE_CONDITIONAL_FORMATTING',
          ]),
          v.description('What kind of data to paste.'),
        ),
        source: v.pipe(GridRangeSchema, v.description('The source range to copy.')),
      }),
    ),
    v.description('Copies data from the source to the destination.'),
  ),
  v.metadata({ ref: 'CopyPasteRequest' }),
)

export type CopyPasteRequest = v.InferOutput<typeof CopyPasteRequestSchema>

export const DeveloperMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        location: v.pipe(
          DeveloperMetadataLocationSchema,
          v.description('The location where the metadata is associated.'),
        ),
        metadataId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The spreadsheet-scoped unique ID that identifies the metadata. IDs may be specified when metadata is created, otherwise one will be randomly generated and assigned. Must be positive.',
          ),
        ),
        metadataKey: v.pipe(
          v.string(),
          v.description(
            'The metadata key. There may be multiple metadata in a spreadsheet with the same key. Developer metadata must always have a key specified.',
          ),
        ),
        metadataValue: v.pipe(
          v.string(),
          v.description("Data associated with the metadata's key."),
        ),
        visibility: v.pipe(
          v.picklist(['DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED', 'DOCUMENT', 'PROJECT']),
          v.description(
            'The metadata visibility. Developer metadata must always have a visibility specified.',
          ),
        ),
      }),
    ),
    v.description(
      'Developer metadata associated with a location or object in a spreadsheet. Developer metadata may be used to associate arbitrary data with various parts of a spreadsheet and will remain associated at those locations as they move around and the spreadsheet is edited. For example, if developer metadata is associated with row 5 and another row is then subsequently inserted above row 5, that original metadata will still be associated with the row it was first associated with (what is now row 6). If the associated object is deleted its metadata is deleted too.',
    ),
  ),
  v.metadata({ ref: 'DeveloperMetadata' }),
)

export type DeveloperMetadata = v.InferOutput<typeof DeveloperMetadataSchema>

export const CreateDeveloperMetadataRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        developerMetadata: v.pipe(
          DeveloperMetadataSchema,
          v.description('The developer metadata to create.'),
        ),
      }),
    ),
    v.description('A request to create developer metadata.'),
  ),
  v.metadata({ ref: 'CreateDeveloperMetadataRequest' }),
)

export type CreateDeveloperMetadataRequest = v.InferOutput<
  typeof CreateDeveloperMetadataRequestSchema
>

export const CutPasteRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destination: v.pipe(
          GridCoordinateSchema,
          v.description('The top-left coordinate where the data should be pasted.'),
        ),
        pasteType: v.pipe(
          v.picklist([
            'PASTE_NORMAL',
            'PASTE_VALUES',
            'PASTE_FORMAT',
            'PASTE_NO_BORDERS',
            'PASTE_FORMULA',
            'PASTE_DATA_VALIDATION',
            'PASTE_CONDITIONAL_FORMATTING',
          ]),
          v.description(
            'What kind of data to paste. All the source data will be cut, regardless of what is pasted.',
          ),
        ),
        source: v.pipe(GridRangeSchema, v.description('The source data to cut.')),
      }),
    ),
    v.description('Moves data from the source to the destination.'),
  ),
  v.metadata({ ref: 'CutPasteRequest' }),
)

export type CutPasteRequest = v.InferOutput<typeof CutPasteRequestSchema>

export const DeleteBandingRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bandedRangeId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the banded range to delete.'),
        ),
      }),
    ),
    v.description('Removes the banded range with the given ID from the spreadsheet.'),
  ),
  v.metadata({ ref: 'DeleteBandingRequest' }),
)

export type DeleteBandingRequest = v.InferOutput<typeof DeleteBandingRequestSchema>

export const DeleteConditionalFormatRuleRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The zero-based index of the rule to be deleted.'),
        ),
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The sheet the rule is being deleted from.'),
        ),
      }),
    ),
    v.description(
      "Deletes a conditional format rule at the given index. All subsequent rules' indexes are decremented.",
    ),
  ),
  v.metadata({ ref: 'DeleteConditionalFormatRuleRequest' }),
)

export type DeleteConditionalFormatRuleRequest = v.InferOutput<
  typeof DeleteConditionalFormatRuleRequestSchema
>

export const DeleteDataSourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSourceId: v.pipe(v.string(), v.description('The ID of the data source to delete.')),
      }),
    ),
    v.description(
      'Deletes a data source. The request also deletes the associated data source sheet, and unlinks all associated data source objects.',
    ),
  ),
  v.metadata({ ref: 'DeleteDataSourceRequest' }),
)

export type DeleteDataSourceRequest = v.InferOutput<typeof DeleteDataSourceRequestSchema>

export const DeleteDeveloperMetadataRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataFilter: v.pipe(
          DataFilterSchema,
          v.description(
            'The data filter describing the criteria used to select which developer metadata entry to delete.',
          ),
        ),
      }),
    ),
    v.description('A request to delete developer metadata.'),
  ),
  v.metadata({ ref: 'DeleteDeveloperMetadataRequest' }),
)

export type DeleteDeveloperMetadataRequest = v.InferOutput<
  typeof DeleteDeveloperMetadataRequestSchema
>

export const DeleteDimensionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        range: v.pipe(
          DimensionRangeSchema,
          v.description('The dimensions to delete from the sheet.'),
        ),
      }),
    ),
    v.description('Deletes the dimensions from the sheet.'),
  ),
  v.metadata({ ref: 'DeleteDimensionRequest' }),
)

export type DeleteDimensionRequest = v.InferOutput<typeof DeleteDimensionRequestSchema>

export const DeleteDimensionGroupRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        range: v.pipe(DimensionRangeSchema, v.description('The range of the group to be deleted.')),
      }),
    ),
    v.description(
      'Deletes a group over the specified range by decrementing the depth of the dimensions in the range. For example, assume the sheet has a depth-1 group over B:E and a depth-2 group over C:D. Deleting a group over D:E leaves the sheet with a depth-1 group over B:D and a depth-2 group over C:C.',
    ),
  ),
  v.metadata({ ref: 'DeleteDimensionGroupRequest' }),
)

export type DeleteDimensionGroupRequest = v.InferOutput<typeof DeleteDimensionGroupRequestSchema>

export const DeleteDuplicatesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comparisonColumns: v.pipe(
          v.array(DimensionRangeSchema),
          v.description(
            'The columns in the range to analyze for duplicate values. If no columns are selected then all columns are analyzed for duplicates.',
          ),
        ),
        range: v.pipe(GridRangeSchema, v.description('The range to remove duplicates rows from.')),
      }),
    ),
    v.description(
      "Removes rows within this range that contain values in the specified columns that are duplicates of values in any previous row. Rows with identical values but different letter cases, formatting, or formulas are considered to be duplicates. This request also removes duplicate rows hidden from view (for example, due to a filter). When removing duplicates, the first instance of each duplicate row scanning from the top downwards is kept in the resulting range. Content outside of the specified range isn't removed, and rows considered duplicates do not have to be adjacent to each other in the range.",
    ),
  ),
  v.metadata({ ref: 'DeleteDuplicatesRequest' }),
)

export type DeleteDuplicatesRequest = v.InferOutput<typeof DeleteDuplicatesRequestSchema>

export const DeleteEmbeddedObjectRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the embedded object to delete.'),
        ),
      }),
    ),
    v.description('Deletes the embedded object with the given ID.'),
  ),
  v.metadata({ ref: 'DeleteEmbeddedObjectRequest' }),
)

export type DeleteEmbeddedObjectRequest = v.InferOutput<typeof DeleteEmbeddedObjectRequestSchema>

export const DeleteFilterViewRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filterId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the filter to delete.'),
        ),
      }),
    ),
    v.description('Deletes a particular filter view.'),
  ),
  v.metadata({ ref: 'DeleteFilterViewRequest' }),
)

export type DeleteFilterViewRequest = v.InferOutput<typeof DeleteFilterViewRequestSchema>

export const DeleteNamedRangeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namedRangeId: v.pipe(v.string(), v.description('The ID of the named range to delete.')),
      }),
    ),
    v.description('Removes the named range with the given ID from the spreadsheet.'),
  ),
  v.metadata({ ref: 'DeleteNamedRangeRequest' }),
)

export type DeleteNamedRangeRequest = v.InferOutput<typeof DeleteNamedRangeRequestSchema>

export const DeleteProtectedRangeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        protectedRangeId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the protected range to delete.'),
        ),
      }),
    ),
    v.description('Deletes the protected range with the given ID.'),
  ),
  v.metadata({ ref: 'DeleteProtectedRangeRequest' }),
)

export type DeleteProtectedRangeRequest = v.InferOutput<typeof DeleteProtectedRangeRequestSchema>

export const DeleteRangeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        range: v.pipe(GridRangeSchema, v.description('The range of cells to delete.')),
        shiftDimension: v.pipe(
          v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
          v.description(
            'The dimension from which deleted cells will be replaced with. If ROWS, existing cells will be shifted upward to replace the deleted cells. If COLUMNS, existing cells will be shifted left to replace the deleted cells.',
          ),
        ),
      }),
    ),
    v.description('Deletes a range of cells, shifting other cells into the deleted area.'),
  ),
  v.metadata({ ref: 'DeleteRangeRequest' }),
)

export type DeleteRangeRequest = v.InferOutput<typeof DeleteRangeRequestSchema>

export const DeleteSheetRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The ID of the sheet to delete. If the sheet is of DATA_SOURCE type, the associated DataSource is also deleted.',
          ),
        ),
      }),
    ),
    v.description('Deletes the requested sheet.'),
  ),
  v.metadata({ ref: 'DeleteSheetRequest' }),
)

export type DeleteSheetRequest = v.InferOutput<typeof DeleteSheetRequestSchema>

export const DuplicateFilterViewRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filterId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the filter being duplicated.'),
        ),
      }),
    ),
    v.description('Duplicates a particular filter view.'),
  ),
  v.metadata({ ref: 'DuplicateFilterViewRequest' }),
)

export type DuplicateFilterViewRequest = v.InferOutput<typeof DuplicateFilterViewRequestSchema>

export const DuplicateSheetRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        insertSheetIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-based index where the new sheet should be inserted. The index of all sheets after this are incremented.',
          ),
        ),
        newSheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'If set, the ID of the new sheet. If not set, an ID is chosen. If set, the ID must not conflict with any existing sheet ID. If set, it must be non-negative.',
          ),
        ),
        newSheetName: v.pipe(
          v.string(),
          v.description('The name of the new sheet. If empty, a new name is chosen for you.'),
        ),
        sourceSheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The sheet to duplicate. If the source sheet is of DATA_SOURCE type, its backing DataSource is also duplicated and associated with the new copy of the sheet. No data execution is triggered, the grid data of this sheet is also copied over but only available after the batch request completes.',
          ),
        ),
      }),
    ),
    v.description('Duplicates the contents of a sheet.'),
  ),
  v.metadata({ ref: 'DuplicateSheetRequest' }),
)

export type DuplicateSheetRequest = v.InferOutput<typeof DuplicateSheetRequestSchema>

export const FindReplaceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allSheets: v.pipe(v.boolean(), v.description('True to find/replace over all sheets.')),
        find: v.pipe(v.string(), v.description('The value to search.')),
        includeFormulas: v.pipe(
          v.boolean(),
          v.description(
            'True if the search should include cells with formulas. False to skip cells with formulas.',
          ),
        ),
        matchCase: v.pipe(v.boolean(), v.description('True if the search is case sensitive.')),
        matchEntireCell: v.pipe(
          v.boolean(),
          v.description('True if the find value should match the entire cell.'),
        ),
        range: v.pipe(GridRangeSchema, v.description('The range to find/replace over.')),
        replacement: v.pipe(v.string(), v.description('The value to use as the replacement.')),
        searchByRegex: v.pipe(
          v.boolean(),
          v.description(
            'True if the find value is a regex. The regular expression and replacement should follow Java regex rules at https://docs.oracle.com/javase/8/docs/api/java/util/regex/Pattern.html. The replacement string is allowed to refer to capturing groups. For example, if one cell has the contents `"Google Sheets"` and another has `"Google Docs"`, then searching for `"o.* (.*)"` with a replacement of `"$1 Rocks"` would change the contents of the cells to `"GSheets Rocks"` and `"GDocs Rocks"` respectively.',
          ),
        ),
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The sheet to find/replace over.'),
        ),
      }),
    ),
    v.description('Finds and replaces data in cells over a range, sheet, or all sheets.'),
  ),
  v.metadata({ ref: 'FindReplaceRequest' }),
)

export type FindReplaceRequest = v.InferOutput<typeof FindReplaceRequestSchema>

export const InsertDimensionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inheritFromBefore: v.pipe(
          v.boolean(),
          v.description(
            'Whether dimension properties should be extended from the dimensions before or after the newly inserted dimensions. True to inherit from the dimensions before (in which case the start index must be greater than 0), and false to inherit from the dimensions after. For example, if row index 0 has red background and row index 1 has a green background, then inserting 2 rows at index 1 can inherit either the green or red background. If `inheritFromBefore` is true, the two new rows will be red (because the row before the insertion point was red), whereas if `inheritFromBefore` is false, the two new rows will be green (because the row after the insertion point was green).',
          ),
        ),
        range: v.pipe(
          DimensionRangeSchema,
          v.description(
            'The dimensions to insert. Both the start and end indexes must be bounded.',
          ),
        ),
      }),
    ),
    v.description('Inserts rows or columns in a sheet at a particular index.'),
  ),
  v.metadata({ ref: 'InsertDimensionRequest' }),
)

export type InsertDimensionRequest = v.InferOutput<typeof InsertDimensionRequestSchema>

export const InsertRangeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        range: v.pipe(GridRangeSchema, v.description('The range to insert new cells into.')),
        shiftDimension: v.pipe(
          v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
          v.description(
            'The dimension which will be shifted when inserting cells. If ROWS, existing cells will be shifted down. If COLUMNS, existing cells will be shifted right.',
          ),
        ),
      }),
    ),
    v.description('Inserts cells into a range, shifting the existing cells over or down.'),
  ),
  v.metadata({ ref: 'InsertRangeRequest' }),
)

export type InsertRangeRequest = v.InferOutput<typeof InsertRangeRequestSchema>

export const MergeCellsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mergeType: v.pipe(
          v.picklist(['MERGE_ALL', 'MERGE_COLUMNS', 'MERGE_ROWS']),
          v.description('How the cells should be merged.'),
        ),
        range: v.pipe(GridRangeSchema, v.description('The range of cells to merge.')),
      }),
    ),
    v.description('Merges all cells in the range.'),
  ),
  v.metadata({ ref: 'MergeCellsRequest' }),
)

export type MergeCellsRequest = v.InferOutput<typeof MergeCellsRequestSchema>

export const MoveDimensionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destinationIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The zero-based start index of where to move the source data to, based on the coordinates *before* the source data is removed from the grid. Existing data will be shifted down or right (depending on the dimension) to make room for the moved dimensions. The source dimensions are removed from the grid, so the the data may end up in a different index than specified. For example, given `A1..A5` of `0, 1, 2, 3, 4` and wanting to move `"1"` and `"2"` to between `"3"` and `"4"`, the source would be `ROWS [1..3)`,and the destination index would be `"4"` (the zero-based index of row 5). The end result would be `A1..A5` of `0, 3, 1, 2, 4`.',
          ),
        ),
        source: v.pipe(DimensionRangeSchema, v.description('The source dimensions to move.')),
      }),
    ),
    v.description('Moves one or more rows or columns.'),
  ),
  v.metadata({ ref: 'MoveDimensionRequest' }),
)

export type MoveDimensionRequest = v.InferOutput<typeof MoveDimensionRequestSchema>

export const PasteDataRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        coordinate: v.pipe(
          GridCoordinateSchema,
          v.description('The coordinate at which the data should start being inserted.'),
        ),
        data: v.pipe(v.string(), v.description('The data to insert.')),
        delimiter: v.pipe(v.string(), v.description('The delimiter in the data.')),
        html: v.pipe(v.boolean(), v.description('True if the data is HTML.')),
        type: v.pipe(
          v.picklist([
            'PASTE_NORMAL',
            'PASTE_VALUES',
            'PASTE_FORMAT',
            'PASTE_NO_BORDERS',
            'PASTE_FORMULA',
            'PASTE_DATA_VALIDATION',
            'PASTE_CONDITIONAL_FORMATTING',
          ]),
          v.description('How the data should be pasted.'),
        ),
      }),
    ),
    v.description('Inserts data into the spreadsheet starting at the specified coordinate.'),
  ),
  v.metadata({ ref: 'PasteDataRequest' }),
)

export type PasteDataRequest = v.InferOutput<typeof PasteDataRequestSchema>

export const RandomizeRangeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ range: v.pipe(GridRangeSchema, v.description('The range to randomize.')) }),
    ),
    v.description('Randomizes the order of the rows in a range.'),
  ),
  v.metadata({ ref: 'RandomizeRangeRequest' }),
)

export type RandomizeRangeRequest = v.InferOutput<typeof RandomizeRangeRequestSchema>

export const DataSourceObjectReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        chartId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('References to a data source chart.'),
        ),
        dataSourceFormulaCell: v.pipe(
          GridCoordinateSchema,
          v.description('References to a cell containing DataSourceFormula.'),
        ),
        dataSourcePivotTableAnchorCell: v.pipe(
          GridCoordinateSchema,
          v.description('References to a data source PivotTable anchored at the cell.'),
        ),
        dataSourceTableAnchorCell: v.pipe(
          GridCoordinateSchema,
          v.description('References to a DataSourceTable anchored at the cell.'),
        ),
        sheetId: v.pipe(v.string(), v.description('References to a DATA_SOURCE sheet.')),
      }),
    ),
    v.description('Reference to a data source object.'),
  ),
  v.metadata({ ref: 'DataSourceObjectReference' }),
)

export type DataSourceObjectReference = v.InferOutput<typeof DataSourceObjectReferenceSchema>

export const DataSourceObjectReferencesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        references: v.pipe(
          v.array(DataSourceObjectReferenceSchema),
          v.description('The references.'),
        ),
      }),
    ),
    v.description('A list of references to data source objects.'),
  ),
  v.metadata({ ref: 'DataSourceObjectReferences' }),
)

export type DataSourceObjectReferences = v.InferOutput<typeof DataSourceObjectReferencesSchema>

export const RefreshDataSourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSourceId: v.pipe(
          v.string(),
          v.description(
            'Reference to a DataSource. If specified, refreshes all associated data source objects for the data source.',
          ),
        ),
        force: v.pipe(
          v.boolean(),
          v.description(
            'Refreshes the data source objects regardless of the current state. If not set and a referenced data source object was in error state, the refresh will fail immediately.',
          ),
        ),
        isAll: v.pipe(
          v.boolean(),
          v.description('Refreshes all existing data source objects in the spreadsheet.'),
        ),
        references: v.pipe(
          DataSourceObjectReferencesSchema,
          v.description('References to data source objects to refresh.'),
        ),
      }),
    ),
    v.description(
      'Refreshes one or multiple data source objects in the spreadsheet by the specified references. The request requires an additional `bigquery.readonly` OAuth scope. If there are multiple refresh requests referencing the same data source objects in one batch, only the last refresh request is processed, and all those requests will have the same response accordingly.',
    ),
  ),
  v.metadata({ ref: 'RefreshDataSourceRequest' }),
)

export type RefreshDataSourceRequest = v.InferOutput<typeof RefreshDataSourceRequestSchema>

export const RepeatCellRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cell: v.pipe(CellDataSchema, v.description('The data to write.')),
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `cell` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
        range: v.pipe(GridRangeSchema, v.description('The range to repeat the cell in.')),
      }),
    ),
    v.description(
      "Updates all cells in the range to the values in the given Cell object. Only the fields listed in the fields field are updated; others are unchanged. If writing a cell with a formula, the formula's ranges will automatically increment for each field in the range. For example, if writing a cell with formula `=A1` into range B2:C4, B2 would be `=A1`, B3 would be `=A2`, B4 would be `=A3`, C2 would be `=B1`, C3 would be `=B2`, C4 would be `=B3`. To keep the formula's ranges static, use the `$` indicator. For example, use the formula `=$A$1` to prevent both the row and the column from incrementing.",
    ),
  ),
  v.metadata({ ref: 'RepeatCellRequest' }),
)

export type RepeatCellRequest = v.InferOutput<typeof RepeatCellRequestSchema>

export const SetBasicFilterRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ filter: v.pipe(BasicFilterSchema, v.description('The filter to set.')) })),
    v.description('Sets the basic filter associated with a sheet.'),
  ),
  v.metadata({ ref: 'SetBasicFilterRequest' }),
)

export type SetBasicFilterRequest = v.InferOutput<typeof SetBasicFilterRequestSchema>

export const SetDataValidationRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        range: v.pipe(
          GridRangeSchema,
          v.description('The range the data validation rule should apply to.'),
        ),
        rule: v.pipe(
          DataValidationRuleSchema,
          v.description(
            'The data validation rule to set on each cell in the range, or empty to clear the data validation in the range.',
          ),
        ),
      }),
    ),
    v.description(
      'Sets a data validation rule to every cell in the range. To clear validation in a range, call this with no rule specified.',
    ),
  ),
  v.metadata({ ref: 'SetDataValidationRequest' }),
)

export type SetDataValidationRequest = v.InferOutput<typeof SetDataValidationRequestSchema>

export const SortRangeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        range: v.pipe(GridRangeSchema, v.description('The range to sort.')),
        sortSpecs: v.pipe(
          v.array(SortSpecSchema),
          v.description(
            'The sort order per column. Later specifications are used when values are equal in the earlier specifications.',
          ),
        ),
      }),
    ),
    v.description('Sorts data in rows based on a sort order per column.'),
  ),
  v.metadata({ ref: 'SortRangeRequest' }),
)

export type SortRangeRequest = v.InferOutput<typeof SortRangeRequestSchema>

export const TextToColumnsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        delimiter: v.pipe(
          v.string(),
          v.description('The delimiter to use. Used only if delimiterType is CUSTOM.'),
        ),
        delimiterType: v.pipe(
          v.picklist([
            'DELIMITER_TYPE_UNSPECIFIED',
            'COMMA',
            'SEMICOLON',
            'PERIOD',
            'SPACE',
            'CUSTOM',
            'AUTODETECT',
          ]),
          v.description('The delimiter type to use.'),
        ),
        source: v.pipe(
          GridRangeSchema,
          v.description('The source data range. This must span exactly one column.'),
        ),
      }),
    ),
    v.description(
      'Splits a column of text into multiple columns, based on a delimiter in each cell.',
    ),
  ),
  v.metadata({ ref: 'TextToColumnsRequest' }),
)

export type TextToColumnsRequest = v.InferOutput<typeof TextToColumnsRequestSchema>

export const TrimWhitespaceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ range: v.pipe(GridRangeSchema, v.description('The range whose cells to trim.')) }),
    ),
    v.description(
      "Trims the whitespace (such as spaces, tabs, or new lines) in every cell in the specified range. This request removes all whitespace from the start and end of each cell's text, and reduces any subsequence of remaining whitespace characters to a single space. If the resulting trimmed text starts with a '+' or '=' character, the text remains as a string value and isn't interpreted as a formula.",
    ),
  ),
  v.metadata({ ref: 'TrimWhitespaceRequest' }),
)

export type TrimWhitespaceRequest = v.InferOutput<typeof TrimWhitespaceRequestSchema>

export const UnmergeCellsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        range: v.pipe(
          GridRangeSchema,
          v.description(
            'The range within which all cells should be unmerged. If the range spans multiple merges, all will be unmerged. The range must not partially span any merge.',
          ),
        ),
      }),
    ),
    v.description('Unmerges cells in the given range.'),
  ),
  v.metadata({ ref: 'UnmergeCellsRequest' }),
)

export type UnmergeCellsRequest = v.InferOutput<typeof UnmergeCellsRequestSchema>

export const UpdateBandingRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bandedRange: v.pipe(
          BandedRangeSchema,
          v.description('The banded range to update with the new properties.'),
        ),
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `bandedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
      }),
    ),
    v.description('Updates properties of the supplied banded range.'),
  ),
  v.metadata({ ref: 'UpdateBandingRequest' }),
)

export type UpdateBandingRequest = v.InferOutput<typeof UpdateBandingRequestSchema>

export const UpdateBordersRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bottom: v.pipe(
          BorderSchema,
          v.description('The border to put at the bottom of the range.'),
        ),
        innerHorizontal: v.pipe(
          BorderSchema,
          v.description('The horizontal border to put within the range.'),
        ),
        innerVertical: v.pipe(
          BorderSchema,
          v.description('The vertical border to put within the range.'),
        ),
        left: v.pipe(BorderSchema, v.description('The border to put at the left of the range.')),
        range: v.pipe(GridRangeSchema, v.description('The range whose borders should be updated.')),
        right: v.pipe(BorderSchema, v.description('The border to put at the right of the range.')),
        top: v.pipe(BorderSchema, v.description('The border to put at the top of the range.')),
      }),
    ),
    v.description(
      'Updates the borders of a range. If a field is not set in the request, that means the border remains as-is. For example, with two subsequent UpdateBordersRequest: 1. range: A1:A5 `{ top: RED, bottom: WHITE }` 2. range: A1:A5 `{ left: BLUE }` That would result in A1:A5 having a borders of `{ top: RED, bottom: WHITE, left: BLUE }`. If you want to clear a border, explicitly set the style to NONE.',
    ),
  ),
  v.metadata({ ref: 'UpdateBordersRequest' }),
)

export type UpdateBordersRequest = v.InferOutput<typeof UpdateBordersRequestSchema>

export const UpdateCellsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields of CellData that should be updated. At least one field must be specified. The root is the CellData; \'row.values.\' should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
        range: v.pipe(
          GridRangeSchema,
          v.description(
            'The range to write data to. If the data in rows does not cover the entire requested range, the fields matching those set in fields will be cleared.',
          ),
        ),
        rows: v.pipe(v.array(RowDataSchema), v.description('The data to write.')),
        start: v.pipe(
          GridCoordinateSchema,
          v.description(
            'The coordinate to start writing data at. Any number of rows and columns (including a different number of columns per row) may be written.',
          ),
        ),
      }),
    ),
    v.description('Updates all cells in a range with new data.'),
  ),
  v.metadata({ ref: 'UpdateCellsRequest' }),
)

export type UpdateCellsRequest = v.InferOutput<typeof UpdateCellsRequestSchema>

export const UpdateChartSpecRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        chartId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the chart to update.'),
        ),
        spec: v.pipe(ChartSpecSchema, v.description('The specification to apply to the chart.')),
      }),
    ),
    v.description(
      "Updates a chart's specifications. (This does not move or resize a chart. To move or resize a chart, use UpdateEmbeddedObjectPositionRequest.)",
    ),
  ),
  v.metadata({ ref: 'UpdateChartSpecRequest' }),
)

export type UpdateChartSpecRequest = v.InferOutput<typeof UpdateChartSpecRequestSchema>

export const UpdateConditionalFormatRuleRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The zero-based index of the rule that should be replaced or moved.'),
        ),
        newIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The zero-based new index the rule should end up at.'),
        ),
        rule: v.pipe(
          ConditionalFormatRuleSchema,
          v.description('The rule that should replace the rule at the given index.'),
        ),
        sheetId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The sheet of the rule to move. Required if new_index is set, unused otherwise.',
          ),
        ),
      }),
    ),
    v.description(
      'Updates a conditional format rule at the given index, or moves a conditional format rule to another index.',
    ),
  ),
  v.metadata({ ref: 'UpdateConditionalFormatRuleRequest' }),
)

export type UpdateConditionalFormatRuleRequest = v.InferOutput<
  typeof UpdateConditionalFormatRuleRequestSchema
>

export const UpdateDataSourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSource: v.pipe(DataSourceSchema, v.description('The data source to update.')),
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `dataSource` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
      }),
    ),
    v.description(
      'Updates a data source. After the data source is updated successfully, an execution is triggered to refresh the associated DATA_SOURCE sheet to read data from the updated data source. The request requires an additional `bigquery.readonly` OAuth scope.',
    ),
  ),
  v.metadata({ ref: 'UpdateDataSourceRequest' }),
)

export type UpdateDataSourceRequest = v.InferOutput<typeof UpdateDataSourceRequestSchema>

export const UpdateDeveloperMetadataRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataFilters: v.pipe(
          v.array(DataFilterSchema),
          v.description('The filters matching the developer metadata entries to update.'),
        ),
        developerMetadata: v.pipe(
          DeveloperMetadataSchema,
          v.description(
            'The value that all metadata matched by the data filters will be updated to.',
          ),
        ),
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `developerMetadata` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
      }),
    ),
    v.description(
      'A request to update properties of developer metadata. Updates the properties of the developer metadata selected by the filters to the values provided in the DeveloperMetadata resource. Callers must specify the properties they wish to update in the fields parameter, as well as specify at least one DataFilter matching the metadata they wish to update.',
    ),
  ),
  v.metadata({ ref: 'UpdateDeveloperMetadataRequest' }),
)

export type UpdateDeveloperMetadataRequest = v.InferOutput<
  typeof UpdateDeveloperMetadataRequestSchema
>

export const UpdateDimensionGroupRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimensionGroup: v.pipe(
          DimensionGroupSchema,
          v.description(
            'The group whose state should be updated. The range and depth of the group should specify a valid group on the sheet, and all other fields updated.',
          ),
        ),
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `dimensionGroup` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
      }),
    ),
    v.description('Updates the state of the specified group.'),
  ),
  v.metadata({ ref: 'UpdateDimensionGroupRequest' }),
)

export type UpdateDimensionGroupRequest = v.InferOutput<typeof UpdateDimensionGroupRequestSchema>

export const DimensionPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSourceColumnReference: v.pipe(
          DataSourceColumnReferenceSchema,
          v.description('Output only. If set, this is a column in a data source sheet.'),
          v.metadata({ readOnly: true }),
        ),
        developerMetadata: v.pipe(
          v.array(DeveloperMetadataSchema),
          v.description('The developer metadata associated with a single row or column.'),
        ),
        hiddenByFilter: v.pipe(
          v.boolean(),
          v.description('True if this dimension is being filtered. This field is read-only.'),
        ),
        hiddenByUser: v.pipe(
          v.boolean(),
          v.description('True if this dimension is explicitly hidden.'),
        ),
        pixelSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The height (if a row) or width (if a column) of the dimension in pixels.'),
        ),
      }),
    ),
    v.description('Properties about a dimension.'),
  ),
  v.metadata({ ref: 'DimensionProperties' }),
)

export type DimensionProperties = v.InferOutput<typeof DimensionPropertiesSchema>

export const UpdateDimensionPropertiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSourceSheetRange: v.pipe(
          DataSourceSheetDimensionRangeSchema,
          v.description('The columns on a data source sheet to update.'),
        ),
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
        properties: v.pipe(DimensionPropertiesSchema, v.description('Properties to update.')),
        range: v.pipe(DimensionRangeSchema, v.description('The rows or columns to update.')),
      }),
    ),
    v.description('Updates properties of dimensions within the specified range.'),
  ),
  v.metadata({ ref: 'UpdateDimensionPropertiesRequest' }),
)

export type UpdateDimensionPropertiesRequest = v.InferOutput<
  typeof UpdateDimensionPropertiesRequestSchema
>

export const UpdateEmbeddedObjectBorderRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        border: v.pipe(
          EmbeddedObjectBorderSchema,
          v.description('The border that applies to the embedded object.'),
        ),
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `border` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
        objectId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the embedded object to update.'),
        ),
      }),
    ),
    v.description("Updates an embedded object's border property."),
  ),
  v.metadata({ ref: 'UpdateEmbeddedObjectBorderRequest' }),
)

export type UpdateEmbeddedObjectBorderRequest = v.InferOutput<
  typeof UpdateEmbeddedObjectBorderRequestSchema
>

export const UpdateEmbeddedObjectPositionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields of OverlayPosition that should be updated when setting a new position. Used only if newPosition.overlayPosition is set, in which case at least one field must be specified. The root `newPosition.overlayPosition` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
        newPosition: v.pipe(
          EmbeddedObjectPositionSchema,
          v.description(
            'An explicit position to move the embedded object to. If newPosition.sheetId is set, a new sheet with that ID will be created. If newPosition.newSheet is set to true, a new sheet will be created with an ID that will be chosen for you.',
          ),
        ),
        objectId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the object to moved.'),
        ),
      }),
    ),
    v.description(
      "Update an embedded object's position (such as a moving or resizing a chart or image).",
    ),
  ),
  v.metadata({ ref: 'UpdateEmbeddedObjectPositionRequest' }),
)

export type UpdateEmbeddedObjectPositionRequest = v.InferOutput<
  typeof UpdateEmbeddedObjectPositionRequestSchema
>

export const UpdateFilterViewRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `filter` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
        filter: v.pipe(FilterViewSchema, v.description('The new properties of the filter view.')),
      }),
    ),
    v.description('Updates properties of the filter view.'),
  ),
  v.metadata({ ref: 'UpdateFilterViewRequest' }),
)

export type UpdateFilterViewRequest = v.InferOutput<typeof UpdateFilterViewRequestSchema>

export const UpdateNamedRangeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `namedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
        namedRange: v.pipe(
          NamedRangeSchema,
          v.description('The named range to update with the new properties.'),
        ),
      }),
    ),
    v.description('Updates properties of the named range with the specified namedRangeId.'),
  ),
  v.metadata({ ref: 'UpdateNamedRangeRequest' }),
)

export type UpdateNamedRangeRequest = v.InferOutput<typeof UpdateNamedRangeRequestSchema>

export const UpdateProtectedRangeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `protectedRange` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
        protectedRange: v.pipe(
          ProtectedRangeSchema,
          v.description('The protected range to update with the new properties.'),
        ),
      }),
    ),
    v.description('Updates an existing protected range with the specified protectedRangeId.'),
  ),
  v.metadata({ ref: 'UpdateProtectedRangeRequest' }),
)

export type UpdateProtectedRangeRequest = v.InferOutput<typeof UpdateProtectedRangeRequestSchema>

export const UpdateSheetPropertiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `properties` is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
        properties: v.pipe(SheetPropertiesSchema, v.description('The properties to update.')),
      }),
    ),
    v.description('Updates properties of the sheet with the specified sheetId.'),
  ),
  v.metadata({ ref: 'UpdateSheetPropertiesRequest' }),
)

export type UpdateSheetPropertiesRequest = v.InferOutput<typeof UpdateSheetPropertiesRequestSchema>

export const UpdateSlicerSpecRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root `SlicerSpec` is implied and should not be specified. A single "*"` can be used as short-hand for listing every field.',
          ),
        ),
        slicerId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The id of the slicer to update.'),
        ),
        spec: v.pipe(SlicerSpecSchema, v.description('The specification to apply to the slicer.')),
      }),
    ),
    v.description(
      "Updates a slicer's specifications. (This does not move or resize a slicer. To move or resize a slicer use UpdateEmbeddedObjectPositionRequest.",
    ),
  ),
  v.metadata({ ref: 'UpdateSlicerSpecRequest' }),
)

export type UpdateSlicerSpecRequest = v.InferOutput<typeof UpdateSlicerSpecRequestSchema>

export const IterativeCalculationSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        convergenceThreshold: v.pipe(
          v.number(),
          v.description(
            'When iterative calculation is enabled and successive results differ by less than this threshold value, the calculation rounds stop.',
          ),
        ),
        maxIterations: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'When iterative calculation is enabled, the maximum number of calculation rounds to perform.',
          ),
        ),
      }),
    ),
    v.description(
      'Settings to control how circular dependencies are resolved with iterative calculation.',
    ),
  ),
  v.metadata({ ref: 'IterativeCalculationSettings' }),
)

export type IterativeCalculationSettings = v.InferOutput<typeof IterativeCalculationSettingsSchema>

export const ThemeColorPairSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(
          ColorStyleSchema,
          v.description('The concrete color corresponding to the theme color type.'),
        ),
        colorType: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of the spreadsheet theme color.'),
        ),
      }),
    ),
    v.description(
      'A pair mapping a spreadsheet theme color type to the concrete color it represents.',
    ),
  ),
  v.metadata({ ref: 'ThemeColorPair' }),
)

export type ThemeColorPair = v.InferOutput<typeof ThemeColorPairSchema>

export const SpreadsheetThemeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        primaryFontFamily: v.pipe(v.string(), v.description('Name of the primary font family.')),
        themeColors: v.pipe(
          v.array(ThemeColorPairSchema),
          v.description(
            'The spreadsheet theme color pairs. To update you must provide all theme color pairs.',
          ),
        ),
      }),
    ),
    v.description('Represents spreadsheet theme'),
  ),
  v.metadata({ ref: 'SpreadsheetTheme' }),
)

export type SpreadsheetTheme = v.InferOutput<typeof SpreadsheetThemeSchema>

export const SpreadsheetPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        autoRecalc: v.pipe(
          v.picklist(['RECALCULATION_INTERVAL_UNSPECIFIED', 'ON_CHANGE', 'MINUTE', 'HOUR']),
          v.description('The amount of time to wait before volatile functions are recalculated.'),
        ),
        defaultFormat: v.pipe(
          CellFormatSchema,
          v.description(
            "The default format of all cells in the spreadsheet. CellData.effectiveFormat will not be set if the cell's format is equal to this default format. This field is read-only.",
          ),
        ),
        iterativeCalculationSettings: v.pipe(
          IterativeCalculationSettingsSchema,
          v.description(
            'Determines whether and how circular references are resolved with iterative calculation. Absence of this field means that circular references result in calculation errors.',
          ),
        ),
        locale: v.pipe(
          v.string(),
          v.description(
            'The locale of the spreadsheet in one of the following formats: * an ISO 639-1 language code such as `en` * an ISO 639-2 language code such as `fil`, if no 639-1 code exists * a combination of the ISO language code and country code, such as `en_US` Note: when updating this field, not all locales/languages are supported.',
          ),
        ),
        spreadsheetTheme: v.pipe(
          SpreadsheetThemeSchema,
          v.description('Theme applied to the spreadsheet.'),
        ),
        timeZone: v.pipe(
          v.string(),
          v.description(
            "The time zone of the spreadsheet, in CLDR format such as `America/New_York`. If the time zone isn't recognized, this may be a custom time zone such as `GMT-07:00`.",
          ),
        ),
        title: v.pipe(v.string(), v.description('The title of the spreadsheet.')),
      }),
    ),
    v.description('Properties of a spreadsheet.'),
  ),
  v.metadata({ ref: 'SpreadsheetProperties' }),
)

export type SpreadsheetProperties = v.InferOutput<typeof SpreadsheetPropertiesSchema>

export const UpdateSpreadsheetPropertiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.string(),
          v.description(
            'The fields that should be updated. At least one field must be specified. The root \'properties\' is implied and should not be specified. A single `"*"` can be used as short-hand for listing every field.',
          ),
        ),
        properties: v.pipe(SpreadsheetPropertiesSchema, v.description('The properties to update.')),
      }),
    ),
    v.description('Updates properties of a spreadsheet.'),
  ),
  v.metadata({ ref: 'UpdateSpreadsheetPropertiesRequest' }),
)

export type UpdateSpreadsheetPropertiesRequest = v.InferOutput<
  typeof UpdateSpreadsheetPropertiesRequestSchema
>

export const RequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addBanding: v.pipe(AddBandingRequestSchema, v.description('Adds a new banded range')),
        addChart: v.pipe(AddChartRequestSchema, v.description('Adds a chart.')),
        addConditionalFormatRule: v.pipe(
          AddConditionalFormatRuleRequestSchema,
          v.description('Adds a new conditional format rule.'),
        ),
        addDataSource: v.pipe(AddDataSourceRequestSchema, v.description('Adds a data source.')),
        addDimensionGroup: v.pipe(
          AddDimensionGroupRequestSchema,
          v.description('Creates a group over the specified range.'),
        ),
        addFilterView: v.pipe(AddFilterViewRequestSchema, v.description('Adds a filter view.')),
        addNamedRange: v.pipe(AddNamedRangeRequestSchema, v.description('Adds a named range.')),
        addProtectedRange: v.pipe(
          AddProtectedRangeRequestSchema,
          v.description('Adds a protected range.'),
        ),
        addSheet: v.pipe(AddSheetRequestSchema, v.description('Adds a sheet.')),
        addSlicer: v.pipe(AddSlicerRequestSchema, v.description('Adds a slicer.')),
        appendCells: v.pipe(
          AppendCellsRequestSchema,
          v.description('Appends cells after the last row with data in a sheet.'),
        ),
        appendDimension: v.pipe(
          AppendDimensionRequestSchema,
          v.description('Appends dimensions to the end of a sheet.'),
        ),
        autoFill: v.pipe(
          AutoFillRequestSchema,
          v.description('Automatically fills in more data based on existing data.'),
        ),
        autoResizeDimensions: v.pipe(
          AutoResizeDimensionsRequestSchema,
          v.description(
            'Automatically resizes one or more dimensions based on the contents of the cells in that dimension.',
          ),
        ),
        clearBasicFilter: v.pipe(
          ClearBasicFilterRequestSchema,
          v.description('Clears the basic filter on a sheet.'),
        ),
        copyPaste: v.pipe(
          CopyPasteRequestSchema,
          v.description('Copies data from one area and pastes it to another.'),
        ),
        createDeveloperMetadata: v.pipe(
          CreateDeveloperMetadataRequestSchema,
          v.description('Creates new developer metadata'),
        ),
        cutPaste: v.pipe(
          CutPasteRequestSchema,
          v.description('Cuts data from one area and pastes it to another.'),
        ),
        deleteBanding: v.pipe(DeleteBandingRequestSchema, v.description('Removes a banded range')),
        deleteConditionalFormatRule: v.pipe(
          DeleteConditionalFormatRuleRequestSchema,
          v.description('Deletes an existing conditional format rule.'),
        ),
        deleteDataSource: v.pipe(
          DeleteDataSourceRequestSchema,
          v.description('Deletes a data source.'),
        ),
        deleteDeveloperMetadata: v.pipe(
          DeleteDeveloperMetadataRequestSchema,
          v.description('Deletes developer metadata'),
        ),
        deleteDimension: v.pipe(
          DeleteDimensionRequestSchema,
          v.description('Deletes rows or columns in a sheet.'),
        ),
        deleteDimensionGroup: v.pipe(
          DeleteDimensionGroupRequestSchema,
          v.description('Deletes a group over the specified range.'),
        ),
        deleteDuplicates: v.pipe(
          DeleteDuplicatesRequestSchema,
          v.description(
            'Removes rows containing duplicate values in specified columns of a cell range.',
          ),
        ),
        deleteEmbeddedObject: v.pipe(
          DeleteEmbeddedObjectRequestSchema,
          v.description('Deletes an embedded object (e.g, chart, image) in a sheet.'),
        ),
        deleteFilterView: v.pipe(
          DeleteFilterViewRequestSchema,
          v.description('Deletes a filter view from a sheet.'),
        ),
        deleteNamedRange: v.pipe(
          DeleteNamedRangeRequestSchema,
          v.description('Deletes a named range.'),
        ),
        deleteProtectedRange: v.pipe(
          DeleteProtectedRangeRequestSchema,
          v.description('Deletes a protected range.'),
        ),
        deleteRange: v.pipe(
          DeleteRangeRequestSchema,
          v.description('Deletes a range of cells from a sheet, shifting the remaining cells.'),
        ),
        deleteSheet: v.pipe(DeleteSheetRequestSchema, v.description('Deletes a sheet.')),
        duplicateFilterView: v.pipe(
          DuplicateFilterViewRequestSchema,
          v.description('Duplicates a filter view.'),
        ),
        duplicateSheet: v.pipe(DuplicateSheetRequestSchema, v.description('Duplicates a sheet.')),
        findReplace: v.pipe(
          FindReplaceRequestSchema,
          v.description('Finds and replaces occurrences of some text with other text.'),
        ),
        insertDimension: v.pipe(
          InsertDimensionRequestSchema,
          v.description('Inserts new rows or columns in a sheet.'),
        ),
        insertRange: v.pipe(
          InsertRangeRequestSchema,
          v.description('Inserts new cells in a sheet, shifting the existing cells.'),
        ),
        mergeCells: v.pipe(MergeCellsRequestSchema, v.description('Merges cells together.')),
        moveDimension: v.pipe(
          MoveDimensionRequestSchema,
          v.description('Moves rows or columns to another location in a sheet.'),
        ),
        pasteData: v.pipe(
          PasteDataRequestSchema,
          v.description('Pastes data (HTML or delimited) into a sheet.'),
        ),
        randomizeRange: v.pipe(
          RandomizeRangeRequestSchema,
          v.description('Randomizes the order of the rows in a range.'),
        ),
        refreshDataSource: v.pipe(
          RefreshDataSourceRequestSchema,
          v.description('Refreshes one or multiple data sources and associated dbobjects.'),
        ),
        repeatCell: v.pipe(
          RepeatCellRequestSchema,
          v.description('Repeats a single cell across a range.'),
        ),
        setBasicFilter: v.pipe(
          SetBasicFilterRequestSchema,
          v.description('Sets the basic filter on a sheet.'),
        ),
        setDataValidation: v.pipe(
          SetDataValidationRequestSchema,
          v.description('Sets data validation for one or more cells.'),
        ),
        sortRange: v.pipe(SortRangeRequestSchema, v.description('Sorts data in a range.')),
        textToColumns: v.pipe(
          TextToColumnsRequestSchema,
          v.description('Converts a column of text into many columns of text.'),
        ),
        trimWhitespace: v.pipe(
          TrimWhitespaceRequestSchema,
          v.description('Trims cells of whitespace (such as spaces, tabs, or new lines).'),
        ),
        unmergeCells: v.pipe(UnmergeCellsRequestSchema, v.description('Unmerges merged cells.')),
        updateBanding: v.pipe(UpdateBandingRequestSchema, v.description('Updates a banded range')),
        updateBorders: v.pipe(
          UpdateBordersRequestSchema,
          v.description('Updates the borders in a range of cells.'),
        ),
        updateCells: v.pipe(UpdateCellsRequestSchema, v.description('Updates many cells at once.')),
        updateChartSpec: v.pipe(
          UpdateChartSpecRequestSchema,
          v.description("Updates a chart's specifications."),
        ),
        updateConditionalFormatRule: v.pipe(
          UpdateConditionalFormatRuleRequestSchema,
          v.description('Updates an existing conditional format rule.'),
        ),
        updateDataSource: v.pipe(
          UpdateDataSourceRequestSchema,
          v.description('Updates a data source.'),
        ),
        updateDeveloperMetadata: v.pipe(
          UpdateDeveloperMetadataRequestSchema,
          v.description('Updates an existing developer metadata entry'),
        ),
        updateDimensionGroup: v.pipe(
          UpdateDimensionGroupRequestSchema,
          v.description('Updates the state of the specified group.'),
        ),
        updateDimensionProperties: v.pipe(
          UpdateDimensionPropertiesRequestSchema,
          v.description("Updates dimensions' properties."),
        ),
        updateEmbeddedObjectBorder: v.pipe(
          UpdateEmbeddedObjectBorderRequestSchema,
          v.description("Updates an embedded object's border."),
        ),
        updateEmbeddedObjectPosition: v.pipe(
          UpdateEmbeddedObjectPositionRequestSchema,
          v.description("Updates an embedded object's (e.g. chart, image) position."),
        ),
        updateFilterView: v.pipe(
          UpdateFilterViewRequestSchema,
          v.description('Updates the properties of a filter view.'),
        ),
        updateNamedRange: v.pipe(
          UpdateNamedRangeRequestSchema,
          v.description('Updates a named range.'),
        ),
        updateProtectedRange: v.pipe(
          UpdateProtectedRangeRequestSchema,
          v.description('Updates a protected range.'),
        ),
        updateSheetProperties: v.pipe(
          UpdateSheetPropertiesRequestSchema,
          v.description("Updates a sheet's properties."),
        ),
        updateSlicerSpec: v.pipe(
          UpdateSlicerSpecRequestSchema,
          v.description("Updates a slicer's specifications."),
        ),
        updateSpreadsheetProperties: v.pipe(
          UpdateSpreadsheetPropertiesRequestSchema,
          v.description("Updates the spreadsheet's properties."),
        ),
      }),
    ),
    v.description('A single kind of update to apply to a spreadsheet.'),
  ),
  v.metadata({ ref: 'Request' }),
)

export type Request = v.InferOutput<typeof RequestSchema>

export const BatchUpdateSpreadsheetRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        includeSpreadsheetInResponse: v.pipe(
          v.boolean(),
          v.description(
            'Determines if the update response should include the spreadsheet resource.',
          ),
        ),
        requests: v.pipe(
          v.array(RequestSchema),
          v.description(
            'A list of updates to apply to the spreadsheet. Requests will be applied in the order they are specified. If any request is not valid, no requests will be applied.',
          ),
        ),
        responseIncludeGridData: v.pipe(
          v.boolean(),
          v.description(
            "True if grid data should be returned. Meaningful only if include_spreadsheet_in_response is 'true'. This parameter is ignored if a field mask was set in the request.",
          ),
        ),
        responseRanges: v.pipe(
          v.array(v.string()),
          v.description(
            "Limits the ranges included in the response spreadsheet. Meaningful only if include_spreadsheet_in_response is 'true'.",
          ),
        ),
      }),
    ),
    v.description('The request for updating any aspect of a spreadsheet.'),
  ),
  v.metadata({ ref: 'BatchUpdateSpreadsheetRequest' }),
)

export type BatchUpdateSpreadsheetRequest = v.InferOutput<
  typeof BatchUpdateSpreadsheetRequestSchema
>

export const CreateDeveloperMetadataResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        developerMetadata: v.pipe(
          DeveloperMetadataSchema,
          v.description('The developer metadata that was created.'),
        ),
      }),
    ),
    v.description('The response from creating developer metadata.'),
  ),
  v.metadata({ ref: 'CreateDeveloperMetadataResponse' }),
)

export type CreateDeveloperMetadataResponse = v.InferOutput<
  typeof CreateDeveloperMetadataResponseSchema
>

export const DeleteConditionalFormatRuleResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rule: v.pipe(ConditionalFormatRuleSchema, v.description('The rule that was deleted.')),
      }),
    ),
    v.description('The result of deleting a conditional format rule.'),
  ),
  v.metadata({ ref: 'DeleteConditionalFormatRuleResponse' }),
)

export type DeleteConditionalFormatRuleResponse = v.InferOutput<
  typeof DeleteConditionalFormatRuleResponseSchema
>

export const DeleteDeveloperMetadataResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deletedDeveloperMetadata: v.pipe(
          v.array(DeveloperMetadataSchema),
          v.description('The metadata that was deleted.'),
        ),
      }),
    ),
    v.description('The response from deleting developer metadata.'),
  ),
  v.metadata({ ref: 'DeleteDeveloperMetadataResponse' }),
)

export type DeleteDeveloperMetadataResponse = v.InferOutput<
  typeof DeleteDeveloperMetadataResponseSchema
>

export const DeleteDimensionGroupResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimensionGroups: v.pipe(
          v.array(DimensionGroupSchema),
          v.description('All groups of a dimension after deleting a group from that dimension.'),
        ),
      }),
    ),
    v.description('The result of deleting a group.'),
  ),
  v.metadata({ ref: 'DeleteDimensionGroupResponse' }),
)

export type DeleteDimensionGroupResponse = v.InferOutput<typeof DeleteDimensionGroupResponseSchema>

export const DeleteDuplicatesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        duplicatesRemovedCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of duplicate rows removed.'),
        ),
      }),
    ),
    v.description('The result of removing duplicates in a range.'),
  ),
  v.metadata({ ref: 'DeleteDuplicatesResponse' }),
)

export type DeleteDuplicatesResponse = v.InferOutput<typeof DeleteDuplicatesResponseSchema>

export const DuplicateFilterViewResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ filter: v.pipe(FilterViewSchema, v.description('The newly created filter.')) }),
    ),
    v.description('The result of a filter view being duplicated.'),
  ),
  v.metadata({ ref: 'DuplicateFilterViewResponse' }),
)

export type DuplicateFilterViewResponse = v.InferOutput<typeof DuplicateFilterViewResponseSchema>

export const DuplicateSheetResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        properties: v.pipe(
          SheetPropertiesSchema,
          v.description('The properties of the duplicate sheet.'),
        ),
      }),
    ),
    v.description('The result of duplicating a sheet.'),
  ),
  v.metadata({ ref: 'DuplicateSheetResponse' }),
)

export type DuplicateSheetResponse = v.InferOutput<typeof DuplicateSheetResponseSchema>

export const FindReplaceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        formulasChanged: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of formula cells changed.'),
        ),
        occurrencesChanged: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of occurrences (possibly multiple within a cell) changed. For example, if replacing `"e"` with `"o"` in `"Google Sheets"`, this would be `"3"` because `"Google Sheets"` -> `"Googlo Shoots"`.',
          ),
        ),
        rowsChanged: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of rows changed.'),
        ),
        sheetsChanged: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of sheets changed.'),
        ),
        valuesChanged: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of non-formula cells changed.'),
        ),
      }),
    ),
    v.description('The result of the find/replace.'),
  ),
  v.metadata({ ref: 'FindReplaceResponse' }),
)

export type FindReplaceResponse = v.InferOutput<typeof FindReplaceResponseSchema>

export const RefreshDataSourceObjectExecutionStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataExecutionStatus: v.pipe(
          DataExecutionStatusSchema,
          v.description('The data execution status.'),
        ),
        reference: v.pipe(
          DataSourceObjectReferenceSchema,
          v.description('Reference to a data source object being refreshed.'),
        ),
      }),
    ),
    v.description('The execution status of refreshing one data source object.'),
  ),
  v.metadata({ ref: 'RefreshDataSourceObjectExecutionStatus' }),
)

export type RefreshDataSourceObjectExecutionStatus = v.InferOutput<
  typeof RefreshDataSourceObjectExecutionStatusSchema
>

export const RefreshDataSourceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        statuses: v.pipe(
          v.array(RefreshDataSourceObjectExecutionStatusSchema),
          v.description(
            'All the refresh status for the data source object references specified in the request. If is_all is specified, the field contains only those in failure status.',
          ),
        ),
      }),
    ),
    v.description('The response from refreshing one or multiple data source objects.'),
  ),
  v.metadata({ ref: 'RefreshDataSourceResponse' }),
)

export type RefreshDataSourceResponse = v.InferOutput<typeof RefreshDataSourceResponseSchema>

export const TrimWhitespaceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cellsChangedCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of cells that were trimmed of whitespace.'),
        ),
      }),
    ),
    v.description('The result of trimming whitespace in cells.'),
  ),
  v.metadata({ ref: 'TrimWhitespaceResponse' }),
)

export type TrimWhitespaceResponse = v.InferOutput<typeof TrimWhitespaceResponseSchema>

export const UpdateConditionalFormatRuleResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        newIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The index of the new rule.'),
        ),
        newRule: v.pipe(
          ConditionalFormatRuleSchema,
          v.description(
            'The new rule that replaced the old rule (if replacing), or the rule that was moved (if moved)',
          ),
        ),
        oldIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The old index of the rule. Not set if a rule was replaced (because it is the same as new_index).',
          ),
        ),
        oldRule: v.pipe(
          ConditionalFormatRuleSchema,
          v.description(
            'The old (deleted) rule. Not set if a rule was moved (because it is the same as new_rule).',
          ),
        ),
      }),
    ),
    v.description('The result of updating a conditional format rule.'),
  ),
  v.metadata({ ref: 'UpdateConditionalFormatRuleResponse' }),
)

export type UpdateConditionalFormatRuleResponse = v.InferOutput<
  typeof UpdateConditionalFormatRuleResponseSchema
>

export const UpdateDataSourceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataExecutionStatus: v.pipe(
          DataExecutionStatusSchema,
          v.description('The data execution status.'),
        ),
        dataSource: v.pipe(DataSourceSchema, v.description('The updated data source.')),
      }),
    ),
    v.description('The response from updating data source.'),
  ),
  v.metadata({ ref: 'UpdateDataSourceResponse' }),
)

export type UpdateDataSourceResponse = v.InferOutput<typeof UpdateDataSourceResponseSchema>

export const UpdateDeveloperMetadataResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        developerMetadata: v.pipe(
          v.array(DeveloperMetadataSchema),
          v.description('The updated developer metadata.'),
        ),
      }),
    ),
    v.description('The response from updating developer metadata.'),
  ),
  v.metadata({ ref: 'UpdateDeveloperMetadataResponse' }),
)

export type UpdateDeveloperMetadataResponse = v.InferOutput<
  typeof UpdateDeveloperMetadataResponseSchema
>

export const UpdateEmbeddedObjectPositionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        position: v.pipe(
          EmbeddedObjectPositionSchema,
          v.description('The new position of the embedded object.'),
        ),
      }),
    ),
    v.description("The result of updating an embedded object's position."),
  ),
  v.metadata({ ref: 'UpdateEmbeddedObjectPositionResponse' }),
)

export type UpdateEmbeddedObjectPositionResponse = v.InferOutput<
  typeof UpdateEmbeddedObjectPositionResponseSchema
>

export const ResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addBanding: v.pipe(
          AddBandingResponseSchema,
          v.description('A reply from adding a banded range.'),
        ),
        addChart: v.pipe(AddChartResponseSchema, v.description('A reply from adding a chart.')),
        addDataSource: v.pipe(
          AddDataSourceResponseSchema,
          v.description('A reply from adding a data source.'),
        ),
        addDimensionGroup: v.pipe(
          AddDimensionGroupResponseSchema,
          v.description('A reply from adding a dimension group.'),
        ),
        addFilterView: v.pipe(
          AddFilterViewResponseSchema,
          v.description('A reply from adding a filter view.'),
        ),
        addNamedRange: v.pipe(
          AddNamedRangeResponseSchema,
          v.description('A reply from adding a named range.'),
        ),
        addProtectedRange: v.pipe(
          AddProtectedRangeResponseSchema,
          v.description('A reply from adding a protected range.'),
        ),
        addSheet: v.pipe(AddSheetResponseSchema, v.description('A reply from adding a sheet.')),
        addSlicer: v.pipe(AddSlicerResponseSchema, v.description('A reply from adding a slicer.')),
        createDeveloperMetadata: v.pipe(
          CreateDeveloperMetadataResponseSchema,
          v.description('A reply from creating a developer metadata entry.'),
        ),
        deleteConditionalFormatRule: v.pipe(
          DeleteConditionalFormatRuleResponseSchema,
          v.description('A reply from deleting a conditional format rule.'),
        ),
        deleteDeveloperMetadata: v.pipe(
          DeleteDeveloperMetadataResponseSchema,
          v.description('A reply from deleting a developer metadata entry.'),
        ),
        deleteDimensionGroup: v.pipe(
          DeleteDimensionGroupResponseSchema,
          v.description('A reply from deleting a dimension group.'),
        ),
        deleteDuplicates: v.pipe(
          DeleteDuplicatesResponseSchema,
          v.description('A reply from removing rows containing duplicate values.'),
        ),
        duplicateFilterView: v.pipe(
          DuplicateFilterViewResponseSchema,
          v.description('A reply from duplicating a filter view.'),
        ),
        duplicateSheet: v.pipe(
          DuplicateSheetResponseSchema,
          v.description('A reply from duplicating a sheet.'),
        ),
        findReplace: v.pipe(
          FindReplaceResponseSchema,
          v.description('A reply from doing a find/replace.'),
        ),
        refreshDataSource: v.pipe(
          RefreshDataSourceResponseSchema,
          v.description('A reply from refreshing data source objects.'),
        ),
        trimWhitespace: v.pipe(
          TrimWhitespaceResponseSchema,
          v.description('A reply from trimming whitespace.'),
        ),
        updateConditionalFormatRule: v.pipe(
          UpdateConditionalFormatRuleResponseSchema,
          v.description('A reply from updating a conditional format rule.'),
        ),
        updateDataSource: v.pipe(
          UpdateDataSourceResponseSchema,
          v.description('A reply from updating a data source.'),
        ),
        updateDeveloperMetadata: v.pipe(
          UpdateDeveloperMetadataResponseSchema,
          v.description('A reply from updating a developer metadata entry.'),
        ),
        updateEmbeddedObjectPosition: v.pipe(
          UpdateEmbeddedObjectPositionResponseSchema,
          v.description("A reply from updating an embedded object's position."),
        ),
      }),
    ),
    v.description('A single response from an update.'),
  ),
  v.metadata({ ref: 'Response' }),
)

export type Response = v.InferOutput<typeof ResponseSchema>

export const TimeOfDaySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hours: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
          ),
        ),
        minutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Minutes of hour of day. Must be from 0 to 59.'),
        ),
        nanos: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.'),
        ),
        seconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
    ),
  ),
  v.metadata({ ref: 'TimeOfDay' }),
)

export type TimeOfDay = v.InferOutput<typeof TimeOfDaySchema>

export const DataSourceRefreshDailyScheduleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        startTime: v.pipe(
          TimeOfDaySchema,
          v.description(
            'The start time of a time interval in which a data source refresh is scheduled. Only `hours` part is used. The time interval size defaults to that in the Sheets editor.',
          ),
        ),
      }),
    ),
    v.description('A schedule for data to refresh every day in a given time interval.'),
  ),
  v.metadata({ ref: 'DataSourceRefreshDailySchedule' }),
)

export type DataSourceRefreshDailySchedule = v.InferOutput<
  typeof DataSourceRefreshDailyScheduleSchema
>

export const DataSourceRefreshMonthlyScheduleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        daysOfMonth: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'Days of the month to refresh. Only 1-28 are supported, mapping to the 1st to the 28th day. At least one day must be specified.',
          ),
        ),
        startTime: v.pipe(
          TimeOfDaySchema,
          v.description(
            'The start time of a time interval in which a data source refresh is scheduled. Only `hours` part is used. The time interval size defaults to that in the Sheets editor.',
          ),
        ),
      }),
    ),
    v.description(
      'A monthly schedule for data to refresh on specific days in the month in a given time interval.',
    ),
  ),
  v.metadata({ ref: 'DataSourceRefreshMonthlySchedule' }),
)

export type DataSourceRefreshMonthlySchedule = v.InferOutput<
  typeof DataSourceRefreshMonthlyScheduleSchema
>

export const IntervalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTime: v.pipe(
          v.string(),
          v.description(
            'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
          ),
        ),
        startTime: v.pipe(
          v.string(),
          v.description(
            'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
    ),
  ),
  v.metadata({ ref: 'Interval' }),
)

export type Interval = v.InferOutput<typeof IntervalSchema>

export const DataSourceRefreshWeeklyScheduleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        daysOfWeek: v.pipe(
          v.array(
            v.picklist([
              'DAY_OF_WEEK_UNSPECIFIED',
              'MONDAY',
              'TUESDAY',
              'WEDNESDAY',
              'THURSDAY',
              'FRIDAY',
              'SATURDAY',
              'SUNDAY',
            ]),
          ),
          v.description('Days of the week to refresh. At least one day must be specified.'),
        ),
        startTime: v.pipe(
          TimeOfDaySchema,
          v.description(
            'The start time of a time interval in which a data source refresh is scheduled. Only `hours` part is used. The time interval size defaults to that in the Sheets editor.',
          ),
        ),
      }),
    ),
    v.description(
      'A weekly schedule for data to refresh on specific days in a given time interval.',
    ),
  ),
  v.metadata({ ref: 'DataSourceRefreshWeeklySchedule' }),
)

export type DataSourceRefreshWeeklySchedule = v.InferOutput<
  typeof DataSourceRefreshWeeklyScheduleSchema
>

export const DataSourceRefreshScheduleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dailySchedule: v.pipe(
          DataSourceRefreshDailyScheduleSchema,
          v.description('Daily refresh schedule.'),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description('True if the refresh schedule is enabled, or false otherwise.'),
        ),
        monthlySchedule: v.pipe(
          DataSourceRefreshMonthlyScheduleSchema,
          v.description('Monthly refresh schedule.'),
        ),
        nextRun: v.pipe(
          IntervalSchema,
          v.description('Output only. The time interval of the next run.'),
          v.metadata({ readOnly: true }),
        ),
        refreshScope: v.pipe(
          v.picklist(['DATA_SOURCE_REFRESH_SCOPE_UNSPECIFIED', 'ALL_DATA_SOURCES']),
          v.description('The scope of the refresh. Must be ALL_DATA_SOURCES.'),
        ),
        weeklySchedule: v.pipe(
          DataSourceRefreshWeeklyScheduleSchema,
          v.description('Weekly refresh schedule.'),
        ),
      }),
    ),
    v.description(
      'Schedule for refreshing the data source. Data sources in the spreadsheet are refreshed within a time interval. You can specify the start time by clicking the Scheduled Refresh button in the Sheets editor, but the interval is fixed at 4 hours. For example, if you specify a start time of 8 AM , the refresh will take place between 8 AM and 12 PM every day.',
    ),
  ),
  v.metadata({ ref: 'DataSourceRefreshSchedule' }),
)

export type DataSourceRefreshSchedule = v.InferOutput<typeof DataSourceRefreshScheduleSchema>

export const GridDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnMetadata: v.pipe(
          v.array(DimensionPropertiesSchema),
          v.description(
            'Metadata about the requested columns in the grid, starting with the column in start_column.',
          ),
        ),
        rowData: v.pipe(
          v.array(RowDataSchema),
          v.description(
            'The data in the grid, one entry per row, starting with the row in startRow. The values in RowData will correspond to columns starting at start_column.',
          ),
        ),
        rowMetadata: v.pipe(
          v.array(DimensionPropertiesSchema),
          v.description(
            'Metadata about the requested rows in the grid, starting with the row in start_row.',
          ),
        ),
        startColumn: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The first column this GridData refers to, zero-based.'),
        ),
        startRow: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The first row this GridData refers to, zero-based.'),
        ),
      }),
    ),
    v.description('Data in the grid, as well as metadata about the dimensions.'),
  ),
  v.metadata({ ref: 'GridData' }),
)

export type GridData = v.InferOutput<typeof GridDataSchema>

export const SheetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bandedRanges: v.pipe(
          v.array(BandedRangeSchema),
          v.description('The banded (alternating colors) ranges on this sheet.'),
        ),
        basicFilter: v.pipe(BasicFilterSchema, v.description('The filter on this sheet, if any.')),
        charts: v.pipe(
          v.array(EmbeddedChartSchema),
          v.description('The specifications of every chart on this sheet.'),
        ),
        columnGroups: v.pipe(
          v.array(DimensionGroupSchema),
          v.description(
            'All column groups on this sheet, ordered by increasing range start index, then by group depth.',
          ),
        ),
        conditionalFormats: v.pipe(
          v.array(ConditionalFormatRuleSchema),
          v.description('The conditional format rules in this sheet.'),
        ),
        data: v.pipe(
          v.array(GridDataSchema),
          v.description(
            'Data in the grid, if this is a grid sheet. The number of GridData objects returned is dependent on the number of ranges requested on this sheet. For example, if this is representing `Sheet1`, and the spreadsheet was requested with ranges `Sheet1!A1:C10` and `Sheet1!D15:E20`, then the first GridData will have a startRow/startColumn of `0`, while the second one will have `startRow 14` (zero-based row 15), and `startColumn 3` (zero-based column D). For a DATA_SOURCE sheet, you can not request a specific range, the GridData contains all the values.',
          ),
        ),
        developerMetadata: v.pipe(
          v.array(DeveloperMetadataSchema),
          v.description('The developer metadata associated with a sheet.'),
        ),
        filterViews: v.pipe(
          v.array(FilterViewSchema),
          v.description('The filter views in this sheet.'),
        ),
        merges: v.pipe(
          v.array(GridRangeSchema),
          v.description('The ranges that are merged together.'),
        ),
        properties: v.pipe(SheetPropertiesSchema, v.description('The properties of the sheet.')),
        protectedRanges: v.pipe(
          v.array(ProtectedRangeSchema),
          v.description('The protected ranges in this sheet.'),
        ),
        rowGroups: v.pipe(
          v.array(DimensionGroupSchema),
          v.description(
            'All row groups on this sheet, ordered by increasing range start index, then by group depth.',
          ),
        ),
        slicers: v.pipe(v.array(SlicerSchema), v.description('The slicers on this sheet.')),
      }),
    ),
    v.description('A sheet in a spreadsheet.'),
  ),
  v.metadata({ ref: 'Sheet' }),
)

export type Sheet = v.InferOutput<typeof SheetSchema>

export const SpreadsheetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSourceSchedules: v.pipe(
          v.array(DataSourceRefreshScheduleSchema),
          v.description('Output only. A list of data source refresh schedules.'),
          v.metadata({ readOnly: true }),
        ),
        dataSources: v.pipe(
          v.array(DataSourceSchema),
          v.description('A list of external data sources connected with the spreadsheet.'),
        ),
        developerMetadata: v.pipe(
          v.array(DeveloperMetadataSchema),
          v.description('The developer metadata associated with a spreadsheet.'),
        ),
        namedRanges: v.pipe(
          v.array(NamedRangeSchema),
          v.description('The named ranges defined in a spreadsheet.'),
        ),
        properties: v.pipe(
          SpreadsheetPropertiesSchema,
          v.description('Overall properties of a spreadsheet.'),
        ),
        sheets: v.pipe(
          v.array(SheetSchema),
          v.description('The sheets that are part of a spreadsheet.'),
        ),
        spreadsheetId: v.pipe(
          v.string(),
          v.description('The ID of the spreadsheet. This field is read-only.'),
        ),
        spreadsheetUrl: v.pipe(
          v.string(),
          v.description('The url of the spreadsheet. This field is read-only.'),
        ),
      }),
    ),
    v.description('Resource that represents a spreadsheet.'),
  ),
  v.metadata({ ref: 'Spreadsheet' }),
)

export type Spreadsheet = v.InferOutput<typeof SpreadsheetSchema>

export const BatchUpdateSpreadsheetResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        replies: v.pipe(
          v.array(ResponseSchema),
          v.description(
            'The reply of the updates. This maps 1:1 with the updates, although replies to some requests may be empty.',
          ),
        ),
        spreadsheetId: v.pipe(
          v.string(),
          v.description('The spreadsheet the updates were applied to.'),
        ),
        updatedSpreadsheet: v.pipe(
          SpreadsheetSchema,
          v.description(
            'The spreadsheet after updates were applied. This is only set if BatchUpdateSpreadsheetRequest.include_spreadsheet_in_response is `true`.',
          ),
        ),
      }),
    ),
    v.description('The reply for batch updating a spreadsheet.'),
  ),
  v.metadata({ ref: 'BatchUpdateSpreadsheetResponse' }),
)

export type BatchUpdateSpreadsheetResponse = v.InferOutput<
  typeof BatchUpdateSpreadsheetResponseSchema
>

export const DataFilterValueRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataFilter: v.pipe(
          DataFilterSchema,
          v.description(
            'The data filter describing the location of the values in the spreadsheet.',
          ),
        ),
        majorDimension: v.pipe(
          v.picklist(['DIMENSION_UNSPECIFIED', 'ROWS', 'COLUMNS']),
          v.description('The major dimension of the values.'),
        ),
        values: v.pipe(
          v.array(v.array(v.any())),
          v.description(
            'The data to be written. If the provided values exceed any of the ranges matched by the data filter then the request fails. If the provided values are less than the matched ranges only the specified values are written, existing values in the matched ranges remain unaffected.',
          ),
        ),
      }),
    ),
    v.description('A range of values whose location is specified by a DataFilter.'),
  ),
  v.metadata({ ref: 'DataFilterValueRange' }),
)

export type DataFilterValueRange = v.InferOutput<typeof DataFilterValueRangeSchema>

export const BatchUpdateValuesByDataFilterRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.pipe(
          v.array(DataFilterValueRangeSchema),
          v.description(
            'The new values to apply to the spreadsheet. If more than one range is matched by the specified DataFilter the specified values are applied to all of those ranges.',
          ),
        ),
        includeValuesInResponse: v.pipe(
          v.boolean(),
          v.description(
            'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
          ),
        ),
        responseDateTimeRenderOption: v.pipe(
          v.picklist(['SERIAL_NUMBER', 'FORMATTED_STRING']),
          v.description(
            'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
          ),
        ),
        responseValueRenderOption: v.pipe(
          v.picklist(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
          v.description(
            'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
          ),
        ),
        valueInputOption: v.pipe(
          v.picklist(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED']),
          v.description('How the input data should be interpreted.'),
        ),
      }),
    ),
    v.description('The request for updating more than one range of values in a spreadsheet.'),
  ),
  v.metadata({ ref: 'BatchUpdateValuesByDataFilterRequest' }),
)

export type BatchUpdateValuesByDataFilterRequest = v.InferOutput<
  typeof BatchUpdateValuesByDataFilterRequestSchema
>

export const UpdateValuesByDataFilterResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataFilter: v.pipe(
          DataFilterSchema,
          v.description('The data filter that selected the range that was updated.'),
        ),
        updatedCells: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of cells updated.'),
        ),
        updatedColumns: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of columns where at least one cell in the column was updated.'),
        ),
        updatedData: v.pipe(
          ValueRangeSchema,
          v.description(
            "The values of the cells in the range matched by the dataFilter after all updates were applied. This is only included if the request's `includeValuesInResponse` field was `true`.",
          ),
        ),
        updatedRange: v.pipe(
          v.string(),
          v.description(
            'The range (in [A1 notation](/sheets/api/guides/concepts#cell)) that updates were applied to.',
          ),
        ),
        updatedRows: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of rows where at least one cell in the row was updated.'),
        ),
      }),
    ),
    v.description(
      'The response when updating a range of values by a data filter in a spreadsheet.',
    ),
  ),
  v.metadata({ ref: 'UpdateValuesByDataFilterResponse' }),
)

export type UpdateValuesByDataFilterResponse = v.InferOutput<
  typeof UpdateValuesByDataFilterResponseSchema
>

export const BatchUpdateValuesByDataFilterResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        responses: v.pipe(
          v.array(UpdateValuesByDataFilterResponseSchema),
          v.description('The response for each range updated.'),
        ),
        spreadsheetId: v.pipe(
          v.string(),
          v.description('The spreadsheet the updates were applied to.'),
        ),
        totalUpdatedCells: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of cells updated.'),
        ),
        totalUpdatedColumns: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The total number of columns where at least one cell in the column was updated.',
          ),
        ),
        totalUpdatedRows: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of rows where at least one cell in the row was updated.'),
        ),
        totalUpdatedSheets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The total number of sheets where at least one cell in the sheet was updated.',
          ),
        ),
      }),
    ),
    v.description('The response when updating a range of values in a spreadsheet.'),
  ),
  v.metadata({ ref: 'BatchUpdateValuesByDataFilterResponse' }),
)

export type BatchUpdateValuesByDataFilterResponse = v.InferOutput<
  typeof BatchUpdateValuesByDataFilterResponseSchema
>

export const BatchUpdateValuesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.pipe(
          v.array(ValueRangeSchema),
          v.description('The new values to apply to the spreadsheet.'),
        ),
        includeValuesInResponse: v.pipe(
          v.boolean(),
          v.description(
            'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
          ),
        ),
        responseDateTimeRenderOption: v.pipe(
          v.picklist(['SERIAL_NUMBER', 'FORMATTED_STRING']),
          v.description(
            'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
          ),
        ),
        responseValueRenderOption: v.pipe(
          v.picklist(['FORMATTED_VALUE', 'UNFORMATTED_VALUE', 'FORMULA']),
          v.description(
            'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
          ),
        ),
        valueInputOption: v.pipe(
          v.picklist(['INPUT_VALUE_OPTION_UNSPECIFIED', 'RAW', 'USER_ENTERED']),
          v.description('How the input data should be interpreted.'),
        ),
      }),
    ),
    v.description('The request for updating more than one range of values in a spreadsheet.'),
  ),
  v.metadata({ ref: 'BatchUpdateValuesRequest' }),
)

export type BatchUpdateValuesRequest = v.InferOutput<typeof BatchUpdateValuesRequestSchema>

export const BatchUpdateValuesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        responses: v.pipe(
          v.array(UpdateValuesResponseSchema),
          v.description(
            'One UpdateValuesResponse per requested range, in the same order as the requests appeared.',
          ),
        ),
        spreadsheetId: v.pipe(
          v.string(),
          v.description('The spreadsheet the updates were applied to.'),
        ),
        totalUpdatedCells: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of cells updated.'),
        ),
        totalUpdatedColumns: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The total number of columns where at least one cell in the column was updated.',
          ),
        ),
        totalUpdatedRows: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of rows where at least one cell in the row was updated.'),
        ),
        totalUpdatedSheets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The total number of sheets where at least one cell in the sheet was updated.',
          ),
        ),
      }),
    ),
    v.description('The response when updating a range of values in a spreadsheet.'),
  ),
  v.metadata({ ref: 'BatchUpdateValuesResponse' }),
)

export type BatchUpdateValuesResponse = v.InferOutput<typeof BatchUpdateValuesResponseSchema>

export const ClearValuesRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The request for clearing a range of values in a spreadsheet.'),
  ),
  v.metadata({ ref: 'ClearValuesRequest' }),
)

export type ClearValuesRequest = v.InferOutput<typeof ClearValuesRequestSchema>

export const ClearValuesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clearedRange: v.pipe(
          v.string(),
          v.description(
            "The range (in A1 notation) that was cleared. (If the request was for an unbounded range or a ranger larger than the bounds of the sheet, this will be the actual range that was cleared, bounded to the sheet's limits.)",
          ),
        ),
        spreadsheetId: v.pipe(
          v.string(),
          v.description('The spreadsheet the updates were applied to.'),
        ),
      }),
    ),
    v.description('The response when clearing a range of values in a spreadsheet.'),
  ),
  v.metadata({ ref: 'ClearValuesResponse' }),
)

export type ClearValuesResponse = v.InferOutput<typeof ClearValuesResponseSchema>

export const CopySheetToAnotherSpreadsheetRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destinationSpreadsheetId: v.pipe(
          v.string(),
          v.description('The ID of the spreadsheet to copy the sheet to.'),
        ),
      }),
    ),
    v.description('The request to copy a sheet across spreadsheets.'),
  ),
  v.metadata({ ref: 'CopySheetToAnotherSpreadsheetRequest' }),
)

export type CopySheetToAnotherSpreadsheetRequest = v.InferOutput<
  typeof CopySheetToAnotherSpreadsheetRequestSchema
>

export const GetSpreadsheetByDataFilterRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataFilters: v.pipe(
          v.array(DataFilterSchema),
          v.description(
            'The DataFilters used to select which ranges to retrieve from the spreadsheet.',
          ),
        ),
        includeGridData: v.pipe(
          v.boolean(),
          v.description(
            'True if grid data should be returned. This parameter is ignored if a field mask was set in the request.',
          ),
        ),
      }),
    ),
    v.description('The request for retrieving a Spreadsheet.'),
  ),
  v.metadata({ ref: 'GetSpreadsheetByDataFilterRequest' }),
)

export type GetSpreadsheetByDataFilterRequest = v.InferOutput<
  typeof GetSpreadsheetByDataFilterRequestSchema
>

export const MatchedDeveloperMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataFilters: v.pipe(
          v.array(DataFilterSchema),
          v.description('All filters matching the returned developer metadata.'),
        ),
        developerMetadata: v.pipe(
          DeveloperMetadataSchema,
          v.description('The developer metadata matching the specified filters.'),
        ),
      }),
    ),
    v.description(
      'A developer metadata entry and the data filters specified in the original request that matched it.',
    ),
  ),
  v.metadata({ ref: 'MatchedDeveloperMetadata' }),
)

export type MatchedDeveloperMetadata = v.InferOutput<typeof MatchedDeveloperMetadataSchema>

export const SearchDeveloperMetadataRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataFilters: v.pipe(
          v.array(DataFilterSchema),
          v.description(
            'The data filters describing the criteria used to determine which DeveloperMetadata entries to return. DeveloperMetadata matching any of the specified filters are included in the response.',
          ),
        ),
      }),
    ),
    v.description(
      'A request to retrieve all developer metadata matching the set of specified criteria.',
    ),
  ),
  v.metadata({ ref: 'SearchDeveloperMetadataRequest' }),
)

export type SearchDeveloperMetadataRequest = v.InferOutput<
  typeof SearchDeveloperMetadataRequestSchema
>

export const SearchDeveloperMetadataResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        matchedDeveloperMetadata: v.pipe(
          v.array(MatchedDeveloperMetadataSchema),
          v.description('The metadata matching the criteria of the search request.'),
        ),
      }),
    ),
    v.description('A reply to a developer metadata search request.'),
  ),
  v.metadata({ ref: 'SearchDeveloperMetadataResponse' }),
)

export type SearchDeveloperMetadataResponse = v.InferOutput<
  typeof SearchDeveloperMetadataResponseSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
